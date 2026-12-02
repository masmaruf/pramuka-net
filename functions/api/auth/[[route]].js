import { scrypt, timingSafeEqual } from 'node:crypto';
import { articles } from '../../../src/lib/data';
import { GOLONGAN_LIST, KATEGORI_TAMBAHAN } from '../../../src/lib/constants';
import { body, endpoint, fail, json, requiredString } from '../../_shared/http.js';
import { getSession, issueSession, requireSession, revokeSession } from '../../_shared/session.js';
import { accountStats } from '../../_shared/stats.js';
import {
  exchangeGoogleCode,
  fetchGoogleProfile,
  googleAuthUrl,
  googleConfig,
  makeStateCookie,
  oauthErrorPage,
  readStateCookie,
} from '../../_shared/google.js';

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
  google: { ip: 30, account: 30, window: 15 * 60 },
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
  const [passwordHash, recoveryHash] = await Promise.all([hashPassword(password, salt), digest(rawCode)]);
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
  const user = await db.prepare(`SELECT ${userColumns}, status, password_salt, password_hash FROM users WHERE username = ?`)
    .bind(username).first();
  const hash = await hashPassword(data.password, user?.password_salt ?? emptySalt);
  if (!equalHash(hash, user?.password_hash ?? emptyHash) || !user || user.status !== 'aktif') fail(401, credentialsError);
  const payload = await serializeUser(db, user);
  const cookie = await issueSession(db, user.id, request, user.password_hash);
  if (!cookie) fail(401, credentialsError);
  return json({ user: payload }, 200, { 'Set-Cookie': cookie });
}

async function register(db, request) {
  const { data, username } = await credentialInput(db, request, 'register');
  if (reservedUsernames.has(username)) fail(409, 'Username sudah digunakan');
  const name = requiredString(data.name, 3, 80, 'Nama');
  const password = newPassword(data.password);
  const [golongan, kategori] = splitKategori(data.golongan);
  if (!golongan && !kategori) fail(400, 'Pilih golongan atau kategori');
  const gudep = optionalText(data.gudep, 100, 'Gudep');
  // Pendaftaran terbuka: tidak ada lagi kode undangan. Tabel
  // registration_invites dibiarkan apa adanya (tidak lagi dipakai).
  const { salt, passwordHash, recoveryHash, recoveryCode } = await newCredentials(password);
  const id = crypto.randomUUID();
  const user = await db.prepare(`
    INSERT INTO users (id, username, name, golongan, kategori_lain, gudep, password_salt, password_hash, recovery_code_hash, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(username) DO NOTHING RETURNING ${userColumns}
  `).bind(id, username, name, golongan, kategori, gudep, salt, passwordHash, recoveryHash, new Date().toISOString()).first();
  if (!user) fail(409, 'Username sudah digunakan');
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
    db.prepare(`UPDATE users SET password_salt = ?, password_hash = ?, recovery_code_hash = ?
      WHERE id = ? AND recovery_code_hash = ?`).bind(salt, passwordHash, recoveryHash, user.id, hash),
    db.prepare(`DELETE FROM sessions WHERE user_id = ? AND EXISTS (
      SELECT 1 FROM users WHERE id = ? AND recovery_code_hash = ?
    )`).bind(user.id, user.id, recoveryHash),
  ]);
  if (updated.meta.changes !== 1) fail(401, credentialsError);
  return json({ recoveryCode });
}

function googleUsernameBase(email) {
  const local = (email ?? '').split('@', 1)[0].toLowerCase().replaceAll(/[^a-z0-9_]/g, '');
  return local.length >= 3 ? local.slice(0, 20) : 'pengguna';
}

async function findAvailableUsername(db, base) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = attempt === 0 ? base : `${base.slice(0, 15)}_${hex(crypto.getRandomValues(new Uint8Array(2)))}`;
    const taken = await db.prepare('SELECT 1 FROM users WHERE username = ?').bind(candidate).first();
    if (!taken) return candidate;
  }
  return `pengguna_${hex(crypto.getRandomValues(new Uint8Array(4)))}`;
}

function googleIp(request) {
  return request.headers.get('CF-Connecting-IP') || 'unknown';
}

async function googleStart(db, request, env) {
  const config = googleConfig(env);
  // Tombol Google adalah tautan biasa (GET): jawab dengan halaman HTML yang
  // jelas, bukan JSON mentah, saat Google belum dikonfigurasi.
  if (!config) return oauthErrorPage('Masuk dengan Google belum dikonfigurasi. Silakan daftar atau masuk dengan email dan kata sandi.', 503);
  await incrementLimit(db, 'google', 'ip', googleIp(request));
  const state = hex(crypto.getRandomValues(new Uint8Array(16)));
  return new Response(null, {
    status: 302,
    headers: {
      Location: googleAuthUrl(request, config.clientId, state),
      'Set-Cookie': makeStateCookie(request, state, 600),
      'Cache-Control': 'private, no-store',
    },
  });
}

async function googleCallback(db, request, env) {
  const config = googleConfig(env);
  if (!config) return oauthErrorPage('Masuk dengan Google belum dikonfigurasi. Silakan daftar atau masuk dengan email dan kata sandi.', 503);
  await incrementLimit(db, 'google', 'ip', googleIp(request));
  const url = new URL(request.url);
  const code = url.searchParams.get('code') ?? '';
  const state = url.searchParams.get('state') ?? '';
  const expectedState = readStateCookie(request);
  const clearState = makeStateCookie(request, '', 0);
  const failPage = (message) => {
    const page = oauthErrorPage(message);
    page.headers.set('Set-Cookie', clearState);
    return page;
  };
  if (!code || !state || !expectedState || state.length !== expectedState.length
    || !timingSafeEqual(encoder.encode(state), encoder.encode(expectedState))) {
    return failPage('Tautan masuk tidak valid atau sudah kedaluwarsa. Silakan coba lagi dari halaman masuk.');
  }
  const accessToken = await exchangeGoogleCode(request, config, code);
  if (!accessToken) return failPage('Google menolak penukaran kode masuk. Silakan coba lagi.');
  const profile = await fetchGoogleProfile(accessToken);
  if (!profile) return failPage('Profil Google tidak dapat dibaca. Silakan coba lagi.');
  const existing = await db.prepare(`SELECT ${userColumns}, status, password_hash FROM users WHERE google_sub = ?`)
    .bind(profile.sub).first();
  if (existing?.status === 'nonaktif') return failPage('Akun ini dinonaktifkan. Hubungi admin untuk mengaktifkan kembali.');
  let user = existing;
  let passwordHash = existing?.password_hash;
  if (!user) {
    const username = await findAvailableUsername(db, googleUsernameBase(profile.email));
    const name = (profile.name ?? username).slice(0, 80);
    if (name.length < 3) return failPage('Nama dari akun Google terlalu pendek.');
    const { salt, passwordHash: freshHash, recoveryHash } = await newCredentials(crypto.randomUUID());
    const id = crypto.randomUUID();
    user = await db.prepare(`
      INSERT INTO users (id, username, name, google_sub, email, password_salt, password_hash, recovery_code_hash, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(username) DO NOTHING RETURNING ${userColumns}
    `).bind(id, username, name, profile.sub, profile.email, salt, freshHash, recoveryHash, new Date().toISOString()).first();
    if (!user) return failPage('Username dari akun Google sudah digunakan. Silakan daftar dengan email dan kata sandi.');
    passwordHash = freshHash;
  }
  const payload = await serializeUser(db, user);
  const cookie = await issueSession(db, user.id, request, passwordHash);
  if (!cookie) return failPage('Sesi tidak dapat dibuat. Silakan coba lagi.');
  // Set-Cookie tidak boleh digabung dalam satu header: kirim dua header terpisah.
  const headers = new Headers({ Location: '/profil', 'Cache-Control': 'private, no-store' });
  headers.append('Set-Cookie', cookie);
  headers.append('Set-Cookie', clearState);
  return new Response(null, { status: 302, headers });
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

export const onRequest = endpoint(async ({ request, env, params }) => {
  const db = env.DB;
  const [route, ...rest] = Array.isArray(params.route) ? params.route : [params.route];
  if (!route) fail(404, 'Rute akun tidak ditemukan');
  if (route === 'google') {
    if (request.method !== 'GET') fail(405, 'Metode tidak diizinkan');
    if (rest.length === 0) return googleStart(db, request, env);
    if (rest.length === 1 && rest[0] === 'callback') return googleCallback(db, request, env);
    fail(404, 'Rute akun tidak ditemukan');
  }
  if (rest.length) fail(404, 'Rute akun tidak ditemukan');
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
      if (request.method === 'POST') return register(db, request);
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
    default:
      fail(404, 'Rute akun tidak ditemukan');
  }
  fail(405, 'Metode tidak diizinkan');
});
