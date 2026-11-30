"use client";

import { Suspense, useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArticleCard } from "@/components/article/article-card";
import { articles as seedArticles, categories } from "@/lib/data";
import { GOLONGAN_LIST } from "@/lib/constants";
import type { ArticleKind, Golongan } from "@/lib/types";
import { usePublicArticles } from "@/lib/article-store";

const PAGE_SIZE = 6;

const SORT_OPTIONS = [
  { value: "terbaru", label: "Terbaru" },
  { value: "terpopuler", label: "Terpopuler" },
] as const;

const KIND_OPTIONS = [
  { value: "materi", label: "Materi" },
  { value: "berita", label: "Berita" },
] as const;

type SortKey = (typeof SORT_OPTIONS)[number]["value"];
type KindFilter = ArticleKind | "semua";

function CatalogUrlSync({ sync }: { sync: () => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams) sync();
  }, [searchParams, sync]);

  return null;
}

function FacetSelect<T extends string>({
  label,
  allLabel,
  value,
  options,
  onChange,
}: {
  label: string;
  allLabel: string;
  value: T | "";
  options: { value: T; label: string; count: number }[];
  onChange: (value: T | "") => void;
}) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-medium">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T | "")}
        className="h-11 w-full rounded-lg border bg-background px-2.5 text-base"
      >
        <option value="">{allLabel}</option>
        {options.map((item) => (
          <option key={item.value} value={item.value} disabled={item.count === 0 && item.value !== value}>
            {item.label} ({item.count})
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ArtikelPage() {
  const { articles: communityArticles, isLoading: communityLoading, error: communityError, reload } = usePublicArticles();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeGolongan, setActiveGolongan] = useState<Golongan | null>(null);
  const [kind, setKind] = useState<KindFilter>("semua");
  const [sort, setSort] = useState<SortKey>("terbaru");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const searchInput = useRef<HTMLInputElement>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
  const lastSearch = useRef<string | null>(null);

  const syncFromUrl = useCallback(() => {
    const { search } = window.location;
    if (search === lastSearch.current) return;
    lastSearch.current = search;

    const params = new URLSearchParams(search);
    const golongan = GOLONGAN_LIST.find(({ name }) => name === params.get("golongan"));
    const jenis = params.get("jenis");
    setQuery(params.get("q") ?? "");
    setActiveCategory(categories.find((cat) => cat.slug === params.get("kategori"))?.slug ?? null);
    setActiveGolongan(golongan?.name ?? null);
    setKind(jenis === "materi" || jenis === "berita" ? jenis : "semua");
    setSort(params.get("urut") === "terpopuler" ? "terpopuler" : "terbaru");
    setVisibleCount(PAGE_SIZE);
  }, []);

  const updateParams = useCallback((patch: Record<string, string | null>) => {
    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    for (const [k, v] of Object.entries(patch)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    const qs = params.toString();
    const nextSearch = qs ? `?${qs}` : "";
    if (nextSearch === search) return;
    // Abaikan notifikasi URL dari perubahan lokal agar spasi saat mengetik tidak hilang.
    lastSearch.current = nextSearch;
    window.history.replaceState(null, "", `${pathname}${nextSearch}${hash}`);
  }, []);

  const searchIndex = useMemo(() => {
    return [...communityArticles, ...seedArticles].map((article) => ({
      article,
      publishedAt: Date.parse(article.publishedAt ?? article.createdAt),
      text: `${article.title} ${article.excerpt} ${article.tags.map((tag) => tag.name).join(" ")} ${article.content.replace(/<[^>]*>/g, " ")}`.toLowerCase(),
    }));
  }, [communityArticles]);

  const { filtered, categoryCounts, golonganCounts, kindCounts } = useMemo(() => {
    const terms = query.toLowerCase().match(/\S+/g) ?? [];
    const categoryCounts = new Map<string, number>();
    const golonganCounts = new Map<Golongan, number>();
    const kindCounts: Record<ArticleKind, number> = { materi: 0, berita: 0 };
    const matches: typeof searchIndex = [];

    for (const entry of searchIndex) {
      if (!terms.every((term) => entry.text.includes(term))) continue;
      const { article } = entry;
      const category = article.category.slug;
      const articleKind = article.kind ?? "materi";
      const matchesCategory = !activeCategory || category === activeCategory;
      const matchesGolongan = !activeGolongan || article.golongan?.includes(activeGolongan);
      const matchesKind = kind === "semua" || articleKind === kind;

      if (matchesKind && matchesGolongan) {
        categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
      }
      if (matchesKind && matchesCategory && article.golongan) {
        for (const group of article.golongan) {
          golonganCounts.set(group, (golonganCounts.get(group) ?? 0) + 1);
        }
      }
      if (matchesCategory && matchesGolongan) kindCounts[articleKind]++;
      if (matchesCategory && matchesGolongan && matchesKind) matches.push(entry);
    }

    matches.sort((a, b) =>
      sort === "terpopuler" ? b.article.views - a.article.views : b.publishedAt - a.publishedAt
    );
    return { filtered: matches, categoryCounts, golonganCounts, kindCounts };
  }, [query, activeCategory, activeGolongan, kind, searchIndex, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function resetFilters() {
    setQuery("");
    setActiveCategory(null);
    setActiveGolongan(null);
    setKind("semua");
    setSort("terbaru");
    setVisibleCount(PAGE_SIZE);
    updateParams({ q: null, kategori: null, golongan: null, jenis: null, urut: null });
    searchInput.current?.focus();
  }

  function pickCategory(slug: string | null) {
    setActiveCategory(slug);
    setVisibleCount(PAGE_SIZE);
    updateParams({ kategori: slug });
  }

  function pickGolongan(g: Golongan | null) {
    setActiveGolongan(g);
    setVisibleCount(PAGE_SIZE);
    updateParams({ golongan: g });
  }

  function pickKind(k: KindFilter) {
    setKind(k);
    setVisibleCount(PAGE_SIZE);
    updateParams({ jenis: k === "semua" ? null : k });
  }

  function pickSort(s: SortKey) {
    setSort(s);
    setVisibleCount(PAGE_SIZE);
    updateParams({ urut: s === "terbaru" ? null : s });
  }

  function handleSearch(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
    updateParams({ q: value.trim() || null });
  }

  const activeLabels = [
    KIND_OPTIONS.find(({ value }) => value === kind)?.label,
    activeGolongan,
    categories.find(({ slug }) => slug === activeCategory)?.name,
  ].filter(Boolean);

  const canReset =
    !!query || !!activeCategory || !!activeGolongan || kind !== "semua" || sort !== "terbaru";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Batasi sinkronisasi URL agar katalog tetap diprarender. */}
      <Suspense fallback={null}>
        <CatalogUrlSync sync={syncFromUrl} />
      </Suspense>

      <div className="mb-6 sm:mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Materi <span className="hl">Pramuka</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Kumpulan pengetahuan dari kontributor Pramuka seluruh Indonesia
        </p>
      </div>

      {communityLoading && (
        <p role="status" className="mb-4 text-sm text-muted-foreground">Memuat artikel komunitas…</p>
      )}
      {communityError && (
        <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border p-3 text-sm">
          <p>Artikel komunitas belum dapat dimuat. Katalog arsip tetap tersedia.</p>
          <Button type="button" size="sm" variant="outline" onClick={reload}>Coba Lagi</Button>
        </div>
      )}

      <section aria-label="Cari dan filter konten" className="space-y-4 rounded-2xl border bg-card p-3 sm:p-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:gap-3">
          <div className="relative col-span-2 min-w-0 sm:col-span-1">
            <label htmlFor="cari" className="sr-only">Cari konten</label>
            <Search aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
            <Input
              ref={searchInput}
              id="cari"
              type="search"
              placeholder="Cari materi, mis. morse atau P3K"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="h-11 bg-background pl-10"
            />
          </div>
          <div className="min-w-0">
            <label id="catalog-sort-label" htmlFor="sort" className="sr-only">
              Urutkan
            </label>
            <Select<SortKey>
              items={SORT_OPTIONS}
              value={sort}
              onValueChange={(value) => {
                if (value) pickSort(value);
              }}
            >
              <SelectTrigger
                id="sort"
                aria-labelledby="catalog-sort-label"
                className="w-full bg-background px-3 data-[size=default]:h-11"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {SORT_OPTIONS.map(({ value, label }) => (
                  <SelectItem key={value} value={value} className="min-h-11 pl-3">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            ref={filterButton}
            type="button"
            variant="outline"
            aria-expanded={filtersOpen}
            aria-controls="filter-materi"
            className="h-11 gap-2 px-3"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <SlidersHorizontal aria-hidden="true" />
            Filter
            {activeLabels.length > 0 && (
              <span className="rounded-full bg-primary/10 px-1.5 text-xs text-primary">{activeLabels.length}</span>
            )}
          </Button>
        </div>

        <div id="filter-materi" hidden={!filtersOpen} className="space-y-3 border-t pt-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <FacetSelect
              label="Jenis konten"
              allLabel="Semua jenis"
              value={kind === "semua" ? "" : kind}
              options={KIND_OPTIONS.map((item) => ({ ...item, count: kindCounts[item.value] }))}
              onChange={(value) => pickKind(value || "semua")}
            />
            <FacetSelect
              label="Golongan"
              allLabel="Semua golongan"
              value={activeGolongan ?? ""}
              options={GOLONGAN_LIST.map(({ name }) => ({ value: name, label: name, count: golonganCounts.get(name) ?? 0 }))}
              onChange={(value) => pickGolongan(value || null)}
            />
            <FacetSelect
              label="Kategori"
              allLabel="Semua kategori"
              value={activeCategory ?? ""}
              options={categories.map(({ name, slug }) => ({ value: slug, label: name, count: categoryCounts.get(slug) ?? 0 }))}
              onChange={(value) => pickCategory(value || null)}
            />
          </div>
          <div className="flex justify-end">
            <Button
              type="button"
              className="min-h-11 px-4"
              onClick={() => {
                setFiltersOpen(false);
                filterButton.current?.focus();
              }}
            >
              Selesai
            </Button>
          </div>
        </div>
      </section>

      <div className="my-3 flex min-h-11 flex-wrap items-center justify-between gap-x-3 text-sm">
        <div className="py-1 text-muted-foreground">
          <p role="status">
            {filtered.length === 0 ? "0 hasil" : `Menampilkan ${visible.length} dari ${filtered.length} hasil`}
          </p>
          {activeLabels.length > 0 && <p className="mt-0.5 text-xs">Filter aktif: {activeLabels.join(" · ")}</p>}
        </div>
        {canReset && (
          <Button type="button" variant="ghost" className="min-h-11 text-primary" onClick={resetFilters}>
            Atur ulang
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map(({ article }) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          {hasMore && (
            <div className="mt-10 text-center">
              <Button
                variant="outline"
                size="lg"
                className="min-h-11 max-w-full rounded-full px-4 whitespace-normal"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Muat Lebih Banyak ({filtered.length - visibleCount} lagi)
              </Button>
            </div>
          )}
        </>
      ) : !communityLoading && !communityError ? (
        <div className="rounded-2xl border border-dashed bg-card px-4 py-12 text-center sm:py-16">
          <h2 className="text-lg font-semibold">Konten tidak ditemukan</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Coba kata kunci lain atau ubah filter untuk melihat lebih banyak konten.
          </p>
        </div>
      ) : null}
    </div>
  );
}
