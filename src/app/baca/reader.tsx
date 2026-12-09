"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArticleInteractions } from "@/components/article/article-interactions";
import { ArticleShare } from "@/components/article/article-share";
import { RelatedArticles } from "@/components/article/related-articles";
import { WidgetKirim, WidgetPilihan } from "@/components/magazine/sidebar";
import { MarkCompleteButton } from "@/components/article/mark-complete-button";
import { ReadingProgress } from "@/components/article/reading-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api-client";
import { isBacaanKind } from "@/lib/article-kind";
import type { Contribution } from "@/lib/article-store";
import { articleHref } from "@/lib/article-url";

const genericMetadata = [
  'link[rel="canonical"]', 'meta[name="description"]', 'meta[name="robots"]',
  'meta[name^="twitter:"]', 'meta[property^="og:"]',
].map((selector) => `${selector}:not([data-article-meta])`).join(", ");

export function ContributionReader() {
  const [article, setArticle] = useState<Contribution | null>(null);
  const [error, setError] = useState<"missing" | "retry" | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!document.head.querySelector("[data-article-meta]")) return;
    const title = document.querySelector("#article-preview h1")?.textContent;
    if (!title) return;
    const path = window.location.pathname;
    const fullTitle = `${title} | Pramuka.net`;
    // Next hydrates the generic shell's metadata; retain the article head sent by Pages.
    function restoreArticleMetadata() {
      if (window.location.pathname !== path) return;
      if (document.title !== fullTitle) document.title = fullTitle;
      for (const element of document.head.querySelectorAll(genericMetadata)) {
        // Keep Next's DOM nodes mounted so a subsequent client navigation can dispose of them.
        element.removeAttribute(element.tagName === "LINK" ? "rel" : element.hasAttribute("name") ? "name" : "property");
      }
    }
    restoreArticleMetadata();
    const observer = new MutationObserver(restoreArticleMetadata);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const { pathname, search } = window.location;
    const match = /^\/bacaan\/([a-z0-9-]+)\/?$/.exec(pathname);
    const key = match?.[1] ?? new URLSearchParams(search).get("artikel");
    if (!key) return;
    const controller = new AbortController();
    const { signal } = controller;
    api<{ article: Contribution }>(`/api/articles/${encodeURIComponent(key)}?ringkas=1`, { signal }).then(
      ({ article }) => { if (!signal.aborted) setArticle(article); },
      (cause: unknown) => {
        if (signal.aborted) return;
        if (cause instanceof ApiError && cause.status === 404) {
          document.getElementById("article-preview")?.replaceChildren();
          setError("missing");
        } else {
          setError("retry");
        }
      },
    );
    return () => controller.abort();
  }, [revision]);

  if (error === "missing") return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Artikel tidak tersedia lagi</h1>
      <a href="/bacaan" className="text-primary underline">Kembali ke Bacaan Pramuka</a>
    </div>
  );
  if (error === "retry") return (
    <div role="status" className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 px-4 py-4 text-sm">
      Interaksi artikel belum bisa dimuat.
      <Button variant="outline" onClick={() => { setError(null); setRevision((value) => value + 1); }}>Coba Lagi</Button>
    </div>
  );
  if (!article) return null;

  // Kolom samping disediakan HTML server (#article-aside-extra); widget dinamis dimasukkan lewat portal.
  const aside = document.getElementById("article-aside-extra");

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <ReadingProgress />
      {aside && createPortal(
        <>
          <WidgetPilihan exclude={article.permalinkSlug ?? article.slug} rows={3} />
          <WidgetKirim />
        </>,
        aside,
      )}
      <div className="max-w-[68ch] lg:ml-20">
        {article.tags.length > 0 && (
          <ul aria-label="Tag artikel" className="mb-6 flex flex-wrap gap-2">
            {article.tags.map((tag) => <li key={tag.id}><Badge variant="secondary">{tag.name}</Badge></li>)}
          </ul>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <MarkCompleteButton slug={article.slug} />
          <ArticleShare url={new URL(articleHref(article), "https://www.pramuka.net").href} title={article.title} />
        </div>
        <ArticleInteractions slug={article.slug} />
      </div>
      <RelatedArticles article={article} channelLabel={isBacaanKind(article.kind) ? "Bacaan" : "Materi"} />
    </div>
  );
}
