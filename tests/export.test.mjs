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

test("sitemap URLs serve exported pages; Bacaan canonicals match links and images exist", async () => {
  const { pages, images } = await sitemap();
  const archive = await html("/bacaan");
  const editorialPaths = new Set(pages.map((url) => url.pathname).filter((path) => path.startsWith("/bacaan/")));
  const linkedPaths = [...archive.matchAll(/<a\b[^>]*href="(\/bacaan\/[^"?#]+)"/g)].map((match) => match[1]);
  assert.ok(linkedPaths.length > 0, "Bacaan archive is missing crawlable editorial links");
  for (const path of linkedPaths) assert.ok(editorialPaths.has(path), `noncanonical archive link: ${path}`);
  assert.ok(images.length > 0, "missing image sitemap entries");
  assert.equal(new Set(pages.map((url) => url.href)).size, pages.length, "duplicate sitemap page");

  await Promise.all(pages.map(async (url) => {
    assert.equal(url.origin, origin);
    assert.equal(url.search + url.hash, "", url.href);
    const page = await html(url.pathname);
    if (url.pathname === "/bacaan" || url.pathname.startsWith("/bacaan/")) {
      assert.ok(page.includes(`rel="canonical" href="${url.href}"`), url.href);
    }
  }));

  await Promise.all(images.map(async (url) => {
    assert.equal(url.origin, origin);
    await access(new URL(url.pathname.slice(1), output));
  }));
});

test("legacy Bacaan redirects are permanent, do not conflict, and lead to exported pages", async () => {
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
    assert.ok(!indexed.has(source) && indexed.has(target.pathname), source);
    await html(target.pathname);
  }
  assert.equal(paths.get("/berita"), "/bacaan?jenis=berita");
  assert.equal(paths.get("/berita/"), "/bacaan?jenis=berita");
  assert.equal(paths.get("/artikel/membagi-peran-agar-semua-anggota-regu-ikut-belajar"), "/bacaan/peran-anggota-regu");
});
