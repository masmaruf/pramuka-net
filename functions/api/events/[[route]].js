import { body, endpoint, fail, json, requiredString } from "../../_shared/http.js";
import { requireSession } from "../../_shared/session.js";

// API Event komunitas (Media Partner). Pola mengikuti functions/api/articles:
// poster disimpan sebagai data URL (maks. 512 KB), kiriman masuk antrean
// moderasi, daftar publik hanya menampilkan event yang diterima.
const prefix = "event-";
const uuidPattern = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const idPattern = new RegExp(`^${prefix}${uuidPattern}$`);
const slugPattern = new RegExp(`^${prefix}(?:[a-z0-9-]{1,48}-)?${uuidPattern}$`);
const posterPattern = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
const urlPattern = /^https?:\/\/\S{1,200}$/;
const MAX_POSTER_BYTES = 512 * 1024;
const MAX_EVENT_BODY = 850 * 1024;
const PAGE_SIZE = 40;
const MODERATION_LIMIT = 100;
const WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const fields = `e.id, e.slug, e.author_id, e.title, e.organizer, e.event_date, e.event_time,
  e.location, e.description, e.contact_name, e.contact_value, e.social_links, e.status,
  e.version, e.created_at, e.published_at,
  e.poster_data IS NOT NULL AS has_poster, u.name AS author_name, u.username AS author_username`;
const from = "FROM events e JOIN users u ON u.id = e.author_id";
const publicWhere = "e.status = 'diterima'";

function serialize(row, { detail = false, publicRead = false } = {}) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    organizer: row.organizer,
    eventDate: row.event_date,
    eventTime: row.event_time ?? undefined,
    location: row.location,
    description: row.description,
    posterUrl: row.has_poster ? (
      !publicRead && detail ? row.poster_data :
      row.status === "diterima" ? `/api/events/${row.slug}/poster` : undefined
    ) : undefined,
    contact: { name: row.contact_name, value: row.contact_value },
    socialLinks: JSON.parse(row.social_links),
    author: { id: publicRead ? row.author_username : row.author_id, name: row.author_name, username: row.author_username },
    status: row.status,
    createdAt: row.created_at,
    publishedAt: row.published_at ?? undefined,
    version: publicRead ? undefined : row.version,
  };
}

async function list(db, where, values, viewerId = null) {
  const { results } = await db.prepare(`SELECT ${fields} ${from}
    WHERE e.deleted_at IS NULL AND (${where})
    ORDER BY e.event_date ASC, e.id ASC LIMIT ?`).bind(...values, PAGE_SIZE).all();
  return json({
    events: results.map((row) => serialize(row, { publicRead: viewerId === null })),
    viewerId: viewerId ?? undefined,
    nextCursor: null,
  });
}

async function listModeration(db, user) {
  const { results } = await db.prepare(`SELECT ${fields} ${from}
    WHERE e.deleted_at IS NULL
    ORDER BY e.created_at DESC, e.id DESC LIMIT ?`).bind(MODERATION_LIMIT).all();
  return json({ events: results.map((row) => serialize(row)), viewerId: user.id, nextCursor: null });
}

async function detail(db, where, values, publicRead = false) {
  const includePoster = publicRead ? "" : ", e.poster_data";
  const row = await db.prepare(`SELECT ${fields} ${includePoster} ${from}
    WHERE e.deleted_at IS NULL AND (${where})`).bind(...values).first();
  if (!row) fail(404, "Event tidak ditemukan.");
  return json({ event: serialize(row, { detail: true, publicRead }) });
}

function validPoster(value) {
  if (value === null || value === undefined) return null;
  if (typeof value !== "string" || value.length > 32 + 4 * Math.ceil(MAX_POSTER_BYTES / 3)) {
    fail(400, "Ukuran poster maksimal 512 KB.");
  }
  const match = posterPattern.exec(value);
  if (!match || match[2].length % 4 !== 0) fail(400, "Gunakan poster JPG, PNG, atau WebP.");
  const [, type, encoded] = match;
  let raw;
  try {
    raw = atob(encoded);
  } catch {
    fail(400, "Data poster tidak valid.");
  }
  if (raw.length > MAX_POSTER_BYTES) fail(400, "Ukuran poster maksimal 512 KB.");
  const png = type === "image/png" && raw.startsWith("\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR");
  const jpeg = type === "image/jpeg" && raw.startsWith("\xff\xd8\xff");
  const webp = type === "image/webp" && raw.startsWith("RIFF") && raw.slice(8, 15) === "WEBPVP8" &&
    [" ", "L", "X"].includes(raw[15]);
  if (!png && !jpeg && !webp) fail(400, "Jenis poster tidak cocok dengan isi file.");
  return value;
}

async function getPoster(db, slug) {
  const row = await db.prepare(`SELECT poster_data FROM events e
    WHERE e.slug = ? AND e.deleted_at IS NULL AND ${publicWhere} AND e.poster_data IS NOT NULL`).bind(slug).first();
  if (!row) fail(404, "Poster tidak ditemukan.");
  const match = posterPattern.exec(row.poster_data);
  if (!match) fail(404, "Poster tidak ditemukan.");
  const [, type, encoded] = match;
  return new Response(Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0)), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function plainText(value, min, max, label, multiline = false) {
  const text = requiredString(value, min, max, label);
  if ((multiline ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(text)) {
    fail(400, `${label} berisi karakter yang tidak valid.`);
  }
  return multiline ? text.replace(/\r\n?/g, "\n") : text;
}

function validDate(value) {
  if (typeof value !== "string" || !datePattern.test(value)) fail(400, "Tanggal event tidak valid.");
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    fail(400, "Tanggal event tidak valid.");
  }
  return value;
}

function validTime(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || !timePattern.test(value)) fail(400, "Jam event tidak valid.");
  return value;
}

function validSocialLinks(value) {
  if (!Array.isArray(value) || value.length > 5) fail(400, "Gunakan maksimal 5 tautan media sosial.");
  return value.map((link) => {
    if (!link || typeof link !== "object") fail(400, "Tautan media sosial tidak valid.");
    const label = plainText(link.label, 1, 40, "Nama media sosial");
    const url = typeof link.url === "string" ? link.url.trim() : "";
    if (!urlPattern.test(url)) fail(400, "Tautan media sosial harus diawali http:// atau https://.");
    return { label, url };
  });
}

function eventInput(input) {
  const title = plainText(input.title, 1, 120, "Nama event");
  const organizer = plainText(input.organizer, 1, 120, "Penyelenggara");
  const eventDate = validDate(input.eventDate);
  const eventTime = validTime(input.eventTime);
  const location = plainText(input.location, 1, 200, "Lokasi");
  const description = plainText(input.description, 1, 2000, "Deskripsi", true);
  const contactName = plainText(input.contactName, 1, 80, "Nama kontak");
  const contactValue = plainText(input.contactValue, 1, 120, "Kontak (WA/email)");
  const socialLinks = validSocialLinks(input.socialLinks);
  return [title, organizer, eventDate, eventTime, location, description,
    validPoster(input.posterUrl), contactName, contactValue, JSON.stringify(socialLinks)];
}

function versionOf(input) {
  if (!Number.isSafeInteger(input.version) || input.version < 1) fail(400, "Versi event tidak valid.");
  return input.version;
}

async function submit(db, request, user) {
  const input = await body(request, MAX_EVENT_BODY);
  const values = eventInput(input);
  const uuid = crypto.randomUUID();
  const titleSlug = values[0].normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 48).replace(/-+$/, "");
  const id = `${prefix}${uuid}`;
  const slug = `${prefix}${titleSlug ? `${titleSlug}-` : ""}${uuid}`;
  const now = Date.now();
  // Single statement: concurrent writes cannot both claim the last slot.
  const result = await db.prepare(`INSERT INTO events
      (id, slug, author_id, title, organizer, event_date, event_time, location, description,
       poster_data, contact_name, contact_value, social_links, created_at)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    WHERE (SELECT COUNT(*) FROM events WHERE author_id = ? AND created_at >= ?) < 3`)
    .bind(id, slug, user.id, ...values, new Date(now).toISOString(), user.id, new Date(now - WINDOW_MS).toISOString()).run();
  if (!result.meta.changes) fail(429, "Maksimal 3 event baru dalam 7 hari.");
  return json({ id, slug }, 201);
}

function requireChange(result) {
  if (!result.meta.changes) fail(409, "Event sudah berubah. Muat ulang sebelum mencoba lagi.");
}

async function remove(db, request, id) {
  const version = versionOf(await body(request));
  // Moderator: hapus lunak + scrub isi.
  const result = await db.prepare(`UPDATE events SET status = 'ditolak', version = version + 1,
    deleted_at = ?, published_at = NULL, title = '', organizer = '', location = '', description = '',
    poster_data = NULL, contact_name = '', contact_value = '', social_links = '[]'
    WHERE id = ? AND version = ? AND deleted_at IS NULL`)
    .bind(new Date().toISOString(), id, version).run();
  requireChange(result);
  return json({ id });
}

async function moderate(db, request, id) {
  const input = await body(request);
  const version = versionOf(input);
  if (input.status !== "diterima" && input.status !== "ditolak" && input.status !== "menunggu") {
    fail(400, "Keputusan moderasi tidak valid.");
  }
  const accepted = input.status === "diterima";
  const unpublishing = input.status === "menunggu";
  const fromStates = accepted ? "status IN ('menunggu', 'ditolak')"
    : unpublishing ? "status = 'diterima'"
    : "status IN ('menunggu', 'diterima')";
  requireChange(await db.prepare(`UPDATE events SET status = ?, version = version + 1, published_at = ?
    WHERE id = ? AND version = ? AND deleted_at IS NULL AND ${fromStates}`)
    .bind(input.status, accepted ? new Date().toISOString() : null, id, version).run());
  return json({ id });
}

export const onRequest = endpoint(async ({ env, request, params }) => {
  const parts = typeof params.route === "string" ? [params.route] : (params.route ?? []);
  const [path, segment] = parts;
  const isGet = request.method === "GET";
  const db = env.DB;

  if (parts.length === 0) {
    if (isGet) return list(db, publicWhere, []);
    if (request.method === "POST") return submit(db, request, await requireSession(request, env));
    fail(405, "Metode tidak diizinkan.");
  }

  if (path === "moderation" && parts.length <= 2) {
    const user = await requireSession(request, env);
    if (user.role !== "admin" && user.role !== "moderator") fail(403, "Akses moderator diperlukan.");
    if (parts.length === 1) {
      if (!isGet) fail(405, "Metode tidak diizinkan.");
      return listModeration(db, user);
    }
    if (!idPattern.test(segment)) fail(404, "Event tidak ditemukan.");
    if (isGet) return detail(db, "e.id = ?", [segment]);
    if (request.method === "DELETE") return remove(db, request, segment);
    if (request.method === "PATCH") return moderate(db, request, segment);
    fail(405, "Metode tidak diizinkan.");
  }

  if (slugPattern.test(path) && (parts.length === 1 || (parts.length === 2 && segment === "poster"))) {
    if (!isGet) fail(405, "Metode tidak diizinkan.");
    return parts.length === 1 ? detail(db, `e.slug = ? AND ${publicWhere}`, [path], true) : getPoster(db, path);
  }

  fail(404, "Event tidak ditemukan.");
});
