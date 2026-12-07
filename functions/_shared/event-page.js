import { escapeHtml } from "./public-content.js";
import { privateHeaders, siteOrigin } from "./published.js";

const htmlHeaders = { ...privateHeaders, "Content-Type": "text/html; charset=utf-8" };
const slugPattern = /^event-(?:[a-z0-9-]{1,48}-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const fallbackImage = "/images/og/pramuka-net.jpg";

export function validEventSlug(value) {
  return typeof value === "string" && value.length <= 120 && slugPattern.test(value);
}

export function eventPath(slug) {
  return `/event/${encodeURIComponent(slug)}`;
}

function longDate(eventDate) {
  const date = new Date(`${eventDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return eventDate;
  return date.toLocaleDateString("id-ID", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function summary(row) {
  const flat = String(row.description).replace(/\s+/g, " ").trim();
  return flat.length <= 200 ? flat : `${flat.slice(0, 197).trimEnd()}...`;
}

function socialLinks(row) {
  try {
    const links = JSON.parse(row.social_links || "[]");
    return Array.isArray(links) ? links.filter((link) => typeof link?.label === "string" && /^https?:\/\//.test(link?.url ?? "")) : [];
  } catch {
    return [];
  }
}

export function eventSchema(row) {
  const canonical = `${siteOrigin}${eventPath(row.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: row.title,
    description: summary(row),
    startDate: row.event_time ? `${row.event_date}T${row.event_time}:00+07:00` : row.event_date,
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: row.location },
    organizer: { "@type": "Organization", name: row.organizer },
    image: [row.has_poster ? `${siteOrigin}/api/events/${encodeURIComponent(row.slug)}/poster` : `${siteOrigin}${fallbackImage}`],
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  };
}

export function eventMetadata(row) {
  const canonical = `${siteOrigin}${eventPath(row.slug)}`;
  const title = escapeHtml(row.title);
  const description = escapeHtml(summary(row));
  const image = row.has_poster ? `${siteOrigin}/api/events/${encodeURIComponent(row.slug)}/poster` : `${siteOrigin}${fallbackImage}`;
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: siteOrigin },
      { "@type": "ListItem", position: 2, name: "Event Pramuka", item: `${siteOrigin}/event` },
      { "@type": "ListItem", position: 3, name: row.title, item: canonical },
    ],
  };
  const tags = `<meta name="description" content="${description}">
<link rel="canonical" href="${escapeHtml(canonical)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pramuka.net">
<meta property="og:locale" content="id_ID">
<meta property="og:url" content="${escapeHtml(canonical)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${escapeHtml(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${escapeHtml(image)}">
<script type="application/ld+json">${JSON.stringify(eventSchema(row)).replace(/</g, "\\u003c")}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb).replace(/</g, "\\u003c")}</script>`;
  // Marked so the client keeps this head after Next hydrates the generic shell's metadata.
  return tags.replace(/<(meta|link)\b/g, '<$1 data-event-meta=""');
}

export function eventHtml(row) {
  const links = socialLinks(row);
  const when = `${longDate(row.event_date)}${row.event_time ? ` · ${escapeHtml(row.event_time)} WIB` : ""}`;
  return `<div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
<p class="mb-6"><a href="/event" class="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground">\u2190 Semua Event</a></p>
<article>
<h1 class="text-3xl font-extrabold tracking-tight break-words sm:text-4xl">${escapeHtml(row.title)}</h1>
<dl class="mt-6 space-y-3 rounded-2xl border bg-card p-5">
<div><dt class="text-xs font-medium text-muted-foreground">Tanggal &amp; Jam</dt><dd class="font-medium">${when}</dd></div>
<div><dt class="text-xs font-medium text-muted-foreground">Lokasi</dt><dd class="font-medium break-words">${escapeHtml(row.location)}</dd></div>
<div><dt class="text-xs font-medium text-muted-foreground">Penyelenggara</dt><dd class="font-medium break-words">${escapeHtml(row.organizer)}</dd></div>
</dl>
<section aria-labelledby="event-deskripsi" class="mt-8"><h2 id="event-deskripsi" class="mb-3 text-xl font-bold">Tentang Event</h2>
<p class="whitespace-pre-wrap break-words text-muted-foreground">${escapeHtml(row.description)}</p></section>
<section aria-labelledby="event-kontak" class="mt-8"><h2 id="event-kontak" class="mb-3 text-xl font-bold">Kontak Penyelenggara</h2>
<p class="font-semibold">${escapeHtml(row.contact_name)}</p><p class="text-sm text-muted-foreground break-all">${escapeHtml(row.contact_value)}</p></section>
${links.length ? `<section aria-labelledby="event-medsos" class="mt-8"><h2 id="event-medsos" class="mb-3 text-xl font-bold">Media Sosial Penyelenggara</h2><ul class="space-y-2">${links.map((link) => `<li><a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer ugc" class="font-medium text-primary underline">${escapeHtml(link.label)}</a></li>`).join("")}</ul></section>` : ""}
</article></div>`;
}

function unavailable(message, status, head) {
  return new Response(head ? null : `<!doctype html><html lang="id"><meta charset="utf-8"><title>${message} | Pramuka.net</title><main><h1>${message}</h1><p><a href="/event">Kembali ke Event</a></p></main></html>`, {
    status, headers: { ...htmlHeaders, "X-Robots-Tag": "noindex" },
  });
}

export async function serveEvent(context, slug) {
  const { request, env } = context;
  const head = request.method === "HEAD";
  if (!head && request.method !== "GET") return new Response(null, { status: 405, headers: { ...privateHeaders, Allow: "GET, HEAD" } });
  if (!validEventSlug(slug)) return unavailable("Event tidak ditemukan", 404, head);
  if (!env.DB) return unavailable("Event belum bisa dimuat", 503, head);

  try {
    const row = await env.DB.prepare(`SELECT e.slug, e.title, e.organizer, e.event_date, e.event_time, e.location, e.description,
        e.contact_name, e.contact_value, e.social_links, e.published_at, e.poster_data IS NOT NULL AS has_poster
      FROM events e WHERE e.deleted_at IS NULL AND e.status = 'diterima' AND e.slug = ?`).bind(slug).first();
    if (!row) return unavailable("Event tidak ditemukan", 404, head);
    if (head) return new Response(null, { headers: htmlHeaders });

    // /event/detail is the exported application shell; the client reads ?event= and renders the live record.
    const requestUrl = new URL(request.url);
    const shellUrl = new URL("/event/detail", requestUrl);
    shellUrl.search = `?event=${encodeURIComponent(slug)}`;
    const shell = await env.ASSETS.fetch(shellUrl);
    if (!shell.ok) return unavailable("Event belum bisa dimuat", 503, head);
    const result = new HTMLRewriter()
      .on("head > title", { element(element) { element.setInnerContent(`${row.title} | Pramuka.net`); } })
      .on('link[rel="canonical"], meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"]', { element(element) { element.remove(); } })
      .on("head", { element(element) { element.append(eventMetadata(row), { html: true }); } })
      .on("#event-preview", { element(element) { element.setInnerContent(eventHtml(row), { html: true }); } })
      .transform(shell);
    return new Response(result.body, { headers: htmlHeaders });
  } catch (error) {
    console.error("Pages event failure", error?.name);
    return unavailable("Event belum bisa dimuat", 503, head);
  }
}
