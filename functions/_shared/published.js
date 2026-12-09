
// Fixed category IDs shared with the static catalog (src/lib/data.ts).
export const categories = new Map([
  ["c1", ["Sejarah & Budaya", "sejarah-budaya"]],
  ["c2", ["Pengetahuan Dasar", "pengetahuan-dasar"]],
  ["c3", ["Kemping & Petualangan", "kemping-petualangan"]],
  ["c4", ["Lingkungan Hidup", "lingkungan-hidup"]],
  ["c5", ["Teknologi Pramuka", "teknologi-pramuka"]],
  ["c6", ["Pertolongan Pertama", "pertolongan-pertama"]],
  ["c7", ["Umum", "umum"]],
  ["c8", ["Internasional", "internasional"]],
]);

export const siteOrigin = "https://www.pramuka.net";
export const published = "c.status = 'diterima' AND c.deleted_at IS NULL";
export const privateHeaders = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

export function validPublicSlug(value) {
  return typeof value === "string" && value.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function publishedHref(row) {
  if (row.permalink_slug) return `/bacaan/${encodeURIComponent(row.permalink_slug)}`;
  if (row.kind && row.kind !== "materi") return `/bacaan/${encodeURIComponent(row.slug)}`;
  if (row.slug.startsWith("kontribusi-")) return `/baca?artikel=${encodeURIComponent(row.slug)}`;
  return `/artikel/${encodeURIComponent(row.slug)}`;
}

export function coverHref(row) {
  return row.has_cover ? `/api/articles/${encodeURIComponent(row.slug)}/cover` : undefined;
}

export function escapeXml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
  return String(text).replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]|[&<>"']/gu, (char) => entities[char] ?? "");
}
