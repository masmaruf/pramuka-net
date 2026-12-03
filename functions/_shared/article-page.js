import { escapeHtml, publicContentHtml } from "./public-content.js";
import { publishedSeriesMarkup } from "./content-series.js";
import { coverHref, privateHeaders, published, publishedHref, siteOrigin, validPublicSlug } from "./published.js";

const htmlHeaders = { ...privateHeaders, "Content-Type": "text/html; charset=utf-8" };

function unavailable(message, status, head) {
  return new Response(head ? null : `<!doctype html><html lang="id"><meta charset="utf-8"><title>${message} | Pramuka.net</title><main><h1>${message}</h1><p><a href="/bacaan">Kembali ke Bacaan Pramuka</a></p></main></html>`, {
    status, headers: { ...htmlHeaders, "X-Robots-Tag": "noindex" },
  });
}

function metadata(row, path, cover) {
  const title = escapeHtml(row.title);
  const description = escapeHtml(row.excerpt);
  const canonical = `${siteOrigin}${path}`;
  const image = `${siteOrigin}${cover ?? "/icons/icon-512.png"}`;
  const schema = {
    "@context": "https://schema.org", "@type": row.kind === "berita" ? "NewsArticle" : "Article",
    headline: row.title, description: row.excerpt, inLanguage: "id-ID", datePublished: row.published_at,
    mainEntityOfPage: canonical,
    author: { "@type": row.username === "redaksi" ? "Organization" : "Person", name: row.author_name },
    publisher: { "@type": "Organization", name: "Pramuka.net", url: siteOrigin },
    image: cover ? [image] : undefined,
  };
  const tags = `<meta name="description" content="${description}">
<link rel="canonical" href="${escapeHtml(canonical)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Pramuka.net">
<meta property="og:locale" content="id_ID">
<meta property="og:url" content="${escapeHtml(canonical)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${escapeHtml(image)}">
<meta name="twitter:card" content="${cover ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${escapeHtml(image)}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
  return tags.replace(/<(meta|link)\b/g, '<$1 data-article-meta=""');
}

function articleHtml(row, cover, seriesMarkup) {
  const title = escapeHtml(row.title);
  const content = publicContentHtml(row.content, row.username === "redaksi");
  const headings = Array.from(content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g));
  const toc = headings.length < 2 ? "" : `<nav class="mb-6 rounded-xl border bg-card p-4" aria-label="Daftar isi"><h2 class="font-bold">Dalam tulisan ini</h2><ol class="list-decimal ps-5">${headings.map(([, id, label]) => `<li><a class="text-primary underline" href="#${id}">${label}</a></li>`).join("")}</ol></nav>`;
  const channel = row.kind === "materi" ? "/artikel" : "/bacaan";
  return `<article class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
<p><a href="${channel}" class="text-sm font-semibold text-primary">${row.kind === "materi" ? "Materi Pramuka" : "Bacaan Pramuka"}</a></p>
<header class="my-6 space-y-4"><h1 class="break-words text-3xl font-bold sm:text-5xl">${title}</h1>
<p class="text-lg text-muted-foreground">${escapeHtml(row.excerpt)}</p>
<p class="text-sm text-muted-foreground">${escapeHtml(row.author_name)} · <time datetime="${escapeHtml(row.published_at)}">${escapeHtml(new Date(row.published_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }))}</time></p></header>
${seriesMarkup}
${cover ? `<img src="${escapeHtml(cover)}" alt="Ilustrasi ${title}" class="mb-8 max-h-96 w-full rounded-xl object-cover" width="1200" height="630" fetchpriority="high">` : ""}
<div class="mx-auto max-w-[68ch]">${toc}<div class="article-body">${content}</div>
<p class="mt-6 text-sm"><a href="/hubungi#lapor-konten" class="text-primary underline">Laporkan konten atau usulkan koreksi</a></p></div></article>`;
}

export async function serveArticle(context, key, channel) {
  const { request, env } = context;
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  if (!validPublicSlug(key)) return unavailable("Artikel tidak ditemukan", 404, head);
  if (!env.DB) return unavailable("Artikel belum bisa dimuat", 503, head);

  try {
    const row = await env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.title, c.excerpt, c.content, c.published_at, c.kind,
        c.cover_data IS NOT NULL AS has_cover, u.name AS author_name, u.username
      FROM contributions c JOIN users u ON u.id = c.author_id
      WHERE ${published} AND (c.permalink_slug = ? OR c.slug = ?)
      ORDER BY (c.permalink_slug = ?) DESC LIMIT 1`).bind(key, key, key).first();
    if (!row || (channel === "bacaan" && row.kind === "materi" && !row.permalink_slug)) return unavailable("Artikel tidak ditemukan", 404, head);

    const target = publishedHref(row);
    const requestUrl = new URL(request.url);
    if (requestUrl.pathname !== target && !target.startsWith("/baca?")) {
      return new Response(null, { status: 301, headers: { ...privateHeaders, Location: target } });
    }
    if (head) return new Response(null, { headers: htmlHeaders });

    // /baca is the same exported application shell for both permalink styles.
    const seriesMarkup = channel === "bacaan" && row.permalink_slug
      ? await publishedSeriesMarkup(env.DB, row.permalink_slug)
      : "";
    // Fetch the streamed shell only after D1 work; transform it immediately.
    const shell = await env.ASSETS.fetch(new URL("/baca", requestUrl));
    if (!shell.ok) return unavailable("Artikel belum bisa dimuat", 503, head);
    const result = new HTMLRewriter()
      .on("head > title", { element(element) { element.setInnerContent(`${row.title} | Pramuka.net`); } })
      .on('link[rel="canonical"], meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"]', { element(element) { element.remove(); } })
      .on("head", { element(element) { element.append(metadata(row, target, cover), { html: true }); } })
      .on("#article-preview", { element(element) { element.setInnerContent(articleHtml(row, cover, seriesMarkup), { html: true }); } })
      .transform(shell);
    return new Response(result.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages article failure", error?.name);
    return unavailable("Artikel belum bisa dimuat", 503, head);
  }
}
