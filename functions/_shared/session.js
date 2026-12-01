import { fail } from "./http.js";

const sessionSeconds = 7 * 24 * 60 * 60;

function cookieName(request) {
  return new URL(request.url).protocol === "https:" ? "__Host-pramuka_session" : "pramuka_session";
}

function makeCookie(request, token, seconds) {
  const name = cookieName(request);
  return `${name}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${seconds}${name.startsWith("__Host-") ? "; Secure" : ""}`;
}

function readToken(request) {
  const prefix = `${cookieName(request)}=`;
  const value = request.headers.get("Cookie")?.split(/;\s*/).find((entry) => entry.startsWith(prefix))?.slice(prefix.length);
  return value && /^[0-9a-f]{64}$/.test(value) ? value : null;
}

export async function sha256(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function sessionTokenHash(request) {
  const token = readToken(request);
  return token ? sha256(token) : null;
}

export async function getSession(request, env) {
  const tokenHash = await sessionTokenHash(request);
  if (!tokenHash) return null;
  return env.DB.prepare(`
    SELECT u.id, u.role, u.username, u.name, u.golongan, u.gudep, u.bio, u.created_at
    FROM sessions AS s JOIN users AS u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `).bind(tokenHash, Math.floor(Date.now() / 1000)).first();
}

export async function requireSession(request, env) {
  const user = await getSession(request, env);
  if (!user) fail(401, "Silakan masuk terlebih dahulu.");
  return user;
}

export async function issueSession(db, userId, request, passwordHash, googleSubject) {
  const token = [...crypto.getRandomValues(new Uint8Array(32))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const now = Math.floor(Date.now() / 1000);
  const previousHash = await sessionTokenHash(request);
  const statements = [db.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(now)];
  if (previousHash) statements.push(db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(previousHash));
  const googleCheck = googleSubject === undefined ? "" : " AND google_subject = ?";
  statements.push(db.prepare(`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    SELECT ?, id, ? FROM users WHERE id = ? AND password_hash = ?${googleCheck}
  `).bind(await sha256(token), now + sessionSeconds, userId, passwordHash, ...(googleSubject === undefined ? [] : [googleSubject])));
  const results = await db.batch(statements);
  return results.at(-1).meta.changes ? makeCookie(request, token, sessionSeconds) : null;
}

export async function revokeSession(db, request) {
  const tokenHash = await sessionTokenHash(request);
  if (tokenHash) await db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
  return makeCookie(request, "", 0);
}
