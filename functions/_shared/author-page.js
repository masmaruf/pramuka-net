import { escapeHtml } from "./public-content.js";
import { categories, privateHeaders, published, publishedHref, siteOrigin } from "./published.js";
import { topicTone } from "../../src/lib/topics.ts";

const htmlHeaders = { ...privateHeaders, "Content-Type": "text/html; charset=utf-8" };
const LIMIT = 60;

export const validUsername = (value) => typeof value === "string" && /^[a-z0-9][a-z0-9_.-]{0,39}$/i.test(value);

function initials(name) {
  return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

function notFound(head) {
  return new Response(head ? null : '<!doctype html><html lang="id"><meta charset="utf-8"><title>Penulis tidak ditemukan | Pramuka.net</title><main><h1>Penulis tidak ditemukan</h1><p><a href="/bacaan">Kembali ke Bacaan &amp; Berita</a></p></main></html>', {
    status: 404, headers: { ...htmlHeaders, "X-Robots-Tag": "noindex" },
  });
}

function card(row) {
  const topic = row.kind === "materi" ? undefined : categories.get(row.category_id);
  const date = new Date(row.published_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" });
  const badge = topic ? `<span class="inline-flex min-h-6 items-center rounded-md px-2 text-xs font-semibold text-white ${topicTone(topic[1]).badge}">${escapeHtml(topic[0])}</span>` : "";
  return `<li class="py-4"><a href="${escapeHtml(publishedHref(row))}" class="font-heading text-lg font-bold leading-snug hover:text-primary hover:underline">${escapeHtml(row.title)}</a><p class="mt-1 line-clamp-2 text-sm text-muted-foreground">${escapeHtml(row.excerpt)}</p><p class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><time datetime="${escapeHtml(row.published_at)}">${escapeHtml(date)}</time>${badge}</p></li>`;
}

export async function serveAuthor(context, key) {
  const { request, env } = context;
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  if (!validUsername(key)) return context.next();
  if (!env.DB) return notFound(head);
  try {
    const user = await env.DB.prepare("SELECT id, username, name FROM users WHERE username = ? AND status = 'aktif'").bind(key).first();
    if (!user) return notFound(head);
    const [{ results }, total] = await Promise.all([
      env.DB.prepare(`SELECT c.slug, c.permalink_slug, c.category_id, c.title, c.excerpt, c.kind, c.published_at
        FROM contributions c WHERE ${published} AND c.author_id = ? ORDER BY c.published_at DESC, c.id DESC LIMIT ${LIMIT}`).bind(user.id).all(),
      env.DB.prepare(`SELECT COUNT(*) AS n FROM contributions c WHERE ${published} AND c.author_id = ?`).bind(user.id).first(),
    ]);
    if (!results.length) return notFound(head);
    if (head) return new Response(null, { headers: htmlHeaders });

    const editorial = user.username.toLowerCase() === "redaksi";
    const path = `/penulis/${encodeURIComponent(user.username.toLowerCase())}`;
    // Hanya redaksi yang diindeks mesin pencari; profil anggota biasa tetap bisa dibuka tetapi tidak diindeks.
    const robots = editorial ? "index, follow" : "noindex, follow";
    const title = `${user.name}: tulisan di Pramuka.net`;
    const description = editorial
      ? "Semua tulisan Redaksi Pramuka.net: bacaan, berita, dan materi belajar Pramuka yang disusun dan disunting tim redaksi."
      : `Daftar tulisan ${user.name} yang terbit di Pramuka.net.`;
    const schema = {
      "@context": "https://schema.org", "@type": "ProfilePage", url: `${siteOrigin}${path}`, name: title, inLanguage: "id-ID",
      mainEntity: { "@type": editorial ? "Organization" : "Person", name: user.name, url: `${siteOrigin}${path}` },
    };
    const head_ = `<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${escapeHtml(siteOrigin + path)}">
<meta name="robots" content="${robots}">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Pramuka.net">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${escapeHtml(siteOrigin + path)}">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`.replace(/<(meta|link)\b/g, '<$1 data-author-meta=""');
    const n = Number(total?.n) || results.length;
    const body = `<nav aria-label="Jejak navigasi" class="mb-5 text-sm text-muted-foreground"><ol class="flex flex-wrap items-center gap-x-2"><li><a href="/" class="hover:text-primary">Beranda</a></li><li aria-hidden="true">/</li><li><a href="/bacaan" class="hover:text-primary">Bacaan &amp; Berita</a></li><li aria-hidden="true">/</li><li aria-current="page" class="font-medium text-foreground">${escapeHtml(user.name)}</li></ol></nav>
<header class="mb-8 flex max-w-3xl items-center gap-4 border-b pb-6"><span aria-hidden="true" class="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">${escapeHtml(initials(user.name))}</span><div class="min-w-0"><p class="text-xs font-bold tracking-widest text-muted-foreground uppercase">${editorial ? "Redaksi" : "Penulis"}</p><h1 class="break-words font-heading text-3xl font-extrabold leading-tight sm:text-4xl">${escapeHtml(user.name)}</h1><p class="mt-1 text-sm text-muted-foreground">${n} tulisan terbit${n > results.length ? `, ${results.length} terbaru ditampilkan` : ""}</p></div></header>
<ul class="max-w-3xl divide-y">${results.map(card).join("")}</ul>
<p class="mt-8 text-sm"><a href="/kirim-artikel" class="font-medium text-primary underline underline-offset-4">Ingin menulis juga? Kirim tulisan</a></p>`;

    const shell = await env.ASSETS.fetch(new URL("/penulis", request.url));
    if (!shell.ok) return notFound(head);
    const out = new HTMLRewriter()
      .on("head > title", { element(el) { el.setInnerContent(`${title} | Pramuka.net`); } })
      .on('meta[name="robots"], meta[name="description"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"]', { element(el) { el.remove(); } })
      .on("head", { element(el) { el.append(head_, { html: true }); } })
      .on("#penulis-preview", { element(el) { el.setInnerContent(body, { html: true }); } })
      .transform(shell);
    return new Response(out.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages author failure", error?.name);
    return notFound(head);
  }
}
