import { escapeHtml, publicContentHtml } from "./public-content.js";
import { coverHref, privateHeaders, published, publishedHref, siteOrigin, validPublicSlug } from "./published.js";

const htmlHeaders = { ...privateHeaders, "Content-Type": "text/html; charset=utf-8" };

function unavailable(message, status, head) {
  return new Response(head ? null : `<!doctype html><html lang="id"><meta charset="utf-8"><title>${message} | Pramuka.net</title><main><h1>${message}</h1><p><a href="/bacaan">Kembali ke Bacaan &amp; Berita</a></p></main></html>`, {
    status, headers: { ...htmlHeaders, "X-Robots-Tag": "noindex" },
  });
}

function metadata(row, path, cover) {
  const title = escapeHtml(row.title);
  const description = escapeHtml(row.excerpt);
  const canonical = `${siteOrigin}${path}`;
  const image = `${siteOrigin}${cover ?? "/icons/icon-512.png"}`;
  const imageAlt = cover ? `Ilustrasi ${row.title}` : "Logo Pramuka.net";
  const section = row.kind === "materi" ? "Materi Belajar"
    : row.kind === "berita" ? "Berita"
      : row.kind === "artikel" ? "Artikel Pramuka" : "Bacaan Ringan";
  const tagNames = JSON.parse(row.tags || "[]").filter((tag) => typeof tag === "string" && tag.trim()).map((tag) => tag.trim());
  const wordCount = Number(row.word_count) || 0;
  const schema = {
    "@context": "https://schema.org", "@type": row.kind === "berita" ? "NewsArticle" : "Article",
    headline: row.title, description: row.excerpt, inLanguage: "id-ID", articleSection: section,
    keywords: tagNames, wordCount: wordCount || undefined, isAccessibleForFree: true,
    datePublished: row.published_at,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: { "@type": row.username === "redaksi" ? "Organization" : "Person", name: row.author_name },
    publisher: {
      "@type": "Organization", name: "Pramuka.net", url: siteOrigin,
      logo: { "@type": "ImageObject", url: `${siteOrigin}/icons/icon-512.png`, width: 512, height: 512 },
    },
    image: cover ? [image] : undefined,
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: siteOrigin },
      { "@type": "ListItem", position: 2, name: row.kind === "materi" ? "Materi Belajar" : "Bacaan & Berita", item: `${siteOrigin}${row.kind === "materi" ? "/artikel" : "/bacaan"}` },
      { "@type": "ListItem", position: 3, name: row.title, item: canonical },
    ],
  };
  const tagMeta = tagNames.map((tag) => `<meta property="article:tag" content="${escapeHtml(tag)}">`).join("\n");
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
<meta property="og:image:alt" content="${escapeHtml(imageAlt)}">
<meta property="article:published_time" content="${escapeHtml(row.published_at)}">
<meta property="article:author" content="${escapeHtml(row.author_name)}">
<meta property="article:section" content="${escapeHtml(section)}">
${tagMeta}
<meta name="twitter:card" content="${cover ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${escapeHtml(image)}">
<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb).replace(/</g, "\\u003c")}</script>`;
  return tags.replace(/<(meta|link)\b/g, '<$1 data-article-meta=""');
}

function articleHtml(row, cover) {
  const title = escapeHtml(row.title);
  const content = publicContentHtml(row.content, row.username === "redaksi");
  const headings = Array.from(content.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi))
    .map(([, attributes, label]) => ({ id: attributes.match(/\bid="([a-z0-9-]+)"/i)?.[1], label }))
    .filter((heading) => heading.id);
  const toc = headings.length < 2 ? "" : `<details class="article-toc mb-6 rounded-xl border bg-card p-4">
<summary>Daftar isi artikel <span class="ms-2 text-xs font-normal text-muted-foreground">${headings.length} bagian</span></summary>
<nav aria-label="Daftar isi artikel"><ol class="list-decimal space-y-1 ps-5">${headings.map(({ id, label }) => `<li><a class="block rounded-sm py-1.5 leading-snug text-primary underline underline-offset-4" href="#${escapeHtml(id)}">${label}</a></li>`).join("")}</ol></nav>
</details>`;
  const channel = row.kind === "materi" ? "/artikel" : "/bacaan";
  const channelLabel = row.kind === "materi" ? "Materi Belajar" : "Bacaan & Berita";
  const readTime = Math.max(1, Math.ceil((Number(row.word_count) || 0) / 180));
  return `<article class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
<p class="mb-5"><a href="${channel}" class="inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold text-foreground">\u2190 Kembali ke ${escapeHtml(channelLabel)}</a></p>
<nav aria-label="Jejak navigasi" class="mb-6 text-sm text-muted-foreground"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"><li><a href="/" class="hover:text-primary">Beranda</a></li><li aria-hidden="true">/</li><li><a href="${channel}" class="hover:text-primary">${escapeHtml(channelLabel)}</a></li><li aria-hidden="true">/</li><li aria-current="page" class="break-words font-medium text-foreground">${title}</li></ol></nav>
<header class="mb-8 space-y-3 border-t-2 border-primary pt-6 sm:space-y-4 sm:pt-8"><h1 class="max-w-[24ch] break-words text-balance text-3xl leading-tight font-bold sm:text-5xl">${title}</h1>
<p class="max-w-[60ch] text-lg leading-relaxed text-muted-foreground">${escapeHtml(row.excerpt)}</p>
<p class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground"><span class="font-medium text-foreground">${escapeHtml(row.author_name)}</span><span aria-hidden="true">·</span><time datetime="${escapeHtml(row.published_at)}">${escapeHtml(new Date(row.published_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }))}</time><span aria-hidden="true">·</span><span>${readTime} menit baca</span></p></header>
${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(`Ilustrasi ${row.title}`)}" class="mb-8 max-h-96 w-full rounded-xl object-cover" width="1200" height="630" fetchpriority="high">` : ""}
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
    const row = await env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.title, c.excerpt, c.content, c.tags, c.word_count, c.published_at, c.kind,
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
    const shell = await env.ASSETS.fetch(new URL("/baca", requestUrl));
    if (!shell.ok) return unavailable("Artikel belum bisa dimuat", 503, head);
    const cover = coverHref(row);
    const result = new HTMLRewriter()
      .on("head > title", { element(element) { element.setInnerContent(`${row.title} | Pramuka.net`); } })
      .on('link[rel="canonical"], meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"]', { element(element) { element.remove(); } })
      .on("head", { element(element) { element.append(metadata(row, target, cover), { html: true }); } })
      .on("#article-preview", { element(element) { element.setInnerContent(articleHtml(row, cover), { html: true }); } })
      .transform(shell);
    return new Response(result.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages article failure", error?.name);
    return unavailable("Artikel belum bisa dimuat", 503, head);
  }
}
