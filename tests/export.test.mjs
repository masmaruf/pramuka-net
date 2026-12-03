import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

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
  for (const pathname of ["/artikel", "/faq", "/panduan", "/hubungi", "/tentang", "/kebijakan", "/privasi", "/syarat", "/event"]) {
    assert.ok((await html(pathname)).includes(`rel="canonical" href="${origin}${pathname}"`), pathname);
  }
  for (const pathname of ["/login", "/register", "/profil", "/admin", "/kirim-artikel", "/event/kirim", "/event/detail"]) {
    assert.match(await html(pathname), /<meta name="robots" content="noindex\b/);
  }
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
