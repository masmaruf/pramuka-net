import { body, endpoint, fail, json } from "../../_shared/http.js";
import { requireSession } from "../../_shared/session.js";
import { accountStats } from "../../_shared/stats.js";

const roles = new Set(["member", "contributor", "moderator", "admin"]);
const statuses = new Set(["aktif", "nonaktif"]);
const pageLimit = 20;

const memberColumns = `id, username, name, role, status,
  COALESCE(golongan, kategori_lain) AS golongan, gudep, email,
  google_sub IS NOT NULL AS has_google, created_at`;

function serializeMember(row) {
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    role: row.role,
    status: row.status,
    golongan: row.golongan ?? undefined,
    gudep: row.gudep ?? undefined,
    email: row.email ?? undefined,
    hasGoogle: Boolean(row.has_google),
    joinDate: row.created_at.slice(0, 10),
  };
}

async function requireStaff(request, env) {
  const user = await requireSession(request, env);
  if (user.role !== "admin" && user.role !== "moderator") {
    fail(403, "Akses admin atau moderator diperlukan.");
  }
  return user;
}

function requireAdmin(user) {
  if (user.role !== "admin") fail(403, "Hanya admin yang dapat mengubah member.");
}

async function listMembers(db, request, staff) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
  const role = url.searchParams.get("role") ?? "";
  const status = url.searchParams.get("status") ?? "";
  const limit = Math.min(Math.max(Number.parseInt(url.searchParams.get("limit") ?? "", 10) || pageLimit, 1), 100);
  const offset = Math.max(Number.parseInt(url.searchParams.get("offset") ?? "", 10) || 0, 0);
  const conditions = [];
  const values = [];
  if (query) {
    // Pencarian nama/username/email; LIKE memakai parameter terikat.
    // LIKE di SQLite tidak punya karakter escape bawaan: tanpa ESCAPE '\',
    // \% dan \_ pada istilah pencarian tetap dibaca sebagai wildcard.
    conditions.push("(username COLLATE NOCASE LIKE ? ESCAPE '\\' OR name COLLATE NOCASE LIKE ? ESCAPE '\\' OR email COLLATE NOCASE LIKE ? ESCAPE '\\')");
    const term = `%${query.replaceAll(/[%_\\]/g, "\\$&")}%`;
    values.push(term, term, term);
  }
  if (role) {
    if (!roles.has(role)) fail(400, "Role tidak valid.");
    conditions.push("role = ?");
    values.push(role);
  }
  if (status) {
    if (!statuses.has(status)) fail(400, "Status tidak valid.");
    conditions.push("status = ?");
    values.push(status);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const [{ results }, total] = await Promise.all([
    db.prepare(`SELECT ${memberColumns} FROM users ${where} ORDER BY created_at DESC, username ASC LIMIT ? OFFSET ?`)
      .bind(...values, limit, offset).all(),
    db.prepare(`SELECT COUNT(*) AS total FROM users ${where}`).bind(...values).first(),
  ]);
  return json({
    members: results.map(serializeMember),
    total: total?.total ?? 0,
    limit,
    offset,
  });
}

async function getMember(db, id) {
  const row = await db.prepare(`SELECT ${memberColumns} FROM users WHERE id = ?`).bind(id).first();
  if (!row) fail(404, "Member tidak ditemukan.");
  const { points, articleCount, badges } = await accountStats(db, row.id);
  const counts = await db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM reading_progress WHERE user_id = ?) AS read_count,
      (SELECT COUNT(*) FROM contributions WHERE author_id = ? AND status = 'diterima') AS accepted_count,
      (SELECT COUNT(*) FROM contributions WHERE author_id = ? AND status = 'menunggu') AS pending_count
  `).bind(row.id, row.id, row.id).first();
  return json({
    member: {
      ...serializeMember(row),
      points,
      articleCount,
      badges,
      readCount: counts?.read_count ?? 0,
      acceptedCount: counts?.accepted_count ?? 0,
      pendingCount: counts?.pending_count ?? 0,
    },
  });
}

async function updateMember(db, request, staff, id) {
  requireAdmin(staff);
  const data = await body(request);
  const role = data.role === undefined ? undefined : data.role;
  const status = data.status === undefined ? undefined : data.status;
  if (role !== undefined && !roles.has(role)) fail(400, "Role tidak valid.");
  if (status !== undefined && !statuses.has(status)) fail(400, "Status tidak valid.");
  if (role === undefined && status === undefined) fail(400, "Tidak ada perubahan member.");
  const target = await db.prepare("SELECT id, role, status FROM users WHERE id = ?").bind(id).first();
  if (!target) fail(404, "Member tidak ditemukan.");
  if (target.id === staff.id) {
    fail(400, "Admin tidak dapat mengubah role atau status akunnya sendiri.");
  }
  const sets = [];
  const values = [];
  if (role !== undefined && role !== target.role) {
    sets.push("role = ?");
    values.push(role);
  }
  if (status !== undefined && status !== target.status) {
    sets.push("status = ?");
    values.push(status);
  }
  if (!sets.length) return json({ member: serializeMember(await db.prepare(`SELECT ${memberColumns} FROM users WHERE id = ?`).bind(id).first()) });
  const updated = await db.prepare(
    `UPDATE users SET ${sets.join(", ")} WHERE id = ? RETURNING ${memberColumns}`,
  ).bind(...values, id).first();
  if (!updated) fail(404, "Member tidak ditemukan.");
  if (status === "nonaktif") {
    // Cabut semua sesi agar akun yang dinonaktifkan langsung keluar.
    await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id).run();
  }
  return json({ member: serializeMember(updated) });
}

export const onRequest = endpoint(async ({ request, env, params }) => {
  const db = env.DB;
  const staff = await requireStaff(request, env);
  const segments = typeof params.route === "string" ? [params.route] : (params.route ?? []);
  if (segments.length === 0) {
    if (request.method !== "GET") fail(405, "Metode tidak diizinkan.");
    return listMembers(db, request, staff);
  }
  if (segments.length !== 1) fail(404, "Rute member tidak ditemukan.");
  const [id] = segments;
  if (request.method === "GET") return getMember(db, id);
  if (request.method === "PATCH") return updateMember(db, request, staff, id);
  fail(405, "Metode tidak diizinkan.");
});
