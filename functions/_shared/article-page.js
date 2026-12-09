import { escapeHtml, publicContentHtml } from "./public-content.js";
import { categories, coverHref, privateHeaders, published, publishedHref, siteOrigin, validPublicSlug } from "./published.js";
import { topicTone } from "../../src/lib/topics.ts";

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
  const topic = row.kind === "materi" ? undefined : categories.get(row.category_id);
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
      ...(topic ? [{ "@type": "ListItem", position: 3, name: topic[0], item: `${siteOrigin}/topik/${topic[1]}` }] : []),
      { "@type": "ListItem", position: topic ? 4 : 3, name: row.title, item: canonical },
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

const shareIcons = {
  whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>',
  facebook: '<path d="M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.7V21h2.8z"/>',
  x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
};

function shareLinks(title, url, className) {
  const text = encodeURIComponent(`${title} — Pramuka.net`);
  const link = encodeURIComponent(url);
  const items = [
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${title} — Pramuka.net\n${url}`)}`, shareIcons.whatsapp],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${link}`, shareIcons.facebook],
    ["X", `https://x.com/intent/tweet?text=${text}&url=${link}`, shareIcons.x],
  ];
  return items.map(([name, href, icon]) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="Bagikan ke ${name}" class="${className}"><svg viewBox="0 0 24 24" fill="currentColor" class="size-5" aria-hidden="true">${icon}</svg></a>`).join("");
}

function initials(name) {
  return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function articleHtml(row, cover, path) {
  const title = escapeHtml(row.title);
  const content = publicContentHtml(row.content, row.username === "redaksi");
  const headings = Array.from(content.matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi))
    .map(([, attributes, label]) => ({ id: attributes.match(/\bid="([a-z0-9-]+)"/i)?.[1], label }))
    .filter((heading) => heading.id);
  const toc = headings.length < 2 ? "" : `<details class="article-toc rounded-xl border bg-card p-4 text-sm">
<summary class="min-h-11 py-2.5 font-heading font-bold">Daftar isi artikel <span class="ms-2 text-xs font-normal text-muted-foreground">${headings.length} bagian</span></summary>
<nav aria-label="Daftar isi artikel"><ol class="list-decimal space-y-1 ps-5 marker:text-muted-foreground">${headings.map(({ id, label }) => `<li><a class="block rounded-sm py-2.5 leading-snug text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary" href="#${escapeHtml(id)}">${label}</a></li>`).join("")}</ol></nav>
</details>`;
  const materi = row.kind === "materi";
  const channel = materi ? "/artikel" : "/bacaan";
  const channelLabel = materi ? "Materi Belajar" : "Bacaan & Berita";
  const topic = materi ? undefined : categories.get(row.category_id);
  const readTime = Math.max(1, Math.ceil((Number(row.word_count) || 0) / 180));
  const url = `${siteOrigin}${path}`;
  const date = new Date(row.published_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" });
  const badge = topic
    ? `<a href="/topik/${escapeHtml(topic[1])}" class="inline-flex min-h-6 items-center rounded-md px-2 text-xs font-semibold text-white hover:underline ${topicTone(topic[1]).badge}">${escapeHtml(topic[0])}</a>`
    : "";
  const crumbTopic = topic
    ? `<li aria-hidden="true">/</li><li><a href="/topik/${escapeHtml(topic[1])}" class="hover:text-primary">${escapeHtml(topic[0])}</a></li>`
    : "";
  const railClass = "inline-flex size-11 items-center justify-center rounded-full border bg-card text-foreground hover:bg-muted";
  return `<article class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
<nav aria-label="Jejak navigasi" class="mb-5 text-sm text-muted-foreground"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"><li><a href="/" class="hover:text-primary">Beranda</a></li><li aria-hidden="true">/</li><li><a href="${channel}" class="hover:text-primary">${escapeHtml(channelLabel)}</a></li>${crumbTopic}<li aria-hidden="true">/</li><li aria-current="page" class="min-w-0 max-w-full truncate font-medium text-foreground">${title}</li></ol></nav>
<header class="mb-8 max-w-4xl space-y-4">${badge ? `<p>${badge}</p>` : ""}<h1 class="break-words text-balance text-3xl leading-tight font-extrabold sm:text-5xl">${title}</h1>
<p class="max-w-[60ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">${escapeHtml(row.excerpt)}</p>
<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-4"><p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"><span class="flex items-center gap-2 font-medium text-foreground"><span aria-hidden="true" class="inline-flex size-8 items-center justify-center rounded-full bg-muted text-xs">${escapeHtml(initials(row.author_name))}</span>${escapeHtml(row.author_name)}</span><time datetime="${escapeHtml(row.published_at)}">${escapeHtml(date)}</time><span>${readTime} menit baca</span></p>
<p class="flex items-center gap-2 lg:hidden"><span class="text-sm text-muted-foreground">Bagikan</span>${shareLinks(row.title, url, railClass)}</p></div></header>
<div class="flex flex-col gap-x-12 gap-y-8 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
<div class="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(`Ilustrasi ${row.title}`)}" class="mb-8 aspect-[40/21] w-full rounded-xl object-cover" width="1200" height="630" fetchpriority="high">` : ""}
<div class="lg:grid lg:grid-cols-[3.5rem_minmax(0,68ch)] lg:gap-6"><div class="hidden lg:block"><div class="sticky top-[calc(var(--site-header-height)+1.5rem)] flex flex-col items-center gap-2"><span class="text-xs text-muted-foreground">Bagikan</span>${shareLinks(row.title, url, railClass)}</div></div>
<div class="min-w-0"><div class="article-body">${content}</div>
<p class="mt-6 text-sm"><a href="/hubungi#lapor-konten" class="text-primary underline">Laporkan konten atau usulkan koreksi</a></p></div></div></div>
${toc ? `<div class="order-first lg:order-none lg:col-start-2 lg:row-start-1">${toc}</div>` : ""}
<div id="article-aside-extra" class="order-last space-y-8 lg:order-none lg:col-start-2 lg:row-start-2"></div>
</div></article>`;
}


export async function serveArticle(context, key, channel) {
  const { request, env } = context;
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  if (!validPublicSlug(key)) return unavailable("Artikel tidak ditemukan", 404, head);
  if (!env.DB) return unavailable("Artikel belum bisa dimuat", 503, head);

  try {
    const row = await env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.category_id, c.title, c.excerpt, c.content, c.tags, c.word_count, c.published_at, c.kind,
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
      .on("#article-preview", { element(element) { element.setInnerContent(articleHtml(row, cover, target), { html: true }); } })
      .transform(shell);
    return new Response(result.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages article failure", error?.name);
    return unavailable("Artikel belum bisa dimuat", 503, head);
  }
}
