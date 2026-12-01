import { scrypt, timingSafeEqual } from 'node:crypto';
import { articles } from '../../../src/lib/data';
import { GOLONGAN_LIST, KATEGORI_TAMBAHAN } from '../../../src/lib/constants';
import { body, endpoint, fail, json, requiredString } from '../../_shared/http.js';
import { getSession, issueSession, requireSession, revokeSession, sessionTokenHash } from '../../_shared/session.js';
import { beginGoogleFlow, googleEnabled, googleSignup } from '../../_shared/google.js';
import { accountStats } from '../../_shared/stats.js';

const encoder = new TextEncoder();
const golonganValues = new Set(GOLONGAN_LIST.map(({ name }) => name));
const kategoriValues = new Set(KATEGORI_TAMBAHAN);
const credentialsError = 'Informasi akun tidak cocok';
const userColumns = 'id, username, name, role, COALESCE(golongan, kategori_lain) AS golongan, gudep, bio, created_at';
const reservedUsernames = new Set(['admin', 'administrator', 'moderator', 'pramuka', 'pramukanet', ...articles.map(({ author }) => author.username.toLowerCase())]);
const emptyHash = '0'.repeat(64);
const emptySalt = '0'.repeat(32);
const limits = {
  login: { ip: 30, account: 10, window: 15 * 60 },
  register: { ip: 10, account: 5, window: 60 * 60 },
  'reset-password': { ip: 12, account: 6, window: 15 * 60 },
};

function hex(bytes) {
  let result = '';
  for (const byte of bytes) result += byte.toString(16).padStart(2, '0');
  return result;
}

function unhex(value) {
  const bytes = new Uint8Array(value.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = Number.parseInt(value.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}

async function digest(value) {
  return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value))));
}

async function hashPassword(password, salt) {
  // OWASP scrypt parameters: about 32 MiB per derivation, N=2^15, r=8, p=3.
  return new Promise((resolve, reject) => {
    scrypt(password, unhex(salt), 32, { N: 32_768, r: 8, p: 3, maxmem: 48 * 1024 * 1024 }, (error, key) => {
      if (error) reject(error);
      else resolve(key.toString('hex'));
    });
  });
}

function equalHash(actual, expected) {
  return actual.length === expected.length && timingSafeEqual(unhex(actual), unhex(expected));
}

async function newCredentials(password) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const rawCode = hex(crypto.getRandomValues(new Uint8Array(16)));
  const [passwordHash, recoveryHash] = await Promise.all([
    password === null ? hex(crypto.getRandomValues(new Uint8Array(32))) : hashPassword(password, salt),
    digest(rawCode),
  ]);
  return { salt, passwordHash, recoveryHash, recoveryCode: rawCode.match(/.{8}/g).join('-') };
}

async function incrementLimit(db, action, scope, value) {
  const limit = limits[action];
  const now = Math.floor(Date.now() / 1000);
  const key = `${action}:${scope}:${await digest(value)}`;
  const attempt = db.prepare(`
    INSERT INTO auth_attempts (key, attempts, expires_at) VALUES (?, 1, ?)
    ON CONFLICT(key) DO UPDATE SET
      attempts = CASE WHEN expires_at <= ? THEN 1 ELSE MIN(attempts + 1, ?) END,
      expires_at = CASE WHEN expires_at <= ? THEN excluded.expires_at ELSE expires_at END
    RETURNING attempts
  `).bind(key, now + limit.window, now, limit[scope] + 1, now);
  // Keep cleanup bounded and run it before parsing input, even for rejected IPs.
  const row = scope === 'ip'
    ? (await db.batch([
      db.prepare(`DELETE FROM auth_attempts WHERE key IN (
        SELECT key FROM auth_attempts WHERE expires_at <= ? ORDER BY expires_at LIMIT 100
      )`).bind(now),
      attempt,
    ]))[1].results[0]
    : await attempt.first();
  if (row.attempts > limit[scope]) fail(429, 'Terlalu banyak percobaan. Coba lagi nanti.');
}

async function credentialInput(db, request, action) {
  // This header is set by Cloudflare; do not trust X-Forwarded-For.
  await incrementLimit(db, action, 'ip', request.headers.get('CF-Connecting-IP') || 'unknown');
  const data = await body(request);
  const rawUsername = typeof data.username === 'string' && data.username.length <= 40
    ? data.username.trim()
    : '';
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(rawUsername)) {
    if (action === 'register') fail(400, 'Username harus 3–20 karakter: huruf, angka, atau garis bawah');
    fail(401, credentialsError);
  }
  const username = rawUsername.toLowerCase();
  await incrementLimit(db, action, 'account', username);
  return { data, username };
}

function newPassword(value) {
  if (typeof value === 'string' && value.length <= 128) {
    let length = 0;
    for (let i = 0; i < value.length; i++) {
      if (value.codePointAt(i) > 0xFFFF) i++;
      if (++length === 12) return value;
    }
  }
  fail(400, 'Kata sandi harus terdiri dari 12–128 karakter');
}

function optionalText(value, max, label) {
  if (value == null || value === '') return null;
  if (typeof value !== 'string') fail(400, `${label} harus berupa teks`);
  return requiredString(value, 0, max, label) || null;
}

function splitKategori(value) {
  if (value == null || value === '') return [null, null];
  if (golonganValues.has(value)) return [value, null];
  if (kategoriValues.has(value)) return [null, value];
  fail(400, 'Golongan atau kategori tidak valid');
}

async function serializeUser(db, user) {
  const { points, articleCount, badges } = await accountStats(db, user.id);
  return {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    golongan: user.golongan ?? undefined,
    gudep: user.gudep ?? undefined,
    bio: user.bio ?? undefined,
    joinDate: user.created_at.slice(0, 10),
    points,
    articleCount,
    badges,
  };
}

async function loadUser(db, id) {
  return db.prepare(`SELECT ${userColumns} FROM users WHERE id = ?`).bind(id).first();
}

async function login(db, request) {
  const { data, username } = await credentialInput(db, request, 'login');
  if (typeof data.password !== 'string' || data.password.length === 0 || data.password.length > 128) {
    fail(401, credentialsError);
  }
  const user = await db.prepare(`SELECT ${userColumns}, password_salt, password_hash FROM users WHERE username = ?`)
    .bind(username).first();
  const hash = await hashPassword(data.password, user?.password_salt ?? emptySalt);
  if (!equalHash(hash, user?.password_hash ?? emptyHash) || !user) fail(401, credentialsError);
  const payload = await serializeUser(db, user);
  const cookie = await issueSession(db, user.id, request, user.password_hash);
  if (!cookie) fail(401, credentialsError);
  return json({ user: payload }, 200, { 'Set-Cookie': cookie });
}

async function register(db, request, env) {
  const { data, username } = await credentialInput(db, request, 'register');
  if (reservedUsernames.has(username)) fail(409, 'Username sudah digunakan');
  const name = requiredString(data.name, 3, 80, 'Nama');
  const withGoogle = data.google === true;
  const password = withGoogle ? null : newPassword(data.password);
  const [golongan, kategori] = splitKategori(data.golongan);
  if (!golongan && !kategori) fail(400, 'Pilih golongan atau kategori');
  const gudep = optionalText(data.gudep, 100, 'Gudep');
  const inviteCode = typeof data.inviteCode === 'string' ? data.inviteCode.trim().toLowerCase() : '';
  const inviteError = 'Kode undangan tidak valid atau sudah digunakan';
  if (!/^[a-f0-9]{32}$/.test(inviteCode)) fail(403, inviteError);
  const inviteHash = await digest(inviteCode);
  const validInvite = `SELECT 1 FROM registration_invites
    WHERE code_hash = ? AND username = ? AND used_at IS NULL AND expires_at > unixepoch()`;
  if (!await db.prepare(validInvite).bind(inviteHash, username).first()) fail(403, inviteError);
  if (withGoogle && !googleEnabled(env, request)) fail(503, 'Pendaftaran dengan Google belum tersedia');
  const signup = withGoogle ? await googleSignup(db, request) : null;
  if (withGoogle && !signup) fail(403, 'Verifikasi Google telah berakhir. Mulai lagi.');
  const validGoogle = signup
    ? 'AND EXISTS (SELECT 1 FROM google_signups WHERE token_hash = ? AND subject = ? AND origin = ? AND expires_at > unixepoch())'
    : '';
  const googleParams = signup ? [signup.token_hash, signup.subject, new URL(request.url).origin] : [];
  const { salt, passwordHash, recoveryHash, recoveryCode } = await newCredentials(password);
  const id = crypto.randomUUID();
  const statements = [
    db.prepare(`
      INSERT INTO users (id, username, name, golongan, kategori_lain, gudep, password_salt, password_hash, recovery_code_hash, created_at, google_subject)
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (${validInvite}) ${validGoogle}
      ON CONFLICT DO NOTHING RETURNING ${userColumns}
    `).bind(id, username, name, golongan, kategori, gudep, salt, passwordHash, recoveryHash,
      new Date().toISOString(), signup?.subject ?? null, inviteHash, username, ...googleParams),
    db.prepare(`UPDATE registration_invites SET used_by = ?, used_at = unixepoch()
      WHERE code_hash = ? AND EXISTS (SELECT 1 FROM users WHERE id = ?)`).bind(id, inviteHash, id),
  ];
  if (signup) {
    statements.push(db.prepare(`DELETE FROM google_signups
      WHERE token_hash = ? AND EXISTS (SELECT 1 FROM users WHERE id = ?)`).bind(signup.token_hash, id));
  }
  const [inserted] = await db.batch(statements);
  const user = inserted.results[0];
  if (!user) {
    if (!await db.prepare(validInvite).bind(inviteHash, username).first()) fail(403, inviteError);
    if (signup) {
      if (await db.prepare('SELECT 1 FROM users WHERE google_subject = ?').bind(signup.subject).first()) {
        fail(409, 'Akun Google sudah terhubung. Gunakan Masuk dengan Google.');
      }
      if (!await googleSignup(db, request)) fail(403, 'Verifikasi Google telah berakhir. Mulai lagi.');
    }
    fail(409, 'Username sudah digunakan');
  }
  const payload = await serializeUser(db, user);
  const cookie = await issueSession(db, user.id, request, passwordHash);
  if (!cookie) fail(401, credentialsError);
  return json({ user: payload, recoveryCode }, 201, { 'Set-Cookie': cookie });
}

async function resetPassword(db, request) {
  const { data, username } = await credentialInput(db, request, 'reset-password');
  const code = typeof data.recoveryCode === 'string' && data.recoveryCode.length <= 40
    ? data.recoveryCode.trim().replaceAll('-', '').toLowerCase()
    : '';
  if (!/^[a-f0-9]{32}$/.test(code)) fail(401, credentialsError);
  const password = newPassword(data.password);
  const [user, hash] = await Promise.all([
    db.prepare('SELECT id, recovery_code_hash FROM users WHERE username = ?').bind(username).first(),
    digest(code),
  ]);
  if (!equalHash(hash, user?.recovery_code_hash ?? emptyHash) || !user) fail(401, credentialsError);
  const { salt, passwordHash, recoveryHash, recoveryCode } = await newCredentials(password);
  // The new random hash marks the winning update so a concurrent reset with the old code cannot revoke sessions.
  const [updated] = await db.batch([
    db.prepare(`UPDATE users SET password_salt = ?, password_hash = ?, recovery_code_hash = ?, google_subject = NULL
      WHERE id = ? AND recovery_code_hash = ?`).bind(salt, passwordHash, recoveryHash, user.id, hash),
    db.prepare(`DELETE FROM sessions WHERE user_id = ? AND EXISTS (
      SELECT 1 FROM users WHERE id = ? AND recovery_code_hash = ?
    )`).bind(user.id, user.id, recoveryHash),
  ]);
  if (updated.meta.changes !== 1) fail(401, credentialsError);
  return json({ recoveryCode });
}

async function updateProfile(db, request, env) {
  const session = await requireSession(request, env);
  const data = await body(request);
  const fields = [];
  const values = [];
  for (const [key, value] of Object.entries(data)) {
    switch (key) {
      case 'name': values.push(requiredString(value, 3, 80, 'Nama')); break;
      case 'golongan':
        fields.push('golongan = ?', 'kategori_lain = ?');
        values.push(...splitKategori(value));
        continue;
      case 'gudep': values.push(optionalText(value, 100, 'Gudep')); break;
      case 'bio': values.push(optionalText(value, 500, 'Bio')); break;
      default: fail(400, 'Kolom profil tidak dapat diubah');
    }
    fields.push(`${key} = ?`);
  }
  if (!fields.length) fail(400, 'Tidak ada profil yang diubah');
  const user = await db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ? RETURNING ${userColumns}`)
    .bind(...values, session.id).first();
  if (!user) fail(401, 'Silakan masuk kembali');
  return json({ user: await serializeUser(db, user) });
}

async function changeGoogleLink(db, request, env) {
  const session = await requireSession(request, env);
  const linking = request.method === 'POST';
  if (linking && !googleEnabled(env, request)) fail(503, 'Masuk dengan Google belum tersedia');
  const sessionHash = await sessionTokenHash(request);
  await incrementLimit(db, 'login', 'account', session.username);
  const { password } = await body(request);
  if (typeof password !== 'string' || !password || password.length > 128) fail(401, credentialsError);
  const user = await db.prepare('SELECT password_salt, password_hash, google_subject FROM users WHERE id = ?')
    .bind(session.id).first();
  if (!user || !equalHash(await hashPassword(password, user.password_salt), user.password_hash)) {
    fail(401, 'Kata sandi tidak cocok');
  }
  if (linking) {
    if (user.google_subject) fail(409, 'Lepaskan akun Google yang lama sebelum menautkan akun lain');
    return beginGoogleFlow(env, request, 'link', sessionHash);
  }

  const [removed] = await db.batch([
    db.prepare(`UPDATE users SET google_subject = NULL
      WHERE id = ? AND password_hash = ? AND google_subject = ?
        AND EXISTS (SELECT 1 FROM sessions WHERE token_hash = ? AND user_id = ? AND expires_at > unixepoch())`)
      .bind(session.id, user.password_hash, user.google_subject, sessionHash, session.id),
    db.prepare('DELETE FROM sessions WHERE user_id = ? AND token_hash != ? AND changes() = 1')
      .bind(session.id, sessionHash),
  ]);
  if (!removed.meta.changes) fail(409, 'Tautan Google sudah berubah. Muat ulang profil.');
  return json({ ok: true });
}

export const onRequest = endpoint(async ({ request, env, params }) => {
  const db = env.DB;
  const [route, ...rest] = Array.isArray(params.route) ? params.route : [params.route];
  if (!route || rest.length) fail(404, 'Rute akun tidak ditemukan');
  switch (route) {
    case 'session': {
      if (request.method !== 'GET') break;
      const session = await getSession(request, env);
      const user = session ? await loadUser(db, session.id) : null;
      return json({ user: user ? await serializeUser(db, user) : null });
    }
    case 'login':
      if (request.method === 'POST') return login(db, request);
      break;
    case 'register':
      if (request.method === 'POST') return register(db, request, env);
      break;
    case 'logout':
      if (request.method === 'POST') return json({ ok: true }, 200, { 'Set-Cookie': await revokeSession(db, request) });
      break;
    case 'reset-password':
      if (request.method === 'POST') return resetPassword(db, request);
      break;
    case 'profile':
      if (request.method === 'PATCH') return updateProfile(db, request, env);
      break;
    case 'google-link':
      if (request.method === 'POST' || request.method === 'DELETE') return changeGoogleLink(db, request, env);
      break;
    default:
      fail(404, 'Rute akun tidak ditemukan');
  }
  fail(405, 'Metode tidak diizinkan');
});
