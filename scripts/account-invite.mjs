import { randomBytes, createHash } from "node:crypto";
import { spawnSync } from "node:child_process";

const [mode, rawUsername, extra] = process.argv.slice(2);
const username = rawUsername?.toLowerCase();
const scopes = {
  "--local": ["--local"],
  "--preview": ["--remote", "--env", "preview"],
  "--production": ["--remote"],
};
if (!Object.hasOwn(scopes, mode) || !username || !/^[a-z0-9_]{3,20}$/.test(username) || extra || !process.env.npm_execpath) {
  console.error("Pemakaian: npm run account:invite -- <--local|--preview|--production> <username>");
  process.exit(2);
}

const code = randomBytes(16).toString("hex");
const hash = createHash("sha256").update(code).digest("hex");
const sql = `INSERT INTO registration_invites (code_hash, username, expires_at) VALUES ('${hash}', '${username}', unixepoch() + 86400)`;
const result = spawnSync(process.execPath, [process.env.npm_execpath, "exec", "--yes", "--package=wrangler@4.103.0", "--",
  "wrangler", "d1", "execute", "DB", ...scopes[mode], "--command", sql], { stdio: "inherit" });
if (result.error || result.status !== 0) {
  if (result.error) console.error(result.error.message);
  process.exit(result.status ?? 1);
}
console.log(`Undangan sekali pakai untuk ${username} (${mode}, berlaku 24 jam): ${code}`);
