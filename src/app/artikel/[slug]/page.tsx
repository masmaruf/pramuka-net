import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Eye, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArticleCard } from "@/components/article/article-card";
import { ArticleInteractions } from "@/components/article/article-interactions";
import { ArticleShare } from "@/components/article/article-share";
import { MarkCompleteButton } from "@/components/article/mark-complete-button";
import { ARTICLE_KIND_LABELS, bacaanHref, isBacaanKind } from "@/lib/article-kind";
import { articles, getArticleBySlug } from "@/lib/data";
import { getInitials } from "@/lib/utils";
import { estimateReadTime } from "@/lib/reading";
import type { Article } from "@/lib/types";
import { ReadingProgress } from "@/components/article/reading-progress";

const siteUrl = "https://www.pramuka.net";
const siteLogo = { url: `${siteUrl}/icons/icon-512.png`, width: 512, height: 512, alt: "Logo Pramuka.net" };

function getArticleMetadata(article: Article) {
  const { thumbnailUrl, thumbnailAlt, thumbnailWidth, thumbnailHeight } = article;
  const image = thumbnailUrl
    ? {
        url: new URL(thumbnailUrl, siteUrl).href,
        alt: thumbnailAlt ?? article.title,
        width: thumbnailWidth,
        height: thumbnailHeight,
      }
    : siteLogo;

  return {
    url: `${siteUrl}/artikel/${article.slug}`,
    image,
    publishedAt: article.publishedAt ?? article.createdAt,
    hasWideImage: !!thumbnailUrl && (
      image.width === undefined || image.height === undefined || image.width >= image.height * 1.5
    ),
  };
}

function getRelatedArticles(current: typeof articles[0], all: typeof articles, max = 3) {
  const currentTags = new Set(current.tags.map((t) => t.name.toLowerCase()));
  const scored = all
    .filter((a) => a.id !== current.id && isBacaanKind(a.kind) === isBacaanKind(current.kind))
    .map((a) => {
      let score = 0;
      if (a.category.id === current.category.id) score += 2;
      a.tags.forEach((t) => { if (currentTags.has(t.name.toLowerCase())) score += 3; });
      return { article: a, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, max).map((s) => s.article);
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };
  const { url, image, publishedAt, hasWideImage } = getArticleMetadata(article);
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
      tags: article.tags.map((t) => t.name),
    },
    twitter: {
      card: hasWideImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.excerpt,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const readTime = estimateReadTime(article.content);

  const isHtmlContent = article.content.startsWith("<");
  const paragraphs = isHtmlContent ? [] : article.content.split("\n");
  const related = getRelatedArticles(article, articles);
  const kind = isBacaanKind(article.kind) ? article.kind : undefined;
  const channel = kind ? { label: "Bacaan", href: bacaanHref(kind) } : { label: "Materi", href: "/artikel" };
  const topicHref = kind ? bacaanHref(kind, article.category.slug) : `/artikel?kategori=${article.category.slug}`;
  const { url: articleUrl, image, publishedAt } = getArticleMetadata(article);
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
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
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
      {
        "@type": "ListItem",
        position: 2,
        name: channel.label,
        item: `${siteUrl}${channel.href}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.category.name,
        item: `${siteUrl}${topicHref}`,
      },
      { "@type": "ListItem", position: 4, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
    />
    <ReadingProgress />
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-primary">Beranda</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={channel.href} className="hover:text-primary">
              {channel.label}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={topicHref} className="hover:text-primary">
              {article.category.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-64 truncate font-medium text-foreground sm:max-w-md">
            {article.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{article.category.name}</Badge>
          {kind && <Badge>{ARTICLE_KIND_LABELS[kind]}</Badge>}
          {article.isEditorPick && (
            <Badge className="bg-accent text-accent-foreground">
              Editor Pick
            </Badge>
          )}
        </div>

        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">
                {getInitials(article.author.name)}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">
              {article.author.name}
            </span>
          </div>
          <span className="flex items-center gap-1">
            <Calendar aria-hidden="true" className="h-4 w-4" />
            <time dateTime={publishedAt}>
              {new Date(publishedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Jakarta",
              })}
            </time>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {readTime} menit baca
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            {article.views.toLocaleString("id-ID")} views
          </span>
        </div>
        <div className="mt-6">
          <MarkCompleteButton slug={article.slug} />
        </div>
      </header>

      {/* Cover */}
      {thumbnailUrl && (
        thumbnailWidth && thumbnailHeight ? (
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt ?? ""}
            width={thumbnailWidth}
            height={thumbnailHeight}
            className="mb-8 h-auto w-full rounded-xl"
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
        ) : (
          <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl">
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
        )
      )}

      <Separator className="mb-8" />

      {/* Content */}
      {isHtmlContent ? (
        <article
          className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground [&_figure]:my-8 [&_figure_img]:h-auto [&_figure_img]:w-full [&_figure_img]:rounded-xl [&_figcaption]:mt-2 [&_figcaption]:text-sm [&_figcaption]:leading-relaxed [&_figcaption]:text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      ) : (
        <article className="prose prose-lg max-w-none">
          {paragraphs.map((line, i) => {
            const trimmed = line.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="mt-8 mb-4 text-2xl font-bold text-foreground"
                >
                  {trimmed.slice(3)}
                </h2>
              );
            }

            if (trimmed.startsWith("### ")) {
              return (
                <h3
                  key={i}
                  className="mt-6 mb-3 text-xl font-semibold text-foreground"
                >
                  {trimmed.slice(4)}
                </h3>
              );
            }

            if (trimmed.startsWith("- **")) {
              const match = trimmed.match(/^- \*\*(.+?)\*\*\s*[-–—]?\s*(.*)$/);
              if (match) {
                return (
                  <li key={i} className="ml-6 mb-1 list-disc text-muted-foreground">
                    <strong className="text-foreground">{match[1]}</strong>
                    {match[2] && ` — ${match[2]}`}
                  </li>
                );
              }
            }

            if (trimmed.startsWith("- ")) {
              return (
                <li key={i} className="ml-6 mb-1 list-disc text-muted-foreground">
                  {trimmed.slice(2)}
                </li>
              );
            }

            if (/^\d+\.\s/.test(trimmed)) {
              const text = trimmed.replace(/^\d+\.\s/, "");
              const boldMatch = text.match(/^\*\*(.+?)\*\*\s*[-–—]?\s*(.*)$/);
              if (boldMatch) {
                return (
                  <li
                    key={i}
                    className="ml-6 mb-1 list-decimal text-muted-foreground"
                  >
                    <strong className="text-foreground">{boldMatch[1]}</strong>
                    {boldMatch[2] && ` — ${boldMatch[2]}`}
                  </li>
                );
              }
              return (
                <li
                  key={i}
                  className="ml-6 mb-1 list-decimal text-muted-foreground"
                >
                  {text}
                </li>
              );
            }

            if (trimmed.startsWith("|")) {
              return null;
            }

            return (
              <p key={i} className="mb-4 leading-relaxed text-muted-foreground">
                {trimmed}
              </p>
            );
          })}
        </article>
      )}

      {/* Tags + Share */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag.id} variant="outline">
              #{tag.name}
            </Badge>
          ))}
        </div>
        <ArticleShare slug={article.slug} title={article.title} />
      </div>

      {/* Like, Bookmark, Comments */}
      <ArticleInteractions slug={article.slug} />

      <Separator className="my-10" />

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold">Artikel Terkait</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
    </>
  );
}
