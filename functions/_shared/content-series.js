import { escapeHtml } from "./public-content.js";
import { published } from "./published.js";

const sakaSeries = {
  title: "Panduan Satuan Karya (Saka)",
  description: "Ikuti rangkaian tentang tujuan pembinaan, kompetensi, pendirian, dan pengelolaan Saka.",
  slugs: [
    "revitalisasi-saka-tujuan-pembinaan-anggota-saka",
    "revitalisasi-saka-kompetensi-lulusan-pendidikan-saka",
    "revitalisasi-saka-tata-cara-mendirikan-pangkalan-saka",
    "revitalisasi-saka-pengelolaan-pangkalan-saka",
  ],
};

const seriesBySlug = new Map(sakaSeries.slugs.map((slug) => [slug, sakaSeries]));

export async function publishedSeriesMarkup(db, currentSlug = null) {
  const series = currentSlug ? seriesBySlug.get(currentSlug) : sakaSeries;
  if (!series) return "";

  const placeholders = series.slugs.map(() => "?").join(", ");
  const { results } = await db.prepare(`SELECT c.permalink_slug, c.title
    FROM contributions c
    WHERE ${published} AND c.permalink_slug IN (${placeholders})`).bind(...series.slugs).all();
  const titles = new Map(results.map(({ permalink_slug, title }) => [permalink_slug, title]));
  const available = series.slugs.flatMap((slug) => titles.has(slug) ? [{ slug, title: titles.get(slug) }] : []);
  if (available.length < 2) return "";

  const currentIndex = currentSlug ? available.findIndex(({ slug }) => slug === currentSlug) : -1;
  if (currentSlug && currentIndex < 0) return "";
  const titleId = "bacaan-series-title";
  const links = available.map(({ slug, title }, index) => `<li><a href="/bacaan/${encodeURIComponent(slug)}"${currentSlug === slug ? ' aria-current="step"' : ""} class="block rounded-lg border p-3 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"><span class="block text-xs text-muted-foreground">Bagian ${index + 1} dari ${available.length}</span><span class="font-semibold">${escapeHtml(title)}</span></a></li>`);
  const progress = currentIndex < 0 ? "" : `<p class="sr-only" aria-live="polite">Kamu sedang membaca bagian ${currentIndex + 1} dari ${available.length}.</p>`;

  return `<section aria-labelledby="${titleId}" class="mb-8 rounded-2xl border bg-card p-4 sm:p-5"><p class="text-xs font-semibold uppercase tracking-wide text-primary">Seri Bacaan</p><h2 id="${titleId}" class="mt-1 text-lg font-bold">${escapeHtml(series.title)}</h2><p class="mt-1 text-sm text-muted-foreground">${escapeHtml(series.description)}</p><ol class="mt-4 grid gap-2 sm:grid-cols-2">${links.join("")}</ol>${progress}</section>`;
}
