import { body, endpoint, fail, json, requiredString } from "../../_shared/http.js";
import { getSession, requireSession } from "../../_shared/session.js";
import { affiliateImageHref } from "../../_shared/affiliate.js";

// Produk afiliasi Shopee: input manual, hanya admin yang menulis.
// GET  /api/affiliate           daftar semua (admin)
// POST /api/affiliate           tambah (admin)
// PATCH /api/affiliate/<id>     ubah sebagian (admin)
// DELETE /api/affiliate/<id>    hapus (admin)
// GET  /api/affiliate/public    produk aktif untuk halaman rekomendasi
// GET  /api/affiliate/<id>/image gambar tersimpan (publik bila aktif)

const categories = new Set(["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"]);
// Domain Shopee per negara, termasuk subdomain seperti s.shopee.co.id. Pola sebelumnya
// (/(^|\.)shopee\.[a-z]+(\.[a-z]+)?$/) juga menerima domain pihak lain seperti shopee.contoh.com.
const shopeeHost = /^(?:[a-z0-9-]+\.)*shopee\.(?:co\.id|com|sg|com\.my|ph|vn|co\.th|tw|com\.br|cl|com\.co|com\.mx)$/;
const imagePattern = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
const MAX_IMAGE_BYTES = 512 * 1024;
const MAX_BODY = 850 * 1024;
const columns = `id, name, image_url, image_data IS NOT NULL AS has_image,
  price_idr, price_checked_at, affiliate_url, category_id,
  is_active, show_on_all_articles, sort_order, created_at, updated_at`;

async function requireAdmin(request, env) {
  const user = await requireSession(request, env);
  if (user.role !== "admin") fail(403, "Hanya admin yang dapat mengelola produk afiliasi.");
  return user;
}

function serialize(row) {
  return {
    id: row.id,
    name: row.name,
    imageUrl: affiliateImageHref(row),
    hasImage: Boolean(row.has_image),
    externalImageUrl: row.image_url ?? null,
    priceIdr: row.price_idr ?? null,
    priceCheckedAt: row.price_checked_at ?? null,
    affiliateUrl: row.affiliate_url,
    categoryId: row.category_id,
    isActive: Boolean(row.is_active),
    showOnAllArticles: Boolean(row.show_on_all_articles),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function validImage(value) {
  if (value === null || value === undefined) return null;
  if (typeof value !== "string" || value.length > 32 + 4 * Math.ceil(MAX_IMAGE_BYTES / 3)) {
    fail(400, "Ukuran gambar maksimal 512 KB.");
  }
  const match = imagePattern.exec(value);
  if (!match || match[2].length % 4 !== 0) fail(400, "Gunakan gambar JPG, PNG, atau WebP.");
  const [, type, encoded] = match;
  let raw;
  try {
    raw = atob(encoded);
  } catch {
    fail(400, "Data gambar tidak valid.");
  }
  if (raw.length > MAX_IMAGE_BYTES) fail(400, "Ukuran gambar maksimal 512 KB.");
  const png = type === "image/png" && raw.startsWith("\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR");
  const jpeg = type === "image/jpeg" && raw.startsWith("\xff\xd8\xff");
  const webp = type === "image/webp" && raw.startsWith("RIFF") && raw.slice(8, 15) === "WEBPVP8" &&
    [" ", "L", "X"].includes(raw[15]);
  if (!png && !jpeg && !webp) fail(400, "Jenis gambar tidak cocok dengan isi file.");
  return value;
}

function validHttpsUrl(value, label, shopeeOnly = false) {
  const text = requiredString(value, 1, 2000, label);
  let url;
  try {
    url = new URL(text);
  } catch {
    fail(400, `${label} tidak valid.`);
  }
  if (url.protocol !== "https:") fail(400, `${label} harus memakai https.`);
  if (shopeeOnly && !shopeeHost.test(url.hostname) && url.hostname !== "shope.ee") {
    fail(400, "Tautan afiliasi harus tautan Shopee.");
  }
  return url.href;
}

// Mengembalikan pasangan [kolom, nilai] untuk field yang dikirim.
function productFields(input, { partial }) {
  const fields = [];
  const has = (key) => Object.hasOwn(input, key);
  if (!partial || has("name")) {
    fields.push(["name", requiredString(input.name, 1, 160, "Nama produk")]);
  }
  if (has("imageData")) fields.push(["image_data", validImage(input.imageData)]);
  if (has("imageUrl")) {
    fields.push(["image_url", input.imageUrl === null || input.imageUrl === ""
      ? null : validHttpsUrl(input.imageUrl, "URL gambar")]);
  }
  if (has("priceIdr")) {
    const price = input.priceIdr;
    if (price !== null && (!Number.isSafeInteger(price) || price < 0 || price > 1_000_000_000_000)) {
      fail(400, "Harga harus bilangan bulat rupiah.");
    }
    fields.push(["price_idr", price]);
  }
  if (has("priceCheckedAt")) {
    const date = input.priceCheckedAt;
    if (date !== null && (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))) {
      fail(400, "Tanggal harga dicek tidak valid.");
    }
    fields.push(["price_checked_at", date]);
  }
  if (!partial || has("affiliateUrl")) {
    fields.push(["affiliate_url", validHttpsUrl(input.affiliateUrl, "Tautan afiliasi", true)]);
  }
  if (!partial || has("categoryId")) {
    if (!categories.has(input.categoryId)) fail(400, "Pilih kategori yang valid.");
    fields.push(["category_id", input.categoryId]);
  }
  if (has("isActive")) {
    if (typeof input.isActive !== "boolean") fail(400, "Status aktif tidak valid.");
    fields.push(["is_active", input.isActive ? 1 : 0]);
  }
  if (has("showOnAllArticles")) {
    if (typeof input.showOnAllArticles !== "boolean") fail(400, "Pengaturan semua artikel tidak valid.");
    fields.push(["show_on_all_articles", input.showOnAllArticles ? 1 : 0]);
  }
  if (has("sortOrder")) {
    if (!Number.isSafeInteger(input.sortOrder) || Math.abs(input.sortOrder) > 100000) {
      fail(400, "Urutan tampil tidak valid.");
    }
    fields.push(["sort_order", input.sortOrder]);
  }
  return fields;
}

async function listAll(db) {
  const { results } = await db.prepare(
    `SELECT ${columns} FROM affiliate_products ORDER BY category_id ASC, sort_order ASC, created_at DESC`,
  ).all();
  return json({ products: results.map(serialize) });
}

async function listPublic(db) {
  try {
    const { results } = await db.prepare(
      `SELECT ${columns} FROM affiliate_products WHERE is_active = 1
       ORDER BY category_id ASC, sort_order ASC, created_at DESC LIMIT 200`,
    ).all();
    return json({ products: results.map(serialize) });
  } catch {
    return json({ products: [] });
  }
}

async function create(db, request) {
  const input = await body(request, MAX_BODY);
  const fields = productFields(input, { partial: false });
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const names = ["id", ...fields.map(([name]) => name), "created_at", "updated_at"];
  const values = [id, ...fields.map(([, value]) => value), now, now];
  const row = await db.prepare(
    `INSERT INTO affiliate_products (${names.join(", ")})
     VALUES (${names.map(() => "?").join(", ")}) RETURNING ${columns}`,
  ).bind(...values).first();
  return json({ product: serialize(row) }, 201);
}

async function update(db, request, id) {
  const input = await body(request, MAX_BODY);
  const fields = productFields(input, { partial: true });
  if (!fields.length) fail(400, "Tidak ada perubahan produk.");
  const sets = [...fields.map(([name]) => `${name} = ?`), "updated_at = ?"];
  const values = [...fields.map(([, value]) => value), new Date().toISOString(), id];
  const row = await db.prepare(
    `UPDATE affiliate_products SET ${sets.join(", ")} WHERE id = ? RETURNING ${columns}`,
  ).bind(...values).first();
  if (!row) fail(404, "Produk tidak ditemukan.");
  return json({ product: serialize(row) });
}

async function remove(db, id) {
  const result = await db.prepare("DELETE FROM affiliate_products WHERE id = ?").bind(id).run();
  if (!result.meta.changes) fail(404, "Produk tidak ditemukan.");
  return json({ ok: true });
}

async function getImage(db, request, env, id) {
  const row = await db.prepare(
    "SELECT image_data, is_active FROM affiliate_products WHERE id = ? AND image_data IS NOT NULL",
  ).bind(id).first();
  if (!row) fail(404, "Gambar tidak ditemukan.");
  if (!row.is_active) {
    const user = await getSession(request, env);
    if (user?.role !== "admin") fail(404, "Gambar tidak ditemukan.");
  }
  const match = imagePattern.exec(row.image_data);
  if (!match) fail(404, "Gambar tidak ditemukan.");
  const [, type, encoded] = match;
  return new Response(Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0)), {
    headers: {
      "Content-Type": type,
      // Produk nonaktif hanya terlihat oleh admin: jangan simpan sebagai cache publik.
      "Cache-Control": row.is_active ? "public, max-age=86400" : "private, no-store",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export const onRequest = endpoint(async ({ request, env, params }) => {
  const db = env.DB;
  const segments = typeof params.route === "string" ? [params.route] : (params.route ?? []);
  if (segments.length === 1 && segments[0] === "public") {
    if (request.method !== "GET") fail(405, "Metode tidak diizinkan.");
    return listPublic(db);
  }
  if (segments.length === 2 && segments[1] === "image") {
    if (request.method !== "GET") fail(405, "Metode tidak diizinkan.");
    return getImage(db, request, env, segments[0]);
  }
  await requireAdmin(request, env);
  if (segments.length === 0) {
    if (request.method === "GET") return listAll(db);
    if (request.method === "POST") return create(db, request);
    fail(405, "Metode tidak diizinkan.");
  }
  if (segments.length !== 1) fail(404, "Rute produk afiliasi tidak ditemukan.");
  const [id] = segments;
  if (request.method === "PATCH") return update(db, request, id);
  if (request.method === "DELETE") return remove(db, id);
  fail(405, "Metode tidak diizinkan.");
});
