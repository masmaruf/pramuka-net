import { escapeXml, privateHeaders as cacheHeaders, published, publishedHref, siteOrigin as site } from "./_shared/published.js";

const limit = 20;

function renderFeed(rows) {
  const items = rows.map((article) => {
      const link = escapeXml(site + publishedHref(article));
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <pubDate>${new Date(article.published_at).toUTCString()}</pubDate>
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
    const { results } = await env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.kind, c.title, c.excerpt, c.published_at
      FROM contributions c
      WHERE ${published} AND c.kind != 'materi'
      ORDER BY c.published_at DESC, c.id DESC LIMIT ?`).bind(limit).all();
    // Do not reuse a feed response after a moderator withdraws a contribution.
    return new Response(head ? null : renderFeed(results), {
      headers: { ...cacheHeaders, "Content-Type": "application/rss+xml; charset=UTF-8" },
    });
  } catch (error) {
    console.error("Pages RSS failure", error?.name);
    return new Response(null, { status: 500, headers: cacheHeaders });
  }
}
