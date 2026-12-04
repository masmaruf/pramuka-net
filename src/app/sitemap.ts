import type { MetadataRoute } from "next";
import { categories, articles, mergeArticles, programs } from "@/lib/data";
import { getBacaanAwal } from "@/lib/bacaan-awal";
import { articleHref } from "@/lib/article-url";
import { siteUrl } from "@/lib/article-meta";

const staticPages = [
  "/",
  "/artikel",
  "/bacaan",
  "/event",
  "/leaderboard",
  "/badge",
  "/faq",
  "/panduan",
  "/kebijakan",
  "/tentang",
  "/hubungi",
  "/syarat",
  "/privasi",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...staticPages.map((path) => ({ url: new URL(path, siteUrl).href })),
    ...programs.map(({ slug }) => ({ url: new URL(`/program/${slug}`, siteUrl).href })),
  ];
  const content = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const article of mergeArticles(getBacaanAwal(categories), articles)) {
    const url = new URL(articleHref(article), siteUrl).href;
    content.set(url, {
      url,
      ...(article.thumbnailUrl?.startsWith("/images/") ? { images: [new URL(article.thumbnailUrl, siteUrl).href] } : {}),
    });
  }

  return [...pages, ...content.values()];
}
