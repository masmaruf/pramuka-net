// Metadata + detail URL artikel statis. Dipakai halaman server
// (generateMetadata) dan komponen artikel — dipisah dari
// static-article.tsx supaya komponennya boleh jadi client component
// (detail Bacaan memuat versi DB saat runtime).
import type { Metadata } from "next";
import { articleHref } from "./article-url";
import type { Article } from "./types";

export const siteUrl = "https://www.pramuka.net";
export const siteLogo = { url: `${siteUrl}/icons/icon-512.png`, width: 512, height: 512, alt: "Logo Pramuka.net" };

export function articleDetails(article: Article) {
  const { thumbnailUrl, thumbnailAlt, thumbnailWidth, thumbnailHeight } = article;
  return {
    url: new URL(articleHref(article), siteUrl).href,
    publishedAt: article.publishedAt ?? article.createdAt,
    image: thumbnailUrl
      ? { url: new URL(thumbnailUrl, siteUrl).href, alt: thumbnailAlt?.trim() || article.title, width: thumbnailWidth, height: thumbnailHeight }
      : { ...siteLogo, alt: article.title },
    hasWideImage: !!thumbnailUrl && (!thumbnailWidth || !thumbnailHeight || thumbnailWidth >= thumbnailHeight * 1.5),
  };
}

export function staticArticleMetadata(article: Article): Metadata {
  const { url, image, publishedAt, hasWideImage } = articleDetails(article);
  return {
    keywords: article.seoKeywords ?? article.tags.map((tag) => tag.name),
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    alternates: { canonical: url },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt,
      siteName: "Pramuka.net",
      locale: "id_ID",
      images: [image],
      publishedTime: publishedAt,
      section: article.category.name,
      authors: [article.author.name],
      tags: article.tags.map((tag) => tag.name),
    },
    twitter: {
      card: hasWideImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.excerpt,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
