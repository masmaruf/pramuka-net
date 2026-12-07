import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { googleRoute } from "../functions/_shared/google-flow.js";
import { sha256 } from "../functions/_shared/session.js";

const origin = "https://www.pramuka.net";
const config = { GOOGLE_CLIENT_ID: "client-id.apps.googleusercontent.com", GOOGLE_CLIENT_SECRET: "secret" };
// Dengan scope openid saja Google hanya mengembalikan `sub`; extra field di bawah memastikan email dan nama tidak pernah disimpan.
const profiles = {
  "code-g1": { sub: "g-1", email: "a@example.org", name: "Akun Satu" },
  "code-g2": { sub: "g-2" },
  "code-nosub": { email: "c@example.org" },
};

// Minimal D1 look-alike over node:sqlite so the real migrations and SQL run.
function d1(database) {
  const statement = (sql, params = []) => ({
    sql,
    params,
    bind: (...values) => statement(sql, values),
    first: async () => database.prepare(sql).get(...params) ?? null,
    all: async () => ({ results: database.prepare(sql).all(...params) }),
    run: async () => ({ meta: { changes: Number(database.prepare(sql).run(...params).changes) } }),
  });
  return {
    prepare: (sql) => statement(sql),
    batch: async (statements) => Promise.all(statements.map((item) => item.run())),
  };
}

async function setup() {
  const database = new DatabaseSync(":memory:");
  const migrations = new URL("../migrations/", import.meta.url);
  for (const name of (await readdir(migrations)).sort()) database.exec(await readFile(new URL(name, migrations), "utf8"));
  const db = d1(database);
  const addUser = (id, extra = "") => database.exec(`INSERT INTO users (id, username, name, password_salt, password_hash, recovery_code_hash, created_at${extra ? ", status" : ""})
    VALUES ('${id}', '${id}', 'Pengguna ${id}', '00', 'hash-${id}', '00', '2026-12-01T00:00:00.000Z'${extra ? `, '${extra}'` : ""})`);
  const login = async (id) => {
    const token = (await sha256(`token-${id}`));
    database.exec(`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ('${await sha256(token)}', '${id}', ${Math.floor(Date.now() / 1000) + 3600})`);
    return `__Host-pramuka_session=${token}`;
  };
  const grabCookie = (response, name) => response.headers.getSetCookie().find((cookie) => cookie.startsWith(`${name}=`))?.split(";")[0];
  return { database, db, addUser, login, grabCookie };
}

function call(db, path, { method = "GET", cookie, env = config, fetchImpl } = {}) {
  const request = new Request(`${origin}${path}`, { method, headers: cookie ? { Cookie: cookie } : {} });
  const rest = new URL(request.url).pathname.replace(/^\/api\/auth\/google\/?/, "").split("/").filter(Boolean);
  const limits = [];
  const incrementLimit = async (...args) => limits.push(args);
  const original = globalThis.fetch;
  if (fetchImpl !== false) {
    globalThis.fetch = async (url, init) => {
      const target = String(url);
      if (target.startsWith("https://oauth2.googleapis.com/token")) {
        const code = new URLSearchParams(init.body).get("code");
        return profiles[code] ? Response.json({ access_token: `access-${code}` }) : new Response("{}", { status: 400 });
      }
      if (target.startsWith("https://openidconnect.googleapis.com/v1/userinfo")) {
        const code = init.headers.Authorization.replace("Bearer access-", "");
        return Response.json(profiles[code]);
      }
      throw new Error(`unexpected fetch ${target}`);
    };
  }
  return googleRoute({ request, env: { DB: db, ...env }, db, rest, incrementLimit })
    .then((response) => ({ response, limits }))
    .finally(() => { globalThis.fetch = original; });
}

const stateCookie = (state, mode) => `__Host-pramuka_oauth_state=${state}.${mode}`;
const callbackPath = (code, state) => `/api/auth/google/callback?code=${code}&state=${state}`;

test("status reports availability from the secrets and linkage from the session", async () => {
  const { db, addUser, login, database } = await setup();
  addUser("anna");
  const cookie = await login("anna");
  assert.deepEqual(await (await call(db, "/api/auth/google/status", { env: {} })).response.json(), { available: false, linked: false });
  assert.deepEqual(await (await call(db, "/api/auth/google/status")).response.json(), { available: true, linked: false });
  database.exec("UPDATE users SET google_sub = 'g-1' WHERE id = 'anna'");
  assert.deepEqual(await (await call(db, "/api/auth/google/status", { cookie })).response.json(), { available: true, linked: true });
  assert.deepEqual(await (await call(db, "/api/auth/google/status")).response.json(), { available: true, linked: false });
});

test("start redirects to Google with a state cookie; link mode needs a session; no secrets means 503", async () => {
  const { db, addUser, login, grabCookie } = await setup();
  addUser("anna");
  const cookie = await login("anna");

  const missing = await call(db, "/api/auth/google", { env: {} });
  assert.equal(missing.response.status, 503);
  assert.equal(missing.limits.length, 0);

  const signIn = await call(db, "/api/auth/google");
  assert.equal(signIn.response.status, 302);
  const target = new URL(signIn.response.headers.get("Location"));
  assert.equal(target.origin + target.pathname, "https://accounts.google.com/o/oauth2/v2/auth");
  assert.equal(target.searchParams.get("client_id"), config.GOOGLE_CLIENT_ID);
  assert.equal(target.searchParams.get("scope"), "openid", "ask Google for the account id only");
  assert.equal(target.searchParams.get("redirect_uri"), `${origin}/api/auth/google/callback`);
  assert.match(grabCookie(signIn.response, "__Host-pramuka_oauth_state"), /^__Host-pramuka_oauth_state=[0-9a-f]{32}\.login$/);
  assert.equal(signIn.limits.length, 1);

  const anonymousLink = await call(db, "/api/auth/google?mode=link");
  assert.equal(anonymousLink.response.status, 401);
  assert.equal(anonymousLink.response.headers.get("Set-Cookie"), null);

  const link = await call(db, "/api/auth/google?mode=link", { cookie });
  assert.equal(link.response.status, 302);
  assert.match(grabCookie(link.response, "__Host-pramuka_oauth_state"), /\.link$/);
  assert.equal(new URL(link.response.headers.get("Location")).searchParams.get("state"), grabCookie(link.response, "__Host-pramuka_oauth_state").split("=")[1].split(".")[0]);
});

test("linking stores only the Google sub, is idempotent, and refuses conflicts", async () => {
  const { db, addUser, login, database } = await setup();
  addUser("anna");
  addUser("budi");
  const anna = await login("anna");
  const budi = await login("budi");
  const state = "a".repeat(32);

  const linked = await call(db, callbackPath("code-g1", state), { cookie: `${anna}; ${stateCookie(state, "link")}` });
  assert.equal(linked.response.status, 302);
  assert.equal(linked.response.headers.get("Location"), "/profil?google=tertaut");
  assert.deepEqual({ ...database.prepare("SELECT google_sub, email FROM users WHERE id = 'anna'").get() }, { google_sub: "g-1", email: null });

  // Same account, same Google account again: still fine.
  const again = await call(db, callbackPath("code-g1", state), { cookie: `${anna}; ${stateCookie(state, "link")}` });
  assert.equal(again.response.headers.get("Location"), "/profil?google=tertaut");

  // Another account cannot take over a linked Google account.
  const taken = await call(db, callbackPath("code-g1", state), { cookie: `${budi}; ${stateCookie(state, "link")}` });
  assert.equal(taken.response.status, 400);
  assert.match(await taken.response.text(), /sudah tertaut ke akun Pramuka\.net lain/);
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'budi'").get().google_sub, null);

  // An account with one Google account cannot silently swap to another.
  const swap = await call(db, callbackPath("code-g2", state), { cookie: `${anna}; ${stateCookie(state, "link")}` });
  assert.equal(swap.response.status, 400);
  assert.match(await swap.response.text(), /Lepas tautan lebih dulu/);
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'anna'").get().google_sub, "g-1");

  // Linking without a session fails and links nothing.
  const anonymous = await call(db, callbackPath("code-g2", state), { cookie: stateCookie(state, "link") });
  assert.equal(anonymous.response.status, 400);
  assert.equal(database.prepare("SELECT COUNT(*) AS total FROM users WHERE google_sub = 'g-2'").get().total, 0);
});

test("sign-in only works for linked, active accounts and never creates one", async () => {
  const { db, addUser, database, grabCookie } = await setup();
  addUser("anna");
  addUser("dina", "nonaktif");
  database.exec("UPDATE users SET google_sub = 'g-1' WHERE id = 'anna'; UPDATE users SET google_sub = 'g-2' WHERE id = 'dina'");
  const accountsBefore = database.prepare("SELECT COUNT(*) AS total FROM users").get().total;
  const state = "b".repeat(32);

  const ok = await call(db, callbackPath("code-g1", state), { cookie: stateCookie(state, "login") });
  assert.equal(ok.response.status, 302);
  assert.equal(ok.response.headers.get("Location"), "/profil");
  assert.match(grabCookie(ok.response, "__Host-pramuka_session"), /^__Host-pramuka_session=[0-9a-f]{64}$/);
  assert.equal(database.prepare("SELECT COUNT(*) AS total FROM sessions WHERE user_id = 'anna'").get().total, 1);
  assert.match(ok.response.headers.getSetCookie().find((cookie) => cookie.startsWith("__Host-pramuka_oauth_state=")), /Max-Age=0/);

  const unlinked = await call(db, callbackPath("code-nosub", state), { cookie: stateCookie(state, "login") });
  assert.equal(unlinked.response.status, 400);
  assert.match(await unlinked.response.text(), /tidak dapat dibaca/);

  database.exec("UPDATE users SET google_sub = NULL WHERE id = 'anna'");
  const notLinked = await call(db, callbackPath("code-g1", state), { cookie: stateCookie(state, "login") });
  assert.equal(notLinked.response.status, 400);
  assert.match(await notLinked.response.text(), /belum tertaut/);
  assert.equal(database.prepare("SELECT COUNT(*) AS total FROM users").get().total, accountsBefore, "OAuth must not create accounts");

  const disabled = await call(db, callbackPath("code-g2", state), { cookie: stateCookie(state, "login") });
  assert.equal(disabled.response.status, 400);
  assert.match(await disabled.response.text(), /dinonaktifkan/);
});

test("the login-mode cookie cannot be used to link, and a bad or missing state is rejected", async () => {
  const { db, addUser, login, database } = await setup();
  addUser("anna");
  const anna = await login("anna");
  const state = "c".repeat(32);

  const spoof = await call(db, callbackPath("code-g1", state), { cookie: `${anna}; ${stateCookie(state, "login")}` });
  assert.equal(spoof.response.status, 400);
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'anna'").get().google_sub, null);

  for (const [path, cookie] of [
    [callbackPath("code-g1", "d".repeat(32)), `${anna}; ${stateCookie(state, "link")}`],
    [callbackPath("code-g1", state), anna],
    [`/api/auth/google/callback?state=${state}`, `${anna}; ${stateCookie(state, "link")}`],
    [callbackPath("code-g1", ""), `${anna}; ${stateCookie(state, "link")}`],
  ]) {
    const result = await call(db, path, { cookie });
    assert.equal(result.response.status, 400, path);
    assert.match(await result.response.text(), /tidak valid atau sudah kedaluwarsa/);
  }
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'anna'").get().google_sub, null);
});

test("unlink needs a session and POST; unknown sub-routes and other methods are refused", async () => {
  const { db, addUser, login, database } = await setup();
  addUser("anna");
  database.exec("UPDATE users SET google_sub = 'g-1' WHERE id = 'anna'");
  const anna = await login("anna");

  await assert.rejects(call(db, "/api/auth/google/unlink", { method: "POST" }), { status: 401 });
  await assert.rejects(call(db, "/api/auth/google/unlink", { cookie: anna }), { status: 405 });
  await assert.rejects(call(db, "/api/auth/google/status", { method: "POST", cookie: anna }), { status: 405 });
  await assert.rejects(call(db, "/api/auth/google/bogus"), { status: 404 });
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'anna'").get().google_sub, "g-1");

  const done = await call(db, "/api/auth/google/unlink", { method: "POST", cookie: anna, env: {} });
  assert.deepEqual(await done.response.json(), { ok: true });
  assert.equal(database.prepare("SELECT google_sub FROM users WHERE id = 'anna'").get().google_sub, null);
});
