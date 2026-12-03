import { articleHref } from "../../src/lib/article-url";

export const siteOrigin = "https://www.pramuka.net";
export const published = "c.status = 'diterima' AND c.deleted_at IS NULL";
export const privateHeaders = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

export function validPublicSlug(value) {
  return typeof value === "string" && value.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function publishedHref(row) {
  return articleHref({ slug: row.slug, permalinkSlug: row.permalink_slug, kind: row.kind });
}

export function coverHref(row) {
  return row.has_cover ? `/api/articles/${encodeURIComponent(row.slug)}/cover` : undefined;
}

export function escapeXml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
  return String(text).replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]|[&<>"']/gu, (char) => entities[char] ?? "");
}
