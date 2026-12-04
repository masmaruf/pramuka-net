import { coverHref, escapeXml, privateHeaders, published, publishedHref, siteOrigin } from "./_shared/published.js";

export async function onRequest({ request, env }) {
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  try {
    const [base, { results }] = await Promise.all([
      env.ASSETS.fetch(new URL("/sitemap.xml", request.url)),
      env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.kind, c.published_at, c.cover_data IS NOT NULL AS has_cover
        FROM contributions c WHERE ${published} ORDER BY c.published_at DESC, c.id DESC LIMIT 49900`).all(),
    ]);
    if (!base.ok) throw new Error("Static sitemap is unavailable");
    const headers = { ...privateHeaders, "Content-Type": "application/xml; charset=utf-8" };
    if (head) return new Response(null, { headers });
    const xml = await base.text();
    const items = results.map((row) => {
      const cover = coverHref(row);
      return `  <url><loc>${escapeXml(siteOrigin + publishedHref(row))}</loc><lastmod>${escapeXml(row.published_at.slice(0, 10))}</lastmod>${cover ? `<image:image><image:loc>${escapeXml(siteOrigin + cover)}</image:loc></image:image>` : ""}</url>`;
    });
    return new Response(xml.replace("</urlset>", `${items.join("\n")}\n</urlset>`), { headers });
  } catch (error) {
    console.error("Pages sitemap failure", error?.name);
    return new Response(null, { status: 503, headers: privateHeaders });
  }
}
