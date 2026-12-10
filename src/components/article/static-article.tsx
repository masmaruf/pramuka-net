
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Eye } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ARTICLE_KIND_LABELS, bacaanHref, isBacaanKind } from "@/lib/article-kind";
import { estimateReadTime } from "@/lib/reading";
import type { Article } from "@/lib/types";
import { getInitials } from "@/lib/utils";
import { extractPlainHeadings, isPlainHeading, plainHeadingId } from "@/lib/plain-headings";
import { articleDetails, siteLogo, siteUrl } from "@/lib/article-meta";
import { TopicBadge } from "@/components/magazine/topic-badge";
import { staticCoverSet } from "@/lib/cover-src";
import { WidgetKirim, WidgetPilihan } from "@/components/magazine/sidebar";
import { RelatedArticles } from "./related-articles";
import type { ReactNode } from "react";
import { ArticleInteractions } from "./article-interactions";
import { ArticleShare } from "./article-share";
import { MarkCompleteButton } from "./mark-complete-button";
import { ReadingProgress } from "./reading-progress";

/**
 * Konten kontributor disimpan sebagai teks biasa (paragraf dipisah baris
 * kosong, daftar diawali "• "). Render seperti pembaca /baca: tiap blok
 * jadi <p>, baris "• " yang berurutan jadi <ul>, dan blok satu baris
 * pendek (bukan blok pertama) jadi <h2> ber-id agar daftar isi muncul.
 * Artikel redaksi (HTML) tetap dirender seperti sebelumnya.
 */
function PlainTextBody({ content }: { content: string }) {
  const blocks = content.split(/\n[^\S\n]*\n(?:[^\S\n]*\n)*/);
  const nodes: ReactNode[] = [];
  const usedIds = new Set<string>();
  let list: string[] = [];
  const flushList = () => {
    if (list.length === 0) return;
    const items = list;
    list = [];
    nodes.push(
      <ul key={`daftar-${nodes.length}`}>
        {items.map((item, index) => (
          <li key={index}>{item.replace(/^•\s*/, "")}</li>
        ))}
      </ul>,
    );
  };
  let firstBlock = true;
  blocks.forEach((block, blockIndex) => {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.length === 0) return;
    const isFirst = firstBlock;
    firstBlock = false;
    if (lines.every((line) => line.startsWith("• "))) {
      list.push(...lines);
      return;
    }
    flushList();
    if (lines.length === 1 && !isFirst && isPlainHeading(lines[0])) {
      nodes.push(
        <h2 key={`judul-${blockIndex}`} id={plainHeadingId(lines[0], usedIds)}>
          {lines[0]}
        </h2>,
      );
      return;
    }
    nodes.push(
      <p key={`paragraf-${blockIndex}`} className="whitespace-pre-wrap">
        {block.trim()}
      </p>,
    );
  });
  flushList();
  return <>{nodes}</>;
}

export function StaticArticle({ article }: { article: Article }) {
  const kind = isBacaanKind(article.kind) ? article.kind : undefined;
  const channel = kind ? { label: "Bacaan & Berita", href: "/bacaan" } : { label: "Materi Belajar", href: "/artikel" };
  const topicHref = kind
    ? bacaanHref(kind, article.category.slug)
    : `/artikel?${new URLSearchParams({ kategori: article.category.slug })}`;
  const readTime = estimateReadTime(article.content);
  const isPlainText = !article.content.includes("<");
  // Daftar isi: artikel HTML memakai <h2 id> yang ditulis penulis;
  // artikel teks biasa memakai judul bagian hasil deteksi (aturan yang
  // sama dengan PlainTextBody di atas).
  const sections = isPlainText
    ? extractPlainHeadings(article.content)
    : Array.from(article.content.matchAll(/<h2 id="([a-z0-9-]+)">([^<]+)<\/h2>/g)).map(([, id, title]) => ({ id, title }));
  const hasToc = sections.length >= 2;
  const { url, image, publishedAt } = articleDetails(article);
  const { thumbnailUrl, thumbnailAlt, thumbnailWidth, thumbnailHeight } = article;
  const coverSet = thumbnailUrl ? staticCoverSet(thumbnailUrl) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": kind === "berita" ? "NewsArticle" : "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "id-ID",
    articleSection: article.category.name,
    keywords: article.tags.map((tag) => tag.name),
    isAccessibleForFree: true,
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      <ReadingProgress />
      <div className="mb-5 max-w-4xl">
        <Link
          href={channel.href}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Kembali ke {channel.label}
        </Link>
      </div>
      <nav aria-label="Jejak navigasi" className="mb-7 max-w-4xl">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <li><Link href="/" className="hover:underline">Beranda</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={channel.href} className="hover:underline">{channel.label}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="min-w-0 max-w-full truncate font-medium text-foreground" aria-current="page">{article.title}</li>
        </ol>
      </nav>

      <article>
        <header className="mb-8 max-w-4xl border-t-2 border-primary pt-6 sm:pt-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {kind && <Badge>{ARTICLE_KIND_LABELS[kind]}</Badge>}
            <TopicBadge slug={article.category.slug} name={article.category.name} href={topicHref} />
            {article.isEditorPick && <Badge className="bg-accent text-accent-foreground">Editor Pick</Badge>}
          </div>
          <h1 className="max-w-[24ch] text-3xl leading-tight font-extrabold break-words text-balance sm:text-5xl">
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
          <ArticleShare url={url} title={article.title} className="mt-4 lg:hidden" />
        </header>

        <div className="flex flex-col gap-x-12 gap-y-8 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
          <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            {thumbnailUrl && (
              <div className="mb-8">
                {coverSet ? (
                  // eslint-disable-next-line @next/next/no-img-element -- export statis tanpa optimizer; srcset disiapkan sendiri
                  <img
                    src={coverSet.src}
                    srcSet={coverSet.srcSet}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    alt={thumbnailAlt ?? ""}
                    width={thumbnailWidth}
                    height={thumbnailHeight}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-auto w-full rounded-xl"
                  />
                ) : thumbnailWidth && thumbnailHeight ? (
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
            <div className="lg:grid lg:grid-cols-[3.5rem_minmax(0,68ch)] lg:gap-6">
              <div className="hidden lg:block">
                <div className="sticky top-[calc(var(--site-header-height)+1.5rem)]">
                  <ArticleShare rail url={url} title={article.title} />
                </div>
              </div>
            <div className="min-w-0 text-[1.0625rem]">
              {isPlainText ? (
                <div className="article-body">
                  <PlainTextBody content={article.content} />
                </div>
              ) : (
                <div className="article-body" dangerouslySetInnerHTML={{ __html: article.content }} />
              )}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => <Badge key={tag.id} variant="outline">#{tag.name}</Badge>)}
                </div>
                <ArticleShare url={url} title={article.title} />
              </div>
              <ArticleInteractions slug={article.slug} />
            </div>
            </div>
          </div>
          {hasToc && (
            <div className="order-first lg:order-none lg:col-start-2 lg:row-start-1">
              <details className="article-toc rounded-xl border bg-card p-4 text-sm text-card-foreground">
                <summary className="min-h-11 py-2.5 font-heading font-bold">
                  <span>Daftar isi artikel</span>
                  <span className="ms-2 text-xs font-normal text-muted-foreground">{sections.length} bagian</span>
                </summary>
                <nav aria-label="Daftar isi artikel" className="mt-3">
                  <ol className="list-decimal space-y-1 ps-5 marker:text-muted-foreground">
                    {sections.map(({ id, title }) => (
                      <li key={id}>
                        {isPlainText ? (
                          <a href={`#${id}`} className="block rounded-sm py-2.5 leading-snug text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary">{title}</a>
                        ) : (
                          <a href={`#${id}`} className="block rounded-sm py-2.5 leading-snug text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary" dangerouslySetInnerHTML={{ __html: title }} />
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
            </div>
          )}
          <div className="order-last space-y-8 lg:sticky lg:top-[calc(var(--site-header-height)+1.5rem)] lg:order-none lg:col-start-2 lg:row-start-2 lg:max-h-[calc(100svh-var(--site-header-height)-3rem)] lg:self-start lg:overflow-y-auto">
            <WidgetPilihan rows={3} />
            <WidgetKirim />
          </div>
        </div>
      </article>

      <RelatedArticles article={article} channelLabel={channel.label} />
    </div>
  );
}
