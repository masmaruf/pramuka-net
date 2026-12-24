import { coverHref, escapeXml, privateHeaders, published, publishedHref, siteOrigin } from "./_shared/published.js";
import { eventPath } from "./_shared/event-page.js";

// Peta situs dibangun dari dua kueri D1 atas 1.000+ baris; tanpa cache tiap
// permintaan perayap membayar pembangunan ulang itu (terukur 1,5-2,9 detik).
// Respons sukses disimpan di cache tepi Cloudflare selama 1 jam: artikel baru
// terlambat masuk peta situs paling lama selama umur cache ini.
const cacheControl = "public, max-age=300, s-maxage=3600";

export async function onRequest(context) {
  const { request, env } = context;
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  // Kunci cache selalu URL peta situs polos, tanpa query string, supaya variasi
  // parameter tidak membuat salinan cache terpisah.
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(new URL("/sitemap.xml", request.url));
  if (cache) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return head ? new Response(null, { headers: hit.headers }) : hit;
    } catch {
      // Cache tidak tersedia: lanjut bangun seperti biasa.
    }
  }
  try {
    const [base, { results }, { results: events }] = await Promise.all([
      env.ASSETS.fetch(new URL("/sitemap.xml", request.url)),
      env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.kind, c.published_at, c.cover_data IS NOT NULL AS has_cover
        FROM contributions c WHERE ${published} ORDER BY c.published_at DESC, c.id DESC LIMIT 49900`).all(),
      env.DB.prepare(`SELECT e.slug, e.published_at FROM events e
        WHERE e.status = 'diterima' AND e.deleted_at IS NULL ORDER BY e.event_date DESC, e.id DESC LIMIT 5000`).all(),
    ]);
    if (!base.ok) throw new Error("Static sitemap is unavailable");
    const headers = { "Cache-Control": cacheControl, "Content-Type": "application/xml; charset=utf-8", "X-Content-Type-Options": "nosniff" };
    if (head) return new Response(null, { headers });
    const xml = await base.text();
    const items = results.map((row) => {
      const cover = coverHref(row);
      return `  <url><loc>${escapeXml(siteOrigin + publishedHref(row))}</loc><lastmod>${escapeXml(row.published_at.slice(0, 10))}</lastmod>${cover ? `<image:image><image:loc>${escapeXml(siteOrigin + cover)}</image:loc></image:image>` : ""}</url>`;
    });
    const eventItems = events.map((row) => `  <url><loc>${escapeXml(siteOrigin + eventPath(row.slug))}</loc><lastmod>${escapeXml(row.published_at.slice(0, 10))}</lastmod></url>`);
    const authorItem = `  <url><loc>${escapeXml(siteOrigin)}/penulis/redaksi</loc></url>`;
    const response = new Response(xml.replace("</urlset>", `${[...items, ...eventItems, authorItem].join("\n")}\n</urlset>`), { headers });
    if (cache) {
      // Hanya respons sukses yang disimpan; galat 503 di bawah tidak pernah masuk cache.
      const stored = cache.put(cacheKey, response.clone()).catch(() => {});
      if (context.waitUntil) context.waitUntil(stored);
      else await stored;
    }
    return response;
  } catch (error) {
    console.error("Pages sitemap failure", error?.name);
    return new Response(null, { status: 503, headers: privateHeaders });
  }
}
