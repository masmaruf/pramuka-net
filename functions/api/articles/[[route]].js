import { body, endpoint, fail, json, requiredString } from "../../_shared/http.js";
import { requireSession } from "../../_shared/session.js";
import { categories, published, validPublicSlug } from "../../_shared/published.js";

const prefix = "kontribusi-";
const uuidPattern = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const idPattern = new RegExp(`^${prefix}${uuidPattern}$`);
const cursorPattern = new RegExp(`^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z)~(${prefix}${uuidPattern})$`);
const coverPattern = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
const MAX_COVER_BYTES = 512 * 1024;
const MAX_ARTICLE_BODY = 850 * 1024;
const PAGE_SIZE = 40;
const articleKinds = { materi: true, berita: true, artikel: true, "bacaan-ringan": true };
const WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const fields = `c.id, c.slug, c.permalink_slug, c.author_id, c.title, c.category_id, c.excerpt, c.tags,
  c.kind, c.status, c.editor_pick, c.version, c.word_count, c.created_at, c.published_at,
  c.cover_data IS NOT NULL AS has_cover, c.decision_reason, u.name AS author_name, u.username AS author_username`;
const from = "FROM contributions c JOIN users u ON u.id = c.author_id";
const publicWhere = published;

function serialize(row, { detail = false, publicRead = false } = {}) {
  const [name, slug] = categories.get(row.category_id);
  return {
    id: row.id,
    slug: row.slug,
    permalinkSlug: row.permalink_slug ?? undefined,
    title: row.title,
    excerpt: row.excerpt,
    content: detail ? row.content : "",
    thumbnailUrl: row.has_cover ? (
      !publicRead && detail ? row.cover_data :
      row.status === "diterima" ? `/api/articles/${row.slug}/cover` : undefined
    ) : undefined,
    category: { id: row.category_id, name, slug },
    tags: JSON.parse(row.tags).map((name) => ({ id: name, name })),
    author: { id: publicRead ? row.author_username : row.author_id, name: row.author_name, username: row.author_username },
    status: row.status,
    isEditorPick: Boolean(row.editor_pick),
    views: 0,
    kind: row.kind,
    createdAt: row.created_at,
    publishedAt: row.published_at ?? undefined,
    wordCount: row.word_count,
    version: publicRead ? undefined : row.version,
    decisionReason: publicRead ? undefined : row.decision_reason ?? undefined,
  };
}

async function list(db, request, where, values, viewerId = null) {
  const search = new URL(request.url).searchParams;
  const channel = viewerId === null ? search.get("kanal") : null;
  const bacaan = channel === "bacaan";
  const column = bacaan ? "published_at" : "created_at";
  const brief = bacaan && search.get("ringkas") === "1";
  let limit = brief ? 3 : PAGE_SIZE;
  const requestedLimit = search.get("limit");
  if (bacaan && !brief && requestedLimit !== null) {
    if (!/^[1-9]\d?$/.test(requestedLimit) || Number(requestedLimit) > PAGE_SIZE) {
      fail(400, "Ukuran halaman Bacaan tidak valid.");
    }
    limit = Number(requestedLimit);
  }
  if (bacaan) where += " AND c.kind != 'materi'";
  if (channel === "materi") where += " AND c.kind = 'materi'";
  // Filter server-side (jenis/kategori/q): sebelumnya feed hanya memfilter
  // halaman yang sudah dimuat di client, jadi artikel di halaman berikut
  // tidak pernah ketemu lewat pencarian/tab.
  const kindParam = search.get("jenis");
  if (kindParam !== null) {
    if (!articleKinds[kindParam]) fail(400, "Jenis bacaan tidak valid.");
    where += " AND c.kind = ?";
    values.push(kindParam);
  }
  const topicSlug = search.get("kategori");
  if (topicSlug !== null) {
    const categoryId = [...categories].find(([, [, slug]]) => slug === topicSlug)?.[0];
    if (!categoryId) fail(400, "Topik bacaan tidak valid.");
    where += " AND c.category_id = ?";
    values.push(categoryId);
  }
  // Pilihan Redaksi: hanya tulisan terbit yang ditandai moderator (editor_pick dibatasi CHECK tabel).
  if (search.get("pilihan") === "1") where += " AND c.editor_pick = 1";
  const rawQuery = search.get("q");
  if (rawQuery !== null) {
    const query = rawQuery.slice(0, 100).trim().replace(/\s+/g, " ");
    const tokens = query.split(" ").filter(Boolean).slice(0, 10);
    // instr, bukan LIKE: D1 menolak pola LIKE di atas 50 byte (galat 500).
    // lower() SQLite hanya melipat huruf ASCII, sama seperti LIKE.
    for (const token of tokens) {
      where += " AND (instr(lower(c.title), lower(?)) OR instr(lower(c.excerpt), lower(?)) OR instr(lower(c.content), lower(?)) OR instr(lower(c.tags), lower(?)))";
      values.push(token, token, token, token);
    }
  }
  const cursor = search.get("cursor");
  let after = "";
  if (cursor !== null) {
    const match = cursor.length <= 72 && cursorPattern.exec(cursor);
    if (!match || !Number.isFinite(Date.parse(match[1]))) fail(400, "Halaman artikel tidak valid.");
    after = `AND (c.${column}, c.id) < (?, ?)`;
    values.push(match[1], match[2]);
  }
  const { results } = await db.prepare(`SELECT ${fields} ${from}
    WHERE c.deleted_at IS NULL AND (${where}) ${after}
    ORDER BY c.${column} DESC, c.id DESC LIMIT ?`).bind(...values, brief ? limit : limit + 1).all();
  const page = results.slice(0, limit);
  const last = page.at(-1);
  return json({
    articles: page.map((row) => serialize(row, { publicRead: viewerId === null })),
    viewerId: viewerId ?? undefined,
    nextCursor: results.length > limit ? `${last[column]}~${last.id}` : null,
  });
}

async function detail(db, where, values) {
  const row = await db.prepare(`SELECT ${fields}, c.content, c.cover_data ${from}
    WHERE c.deleted_at IS NULL AND (${where})`).bind(...values).first();
  if (!row) fail(404, "Artikel tidak ditemukan.");
  return json({ article: serialize(row, { detail: true }) });
}

async function publicDetail(db, slug, summary) {
  const row = await db.prepare(`SELECT ${fields} ${summary ? "" : ", c.content"} ${from}
    WHERE ${publicWhere} AND (c.slug = ? OR c.permalink_slug = ?)
    ORDER BY (c.permalink_slug = ?) DESC LIMIT 1`).bind(slug, slug, slug).first();
  if (!row) fail(404, "Artikel tidak ditemukan.");
  return json({ article: serialize(row, { detail: !summary, publicRead: true }) });
}

function validCover(value) {
  if (value === null || value === undefined) return null;
  if (typeof value !== "string" || value.length > 32 + 4 * Math.ceil(MAX_COVER_BYTES / 3)) {
    fail(400, "Ukuran gambar maksimal 512 KB.");
  }
  const match = coverPattern.exec(value);
  if (!match || match[2].length % 4 !== 0) fail(400, "Gunakan gambar JPG, PNG, atau WebP.");
  const [, type, encoded] = match;
  let raw;
  try {
    raw = atob(encoded);
  } catch {
    fail(400, "Data gambar tidak valid.");
  }
  if (raw.length > MAX_COVER_BYTES) fail(400, "Ukuran gambar maksimal 512 KB.");
  const png = type === "image/png" && raw.startsWith("\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR");
  const jpeg = type === "image/jpeg" && raw.startsWith("\xff\xd8\xff");
  const webp = type === "image/webp" && raw.startsWith("RIFF") && raw.slice(8, 15) === "WEBPVP8" &&
    [" ", "L", "X"].includes(raw[15]);
  if (!png && !jpeg && !webp) fail(400, "Jenis gambar tidak cocok dengan isi file.");
  return value;
}

// Sampul hanya dilayani untuk artikel terbit. `no-cache` membuat browser selalu memvalidasi
// ke server: artikel yang ditarik langsung 404, sedangkan sampul yang tidak berubah dijawab
// 304 tanpa membaca atau mengirim ulang gambar. ETag memakai `version`, yang naik pada setiap edit.
const coverHeaders = {
  "Cache-Control": "public, no-cache",
  "Content-Security-Policy": "default-src 'none'; sandbox",
  "X-Content-Type-Options": "nosniff",
};

function coverMatches(request, etag) {
  return (request.headers.get("If-None-Match") ?? "").split(",").some((tag) => {
    const value = tag.trim().replace(/^W\//, "");
    return value === "*" || value === etag;
  });
}

// `?u=kartu` meminta thumbnail 640 px untuk kartu; bila belum ada dipakai gambar penuh.
async function getCover(db, request, slug) {
  const card = new URL(request.url).searchParams.get("u") === "kartu";
  const where = `(c.slug = ? OR c.permalink_slug = ?) AND ${publicWhere} AND c.cover_data IS NOT NULL`;
  const meta = await db.prepare(`SELECT c.id, c.version, c.thumb_data IS NOT NULL AS has_thumb FROM contributions c WHERE ${where}`).bind(slug, slug).first();
  if (!meta) fail(404, "Gambar tidak ditemukan.");
  const thumb = card && Boolean(meta.has_thumb);
  const etag = `"${meta.id}.${meta.version}${card ? (thumb ? ".k" : ".f") : ""}"`;
  if (coverMatches(request, etag)) return new Response(null, { status: 304, headers: { ...coverHeaders, ETag: etag } });
  const column = thumb ? "thumb_data" : "cover_data";
  const row = await db.prepare(`SELECT c.${column} AS data FROM contributions c WHERE ${where}`).bind(slug, slug).first();
  if (!row) fail(404, "Gambar tidak ditemukan.");
  const match = coverPattern.exec(row.data ?? "");
  if (!match) fail(404, "Gambar tidak ditemukan.");
  const [, type, encoded] = match;
  return new Response(Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0)), {
    headers: { ...coverHeaders, "Content-Type": type, ETag: etag },
  });
}

function plainText(value, min, max, label, multiline = false) {
  const text = requiredString(value, min, max, label);
  if ((multiline ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(text)) {
    fail(400, `${label} berisi karakter yang tidak valid.`);
  }
  return multiline ? text.replace(/\r\n?/g, "\n") : text;
}

function articleInput(input) {
  const title = plainText(input.title, 1, 120, "Judul");
  if (!categories.has(input.categoryId)) fail(400, "Pilih kategori artikel yang valid.");
  const excerpt = plainText(input.excerpt, 1, 320, "Ringkasan", true);
  const content = plainText(input.content, 1, 20_000, "Isi artikel", true);
  const wordCount = content.split(/\s+/).length;
  if (wordCount < 50) fail(400, "Artikel minimal 50 kata.");
  if (typeof input.kind !== "string" || !Object.hasOwn(articleKinds, input.kind)) fail(400, "Jenis artikel tidak valid.");
  if (!Array.isArray(input.tags) || input.tags.length > 5) fail(400, "Gunakan maksimal 5 tag.");
  const tags = [...new Set(input.tags.map((tag) => plainText(tag, 1, 35, "Tag").toLowerCase()))];
  return [title, input.categoryId, excerpt, content, wordCount, validCover(input.thumbnailUrl), JSON.stringify(tags), input.kind];
}

function versionOf(input) {
  if (!Number.isSafeInteger(input.version) || input.version < 1) fail(400, "Versi artikel tidak valid.");
  return input.version;
}

async function submit(db, request, user) {
  const input = await body(request, MAX_ARTICLE_BODY);
  const values = articleInput(input);
  const uuid = crypto.randomUUID();
  const titleSlug = values[0].normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 48).replace(/-+$/, "");
  const id = `${prefix}${uuid}`;
  const slug = `${prefix}${titleSlug ? `${titleSlug}-` : ""}${uuid}`;
  const now = Date.now();
  // Single statement: concurrent writes cannot both claim the last slot.
  const result = await db.prepare(`INSERT INTO contributions
      (id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data, tags, kind, created_at)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    WHERE (SELECT COUNT(*) FROM contributions WHERE author_id = ? AND created_at >= ?) < 3`)
    .bind(id, slug, user.id, ...values, new Date(now).toISOString(), user.id, new Date(now - WINDOW_MS).toISOString()).run();
  if (!result.meta.changes) fail(429, "Maksimal 3 artikel baru dalam 7 hari.");
  return json({ id, slug }, 201);
}

function requireChange(result) {
  if (!result.meta.changes) fail(409, "Artikel sudah berubah. Muat ulang sebelum mencoba lagi.");
}

async function requireOwnChange(db, result, id, userId) {
  if (result.meta.changes) return;
  const own = await db.prepare("SELECT 1 FROM contributions WHERE id = ? AND author_id = ? AND deleted_at IS NULL")
    .bind(id, userId).first();
  if (!own) fail(404, "Artikel tidak ditemukan.");
  requireChange(result);
}

async function edit(db, request, user, id) {
  const input = await body(request, MAX_ARTICLE_BODY);
  const version = versionOf(input);
  const result = await db.prepare(`UPDATE contributions SET title = ?, category_id = ?, excerpt = ?, content = ?,
    word_count = ?, cover_data = ?, thumb_data = NULL, tags = ?, kind = ?, status = 'menunggu', decision_reason = NULL, version = version + 1
    WHERE id = ? AND author_id = ? AND version = ? AND deleted_at IS NULL AND status != 'diterima'`)
    .bind(...articleInput(input), id, user.id, version).run();
  await requireOwnChange(db, result, id, user.id);
  return json({ id });
}

async function remove(db, request, id, user) {
  const version = versionOf(await body(request));
  // Penulis hanya boleh menghapus kirimannya yang belum terbit; moderator
  // boleh menghapus artikel berstatus apa pun (hapus lunak + scrub isi).
  // editor_pick ikut direset: CHECK tabel melarang editor_pick = 1 bila
  // status bukan 'diterima' — tanpa ini, hapus artikel Editor Pick yang
  // sudah terbit gagal dengan 500 (CHECK constraint failed).
  const guard = user ? "AND author_id = ? AND status != 'diterima'" : "";
  const result = await db.prepare(`UPDATE contributions SET status = 'ditolak', version = version + 1,
    editor_pick = 0, deleted_at = ?, published_at = NULL, title = '', excerpt = '', content = '', tags = '[]', cover_data = NULL, thumb_data = NULL, decision_reason = NULL
    WHERE id = ? AND version = ? AND deleted_at IS NULL ${guard}`)
    .bind(new Date().toISOString(), id, version, ...(user ? [user.id] : [])).run();
  if (user) await requireOwnChange(db, result, id, user.id);
  else requireChange(result);
  return json({ id });
}

async function moderate(db, request, id) {
  const input = await body(request, MAX_ARTICLE_BODY);
  const version = versionOf(input);
  // Edit isi oleh moderator: satu permintaan satu tindakan; status dan
  // published_at tidak berubah (perbaikan admin tidak menurunkan artikel
  // terbit ke antrean, berbeda dengan edit penulis yang kembali menunggu).
  if (input.title !== undefined || input.content !== undefined) {
    if (input.status !== undefined || input.isEditorPick !== undefined) {
      fail(400, "Satu permintaan hanya untuk satu tindakan.");
    }
    requireChange(await db.prepare(`UPDATE contributions SET title = ?, category_id = ?, excerpt = ?,
      content = ?, word_count = ?, cover_data = ?, thumb_data = NULL, tags = ?, kind = ?, version = version + 1
      WHERE id = ? AND version = ? AND deleted_at IS NULL`)
      .bind(...articleInput(input), id, version).run());
  } else if (typeof input.isEditorPick === "boolean" && input.status === undefined) {
    requireChange(await db.prepare(`UPDATE contributions SET editor_pick = ?, version = version + 1
      WHERE id = ? AND version = ? AND deleted_at IS NULL AND status = 'diterima'`)
      .bind(Number(input.isEditorPick), id, version).run());
  } else if (input.isEditorPick === undefined &&
      (input.status === "diterima" || input.status === "ditolak" || input.status === "menunggu")) {
    const accepted = input.status === "diterima";
    if (accepted && input.editorialChecked !== true) fail(400, "Konfirmasi pemeriksaan data pribadi, sumber, dan izin media.");
    const reason = accepted ? null : plainText(input.reason, 10, 400, "Alasan keputusan", true);
    const unpublishing = input.status === "menunggu";
    const fromStates = accepted ? "status IN ('menunggu', 'ditolak')"
      : unpublishing ? "status = 'diterima'"
      : "status IN ('menunggu', 'diterima')";
    requireChange(await db.prepare(`UPDATE contributions SET status = ?, version = version + 1, editor_pick = 0, published_at = ?, decision_reason = ?,
      permalink_slug = CASE WHEN ? AND kind != 'materi' AND permalink_slug IS NULL
        THEN substr(slug, length('kontribusi-') + 1) ELSE permalink_slug END
      WHERE id = ? AND version = ? AND deleted_at IS NULL AND ${fromStates}`)
      .bind(input.status, accepted ? new Date().toISOString() : null, reason, Number(accepted), id, version).run());
  } else {
    fail(400, "Keputusan moderasi tidak valid.");
  }
  return json({ id });
}

export const onRequest = endpoint(async ({ env, request, params }) => {
  const parts = typeof params.route === "string" ? [params.route] : (params.route ?? []);
  const [path, segment] = parts;
  const isGet = request.method === "GET";
  const db = env.DB;

  if (parts.length === 0) {
    if (isGet) return list(db, request, publicWhere, []);
    if (request.method === "POST") return submit(db, request, await requireSession(request, env));
    fail(405, "Metode tidak diizinkan.");
  }

  if (path === "kategori" && parts.length === 1) {
    if (!isGet) fail(405, "Metode tidak diizinkan.");
    const { results } = await db.prepare(`SELECT c.category_id AS id, COUNT(*) AS total
      FROM contributions c WHERE ${publicWhere} AND c.kind != 'materi' GROUP BY c.category_id`).all();
    const counts = {};
    for (const { id, total } of results) {
      const slug = categories.get(id)?.[1];
      if (slug) counts[slug] = total;
    }
    return json({ counts });
  }

  if ((path === "mine" || path === "moderation") && parts.length <= 2) {
    const user = await requireSession(request, env);
    const mine = path === "mine";
    if (!mine && user.role !== "admin" && user.role !== "moderator") fail(403, "Akses moderator diperlukan.");
    if (parts.length === 1) {
      if (!isGet) fail(405, "Metode tidak diizinkan.");
      return mine ? list(db, request, "c.author_id = ?", [user.id], user.id) : list(db, request, "1", [], user.id);
    }
    if (!idPattern.test(segment)) fail(404, "Artikel tidak ditemukan.");
    if (isGet) return mine
      ? detail(db, "c.id = ? AND c.author_id = ?", [segment, user.id])
      : detail(db, "c.id = ?", [segment]);
    if (request.method === "DELETE") return remove(db, request, segment, mine ? user : null);
    if (mine && request.method === "PUT") return edit(db, request, user, segment);
    if (!mine && request.method === "PATCH") return moderate(db, request, segment);
    fail(405, "Metode tidak diizinkan.");
  }

  if (validPublicSlug(path) && (parts.length === 1 || (parts.length === 2 && segment === "cover"))) {
    if (!isGet) fail(405, "Metode tidak diizinkan.");
    return parts.length === 1
      ? publicDetail(db, path, new URL(request.url).searchParams.get("ringkas") === "1")
      : getCover(db, request, path);
  }

  fail(404, "Artikel tidak ditemukan.");
});
