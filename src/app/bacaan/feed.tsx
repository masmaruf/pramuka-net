"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArticleCard } from "@/components/article/article-card";
import { Button } from "@/components/ui/button";
import { ARTICLE_KIND_LABELS, BACAAN_KINDS, bacaanHref, isBacaanKind, type BacaanKind } from "@/lib/article-kind";
import { usePublicArticles } from "@/lib/article-store";
import { bacaanAwal, categories } from "@/lib/data";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

const pageSize = 9;
const tabs: { kind?: BacaanKind; label: string }[] = [
  { label: "Semua" },
  ...BACAAN_KINDS.map((kind) => ({ kind, label: ARTICLE_KIND_LABELS[kind] })),
];

function changeFilters(href: string) {
  if (href !== window.location.pathname + window.location.search) {
    window.history.pushState(null, "", href);
  }
}

export function BacaanArchive() {
  return <BacaanResults articles={bacaanAwal} showFeatured />;
}

export function BacaanFeed() {
  const search = useSearchParams();
  const jenis = search.get("jenis");
  const kind = isBacaanKind(jenis) ? jenis : undefined;
  const topic = categories.find(({ slug }) => slug === search.get("kategori"))?.slug;
  const { articles, isLoading, error, reload } = usePublicArticles("bacaan");
  const sorted = useMemo(() => [...articles, ...bacaanAwal].sort((a, b) =>
    Date.parse(b.publishedAt ?? b.createdAt) - Date.parse(a.publishedAt ?? a.createdAt)
  ), [articles]);
  const matching = sorted.filter((article) =>
    (!kind || article.kind === kind) && (!topic || article.category.slug === topic)
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b pb-3">
        <nav aria-label="Jenis bacaan" className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={bacaanHref(tab.kind, topic)}
              prefetch={false}
              onNavigate={(event) => {
                event.preventDefault();
                changeFilters(bacaanHref(tab.kind, topic));
              }}
              aria-current={kind === tab.kind ? "page" : undefined}
              className={cn("inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                kind === tab.kind ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <label className="flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          Topik
          <select
            value={topic ?? ""}
            onChange={(event) => changeFilters(bacaanHref(kind, event.target.value || undefined))}
            className="min-h-11 max-w-full rounded-lg border bg-background px-3 text-foreground focus-visible:outline-ring"
          >
            <option value="">Semua topik</option>
            {categories.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </label>
      </div>
      {error && (
        <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border p-3 text-sm">
          <p>Bacaan terbaru dari komunitas belum dapat dimuat.</p>
          <Button type="button" size="sm" variant="outline" onClick={reload}>Coba Lagi</Button>
        </div>
      )}
      <BacaanResults
        key={bacaanHref(kind, topic)}
        articles={matching}
        showFeatured={!kind && !topic}
        isLoading={isLoading}
        hasError={!!error}
      />
    </>
  );
}

function BacaanResults({ articles, showFeatured, isLoading, hasError }: {
  articles: Article[];
  showFeatured: boolean;
  isLoading?: boolean;
  hasError?: boolean;
}) {
  const featured = showFeatured ? articles.find((article) => article.isEditorPick) : undefined;
  const latest = featured ? articles.filter((article) => article !== featured) : articles;

  return (
    <>
      {featured && (
        <section aria-labelledby="bacaan-pilihan" className="mb-8">
          <h2 id="bacaan-pilihan" className="mb-3 text-xl font-bold">Pilihan Redaksi</h2>
          <ArticleCard article={featured} featured />
        </section>
      )}
      <section aria-labelledby="bacaan-terbaru">
        <h2 id="bacaan-terbaru" className="mb-3 text-xl font-bold">Terbaru</h2>
        {isLoading && <p role="status" className="mb-4 text-sm text-muted-foreground">Memuat bacaan komunitas…</p>}
        {latest.length > 0 ? <BacaanGrid articles={latest} /> : !isLoading && !hasError && (
          <p className="rounded-2xl border border-dashed bg-card px-4 py-10 text-center text-muted-foreground">
            Belum ada bacaan terbaru untuk pilihan ini.
          </p>
        )}
      </section>
    </>
  );
}

function BacaanGrid({ articles }: { articles: Article[] }) {
  const [limit, setLimit] = useState(pageSize);
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, limit).map((article) => <ArticleCard key={article.id} article={article} />)}
      </div>
      {articles.length > limit && (
        <div className="mt-8 text-center">
          <Button type="button" variant="outline" className="min-h-11" onClick={() => setLimit(limit + pageSize)}>
            Muat lebih banyak
          </Button>
        </div>
      )}
    </>
  );
}
