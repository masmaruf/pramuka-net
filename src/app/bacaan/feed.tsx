"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArticleCard } from "@/components/article/article-card";
import { PostOverlay, PostStack } from "@/components/magazine/post-card";
import { SectionHeader } from "@/components/magazine/section-header";
import { BacaanSidebar } from "@/components/magazine/sidebar";
import { TopicTiles } from "@/components/magazine/topic-tiles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ARTICLE_KIND_LABELS,
  BACAAN_KINDS,
  BACAAN_QUERY_LIMIT,
  bacaanHref,
  isBacaanKind,
  normalizeBacaanQuery,
  type BacaanKind,
} from "@/lib/article-kind";
import { api } from "@/lib/api-client";
import { categories } from "@/lib/data";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

const pageSize = 9;
const tabs: { kind?: BacaanKind; label: string }[] = [
  { label: "Semua" },
  ...BACAAN_KINDS.map((kind) => ({ kind, label: ARTICLE_KIND_LABELS[kind] })),
];

type PageState = { revision: number; articles: Article[]; nextCursor: string | null; error: string | null };
type PageRequest = { cursor: string | null };
const emptyArticles: Article[] = [];

function useBacaanPages(kind: BacaanKind | undefined, topic: string | undefined, query: string) {
  const [revision, setRevision] = useState(0);
  const [request, setRequest] = useState<PageRequest>({ cursor: null });
  const [state, setState] = useState<PageState | null>(null);
  const reload = useCallback(() => {
    setRequest({ cursor: null });
    setRevision((value) => value + 1);
  }, []);

  // Ganti halaman saat filter berubah: kursor halaman lama tidak berlaku
  // untuk hasil filter yang baru.
  const filtersKey = `${kind ?? ""}|${topic ?? ""}|${query}`;
  const prevFilters = useRef(filtersKey);
  useEffect(() => {
    if (prevFilters.current === filtersKey) return;
    prevFilters.current = filtersKey;
    reload();
  }, [filtersKey, reload]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ kanal: "bacaan", limit: String(pageSize) });
    if (kind) params.set("jenis", kind);
    if (topic) params.set("kategori", topic);
    if (query) params.set("q", query);
    if (request.cursor) params.set("cursor", request.cursor);
    api<{ articles: Article[]; nextCursor: string | null }>(`/api/articles?${params.toString()}`, { signal: controller.signal })
      .then((page) => setState((previous) => {
        const append = request.cursor !== null && previous?.revision === revision;
        return {
          revision,
          articles: append && previous ? [...previous.articles, ...page.articles] : page.articles,
          nextCursor: page.nextCursor,
          error: null,
        };
      }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : "Bacaan tidak dapat dimuat.";
        setState((previous) => request.cursor !== null && previous?.revision === revision
          ? { ...previous, error: message }
          : { revision, articles: emptyArticles, nextCursor: null, error: message });
      })
    return () => controller.abort();
  }, [request, revision, kind, topic, query]);

  const current = state?.revision === revision ? state : null;
  const isLoadingPage = !current || Boolean(
    request.cursor && current.nextCursor === request.cursor && !current.error,
  );
  function loadMore() {
    if (!current?.nextCursor || isLoadingPage) return;
    setRequest({ cursor: current.nextCursor });
  }

  return {
    articles: current?.articles ?? emptyArticles,
    isLoading: !current,
    isLoadingMore: Boolean(current && isLoadingPage),
    hasMore: Boolean(current?.nextCursor),
    error: current?.error ?? null,
    reload,
    loadMore,
  };
}

function changeFilters(href: string) {
  if (href !== window.location.pathname + window.location.search) {
    window.history.pushState(null, "", href);
  }
}

// Topik tanpa bacaan terbit disembunyikan agar pembaca tidak membuka filter yang pasti kosong.
function useTopicCounts() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    api<{ counts: Record<string, number> }>("/api/articles/kategori", { signal: controller.signal })
      .then((result) => setCounts(result.counts))
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return counts;
}

export function BacaanFeed() {
  const search = useSearchParams();
  const jenis = search.get("jenis");
  const kind = isBacaanKind(jenis) ? jenis : undefined;
  const topic = categories.find(({ slug }) => slug === search.get("kategori"))?.slug;
  const query = normalizeBacaanQuery(search.get("q"));
  const searchInput = useRef<HTMLInputElement>(null);
  const { articles, isLoading, isLoadingMore, hasMore, error, reload, loadMore } = useBacaanPages(kind, topic, query);
  const topicCounts = useTopicCounts();


  function applyQuery(value: string) {
    const nextQuery = normalizeBacaanQuery(value);
    if (searchInput.current) searchInput.current.value = nextQuery;
    changeFilters(bacaanHref(kind, topic, nextQuery));
  }

  return (
    <>
      <form
        action="/bacaan"
        method="get"
        role="search"
        aria-label="Pencarian bacaan"
        className="mb-5 space-y-2"
        onSubmit={(event) => {
          event.preventDefault();
          applyQuery(searchInput.current?.value ?? "");
        }}
      >
        {kind && <input type="hidden" name="jenis" value={kind} />}
        {topic && <input type="hidden" name="kategori" value={topic} />}
        <label htmlFor="bacaan-q" className="text-sm font-semibold">Cari bacaan</label>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            key={query}
            ref={searchInput}
            type="search"
            id="bacaan-q"
            name="q"
            defaultValue={query}
            maxLength={BACAAN_QUERY_LIMIT}
            enterKeyHint="search"
            aria-describedby="bacaan-search-hint"
            placeholder="Cari bacaan, mis. api unggun atau jambore"
            className="h-12 min-w-40 flex-1 bg-background text-base"
          />
          <Button type="submit" className="min-h-12">Cari</Button>
          {query && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => {
                applyQuery("");
                searchInput.current?.focus();
              }}
            >
              Hapus pencarian
            </Button>
          )}
        </div>
        <p id="bacaan-search-hint" className="text-sm text-muted-foreground">
          Cari di judul, isi bacaan, ringkasan, topik, dan tag.
        </p>
      </form>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b pb-3">
        <nav aria-label="Jenis bacaan" className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => {
            const href = bacaanHref(tab.kind, topic, query);
            return (
              <Link
                key={tab.label}
                href={href}
                prefetch={false}
                onNavigate={(event) => {
                  event.preventDefault();
                  changeFilters(href);
                }}
                aria-current={kind === tab.kind ? "page" : undefined}
                className={cn("inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  kind === tab.kind ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
        <label className="flex w-full max-w-full items-center gap-x-2 text-sm text-muted-foreground sm:w-auto">
          Topik
          <select
            value={topic ?? ""}
            onChange={(event) => changeFilters(bacaanHref(kind, event.target.value || undefined, query))}
            className="min-h-11 min-w-0 max-w-full flex-1 rounded-lg sm:flex-none border bg-background px-3 text-foreground focus-visible:outline-ring"
          >
            <option value="">Semua topik</option>
            {categories
              .filter(({ slug }) => !topicCounts || topicCounts[slug] > 0 || slug === topic)
              .map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </label>
      </div>
      {error && (
        <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border p-3 text-sm">
          <p>{articles.length ? "Bacaan berikutnya belum dapat dimuat." : "Bacaan terbaru dari komunitas belum dapat dimuat."}</p>
          <Button type="button" size="sm" variant="outline" onClick={articles.length && hasMore ? loadMore : reload}>Coba Lagi</Button>
        </div>
      )}
      <BacaanResults
        filterKey={bacaanHref(kind, topic, query)}
        articles={articles}
        showFeatured={!kind && !topic && !query}
        searching={!!query}
        isLoading={isLoading}
        isLoadingMore={isLoadingMore}
        hasMore={hasMore}
        onLoadMore={loadMore}
        hasError={!!error}
      />
    </>
  );
}

function BacaanResults({ articles, showFeatured, isLoading, isLoadingMore, hasMore, onLoadMore, hasError, searching, filterKey }: {
  articles: Article[];
  showFeatured: boolean;
  isLoading?: boolean;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  hasError?: boolean;
  searching?: boolean;
  filterKey?: string;
}) {
  // Tanpa filter: lima tulisan pertama menjadi mosaik sorotan; sisanya masuk grid "Terbaru".
  const spotlight = showFeatured ? articles.slice(0, 5) : [];
  const latest = showFeatured ? articles.slice(5) : articles;

  return (
    <>
      {showFeatured && (
        <>
          {isLoading && <div aria-hidden="true" className="mb-10 h-96 animate-pulse rounded-2xl bg-muted" />}
          {spotlight.length > 0 && (
            <section aria-label="Sorotan" className="mb-10 grid gap-4 lg:grid-cols-[3fr_2fr]">
              <PostOverlay post={spotlight[0]} size="lg" preload className="lg:h-full" />
              {spotlight.length > 1 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {spotlight.slice(1).map((post) => <PostStack key={post.id} post={post} />)}
                </div>
              )}
            </section>
          )}
          <section aria-labelledby="bacaan-topik" className="mb-10">
            <SectionHeader id="bacaan-topik" title="Jelajahi Topik" />
            <TopicTiles />
          </section>
        </>
      )}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
        <section aria-labelledby="bacaan-terbaru" className="min-w-0">
          <SectionHeader id="bacaan-terbaru" title={searching ? "Hasil pencarian" : "Terbaru"} />
          {searching !== undefined && (
            <p role="status" className={searching ? "mb-4 text-sm text-muted-foreground" : "sr-only"}>
              {searching ? `${articles.length} bacaan ditemukan${isLoading || hasError || hasMore ? " sejauh ini" : ""}.` : ""}
            </p>
          )}
          {isLoading && <p role="status" className="mb-4 text-sm text-muted-foreground">Memuat bacaan komunitas…</p>}
          {latest.length > 0 ? <BacaanGrid key={filterKey} articles={latest} /> : !isLoading && (!hasError || searching) && (
            <p className="rounded-2xl border border-dashed bg-card px-4 py-10 text-center text-muted-foreground">
              {searching
                ? (hasError ? "Bacaan tidak dapat diperiksa saat ini." : "Tidak ada bacaan yang cocok dengan pencarian ini.")
                : hasMore ? "Tidak ada bacaan yang cocok pada halaman yang dimuat." : "Belum ada bacaan terbaru untuk pilihan ini."}
            </p>
          )}
          {isLoadingMore && <p role="status" className="mt-4 text-sm text-muted-foreground">Memuat halaman berikutnya…</p>}
          {hasMore && (
            <div className="mt-8 text-center">
              <Button type="button" variant="outline" className="min-h-11" onClick={onLoadMore} disabled={isLoadingMore}>
                {isLoadingMore ? "Memuat bacaan…" : `Muat ${pageSize} bacaan lagi`}
              </Button>
            </div>
          )}
        </section>
        <aside aria-label="Sidebar" className="mt-12 lg:mt-0">
          <BacaanSidebar />
        </aside>
      </div>
    </>
  );
}

function BacaanGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {articles.map((article) => <ArticleCard key={article.id} article={article} compactMeta />)}
    </div>
  );
}
