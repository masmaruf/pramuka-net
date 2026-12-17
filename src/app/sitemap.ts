import type { MetadataRoute } from "next";
import { bacaanAwal } from "@/lib/bacaan-seed";
import { articles, categories, mergeArticles, programs } from "@/lib/data";
import { articleHref } from "@/lib/article-url";
import { siteUrl } from "@/lib/article-meta";

const staticPages = [
  "/",
  "/artikel",
  "/bacaan",
  "/event",
  "/faq",
  "/panduan",
  "/kebijakan",
  "/tentang",
  "/hubungi",
  "/syarat",
  "/privasi",
  "/rekomendasi",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...staticPages.map((path) => ({ url: new URL(path, siteUrl).href })),
    ...programs.map(({ slug }) => ({ url: new URL(`/program/${slug}`, siteUrl).href })),
    ...categories.map(({ slug }) => ({ url: new URL(`/topik/${slug}`, siteUrl).href })),
  ];
  const content = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const article of mergeArticles(bacaanAwal, articles)) {
    const href = articleHref(article);
    // Hanya halaman yang diekspor statis yang masuk sitemap statis.
    // Detail Bacaan (/bacaan/<slug>) disajikan Pages Function dan
    // ditambahkan ke sitemap saat runtime oleh functions/sitemap.xml.js
    // dari D1 — memasukkannya di sini akan menggandakan entri di sitemap live.
    if (!href.startsWith("/artikel/")) continue;
    const url = new URL(href, siteUrl).href;
    content.set(url, {
      url,
      ...(article.thumbnailUrl?.startsWith("/images/") ? { images: [new URL(article.thumbnailUrl, siteUrl).href] } : {}),
    });
  }

  return [...pages, ...content.values()];
}
