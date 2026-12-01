import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Clock, Eye } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ARTICLE_KIND_LABELS, bacaanHref, isBacaanKind } from "@/lib/article-kind";
import { articleHref } from "@/lib/article-url";
import { articles } from "@/lib/data";
import { estimateReadTime } from "@/lib/reading";
import type { Article } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { ArticleCard } from "./article-card";
import { ArticleInteractions } from "./article-interactions";
import { ArticleShare } from "./article-share";
import { MarkCompleteButton } from "./mark-complete-button";
import { ReadingProgress } from "./reading-progress";

const siteUrl = "https://www.pramuka.net";
const siteLogo = { url: `${siteUrl}/icons/icon-512.png`, width: 512, height: 512, alt: "Logo Pramuka.net" };

function articleDetails(article: Article) {
  const { thumbnailUrl, thumbnailAlt, thumbnailWidth, thumbnailHeight } = article;
  return {
    url: new URL(articleHref(article), siteUrl).href,
    publishedAt: article.publishedAt ?? article.createdAt,
    image: thumbnailUrl
      ? { url: new URL(thumbnailUrl, siteUrl).href, alt: thumbnailAlt, width: thumbnailWidth, height: thumbnailHeight }
      : siteLogo,
    hasWideImage: !!thumbnailUrl && (!thumbnailWidth || !thumbnailHeight || thumbnailWidth >= thumbnailHeight * 1.5),
  };
}

export function staticArticleMetadata(article: Article): Metadata {
  const { url, image, publishedAt, hasWideImage } = articleDetails(article);
  return {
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

function getRelatedArticles(current: Article) {
  const currentTags = new Set(current.tags.map((tag) => tag.name.toLowerCase()));
  const bacaan = isBacaanKind(current.kind);
  return articles
    .filter((article) => article.id !== current.id && isBacaanKind(article.kind) === bacaan)
    .map((article) => {
      let score = article.category.id === current.category.id ? 2 : 0;
      for (const tag of article.tags) {
        if (currentTags.has(tag.name.toLowerCase())) score += 3;
      }
      return { article, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/** Only use with repository-authored articles. Contributor content is rendered separately. */
export function StaticArticle({ article }: { article: Article }) {
  const kind = isBacaanKind(article.kind) ? article.kind : undefined;
  const channel = kind ? { label: "Bacaan", href: "/bacaan" } : { label: "Materi", href: "/artikel" };
  const topicHref = kind
    ? bacaanHref(kind, article.category.slug)
    : `/artikel?${new URLSearchParams({ kategori: article.category.slug })}`;
  const readTime = estimateReadTime(article.content);
  const related = getRelatedArticles(article);
  // Match the authored section convention without reparsing or rewriting the body.
  const sections = Array.from(article.content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g));
  const hasToc = sections.length >= 2;
  const { url, image, publishedAt } = articleDetails(article);
  const { thumbnailUrl, thumbnailAlt, thumbnailWidth, thumbnailHeight } = article;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": kind === "berita" ? "NewsArticle" : "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "id-ID",
    articleSection: article.category.name,
    image: thumbnailUrl ? [{ "@type": "ImageObject", url: image.url, width: image.width, height: image.height }] : undefined,
    author: { "@type": article.author.id === "redaksi" ? "Organization" : "Person", name: article.author.name },
    datePublished: publishedAt,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    publisher: {
      "@type": "Organization",
      name: "Pramuka.net",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: siteLogo.url, width: siteLogo.width, height: siteLogo.height },
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
      { "@type": "ListItem", position: 2, name: channel.label, item: `${siteUrl}${channel.href}` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      <ReadingProgress />
      <nav aria-label="Jejak navigasi" className="mx-auto mb-7 max-w-4xl">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <li><Link href="/" className="hover:underline">Beranda</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={channel.href} className="hover:underline">{channel.label}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="min-w-0 max-w-full truncate font-medium text-foreground" aria-current="page">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mx-auto mb-8 max-w-4xl border-t-2 border-primary pt-6 sm:pt-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {kind && <Badge>{ARTICLE_KIND_LABELS[kind]}</Badge>}
            <Link href={topicHref} className="rounded-full hover:underline">
              <Badge variant="secondary">{article.category.name}</Badge>
            </Link>
            {article.isEditorPick && <Badge className="bg-accent text-accent-foreground">Editor Pick</Badge>}
          </div>
          <h1 className="max-w-[24ch] text-3xl leading-tight font-bold break-words sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2 font-medium text-foreground">
                <Avatar className="size-8" aria-hidden="true">
                  <AvatarFallback className="text-xs">{getInitials(article.author.name)}</AvatarFallback>
                </Avatar>
                {article.author.name}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="size-4" />
                <time dateTime={publishedAt}>
                  {new Date(publishedAt).toLocaleDateString("id-ID", {
                    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
                  })}
                </time>
              </span>
              <span className="flex items-center gap-1.5"><Clock aria-hidden="true" className="size-4" />{readTime} menit baca</span>
              {article.views > 0 && (
                <span className="flex items-center gap-1.5"><Eye aria-hidden="true" className="size-4" />{article.views.toLocaleString("id-ID")} kali dibaca</span>
              )}
            </div>
            <MarkCompleteButton slug={article.slug} />
          </div>
        </header>

        {thumbnailUrl && (
          <div className="mx-auto mb-8 max-w-4xl sm:mb-12">
            {thumbnailWidth && thumbnailHeight ? (
              <Image
                src={thumbnailUrl}
                alt={thumbnailAlt ?? ""}
                width={thumbnailWidth}
                height={thumbnailHeight}
                className="h-auto w-full rounded-xl"
                unoptimized
                loading="eager"
                fetchPriority="high"
              />
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={thumbnailUrl}
                  alt={thumbnailAlt ?? ""}
                  fill
                  className="object-cover"
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            )}
          </div>
        )}

        <div className={hasToc ? "article-layout article-layout-with-toc" : "article-layout"}>
          {hasToc && (
            <nav className="article-toc rounded-xl border bg-card p-4 text-sm text-card-foreground" aria-labelledby="article-toc-title">
              <p id="article-toc-title" className="mb-2 font-heading font-bold">Dalam tulisan ini</p>
              <ol className="list-decimal space-y-1 ps-5 marker:text-muted-foreground">
                {sections.map(([, id, title]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="block rounded-sm py-1.5 leading-snug text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary" dangerouslySetInnerHTML={{ __html: title }} />
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="min-w-0">
            <div className="article-body" dangerouslySetInnerHTML={{ __html: article.content }} />
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => <Badge key={tag.id} variant="outline">#{tag.name}</Badge>)}
              </div>
              <ArticleShare url={url} title={article.title} />
            </div>
            <ArticleInteractions slug={article.slug} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <>
          <Separator className="my-10" />
          <section aria-labelledby="related-articles-title">
            <h2 id="related-articles-title" className="mb-6 text-2xl font-bold">{channel.label} Terkait</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map(({ article: relatedArticle }) => <ArticleCard key={relatedArticle.id} article={relatedArticle} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
