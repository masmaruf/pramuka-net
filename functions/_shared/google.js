import { fail, json } from './http.js';
import { issueSession, sessionTokenHash, sha256 } from './session.js';

const authorizationEndpoint = 'https://accounts.google.com/o/oauth2/v2/auth';
const tokenEndpoint = 'https://oauth2.googleapis.com/token';
const userInfoEndpoint = 'https://openidconnect.googleapis.com/v1/userinfo';
const callbackPath = '/api/google/callback';
const flowCookie = '__Host-pramuka_google_flow';
const signupCookie = '__Host-pramuka_google_signup';
const flowSeconds = 10 * 60;
const signupSeconds = 15 * 60;
const startWindow = 15 * 60;
const startLimit = 20;
const opaqueToken = /^[0-9a-f]{64}$/;

export function googleEnabled(env, request) {
  const { origin, protocol } = new URL(request.url);
  return protocol === 'https:' && origin === env.GOOGLE_OAUTH_ORIGIN
    && typeof env.GOOGLE_CLIENT_ID === 'string' && env.GOOGLE_CLIENT_ID.trim() !== ''
    && typeof env.GOOGLE_CLIENT_SECRET === 'string' && env.GOOGLE_CLIENT_SECRET.trim() !== '';
}

function randomToken() {
  let token = '';
  for (const byte of crypto.getRandomValues(new Uint8Array(32))) token += byte.toString(16).padStart(2, '0');
  return token;
}

function makeCookie(name, token, maxAge) {
  return `${name}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

async function cookieHash(request, name) {
  const prefix = `${name}=`;
  const token = request.headers.get('Cookie')?.split(/;\s*/)
    .find((entry) => entry.startsWith(prefix))?.slice(prefix.length);
  return token && opaqueToken.test(token) ? sha256(token) : null;
}

function deleteAttempt(db, tokenHash, origin) {
  return db.prepare('DELETE FROM google_oauth_attempts WHERE token_hash = ? AND origin = ?').bind(tokenHash, origin);
}

function deleteSignup(db, tokenHash, origin) {
  return db.prepare('DELETE FROM google_signups WHERE token_hash = ? AND origin = ?').bind(tokenHash, origin);
}

export async function googleSignup(db, request) {
  const { origin, protocol } = new URL(request.url);
  if (protocol !== 'https:') return null;
  const tokenHash = await cookieHash(request, signupCookie);
  if (!tokenHash) return null;
  return db.prepare(`
    SELECT subject, token_hash FROM google_signups
    WHERE token_hash = ? AND origin = ? AND expires_at > unixepoch()
  `).bind(tokenHash, origin).first();
}

async function googleLinked(db, request) {
  const sessionHash = await sessionTokenHash(request);
  if (!sessionHash) return false;
  const user = await db.prepare(`
    SELECT 1 FROM sessions AS s JOIN users AS u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > unixepoch() AND u.google_subject IS NOT NULL
  `).bind(sessionHash).first();
  return Boolean(user);
}

export async function googleStatus(env, request) {
  if (!googleEnabled(env, request)) return json({ enabled: false, pending: false, linked: false });
  const [signup, linked] = await Promise.all([googleSignup(env.DB, request), googleLinked(env.DB, request)]);
  return json({ enabled: true, pending: Boolean(signup), linked });
}

async function enforceStartLimit(db, request) {
  // Cloudflare supplies this address; ignore client-provided forwarding headers.
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const key = `google-start:ip:${await sha256(ip)}`;
  const [, result] = await db.batch([
    db.prepare(`DELETE FROM auth_attempts WHERE key IN (
      SELECT key FROM auth_attempts WHERE expires_at <= unixepoch() ORDER BY expires_at LIMIT 100
    )`),
    db.prepare(`
      INSERT INTO auth_attempts (key, attempts, expires_at) VALUES (?, 1, unixepoch() + ?)
      ON CONFLICT(key) DO UPDATE SET
        attempts = CASE WHEN expires_at <= unixepoch() THEN 1 ELSE MIN(attempts + 1, ?) END,
        expires_at = CASE WHEN expires_at <= unixepoch() THEN excluded.expires_at ELSE expires_at END
      RETURNING attempts
    `).bind(key, startWindow, startLimit + 1),
  ]);
  if (result.results[0].attempts > startLimit) fail(429, 'Terlalu banyak percobaan. Coba lagi nanti.');
}

export async function beginGoogleFlow(env, request, intent, sessionHash = null) {
  if (!googleEnabled(env, request)) fail(503, 'Masuk dengan Google belum tersedia.');
  if (intent === 'link' && !sessionHash) fail(401, 'Silakan masuk kembali.');
  const db = env.DB;
  await enforceStartLimit(db, request);
  const { origin } = new URL(request.url);
  const token = randomToken();
  const state = randomToken();
  const verifier = randomToken();
  const [tokenHash, stateHash, oldTokenHash, oldSignupHash, digest] = await Promise.all([
    sha256(token), sha256(state), cookieHash(request, flowCookie), cookieHash(request, signupCookie),
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)),
  ]);
  const challenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  const statements = [
    db.prepare(`DELETE FROM google_oauth_attempts WHERE token_hash IN (
      SELECT token_hash FROM google_oauth_attempts WHERE expires_at <= unixepoch() ORDER BY expires_at LIMIT 100
    )`),
    db.prepare(`DELETE FROM google_signups WHERE token_hash IN (
      SELECT token_hash FROM google_signups WHERE expires_at <= unixepoch() ORDER BY expires_at LIMIT 100
    )`),
  ];
  if (oldTokenHash) statements.push(deleteAttempt(db, oldTokenHash, origin));
  if (oldSignupHash) statements.push(deleteSignup(db, oldSignupHash, origin));
  statements.push(db.prepare(`
    INSERT INTO google_oauth_attempts (token_hash, state_hash, verifier, intent, session_hash, expires_at, origin)
    VALUES (?, ?, ?, ?, ?, unixepoch() + ?, ?)
  `).bind(tokenHash, stateHash, verifier, intent, sessionHash, flowSeconds, origin));
  await db.batch(statements);

  const authorizationUrl = new URL(authorizationEndpoint);
  authorizationUrl.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: origin + callbackPath,
    response_type: 'code',
    scope: 'openid',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });
  const response = json({ authorizationUrl: authorizationUrl.href }, 200, {
    'Set-Cookie': makeCookie(flowCookie, token, flowSeconds),
  });
  if (oldSignupHash) response.headers.append('Set-Cookie', makeCookie(signupCookie, '', 0));
  return response;
}

export async function cancelGoogleFlow(env, request) {
  if (googleEnabled(env, request)) {
    const { origin } = new URL(request.url);
    const [attemptHash, signupHash] = await Promise.all([cookieHash(request, flowCookie), cookieHash(request, signupCookie)]);
    const db = env.DB;
    const statements = [];
    if (attemptHash) statements.push(deleteAttempt(db, attemptHash, origin));
    if (signupHash) statements.push(deleteSignup(db, signupHash, origin));
    if (statements.length) await db.batch(statements);
  }
  const response = json({ ok: true }, 200, { 'Set-Cookie': makeCookie(signupCookie, '', 0) });
  response.headers.append('Set-Cookie', makeCookie(flowCookie, '', 0));
  return response;
}

function redirect(path, result, cookies = []) {
  const headers = new Headers({
    Location: result ? `${path}?google=${result}` : path,
    'Cache-Control': 'private, no-store',
    'Referrer-Policy': 'no-referrer',
  });
  for (const cookie of cookies) headers.append('Set-Cookie', cookie);
  return new Response(null, { status: 303, headers });
}

async function providerSubject(env, origin, code, verifier) {
  const signal = AbortSignal.timeout(8000);
  const tokenResponse = await fetch(tokenEndpoint, {
    method: 'POST',
    redirect: 'error',
    signal,
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      code,
      code_verifier: verifier,
      grant_type: 'authorization_code',
      redirect_uri: origin + callbackPath,
    }),
  });
  if (!tokenResponse.ok) throw new Error('Google token exchange failed');
  const { access_token: accessToken } = await tokenResponse.json();
  if (typeof accessToken !== 'string' || !/^[A-Za-z0-9._~+/-]+=*$/.test(accessToken)) {
    throw new Error('Invalid Google access token');
  }
  const userInfo = await fetch(userInfoEndpoint, {
    redirect: 'error',
    signal,
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!userInfo.ok) throw new Error('Google UserInfo failed');
  const { sub } = await userInfo.json();
  if (typeof sub !== 'string' || !/^[\x21-\x7e]{1,255}$/.test(sub)) throw new Error('Invalid Google subject');
  return sub;
}

async function linkSubject(db, sessionHash, subject) {
  // The original cookie must still select a live session at the instant the subject is written.
  const linked = await db.prepare(`
    UPDATE users SET google_subject = ?
    WHERE id = (SELECT user_id FROM sessions WHERE token_hash = ? AND expires_at > unixepoch())
      AND (google_subject IS NULL OR google_subject = ?)
      AND NOT EXISTS (SELECT 1 FROM users AS owner WHERE owner.google_subject = ? AND owner.id <> users.id)
    RETURNING id
  `).bind(subject, sessionHash, subject, subject).first();
  if (linked) return 'linked';
  const session = await db.prepare(`
    SELECT 1 FROM sessions WHERE token_hash = ? AND expires_at > unixepoch()
  `).bind(sessionHash).first();
  return session ? 'conflict' : 'error';
}

async function saveGoogleSignup(db, request, origin, subject) {
  const token = randomToken();
  const [tokenHash, oldTokenHash] = await Promise.all([sha256(token), cookieHash(request, signupCookie)]);
  const statements = [];
  if (oldTokenHash) statements.push(deleteSignup(db, oldTokenHash, origin));
  statements.push(db.prepare(`
    INSERT INTO google_signups (token_hash, subject, expires_at, origin) VALUES (?, ?, unixepoch() + ?, ?)
  `).bind(tokenHash, subject, signupSeconds, origin));
  await db.batch(statements);
  return makeCookie(signupCookie, token, signupSeconds);
}

export async function finishGoogleFlow(env, request) {
  const { origin, searchParams } = new URL(request.url);
  const [state, extraState] = searchParams.getAll('state');
  if (!googleEnabled(env, request) || !state || extraState !== undefined || !opaqueToken.test(state)) {
    return redirect('/login', 'error');
  }

  const db = env.DB;
  const cookies = [];
  let path = '/login';
  try {
    const tokenHash = await cookieHash(request, flowCookie);
    if (!tokenHash) return redirect(path, 'error');
    const attempt = await db.prepare(`
      DELETE FROM google_oauth_attempts
      WHERE token_hash = ? AND state_hash = ? AND origin = ? AND expires_at > unixepoch()
      RETURNING verifier, intent, session_hash
    `).bind(tokenHash, await sha256(state), origin).first();
    if (!attempt) return redirect(path, 'error');
    cookies.push(makeCookie(flowCookie, '', 0));
    if (attempt.intent === 'register') path = '/register';
    else if (attempt.intent === 'link') path = '/profil';

    if (searchParams.has('error')) {
      return redirect(path, searchParams.get('error') === 'access_denied' ? 'cancelled' : 'error', cookies);
    }
    const [code, extraCode] = searchParams.getAll('code');
    if (!code || extraCode !== undefined || code.length > 2048) return redirect(path, 'error', cookies);
    const sessionHash = attempt.intent === 'link' ? await sessionTokenHash(request) : null;
    if (attempt.intent === 'link' && sessionHash !== attempt.session_hash) return redirect(path, 'error', cookies);
    const subject = await providerSubject(env, origin, code, attempt.verifier);

    if (attempt.intent === 'link') return redirect(path, await linkSubject(db, sessionHash, subject), cookies);
    const user = await db.prepare('SELECT id, password_hash FROM users WHERE google_subject = ?').bind(subject).first();
    if (user) {
      if (attempt.intent === 'register') return redirect(path, 'conflict', cookies);
      const session = await issueSession(db, user.id, request, user.password_hash, subject);
      if (!session) return redirect(path, 'error', cookies);
      cookies.push(session);
      return redirect('/profil', null, cookies);
    }
    cookies.push(await saveGoogleSignup(db, request, origin, subject));
    return redirect('/register', 'verified', cookies);
  } catch (error) {
    console.error('Google OAuth callback failure', error?.name);
    return redirect(path, 'error', cookies);
  }
}
