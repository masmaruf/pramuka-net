import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { access, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { publishedHref } from "../functions/_shared/published.js";
import { publishedSeriesMarkup } from "../functions/_shared/content-series.js";
import { onRequest as articlesEndpoint } from "../functions/api/articles/[[route]].js";
import { onRequest as securityHeaders } from "../functions/_middleware.js";
import { onRequest as sitemapEndpoint } from "../functions/sitemap.xml.js";
import { onRequest as eventRoute } from "../functions/event/[slug].js";
import { onRequest as affiliateEndpoint } from "../functions/api/affiliate/[[route]].js";
import { activeAffiliateProducts, affiliateSectionHtml } from "../functions/_shared/affiliate.js";
import { eventHtml, eventMetadata, eventPath, validEventSlug } from "../functions/_shared/event-page.js";

const output = new URL("../out/", import.meta.url);
const origin = "https://www.pramuka.net";

function html(pathname) {
  const path = pathname.replace(/^\//, "").replace(/\/$/, "");
  return readFile(new URL(path ? `${path}.html` : "index.html", output), "utf8");
}

async function sitemap() {
  const xml = await readFile(new URL("sitemap.xml", output), "utf8");
  const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  const images = [...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((match) => new URL(match[1]));
  return { pages, images };
}

test("static sitemap URLs and images serve exported files; Bacaan details are not exported", async () => {
  const { pages, images } = await sitemap();
  await assert.rejects(html("/bacaan/peran-anggota-regu"), { code: "ENOENT" });
  const { include } = JSON.parse(await readFile(new URL("_routes.json", output), "utf8"));
  for (const route of ["/baca", "/bacaan", "/bacaan/*", "/sitemap.xml", "/rss.xml"]) {
    assert.ok(include.includes(route), `missing Pages Function route: ${route}`);
  }
  assert.ok(images.length > 0, "missing image sitemap entries");
  assert.equal(new Set(pages.map((url) => url.href)).size, pages.length, "duplicate sitemap page");

  await Promise.all(pages.map(async (url) => {
    assert.equal(url.origin, origin);
    assert.equal(url.search + url.hash, "", url.href);
    const page = await html(url.pathname);
    if (url.pathname === "/bacaan") {
      assert.ok(page.includes(`rel="canonical" href="${url.href}"`), url.href);
    }
  }));

  await Promise.all(images.map(async (url) => {
    assert.equal(url.origin, origin);
    await access(new URL(url.pathname.slice(1), output));
  }));
});

test("static article includes a collapsed table of contents and complete article schema", async () => {
  const page = await html("/artikel/teknik-membuat-api-unggun");
  assert.match(page, /<details class="article-toc rounded-xl border bg-card p-4 text-sm text-card-foreground">/);
  assert.match(page, /<summary class="min-h-11 py-2.5 font-heading font-bold">[\s\S]*?Daftar isi artikel/);
  assert.match(page, /href="#pendahuluan"/);
  assert.match(page, /"isAccessibleForFree":true/);
  assert.match(page, /"keywords":\[/);
  assert.doesNotMatch(page, /<details[^>]*\sopen(?:\s|>)/);
});

test("legacy Bacaan redirects are permanent and do not shadow static canonical URLs", async () => {
  const { pages } = await sitemap();
  const indexed = new Set(pages.map((url) => url.pathname));
  const rules = await readFile(new URL("_redirects", output), "utf8");
  const paths = new Map();
  for (const line of rules.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const [source, destination, status] = line.trim().split(/\s+/);
    assert.ok(!paths.has(source), `duplicate redirect: ${source}`);
    paths.set(source, destination);
    if (source !== "/berita" && source !== "/berita/" && !source.startsWith("/artikel/")) continue;
    const target = new URL(destination, origin);
    assert.equal(status, "301", source);
    assert.equal(target.origin, origin);
    assert.ok(target.pathname === "/bacaan" || target.pathname.startsWith("/bacaan/"), source);
    assert.ok(!indexed.has(source), source);
    if (target.pathname === "/bacaan") await html(target.pathname);
  }
  assert.equal(paths.get("/berita"), "/bacaan?jenis=berita");
  assert.equal(paths.get("/berita/"), "/bacaan?jenis=berita");
  assert.equal(paths.get("/artikel/membagi-peran-agar-semua-anggota-regu-ikut-belajar"), "/bacaan/peran-anggota-regu");
});

test("support pages have self-canonicals while account and workflow pages opt out of indexing", async () => {
  for (const pathname of ["/artikel", "/faq", "/panduan", "/hubungi", "/tentang", "/kebijakan", "/privasi", "/syarat", "/event", "/rekomendasi"]) {
    assert.ok((await html(pathname)).includes(`rel="canonical" href="${origin}${pathname}"`), pathname);
  }
  for (const pathname of ["/login", "/register", "/profil", "/admin", "/kirim-artikel", "/event/kirim", "/event/detail"]) {
    assert.match(await html(pathname), /<meta name="robots" content="noindex\b/);
  }
});

test("Bacaan exposes collection SEO metadata without enabling visitor trackers", async () => {
  const page = await html("/bacaan");
  assert.match(page, /<title>Bacaan Pramuka: Artikel, Berita &amp; Cerita \| Pramuka\.net<\/title>/);
  assert.ok(page.includes(`rel="canonical" href="${origin}/bacaan"`));
  assert.match(page, /name="description" content="Artikel, berita, dan bacaan ringan tentang Pramuka/);
  const schema = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(schema, "missing Bacaan collection schema");
  assert.equal(JSON.parse(schema[1])["@type"], "CollectionPage");
  assert.doesNotMatch(page, /google-site-verification" content=""/);
  assert.doesNotMatch(page, /googletagmanager\.com\/gtag|connect\.facebook\.net\/en_US\/fbevents/);
});

test("Program stays available by URL but is removed from the primary menu", async () => {
  const home = await html("/");
  const navigation = [...home.matchAll(/<nav aria-label="Navigasi utama"[^>]*>([\s\S]*?)<\/nav>/g)].map((match) => match[1]);
  assert.ok(navigation.length > 0, "missing primary navigation");
  for (const menu of navigation) assert.doesNotMatch(menu, /(?:>|\s)Program(?:<|\s)/);
  for (const pathname of ["/program/sku", "/program/skk", "/program/kursus-pembina", "/program/jambore-kemah"]) {
    await access(new URL(pathname.slice(1) + ".html", output));
  }
});

test("Saka series links only to currently published articles", async () => {
  const slugs = [
    "revitalisasi-saka-tujuan-pembinaan-anggota-saka",
    "revitalisasi-saka-kompetensi-lulusan-pendidikan-saka",
    "revitalisasi-saka-tata-cara-mendirikan-pangkalan-saka",
    "revitalisasi-saka-pengelolaan-pangkalan-saka",
  ];
  const publishedSlugs = new Set(slugs.filter((slug) => !slug.includes("pengelolaan")));
  const db = {
    prepare(sql) {
      assert.match(sql, /status = 'diterima'/);
      assert.match(sql, /deleted_at IS NULL/);
      return {
        bind(...values) {
          assert.deepEqual(values, slugs);
          return { all: async () => ({ results: [...publishedSlugs].map((slug) => ({ permalink_slug: slug, title: `Judul ${slug}` })) }) };
        },
      };
    },
  };
  const markup = await publishedSeriesMarkup(db, slugs[1]);
  assert.equal((markup.match(/href="\/bacaan\//g) ?? []).length, 3);
  assert.equal((markup.match(/aria-current="step"/g) ?? []).length, 1);
  assert.ok(markup.includes("Bagian 2 dari 3"));
  assert.ok(!markup.includes("pengelolaan-pangkalan-saka"));
  assert.equal(await publishedSeriesMarkup(db, "artikel-lain"), "");
  const listing = await publishedSeriesMarkup(db);
  assert.equal((listing.match(/href="\/bacaan\//g) ?? []).length, 3);
  assert.equal((listing.match(/aria-current="step"/g) ?? []).length, 0);
  assert.ok(listing.includes("Panduan Satuan Karya (Saka)"));
});

test("D1 article links retain canonical, legacy Bacaan and Materi URL contracts", () => {
  assert.equal(publishedHref({ slug: "kontribusi-kegiatan", permalink_slug: "kegiatan-pramuka", kind: "artikel" }), "/bacaan/kegiatan-pramuka");
  assert.equal(publishedHref({ slug: "kontribusi-kegiatan", permalink_slug: null, kind: "artikel" }), "/bacaan/kontribusi-kegiatan");
  assert.equal(publishedHref({ slug: "kontribusi-materi", permalink_slug: null, kind: "materi" }), "/baca?artikel=kontribusi-materi");
  assert.equal(publishedHref({ slug: "teknik-membuat-api-unggun", permalink_slug: null, kind: "materi" }), "/artikel/teknik-membuat-api-unggun");
});

test("published covers revalidate by ETag and never read the image for a 304", async () => {
  const blobQueries = [];
  const make = (meta) => ({
    prepare(sql) {
      assert.match(sql, /status/);
      return {
        bind() {
          return {
            first: async () => {
              const column = /SELECT c\.(cover_data|thumb_data) AS data/.exec(sql)?.[1];
              if (column) {
                blobQueries.push(column);
                return meta && { data: "data:image/jpeg;base64,/9j/4AAQ" };
              }
              return meta;
            },
          };
        },
      };
    },
  });
  const ask = (meta, headers = {}, query = "") => articlesEndpoint({
    request: new Request(`https://www.pramuka.net/api/articles/artikel-satu/cover${query}`, { headers }),
    env: { DB: make(meta) },
    params: { route: ["artikel-satu", "cover"] },
  });

  const fresh = await ask({ id: "kontribusi-1", version: 3 });
  assert.equal(fresh.status, 200);
  assert.equal(fresh.headers.get("ETag"), '"kontribusi-1.3"');
  assert.equal(fresh.headers.get("Cache-Control"), "public, no-cache");
  assert.equal(fresh.headers.get("Content-Type"), "image/jpeg");
  assert.deepEqual(blobQueries, ["cover_data"]);

  blobQueries.length = 0;
  const same = await ask({ id: "kontribusi-1", version: 3 }, { "If-None-Match": '"kontribusi-1.3"' });
  assert.equal(same.status, 304);
  assert.equal(blobQueries.length, 0);

  const edited = await ask({ id: "kontribusi-1", version: 4 }, { "If-None-Match": '"kontribusi-1.3"' });
  assert.equal(edited.status, 200);
  assert.equal(edited.headers.get("ETag"), '"kontribusi-1.4"');

  const withdrawn = await ask(null, { "If-None-Match": '"kontribusi-1.3"' });
  assert.equal(withdrawn.status, 404);
  assert.match(withdrawn.headers.get("Cache-Control"), /no-store/);
});

test("card covers use the 640 px thumbnail when it exists and fall back to the full cover", async () => {
  const columns = [];
  const make = (meta) => ({
    prepare(sql) {
      return {
        bind: () => ({
          first: async () => {
            const column = /SELECT c\.(cover_data|thumb_data) AS data/.exec(sql)?.[1];
            if (!column) return meta;
            columns.push(column);
            return { data: "data:image/jpeg;base64,/9j/4AAQ" };
          },
        }),
      };
    },
  });
  const ask = (meta, headers = {}) => articlesEndpoint({
    request: new Request("https://www.pramuka.net/api/articles/artikel-satu/cover?u=kartu", { headers }),
    env: { DB: make(meta) },
    params: { route: ["artikel-satu", "cover"] },
  });

  const withThumb = await ask({ id: "kontribusi-1", version: 2, has_thumb: 1 });
  assert.equal(withThumb.headers.get("ETag"), '"kontribusi-1.2.k"');
  assert.deepEqual(columns, ["thumb_data"]);

  columns.length = 0;
  const without = await ask({ id: "kontribusi-1", version: 2, has_thumb: 0 });
  assert.equal(without.headers.get("ETag"), '"kontribusi-1.2.f"');
  assert.deepEqual(columns, ["cover_data"]);

  columns.length = 0;
  const cached = await ask({ id: "kontribusi-1", version: 2, has_thumb: 1 }, { "If-None-Match": '"kontribusi-1.2.k"' });
  assert.equal(cached.status, 304);
  assert.equal(columns.length, 0);
});

test("every statement that rewrites cover_data also clears thumb_data", async () => {
  const source = await readFile(new URL("../functions/api/articles/[[route]].js", import.meta.url), "utf8");
  const assignments = [...source.matchAll(/\bcover_data = (?:\?|NULL)(,\s*thumb_data = NULL)?/g)];
  assert.ok(assignments.length >= 3, "expected the edit, resubmit and withdraw statements");
  for (const [match, cleared] of assignments) assert.ok(cleared, `thumb_data not cleared after: ${match}`);
});

test("public Bacaan endpoint returns bounded cursor pages", async () => {
  const rows = Array.from({ length: 10 }, (_, index) => ({
    id: `kontribusi-00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
    slug: `kontribusi-artikel-${index}`,
    permalink_slug: `artikel-${index}`,
    author_id: `author-${index}`,
    title: `Artikel ${index}`,
    category_id: "c1",
    excerpt: "Ringkasan artikel.",
    tags: "[]",
    kind: "artikel",
    status: "diterima",
    editor_pick: 0,
    version: 1,
    word_count: 50,
    created_at: "2026-06-01T00:00:00.000Z",
    published_at: `2026-06-${String(20 - index).padStart(2, "0")}T00:00:00.000Z`,
    has_cover: 0,
    author_name: "Redaksi",
    author_username: "redaksi",
  }));
  let boundLimit = 0;
  const db = {
    prepare(sql) {
      assert.match(sql, /ORDER BY c\.published_at DESC/);
      return {
        bind(...values) {
          boundLimit = values.at(-1);
          return { all: async () => ({ results: rows }) };
        },
      };
    },
  };
  const response = await articlesEndpoint({
    request: new Request("https://www.pramuka.net/api/articles?kanal=bacaan&limit=9"),
    env: { DB: db },
    params: { route: [] },
  });
  assert.equal(response.status, 200);
  assert.equal(boundLimit, 10);
  const page = await response.json();
  assert.equal(page.articles.length, 9);
  assert.equal(page.nextCursor, `${rows[8].published_at}~${rows[8].id}`);

  const invalid = await articlesEndpoint({
    request: new Request("https://www.pramuka.net/api/articles?kanal=bacaan&limit=41"),
    env: { DB: db },
    params: { route: [] },
  });
  assert.equal(invalid.status, 400);
});

function recordingDb(rows, user) {
  const queries = [];
  return {
    queries,
    prepare(sql) {
      return {
        bind(...values) {
          queries.push({ sql, values });
          return { all: async () => ({ results: rows }), first: async () => user };
        },
      };
    },
  };
}

test("article search never builds a LIKE pattern, which D1 caps at 50 bytes", async () => {
  const word = "a".repeat(90);
  const db = recordingDb([]);
  const response = await articlesEndpoint({
    request: new Request(`${origin}/api/articles?kanal=bacaan&q=${word}`),
    env: { DB: db },
    params: { route: [] },
  });
  assert.equal(response.status, 200);
  assert.doesNotMatch(db.queries[0].sql, /\bLIKE\b/i);
  assert.equal(db.queries[0].values.filter((value) => value === word).length, 4);
});

test("moderation reason reaches the author but never the public listing", async () => {
  const row = {
    id: "kontribusi-00000000-0000-4000-8000-000000000001", slug: "kontribusi-contoh", category_id: "c1",
    tags: "[]", status: "ditolak", decision_reason: "Sumber foto belum dicantumkan.",
    author_id: "penulis", author_username: "penulis",
  };
  async function listing(route, headers) {
    const response = await articlesEndpoint({
      request: new Request(`${origin}/api/articles${route.map((part) => `/${part}`).join("")}`, { headers }),
      env: { DB: recordingDb([row], { id: "penulis", role: "member" }) },
      params: { route },
    });
    return (await response.json()).articles[0];
  }
  const own = await listing(["mine"], { Cookie: `__Host-pramuka_session=${"a".repeat(64)}` });
  assert.equal(own.decisionReason, row.decision_reason);
  assert.equal((await listing([])).decisionReason, undefined);
});

test("static assets and Pages Functions send the same security headers", async () => {
  const response = await securityHeaders({ next: async () => new Response("ok", { status: 201 }) });
  assert.equal(response.status, 201);
  assert.equal(await response.text(), "ok");
  const rules = await readFile(new URL("_headers", output), "utf8");
  for (const name of ["Strict-Transport-Security", "X-Frame-Options", "Content-Security-Policy", "Permissions-Policy"]) {
    assert.ok(rules.includes(`${name}: ${response.headers.get(name)}`), name);
  }
  // Pages mengirim dua header ini untuk aset statis secara bawaan; Functions harus mengirimnya sendiri.
  assert.equal(response.headers.get("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  // CSP ketat milik rute (gambar unggahan) dipertahankan; direktif dasar hanya ditambahkan.
  const image = await securityHeaders({ next: async () => new Response("img", { headers: { "Content-Security-Policy": "default-src 'none'; sandbox" } }) });
  const policy = image.headers.get("Content-Security-Policy");
  assert.match(policy, /^default-src 'none'; sandbox; /);
  assert.match(policy, /frame-ancestors 'none'/);
  assert.equal(policy.split("frame-ancestors").length, 2, "frame-ancestors appears once");
});

test("migrations build an empty database and the editorial import fits into it", async () => {
  const database = new DatabaseSync(":memory:");
  const migrations = new URL("../migrations/", import.meta.url);
  for (const name of (await readdir(migrations)).sort()) {
    database.exec(await readFile(new URL(name, migrations), "utf8"));
  }
  const script = new URL("../scripts/import-bacaan-redaksi.mjs", import.meta.url);
  const sql = new URL("../scripts/import-bacaan-redaksi.sql", import.meta.url);
  const previous = await readFile(sql, "utf8").catch(() => null);
  try {
    const run = spawnSync(process.execPath, [fileURLToPath(script)], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
    database.exec(await readFile(sql, "utf8"));
  } finally {
    if (previous === null) await rm(sql, { force: true });
    else await writeFile(sql, previous);
  }
  const { total } = database.prepare("SELECT COUNT(*) AS total FROM contributions WHERE author_id = 'redaksi'").get();
  assert.equal(total, 117);
});

test("official agenda migration publishes dated events the Event API can serve", async () => {
  const database = new DatabaseSync(":memory:");
  const migrations = new URL("../migrations/", import.meta.url);
  for (const name of (await readdir(migrations)).sort()) {
    database.exec(await readFile(new URL(name, migrations), "utf8"));
  }
  const rows = database.prepare(`SELECT slug, title, event_date, description, contact_value, social_links
    FROM events WHERE status = 'diterima' AND deleted_at IS NULL ORDER BY event_date, id`).all();
  assert.deepEqual(rows.map((row) => row.event_date), ["2027-07-30", "2027-08-14", "2027-10-15"]);
  for (const row of rows) {
    assert.match(row.slug, /^event-(?:[a-z0-9-]{1,48}-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/, row.slug);
    assert.ok(row.title.length <= 120 && row.description.length <= 2000 && row.contact_value.length <= 120, row.slug);
    const links = JSON.parse(row.social_links);
    assert.ok(links.length >= 1 && links.length <= 5, row.slug);
    for (const link of links) {
      assert.ok(link.label.length <= 40 && /^https?:\/\/\S{1,200}$/.test(link.url), `${row.slug}: ${link.label}`);
    }
  }
  // Migrating twice must not duplicate or overwrite moderator edits.
  database.exec("UPDATE events SET title = 'Disunting moderator' WHERE slug = (SELECT slug FROM events LIMIT 1)");
  database.exec(await readFile(new URL("0016_agenda_resmi.sql", migrations), "utf8"));
  const { total } = database.prepare("SELECT COUNT(*) AS total FROM events").get();
  assert.equal(total, 3);
  assert.equal(database.prepare("SELECT COUNT(*) AS total FROM events WHERE title = 'Disunting moderator'").get().total, 1);
});

test("route prefetch files are exported under the dotted names the router requests", async () => {
  for (const name of ["artikel/__next.artikel.__PAGE__.txt", "bacaan/__next.bacaan.__PAGE__.txt", "program/sku/__next.program.$d$slug.__PAGE__.txt"]) {
    await access(new URL(name, output));
  }
});

test("information pages and the default share image carry a light og:image", async () => {
  for (const path of ["/artikel", "/faq", "/panduan", "/hubungi", "/tentang", "/kebijakan", "/privasi", "/syarat"]) {
    const page = await html(path);
    assert.match(page, /<meta property="og:image" content="https:\/\/www\.pramuka\.net\/images\/og\/pramuka-net\.jpg"/, path);
    assert.match(page, /<meta name="twitter:card" content="summary_large_image"/, path);
  }
  await access(new URL("images/og/pramuka-net.jpg", output));
});

test("the 404 page has its own title and stays out of the index", async () => {
  const page = await readFile(new URL("404.html", output), "utf8");
  assert.match(page, /<title>Halaman Tidak Ditemukan \| Pramuka\.net<\/title>/);
  assert.match(page, /<meta name="robots" content="noindex"/);
});

test("public topic counts expose only published non-Materi Bacaan per topic slug", async () => {
  let sql = "";
  const db = {
    prepare(text) {
      sql = text;
      return { all: async () => ({ results: [{ id: "c2", total: 83 }, { id: "c6", total: 0 }, { id: "unknown", total: 4 }] }) };
    },
  };
  const response = await articlesEndpoint({
    request: new Request("https://www.pramuka.net/api/articles/kategori"),
    env: { DB: db },
    params: { route: ["kategori"] },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { counts: { "pengetahuan-dasar": 83, "pertolongan-pertama": 0 } });
  assert.match(sql, /status = 'diterima' AND c\.deleted_at IS NULL AND c\.kind != 'materi' GROUP BY c\.category_id/);

  const post = await articlesEndpoint({
    request: new Request("https://www.pramuka.net/api/articles/kategori", { method: "POST", headers: { Origin: "https://www.pramuka.net" } }),
    env: { DB: db },
    params: { route: ["kategori"] },
  });
  assert.equal(post.status, 405);
});

test("Materi cover images stay under 200 KB", async () => {
  const covers = new URL("../public/images/covers/", import.meta.url);
  for (const name of await readdir(covers)) {
    const { size } = await stat(new URL(name, covers));
    assert.ok(size <= 200 * 1024, `${name} is ${Math.round(size / 1024)} KB`);
  }
});

const eventRow = {
  slug: "event-26th-world-scout-jamboree-polandia-2027-654fefea-8c8c-5dc1-b073-8240671dbb16",
  title: "Jambore <Dunia> & \"Polandia\"",
  organizer: "WOSM",
  event_date: "2027-07-30",
  event_time: null,
  location: "Gdańsk, Polandia",
  description: "Baris satu.\n\nBaris dua <script>alert(1)</script>",
  contact_name: "Kwarnas",
  contact_value: "https://pramuka.or.id",
  social_links: JSON.stringify([{ label: "Situs resmi", url: "https://www.jamboree2027.org/" }, { label: "Bahaya", url: "javascript:alert(1)" }]),
  published_at: "2026-12-07T00:00:00.000Z",
  has_poster: 0,
};

test("published events are listed in the dynamic sitemap under their indexable /event/<slug> URL", async () => {
  const sqls = [];
  const db = {
    prepare(sql) {
      sqls.push(sql);
      return {
        all: async () => ({ results: sql.includes("FROM events") ? [{ slug: eventRow.slug, published_at: eventRow.published_at }] : [] }),
      };
    },
  };
  const env = {
    DB: db,
    ASSETS: { fetch: async () => new Response('<?xml version="1.0"?><urlset>\n</urlset>') },
  };
  const response = await sitemapEndpoint({ request: new Request(`${origin}/sitemap.xml`), env });
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.ok(xml.includes(`<loc>${origin}/event/${eventRow.slug}</loc><lastmod>2026-12-07</lastmod>`), xml);
  assert.ok(sqls.some((sql) => /FROM events e\s+WHERE e\.status = 'diterima' AND e\.deleted_at IS NULL/.test(sql)));
});

test("dynamic sitemap is stored in the edge cache and served from it afterwards", async () => {
  let queries = 0;
  const db = {
    prepare() {
      queries += 1;
      return { all: async () => ({ results: [] }) };
    },
  };
  const env = {
    DB: db,
    ASSETS: { fetch: async () => new Response('<?xml version="1.0"?>\n<urlset>\n</urlset>') },
  };
  const store = new Map();
  const previousCaches = globalThis.caches;
  globalThis.caches = {
    default: {
      match: async (key) => store.get(key.url)?.clone(),
      put: async (key, response) => { store.set(key.url, response); },
    },
  };
  try {
    const first = await sitemapEndpoint({ request: new Request(`${origin}/sitemap.xml?penyegar=1`), env });
    assert.equal(first.status, 200);
    assert.equal(first.headers.get("Cache-Control"), "public, max-age=300, s-maxage=3600");
    const firstXml = await first.text();
    assert.ok(firstXml.includes(`<loc>${origin}/penulis/redaksi</loc>`), firstXml);
    assert.equal(queries, 2, "first request builds from D1");
    assert.deepEqual([...store.keys()], [`${origin}/sitemap.xml`], "cache key drops the query string");

    const second = await sitemapEndpoint({ request: new Request(`${origin}/sitemap.xml`), env });
    assert.equal(second.status, 200);
    assert.equal(await second.text(), firstXml);
    assert.equal(queries, 2, "second request must not query D1 again");

    const head = await sitemapEndpoint({ request: new Request(`${origin}/sitemap.xml`, { method: "HEAD" }), env });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");
    assert.equal(queries, 2, "HEAD is answered from the cached headers");

    // Galat tidak boleh masuk cache: kegagalan D1 tetap 503 no-store dan
    // tidak menimpa salinan bagus yang sudah tersimpan.
    const failing = { DB: { prepare() { throw new Error("D1 down"); } }, ASSETS: env.ASSETS };
    store.clear();
    const error = await sitemapEndpoint({ request: new Request(`${origin}/sitemap.xml`), env: failing });
    assert.equal(error.status, 503);
    assert.match(error.headers.get("Cache-Control"), /no-store/);
    assert.equal(store.size, 0, "error responses are never cached");
  } finally {
    if (previousCaches === undefined) delete globalThis.caches;
    else globalThis.caches = previousCaches;
  }
});

test("event pages are indexable, carry Event schema, and escape stored text", () => {
  assert.equal(eventPath(eventRow.slug), `/event/${eventRow.slug}`);
  const head = eventMetadata(eventRow);
  assert.match(head, new RegExp(`<link data-event-meta="" rel="canonical" href="${origin}/event/${eventRow.slug}">`));
  assert.match(head, /<meta data-event-meta="" name="robots" content="index, follow/);
  assert.doesNotMatch(head, /noindex/);
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema\.org","@type":"Event".*?)<\/script>/s)[1]);
  assert.equal(schema.startDate, "2027-07-30");
  assert.equal(schema.name, eventRow.title);
  assert.equal(schema.location.name, "Gdańsk, Polandia");
  assert.ok(!head.includes("<Dunia>"), "title must be escaped in meta tags");

  const body = eventHtml(eventRow);
  assert.ok(!body.includes("<script>alert(1)</script>") && !body.includes("<Dunia>"));
  assert.ok(body.includes("https://www.jamboree2027.org/"));
  assert.ok(!body.includes("javascript:"), "non-http links are dropped");
  assert.match(eventHtml({ ...eventRow, event_time: "09:30" }), /09:30 WIB/);
});

test("only real event slugs reach the SSR handler; exported event pages fall through to assets", async () => {
  assert.ok(validEventSlug(eventRow.slug));
  for (const bad of ["kirim", "detail", "event-x", "../etc", `${eventRow.slug}x`]) assert.ok(!validEventSlug(bad), bad);
  for (const name of ["kirim", "detail"]) {
    const next = async () => new Response("static");
    const response = await eventRoute({ params: { slug: name }, next, request: new Request(`${origin}/event/${name}`), env: {} });
    assert.equal(await response.text(), "static");
  }
  const missing = await eventRoute({
    params: { slug: eventRow.slug }, next: async () => new Response("static"),
    request: new Request(`${origin}/event/${eventRow.slug}`),
    env: { DB: { prepare: () => ({ bind: () => ({ first: async () => null }) }) } },
  });
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get("X-Robots-Tag"), "noindex");
  const { include } = JSON.parse(await readFile(new URL("_routes.json", output), "utf8"));
  assert.ok(include.includes("/event/*"), "Pages Functions must be routed for /event/*");
});

test("Google verification tag ships, and analytics load only after consent", async () => {
  for (const path of ["/", "/bacaan", "/privasi", "/event"]) {
    const page = await html(path);
    assert.match(page, /<meta name="google-site-verification" content="0ZVZ2T0WO0Ec4Wgdzp40rP3sVGKPNBmZ0WIiAX8pddo"/, path);
    assert.doesNotMatch(page, /googletagmanager\.com|G-R3T3QKR3VR/, `${path} must not load analytics before consent`);
    assert.match(page, /Pengaturan analitik/, `${path} footer lets visitors reopen the choice`);
  }
  const privacy = await html("/privasi");
  assert.match(privacy, /id="analitik"/);
  assert.match(privacy, /Google Analytics 4/);
  assert.doesNotMatch(privacy, /belum memasang Google Analytics/);
});

test("each Bacaan topic has an indexable landing page with its own canonical, H1 and breadcrumb", async () => {
  const { categories } = await import("../functions/_shared/published.js");
  const { pages } = await sitemap();
  const sitemapPaths = new Set(pages.map((url) => url.pathname));
  for (const [, [name, slug]] of categories) {
    const page = await html(`/topik/${slug}`);
    assert.ok(sitemapPaths.has(`/topik/${slug}`), `${slug} missing from sitemap`);
    assert.match(page, new RegExp(`<link rel="canonical" href="${origin}/topik/${slug}"`));
    assert.doesNotMatch(page, /noindex/);
    assert.equal((page.match(/<h1\b/g) ?? []).length, 1, `${slug} needs exactly one h1`);
    assert.ok(page.includes(name), `${slug} page lacks its topic name`);
    assert.match(page, /"@type":"BreadcrumbList"/);
  }
});

test("every topic in the category map has its own tone, description and link", async () => {
  const { categories } = await import("../functions/_shared/published.js");
  const { topicTone, topicHref } = await import("../src/lib/topics.ts");
  const fallback = topicTone("tidak-ada-topik-ini");
  const css = await readFile(new URL("../src/app/globals.css", import.meta.url), "utf8");
  const seen = new Set();
  for (const [, [, slug]] of categories) {
    const tone = topicTone(slug);
    assert.ok(tone.description.length >= 120 && tone.description.length <= 160, `${slug} description must be 120-160 chars for search snippets (is ${tone.description.length})`);
    assert.equal(tone.badge, `bg-topic-${slug}`, `${slug} badge must use its design token`);
    assert.match(css, new RegExp(`--topic-${slug}: oklch\\(0\\.47 `), `${slug} token missing or not at the shared lightness`);
    assert.match(css, new RegExp(`--color-topic-${slug}: var\\(--topic-${slug}\\)`), `${slug} not registered in the Tailwind theme`);
    if (slug !== "umum") assert.notEqual(tone, fallback, `${slug} fell back to the default tone`);
    seen.add(tone.badge);
    assert.equal(topicHref(slug), `/topik/${slug}`);
  }
  assert.ok(seen.size >= categories.size - 1, "topic badges should be visually distinct");
});

test("Pilihan Redaksi filter limits the public list to editor picks", async () => {
  let sql = "";
  const db = {
    prepare(statement) {
      sql = statement;
      return { bind: () => ({ all: async () => ({ results: [] }) }) };
    },
  };
  const ask = async (query) => {
    sql = "";
    const response = await articlesEndpoint({
      request: new Request(`https://www.pramuka.net/api/articles?kanal=bacaan&limit=3${query}`),
      env: { DB: db },
      params: { route: [] },
    });
    assert.equal(response.status, 200);
    return sql;
  };
  assert.match(await ask("&pilihan=1"), /c\.editor_pick = 1/);
  assert.doesNotMatch(await ask(""), /editor_pick = 1/);
  assert.doesNotMatch(await ask("&pilihan=0"), /editor_pick = 1/);
});

test("article pages pair the contents card and widgets with the reading column", async () => {
  const material = await html("/artikel/mendirikan-tenda-dome-10-menit");
  assert.match(material, /lg:grid-cols-\[minmax\(0,1fr\)_20rem\]/);
  assert.match(material, /class="article-toc /);
});

test("cardCover requests small variants for cards and leaves full-size and foreign sources alone", async () => {
  const { cardCover, staticCoverSet } = await import("../src/lib/cover-src.ts");
  assert.equal(cardCover("/api/articles/kml-pramuka-panduan/cover"), "/api/articles/kml-pramuka-panduan/cover?u=kartu");
  assert.equal(cardCover("/api/articles/kml-pramuka-panduan/cover", true), "/api/articles/kml-pramuka-panduan/cover");
  assert.equal(cardCover("/images/covers/cover-api-unggun.jpg"), "/images/covers/cover-api-unggun.jpg");
  const set = staticCoverSet("/images/covers/cover-api-unggun.jpg");
  assert.equal(set.src, "/images/covers/cover-api-unggun-960.webp");
  assert.equal(set.srcSet, "/images/covers/cover-api-unggun-480.webp 480w, /images/covers/cover-api-unggun-640.webp 640w, /images/covers/cover-api-unggun-960.webp 960w, /images/covers/cover-api-unggun-1280.webp 1280w");
  assert.equal(staticCoverSet("/images/bacaan/peran-regu-ai.jpg"), null);
  assert.equal(staticCoverSet("/images/covers/../x.jpg"), null);
  assert.equal(cardCover("/images/bacaan/peran-regu-ai.jpg"), "/images/bacaan/peran-regu-ai.jpg");
  assert.equal(cardCover("data:image/png;base64,AAAA"), "data:image/png;base64,AAAA");
  assert.equal(cardCover("/api/articles/x/cover?u=kartu"), "/api/articles/x/cover?u=kartu");
});

test("exported pages never ship content hidden until JavaScript runs", async () => {
  for (const path of ["/", "/artikel", "/bacaan", "/event", "/faq", "/topik/umum"]) {
    const page = await html(path);
    assert.doesNotMatch(page, /style="opacity:\s*0/, `${path} hides content in its server HTML`);
  }
});

test("editorial article bodies stay out of client JavaScript", async () => {
  const chunks = new URL("_next/static/chunks/", output);
  let scanned = 0;
  for (const name of await readdir(chunks)) {
    if (!name.endsWith(".js")) continue;
    const code = await readFile(new URL(name, chunks), "utf8");
    scanned++;
    assert.ok(!code.includes("Penggalang Garuda menurut Keputusan Kwarnas"), `${name} bundles the Bacaan seed (src/lib/bacaan-seed.ts is server-only)`);
  }
  assert.ok(scanned > 3, "expected exported client chunks");
});

test("every responsive Materi cover variant exists and the srcset only lists real files", async () => {
  const { staticCoverSet } = await import("../src/lib/cover-src.ts");
  const covers = (await readdir(new URL("../public/images/covers/", import.meta.url))).filter((name) => /^cover-[a-z-]+\.jpg$/.test(name));
  assert.ok(covers.length >= 4, "expected the four bundled Materi covers");
  for (const name of covers) {
    const set = staticCoverSet(`/images/covers/${name}`);
    for (const url of set.srcSet.split(", ").map((entry) => entry.split(" ")[0])) {
      await access(new URL(`..${"/public"}${url}`, import.meta.url));
    }
  }
});

test("hashed Next assets are cached immutably and mutable files are not", async () => {
  const rules = (await readFile(new URL("_headers", output), "utf8")).replace(/\r\n/g, "\n");
  const block = (path) => rules.split(/\n(?=\S)/).find((entry) => entry.startsWith(`${path}\n`)) ?? "";
  assert.match(block("/_next/static/*"), /Cache-Control: public, max-age=31536000, immutable/);
  assert.match(block("/images/*"), /max-age=604800/);
  assert.doesNotMatch(block("/images/*") + block("/icons/*"), /immutable/);
  assert.doesNotMatch(block("/*"), /Cache-Control/, "the catch-all rule must not set a cache policy for HTML");
});

test("share buttons are identical everywhere and in a fixed order", async () => {
  const { shareTargets } = await import("../src/lib/share.ts");
  const { ICONS } = await import("../src/lib/brand-icons.ts");
  const targets = shareTargets("https://www.pramuka.net/bacaan/x", "Judul & uji");
  assert.deepEqual(targets.map((target) => target.id), ["copy", "facebook", "whatsapp", "x", "threads"]);
  for (const target of targets) assert.ok(ICONS[target.icon], `${target.id} has no icon`);
  const hrefs = targets.filter((target) => target.href).map((target) => new URL(target.href));
  assert.deepEqual(hrefs.map((url) => url.hostname), ["www.facebook.com", "wa.me", "x.com", "www.threads.net"]);
  for (const url of hrefs) assert.ok(decodeURIComponent(url.search).includes("https://www.pramuka.net/bacaan/x"), `${url.hostname} drops the article URL`);
  assert.equal(targets[0].href, undefined, "copy is a button, not a link");
});

test("social links accept only https addresses on the platform's own domain", async () => {
  const { socialLinks, SOCIAL_ACCOUNTS, SOCIAL_PLATFORMS } = await import("../src/lib/social.ts");
  const links = socialLinks({
    instagram: "https://www.instagram.com/pramuka_net",
    youtube: "http://youtube.com/@x",
    facebook: "https://evil.example/facebook.com",
    tiktok: "javascript:alert(1)",
    x: "https://twitter.com/akun",
    threads: "  ",
    telegram: "bukan url",
  });
  assert.deepEqual(links.map((link) => link.id), ["instagram", "x"]);
  assert.ok(SOCIAL_PLATFORMS.length >= 8);
  assert.ok(socialLinks(SOCIAL_ACCOUNTS).every((link) => link.href.startsWith("https://")), "configured accounts must be valid");
});

test("the brand mark is vector SVG, not a system-font glyph", async () => {
  for (const file of ["src/components/layout/navbar.tsx", "src/components/layout/footer.tsx", "public/icons/icon.svg"]) {
    const text = await readFile(new URL(`../${file}`, import.meta.url), "utf8");
    assert.ok(!text.includes("⚜"), `${file} still renders the fleur-de-lis as a text glyph`);
  }
  const page = await html("/");
  assert.match(page, /<svg viewBox="0 0 24 24"[^>]*>\s*<path d="M12 1\.8c2\.3/);
});

test("no hard-coded hex colors or raw palette classes outside the design tokens", async () => {
  const roots = ["src/app", "src/components"];
  const offenders = [];
  async function walk(dir) {
    for (const entry of await readdir(new URL(`../${dir}/`, import.meta.url), { withFileTypes: true })) {
      const path = `${dir}/${entry.name}`;
      if (entry.isDirectory()) { await walk(path); continue; }
      if (!/\.(tsx|css)$/.test(entry.name) || path.endsWith("globals.css")) continue;
      const text = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
      if (/#[0-9a-fA-F]{6}\b/.test(text) && !/google-sign-in-button|analytics-charts|layout\.tsx$/.test(path)) offenders.push(`${path}: hex`);
      if (/\b(?:bg|text|border|ring|from|to)-(?:red|green|yellow|amber|emerald|lime|violet|sky|slate|orange|rose|pink|purple|teal|cyan|indigo|neutral|zinc|stone|gray)-\d{2,3}\b/.test(text)) offenders.push(`${path}: palette class`);
    }
  }
  for (const root of roots) await walk(root);
  assert.deepEqual(offenders, [], "use tokens from globals.css (success, warning, topic-*, rank-*, band, brand-*)");
});

test("author pages: shell is exported, route is included, usernames are validated", async () => {
  const { validUsername } = await import("../functions/_shared/author-page.js");
  assert.ok(validUsername("redaksi") && validUsername("Budi.Santoso-1"));
  for (const bad of ["", "-x", "a b", "../x", "x".repeat(41), "<script>"]) assert.ok(!validUsername(bad), bad);
  const shell = await readFile(new URL("penulis.html", output), "utf8");
  assert.match(shell, /id="penulis-preview"/);
  assert.match(shell, /name="robots" content="noindex/);
  const routes = JSON.parse(await readFile(new URL("_routes.json", output), "utf8"));
  assert.ok(routes.include.includes("/penulis/*"));
});

test("affiliate links must point to a real Shopee domain; uploaded images of hidden products are not cached publicly", async () => {
  const admin = { id: "admin-1", role: "admin", username: "admin_uji", name: "Admin Uji" };
  const db = (image) => ({
    prepare(sql) {
      return {
        bind(...args) {
          return {
            first: async () => {
              if (sql.includes("FROM sessions")) return admin;
              if (sql.includes("SELECT image_data")) return image;
              if (sql.startsWith("INSERT INTO affiliate_products")) {
                return { id: args[0], name: "Tenda", image_url: null, has_image: 0, price_idr: null, price_checked_at: null,
                  affiliate_url: args[2], category_id: "c3", is_active: 1, sort_order: 0, created_at: "2026-12-24", updated_at: "2026-12-24" };
              }
              return null;
            },
          };
        },
      };
    },
  });
  const cookie = `__Host-pramuka_session=${"b".repeat(64)}`;
  const create = (affiliateUrl) => affiliateEndpoint({
    request: new Request(`${origin}/api/affiliate`, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ name: "Tenda", affiliateUrl, categoryId: "c3" }),
    }),
    env: { DB: db(null) },
    params: { route: [] },
  });
  for (const good of ["https://s.shopee.co.id/abc", "https://shopee.co.id/produk", "https://shope.ee/xyz", "https://shopee.com.my/a"]) {
    assert.equal((await create(good)).status, 201, good);
  }
  for (const bad of ["https://shopee.contoh.com/a", "https://shopee.co.id.contoh.com/a", "https://xshopee.co.id/a", "http://s.shopee.co.id/a"]) {
    assert.equal((await create(bad)).status, 400, bad);
  }

  const image = (row) => affiliateEndpoint({
    request: new Request(`${origin}/api/affiliate/p1/image`, { headers: { Cookie: cookie } }),
    env: { DB: db(row) },
    params: { route: ["p1", "image"] },
  });
  const jpeg = "data:image/jpeg;base64,/9j/4AAQ";
  assert.equal((await image({ image_data: jpeg, is_active: 1 })).headers.get("Cache-Control"), "public, max-age=86400");
  assert.equal((await image({ image_data: jpeg, is_active: 0 })).headers.get("Cache-Control"), "private, no-store");
});

test("affiliate cards under articles stay readable in dark mode and refresh replaced images", () => {
  const html = affiliateSectionHtml([{ id: "p1", name: "Tenda <Regu>", has_image: 1, image_url: null, price_idr: 250000,
    price_checked_at: "2026-12-17", affiliate_url: "https://s.shopee.co.id/abc", category_id: "c3", updated_at: "2026-12-20T01:02:03.000Z" }]);
  assert.match(html, /\.dark \.aff-card\{[^}]*background:var\(--card\)/);
  assert.match(html, /\.dark \.aff-title,\.dark \.aff-price\{color:var\(--primary\)\}/);
  assert.ok(html.includes('src="/api/affiliate/p1/image?v=2026-12-20T01%3A02%3A03.000Z"'));
  assert.ok(html.includes("Tenda &lt;Regu&gt;"));
  assert.equal(affiliateSectionHtml([]), "");
});

test("affiliate products flagged for all articles appear under any category without duplicates", async () => {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(`CREATE TABLE affiliate_products (
    id TEXT PRIMARY KEY, name TEXT, image_data TEXT, image_url TEXT,
    price_idr INTEGER, price_checked_at TEXT, affiliate_url TEXT,
    category_id TEXT, is_active INTEGER, show_on_all_articles INTEGER,
    sort_order INTEGER, created_at TEXT, updated_at TEXT)`);
  const insert = sqlite.prepare("INSERT INTO affiliate_products VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)");
  const row = (id, category, active, all, sort) => insert.run(id, id, null, null, 1000, "2026-12-24",
    `https://s.shopee.co.id/${id}`, category, active, all, sort, "2026-12-24", "2026-12-24");
  row("semua-1", "c3", 1, 1, 1);
  row("semua-2", "c3", 1, 1, 2);
  row("semua-nonaktif", "c3", 0, 1, 0);
  row("kemah-1", "c3", 1, 0, 1);
  row("kemah-2", "c3", 1, 0, 2);
  row("kemah-3", "c3", 1, 0, 3);
  row("sejarah-1", "c1", 1, 0, 1);
  const db = {
    prepare: (sql) => ({
      bind: (...args) => ({ all: async () => ({ results: sqlite.prepare(sql).all(...args) }) }),
    }),
  };
  const ids = async (category) => (await activeAffiliateProducts(db, category)).map((p) => p.id);
  // Kategori lain tanpa produk sendiri tetap menampilkan produk semua-artikel.
  assert.deepEqual(await ids("c8"), ["semua-1", "semua-2"]);
  // Kategori sendiri: tidak dobel, nonaktif tidak tampil, batas 4 kartu terjaga,
  // produk semua-artikel lebih dulu lalu produk kategori menurut urutan.
  assert.deepEqual(await ids("c3"), ["semua-1", "semua-2", "kemah-1", "kemah-2"]);
  assert.deepEqual(await ids("c1"), ["semua-1", "semua-2", "sejarah-1"]);
  sqlite.close();
});
