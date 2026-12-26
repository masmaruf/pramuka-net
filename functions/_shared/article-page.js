import { escapeHtml, publicContentHtml } from "./public-content.js";
import { activeAffiliateProducts, affiliateSectionHtml } from "./affiliate.js";
import { categories, coverHref, privateHeaders, published, publishedHref, siteOrigin, validPublicSlug } from "./published.js";
import { topicTone } from "../../src/lib/topics.ts";
import { iconMarkup } from "../../src/lib/brand-icons.ts";
import { shareTargets } from "../../src/lib/share.ts";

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

// Satu sumber dengan komponen React: src/lib/share.ts (urutan dan tautan) dan src/lib/brand-icons.ts (ikon).
const shareButton = "group inline-flex size-11 items-center justify-center rounded-full border bg-card text-foreground hover:bg-muted";

function shareLinks(title, url) {
  return shareTargets(url, title).map((target) => target.href
    ? `<a href="${escapeHtml(target.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(target.label)}" class="${shareButton}">${iconMarkup(target.icon)}</a>`
    : `<button type="button" data-copy-link="${escapeHtml(url)}" aria-label="${escapeHtml(target.label)}" class="${shareButton}"><span class="group-data-[copied]:hidden">${iconMarkup("copy")}</span><span class="hidden text-primary group-data-[copied]:inline">${iconMarkup("check")}</span></button>`).join("");
}

// Salin tautan tanpa menunggu framework: satu pendengar klik untuk semua tombol di halaman.
const copyScript = `<p id="copy-status" role="status" class="sr-only"></p><script>document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-copy-link]");if(!b)return;var s=document.getElementById("copy-status");navigator.clipboard.writeText(b.getAttribute("data-copy-link")).then(function(){b.setAttribute("data-copied","");if(s)s.textContent="Tautan disalin.";setTimeout(function(){b.removeAttribute("data-copied");if(s)s.textContent=""},2500)},function(){if(s)s.textContent="Tautan tidak bisa disalin. Salin alamat halaman secara manual."})})</script>`;

function initials(name) {
  return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

const authorPath = (row) => `/penulis/${encodeURIComponent(String(row.username).toLowerCase())}`;

function authorBox(row, count) {
  const editorial = row.username === "redaksi";
  const bio = editorial
    ? "Tim redaksi Pramuka.net menyusun dan menyunting bacaan, berita, serta materi untuk pelajar, pembina, dan orang tua."
    : "Kontributor Pramuka.net. Tulisan ini disunting dan disetujui moderator sebelum terbit.";
  const total = Number(count) > 0 ? `<span class="text-xs text-muted-foreground">${Number(count)} tulisan di Pramuka.net</span>` : "";
  return `<aside aria-label="Tentang penulis" class="mt-10 flex gap-4 rounded-xl border bg-card p-4 sm:p-5"><span aria-hidden="true" class="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">${escapeHtml(initials(row.author_name))}</span><div class="min-w-0 space-y-1"><p class="text-xs font-bold tracking-widest text-muted-foreground uppercase">${editorial ? "Redaksi" : "Penulis"}</p><p class="font-heading text-lg font-bold"><a href="${escapeHtml(authorPath(row))}" class="hover:text-primary hover:underline">${escapeHtml(row.author_name)}</a></p><p class="text-sm leading-relaxed text-muted-foreground">${bio}</p>${total}<p class="pt-1 text-sm"><a href="${escapeHtml(authorPath(row))}" class="mr-3 font-medium text-primary underline underline-offset-4">Semua tulisan</a><a href="/kirim-artikel" class="font-medium text-primary underline underline-offset-4">Ingin menulis juga? Kirim tulisan</a></p></div></aside>`;
}

function neighborCard(row, label, align) {
  if (!row) return "";
  return `<a href="${escapeHtml(publishedHref(row))}" class="group flex min-h-11 flex-col gap-1 rounded-xl border bg-card p-4 transition-colors hover:bg-muted ${align === "end" ? "sm:items-end sm:text-end" : ""}"><span class="text-xs font-bold tracking-widest uppercase text-primary">${label}</span><span class="font-heading font-bold leading-snug group-hover:text-primary group-hover:underline">${escapeHtml(row.title)}</span></a>`;
}

function neighborNav(prev, next) {
  if (!prev && !next) return "";
  return `<nav aria-label="Artikel lainnya" class="mt-8 grid gap-3 sm:grid-cols-2">${prev ? neighborCard(prev, "← Sebelumnya", "start") : "<span></span>"}${next ? neighborCard(next, "Berikutnya →", "end") : ""}</nav>`;
}

function articleHtml(row, cover, path, extra = {}, affiliateHtml = "") {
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
  return `<article class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
<nav aria-label="Jejak navigasi" class="mb-5 text-sm text-muted-foreground"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1"><li><a href="/" class="hover:text-primary">Beranda</a></li><li aria-hidden="true">/</li><li><a href="${channel}" class="hover:text-primary">${escapeHtml(channelLabel)}</a></li>${crumbTopic}<li aria-hidden="true">/</li><li aria-current="page" class="min-w-0 max-w-full truncate font-medium text-foreground">${title}</li></ol></nav>
<header class="mb-8 max-w-4xl space-y-4">${badge ? `<p>${badge}</p>` : ""}<h1 class="break-words text-balance text-3xl leading-tight font-extrabold sm:text-5xl">${title}</h1>
<p class="max-w-[60ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">${escapeHtml(row.excerpt)}</p>
<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-4"><p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"><span class="flex items-center gap-2 font-medium text-foreground"><span aria-hidden="true" class="inline-flex size-8 items-center justify-center rounded-full bg-muted text-xs">${escapeHtml(initials(row.author_name))}</span><a href="${escapeHtml(authorPath(row))}" class="hover:text-primary hover:underline">${escapeHtml(row.author_name)}</a></span><time datetime="${escapeHtml(row.published_at)}">${escapeHtml(date)}</time><span>${readTime} menit baca</span></p>
<p class="flex flex-wrap items-center gap-2 lg:hidden"><span class="text-sm text-muted-foreground">Bagikan</span>${shareLinks(row.title, url)}</p></div></header>
<div class="flex flex-col gap-x-12 gap-y-8 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
<div class="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(`Ilustrasi ${row.title}`)}" class="mb-8 aspect-[40/21] w-full rounded-xl object-cover" width="1200" height="630" fetchpriority="high">` : ""}
<div class="lg:grid lg:grid-cols-[3.5rem_minmax(0,68ch)] lg:gap-6"><div class="hidden lg:block"><div class="sticky top-[calc(var(--site-header-height)+1.5rem)] flex flex-col items-center gap-2"><span class="text-xs text-muted-foreground">Bagikan</span>${shareLinks(row.title, url)}</div></div>
<div class="min-w-0"><div class="article-body">${content}</div>
${authorBox(row, extra.authorCount)}${neighborNav(extra.prev, extra.next)}
<p class="mt-6 text-sm"><a href="/hubungi#lapor-konten" class="text-primary underline">Laporkan konten atau usulkan koreksi</a></p>${affiliateHtml}</div></div></div>
${toc ? `<div class="order-first lg:order-none lg:col-start-2 lg:row-start-1">${toc}</div>` : ""}
<div id="article-aside-extra" class="order-last space-y-8 lg:sticky lg:top-[calc(var(--site-header-height)+1.5rem)] lg:order-none lg:col-start-2 lg:row-start-2 lg:max-h-[calc(100svh-var(--site-header-height)-3rem)] lg:self-start lg:overflow-y-auto"></div>
</div>${copyScript}</article>`;
}


/**
 * Jumlah tulisan terbit seorang penulis. COUNT membaca semua tulisannya (rata-rata ±1.000 baris)
 * dan dibutuhkan di setiap tampilan artikel, jadi disimpan 1 jam di cache tepi (per pusat data)
 * agar tidak menghabiskan kuota baca D1. Angka di kotak penulis terlambat paling lama 1 jam.
 */
async function authorArticleCount(context, username) {
  const { request, env } = context;
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(new URL(`/_cache/author-count/${encodeURIComponent(username)}`, request.url));
  if (cache) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return await hit.json();
    } catch {
      // Cache tidak tersedia: hitung dari D1.
    }
  }
  const row = await env.DB.prepare(`SELECT COUNT(*) AS n FROM contributions c JOIN users u ON u.id = c.author_id WHERE ${published} AND u.username = ?`).bind(username).first();
  const count = Number(row?.n) || 0;
  if (cache) {
    const stored = cache.put(cacheKey, Response.json(count, { headers: { "Cache-Control": "public, max-age=3600" } })).catch(() => {});
    if (context.waitUntil) context.waitUntil(stored);
    else await stored;
  }
  return count;
}

/** Tulisan terbit sebelum/sesudah pada kanal yang sama + jumlah tulisan penulis. Gagal = kotak tetap tampil tanpa tetangga. */
async function neighbors(context, row) {
  const { env } = context;
  try {
    const materi = row.kind === "materi";
    const kindClause = materi ? "c.kind = 'materi'" : "c.kind != 'materi'";
    const cols = "c.slug, c.permalink_slug, c.category_id, c.title, c.kind";
    const [prev, next, authorCount] = await Promise.all([
      env.DB.prepare(`SELECT ${cols} FROM contributions c WHERE ${published} AND ${kindClause} AND c.published_at < ? ORDER BY c.published_at DESC LIMIT 1`).bind(row.published_at).first(),
      env.DB.prepare(`SELECT ${cols} FROM contributions c WHERE ${published} AND ${kindClause} AND c.published_at > ? ORDER BY c.published_at ASC LIMIT 1`).bind(row.published_at).first(),
      authorArticleCount(context, row.username),
    ]);
    return { prev, next, authorCount };
  } catch {
    return {};
  }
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
    // Shell, tetangga, dan produk afiliasi tidak saling bergantung: ambil bersamaan agar
    // TTFB tidak menunggu tiga perjalanan berurutan. neighbors() dan activeAffiliateProducts()
    // menangkap galatnya sendiri, jadi hanya kegagalan shell yang menghasilkan 503.
    const [shell, extra, products] = await Promise.all([
      env.ASSETS.fetch(new URL("/baca", requestUrl)),
      neighbors(context, row),
      activeAffiliateProducts(env.DB, row.category_id),
    ]);
    if (!shell.ok) return unavailable("Artikel belum bisa dimuat", 503, head);
    const cover = coverHref(row);
    const affiliateHtml = affiliateSectionHtml(products);
    const result = new HTMLRewriter()
      .on("head > title", { element(element) { element.setInnerContent(`${row.title} | Pramuka.net`); } })
      .on('link[rel="canonical"], meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"]', { element(element) { element.remove(); } })
      .on("head", { element(element) { element.append(metadata(row, target, cover), { html: true }); } })
      .on("#article-preview", { element(element) { element.setInnerContent(articleHtml(row, cover, target, extra, affiliateHtml), { html: true }); } })
      .transform(shell);
    return new Response(result.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages article failure", error?.name);
    return unavailable("Artikel belum bisa dimuat", 503, head);
  }
}
