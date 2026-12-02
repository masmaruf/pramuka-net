"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
import { ArticleInteractions } from "@/components/article/article-interactions";
import { ArticleShare } from "@/components/article/article-share";
import { RelatedArticles } from "@/components/article/related-articles";
import { ArticleThumbnail } from "@/components/article/article-thumbnail";
import { MarkCompleteButton } from "@/components/article/mark-complete-button";
import { ReadingProgress } from "@/components/article/reading-progress";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api-client";
import { ARTICLE_KIND_LABELS, bacaanHref, isBacaanKind } from "@/lib/article-kind";
import type { Contribution } from "@/lib/article-store";
import { articleHref, isContributionSlug } from "@/lib/article-url";

type Result = { article: Contribution } | { notFound: boolean; withdrawn?: boolean };

export function ReadingStatus() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p role="status" className="text-muted-foreground">Memuat artikel…</p>
    </div>
  );
}

export function ContributionReader() {
  const slug = useSearchParams().get("artikel");
  return slug && isContributionSlug(slug)
    ? <LoadContribution key={slug} slug={slug} />
    : <MissingArticle notFound />;
}

function LoadContribution({ slug }: { slug: string }) {
  const router = useRouter();
  const [result, setResult] = useState<Result | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    api<{ article: Contribution }>(`/api/articles/${encodeURIComponent(slug)}`, { signal }).then(
      ({ article }) => {
        if (!signal.aborted) setResult(article?.status === "diterima" ? { article } : { notFound: true });
      },
      (error: Error) => {
        if (!signal.aborted) setResult({
          notFound: error instanceof ApiError && error.status === 404,
          withdrawn: error instanceof ApiError &&
            (error.data as { withdrawn?: boolean } | undefined)?.withdrawn === true,
        });
      },
    );
    return () => controller.abort();
  }, [slug, revision]);

  // Artikel yang sudah punya permalink kanonis tidak lagi dibaca lewat
  // URL query: pindah ke /bacaan/<permalink> (301 utama ada di _redirects;
  // ini penutup bila aturan edge tidak jalan, mis. dari cache lama).
  useEffect(() => {
    if (result && "article" in result && result.article.permalinkSlug) {
      router.replace(articleHref(result.article));
    }
  }, [result, router]);

  if (!result) return <ReadingStatus />;
  if ("article" in result) return <ReadArticle article={result.article} />;
  return <MissingArticle notFound={result.notFound} withdrawn={result.withdrawn} onRetry={() => {
    setResult(null);
    setRevision((revision) => revision + 1);
  }} />;
}

function MissingArticle({ notFound, withdrawn, onRetry }: { notFound: boolean; withdrawn?: boolean; onRetry?: () => void }) {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-20 text-center">
      {notFound && <p className="text-sm font-semibold text-primary">404</p>}
      <h1 className="text-3xl font-bold">{withdrawn ? "Artikel Ditarik" : notFound ? "Artikel Tidak Ditemukan" : "Artikel Belum Bisa Dimuat"}</h1>
      <p className="text-muted-foreground">
        {withdrawn ? "Artikel ini sudah ditarik dari publikasi oleh moderator." : notFound ? "Artikel ini tidak tersedia untuk publik." : "Coba lagi untuk memuat artikel."}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {!notFound && <Button onClick={onRetry}>Coba Lagi</Button>}
        <Link href="/artikel" className={buttonVariants({ variant: "outline" })}>Kembali ke Katalog</Link>
      </div>
    </div>
  );
}

function ReadArticle({ article }: { article: Contribution }) {
  const kind = isBacaanKind(article.kind) ? article.kind : undefined;
  const readTime = Math.max(1, Math.round(article.wordCount / 180));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <ReadingProgress />
      <nav aria-label="Kembali ke katalog" className="mb-6">
        <Link href={kind ? bacaanHref(kind) : "/artikel"} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" /> {kind ? "Bacaan Pramuka" : "Materi Pramuka"}
        </Link>
      </nav>
      <article>
        <header className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{article.category.name}</Badge>
            {kind && <Badge>{ARTICLE_KIND_LABELS[kind]}</Badge>}
            {article.isEditorPick && <Badge><Star aria-hidden="true" /> Editor Pick</Badge>}
          </div>
          <h1 className="break-words text-3xl font-bold leading-tight sm:text-4xl">{article.title}</h1>
          <p className="whitespace-pre-line break-words text-lg text-muted-foreground">{article.excerpt}</p>
          <p className="break-words text-sm text-muted-foreground">
            {article.author.name} · {new Date(article.publishedAt ?? article.createdAt).toLocaleDateString("id-ID", {
              day: "numeric", month: "long", year: "numeric",
            })} · {readTime} menit baca
          </p>
        </header>
        {article.thumbnailUrl && (
          <ArticleThumbnail src={article.thumbnailUrl} className="mb-8 rounded-xl" />
        )}
        <div className="space-y-5 break-words text-base leading-relaxed sm:text-lg">
          {article.content.split(/\n[^\S\n]*\n(?:[^\S\n]*\n)*/).map((paragraph, index) => (
            <p key={index} className="whitespace-pre-wrap">{paragraph}</p>
          ))}
        </div>
        {article.tags.length > 0 && (
          <ul aria-label="Tag artikel" className="my-8 flex flex-wrap gap-2">
            {article.tags.map((tag) => <li key={tag.id}><Badge variant="secondary">{tag.name}</Badge></li>)}
          </ul>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <MarkCompleteButton slug={article.slug} />
          <ArticleShare
            url={new URL(articleHref(article), window.location.origin).href}
            title={article.title}
          />
        </div>
      </article>
      <ArticleInteractions slug={article.slug} />
      <RelatedArticles article={article} channelLabel={kind ? "Bacaan" : "Materi"} />
    </div>
  );
}
