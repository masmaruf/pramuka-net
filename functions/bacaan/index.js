import { escapeHtml } from "../_shared/public-content.js";
import { privateHeaders, published, publishedHref } from "../_shared/published.js";
import { publishedSeriesMarkup } from "../_shared/content-series.js";

export async function onRequestGet(context) {
  const page = await context.next();
  if (!page.ok || !page.headers.get("Content-Type")?.includes("text/html")) return page;
  try {
    const [{ results }, seriesMarkup] = await Promise.all([
      context.env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.kind, c.title, c.excerpt
        FROM contributions c WHERE ${published} AND c.kind != 'materi'
        ORDER BY c.published_at DESC, c.id DESC LIMIT 9`).all(),
      publishedSeriesMarkup(context.env.DB),
    ]);
    const links = results.map((row) => `<li><a class="font-semibold text-primary underline" href="${escapeHtml(publishedHref(row))}">${escapeHtml(row.title)}</a><p class="text-sm text-muted-foreground">${escapeHtml(row.excerpt)}</p></li>`);
    const preview = [seriesMarkup, links.length
      ? `<section aria-label="Bacaan terbaru"><h2 class="mb-3 text-xl font-bold">Terbaru</h2><ul class="space-y-4">${links.join("")}</ul></section>`
      : '<p class="text-muted-foreground">Belum ada bacaan yang diterbitkan.</p>'].filter(Boolean).join("");
    const response = new HTMLRewriter().on("#bacaan-preview", { element(element) { element.setInnerContent(preview, { html: true }); } }).transform(page);
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", privateHeaders["Cache-Control"]);
    return new Response(response.body, { status: response.status, headers });
  } catch (error) {
    console.error("Pages Bacaan listing failure", error?.name);
    return page;
  }
}
