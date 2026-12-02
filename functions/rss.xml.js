import { articleHref } from "../src/lib/article-url";
import { bacaanAwal } from "../src/lib/data";

const site = "https://www.pramuka.net";
const limit = 20;
const cacheHeaders = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };

function escapeXml(text) {
  // XML 1.0 allows these ranges, including supplementary Unicode code points.
  return text.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]|[&<>"']/gu, (char) => entities[char] ?? "");
}

function renderFeed(rows) {
  // Artikel redaksi yang sudah di D1 menggantikan salinan hardcode-nya.
  const dbPermalinks = new Set(rows.map((row) => row.permalink_slug).filter(Boolean));
  const items = [
    ...bacaanAwal.filter((article) => !dbPermalinks.has(article.permalinkSlug)),
    ...rows.map(({ published_at, permalink_slug, ...article }) => ({ ...article, permalinkSlug: permalink_slug ?? undefined, publishedAt: published_at })),
  ]
    .map((article) => ({ article, published: Date.parse(article.publishedAt) }))
    .filter(({ published }) => Number.isFinite(published))
    .sort((a, b) => b.published - a.published)
    .slice(0, limit)
    .map(({ article, published }) => {
      const link = escapeXml(new URL(articleHref(article), site).href);
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <pubDate>${new Date(published).toUTCString()}</pubDate>
    </item>`;
    });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Bacaan Pramuka | Pramuka.net</title>
    <link>${site}/bacaan</link>
    <description>Liputan kegiatan, artikel, cerita pendek, dan tips dari komunitas Pramuka Indonesia.</description>
    <language>id</language>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`;
}

export async function onRequest({ request, env }) {
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") {
    return new Response(null, { status: 405, headers: { ...cacheHeaders, Allow: "GET, HEAD" } });
  }

  if (!env.DB) return new Response(null, { status: 503, headers: cacheHeaders });

  try {
    const { results } = await env.DB.prepare(`SELECT slug, permalink_slug, title, excerpt, published_at
      FROM contributions
      WHERE status = 'diterima' AND deleted_at IS NULL AND kind != 'materi'
      ORDER BY published_at DESC, id DESC LIMIT ?`).bind(limit).all();
    // Do not reuse a feed response after a moderator withdraws a contribution.
    return new Response(head ? null : renderFeed(results), {
      headers: { ...cacheHeaders, "Content-Type": "application/rss+xml; charset=UTF-8" },
    });
  } catch (error) {
    console.error("Pages RSS failure", error?.name);
    return new Response(null, { status: 500, headers: cacheHeaders });
  }
}
