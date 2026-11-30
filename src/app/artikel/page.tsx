"use client";

import { Suspense, useState, useMemo, useCallback, useEffect, useRef, type ReactNode } from "react";
import { Search } from "lucide-react";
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
import { useArticleStore } from "@/lib/article-store";

const PAGE_SIZE = 6;

const SORT_OPTIONS = [
  { value: "terbaru", label: "Terbaru" },
  { value: "terpopuler", label: "Terpopuler" },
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

function FilterChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      type="button"
      variant={pressed ? "default" : "outline"}
      aria-pressed={pressed}
      className="min-h-11 max-w-full rounded-full px-3 py-2 text-left whitespace-normal"
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export default function ArtikelPage() {
  const { submittedArticles } = useArticleStore();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeGolongan, setActiveGolongan] = useState<Golongan | null>(null);
  const [kind, setKind] = useState<KindFilter>("semua");
  const [sort, setSort] = useState<SortKey>("terbaru");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchInput = useRef<HTMLInputElement>(null);
  const lastSearch = useRef<string | null>(null);

  const syncFromUrl = useCallback(() => {
    const { search } = window.location;
    if (search === lastSearch.current) return;
    lastSearch.current = search;

    const params = new URLSearchParams(search);
    const golongan = GOLONGAN_LIST.find(({ name }) => name === params.get("golongan"));
    const jenis = params.get("jenis");
    setQuery(params.get("q") ?? "");
    setActiveCategory(params.get("kategori") || null);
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

  const allArticles = useMemo(() => {
    const accepted = submittedArticles.filter((a) => a.status === "diterima");
    return [...accepted, ...seedArticles];
  }, [submittedArticles]);

  const kindFiltered = useMemo(
    () =>
      kind === "semua"
        ? allArticles
        : allArticles.filter((a) => (a.kind ?? "materi") === kind),
    [allArticles, kind]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of kindFiltered) {
      counts[a.category.slug] = (counts[a.category.slug] ?? 0) + 1;
    }
    return counts;
  }, [kindFiltered]);

  const filtered = useMemo(() => {
    let result = kindFiltered;

    if (activeCategory) {
      result = result.filter((a) => a.category.slug === activeCategory);
    }

    if (activeGolongan) {
      result = result.filter((a) => a.golongan?.includes(activeGolongan));
    }

    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some((t) => t.name.toLowerCase().includes(q))
      );
    }

    const sorted = [...result].sort((a, b) => {
      if (sort === "terpopuler") return b.views - a.views;
      return (
        new Date(b.publishedAt ?? b.createdAt).getTime() -
        new Date(a.publishedAt ?? a.createdAt).getTime()
      );
    });
    return sorted;
  }, [query, activeCategory, activeGolongan, kindFiltered, sort]);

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

      <section aria-label="Cari dan filter konten" className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
          <div className="min-w-0 space-y-2">
            <label htmlFor="cari" className="block text-sm font-medium">
              Cari konten
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
              <Input
                ref={searchInput}
                id="cari"
                type="search"
                placeholder="Mis. api unggun, morse, P3K"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="h-11 bg-background pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label id="catalog-sort-label" htmlFor="sort" className="block text-sm font-medium">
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
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">Jenis konten</legend>
          <div className="flex flex-wrap gap-2">
            {(["semua", "materi", "berita"] as const).map((k) => (
              <FilterChip key={k} pressed={kind === k} onClick={() => pickKind(k)}>
                {k === "semua" ? "Semua Konten" : k === "materi" ? "Materi" : "Berita"}
              </FilterChip>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">Golongan</legend>
          <div className="flex flex-wrap gap-2">
            <FilterChip pressed={activeGolongan === null} onClick={() => pickGolongan(null)}>
              Semua Golongan
            </FilterChip>
            {GOLONGAN_LIST.map((g) => (
              <FilterChip
                key={g.name}
                pressed={activeGolongan === g.name}
                onClick={() => pickGolongan(activeGolongan === g.name ? null : g.name)}
              >
                {g.name} · {g.age}
              </FilterChip>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">Kategori</legend>
          <div className="flex flex-wrap gap-2">
            <FilterChip pressed={activeCategory === null} onClick={() => pickCategory(null)}>
              Semua Kategori
            </FilterChip>
            {categories.map((cat) => (
              <FilterChip
                key={cat.id}
                pressed={activeCategory === cat.slug}
                onClick={() => pickCategory(activeCategory === cat.slug ? null : cat.slug)}
              >
                {cat.name} ({categoryCounts[cat.slug] ?? 0})
              </FilterChip>
            ))}
          </div>
        </fieldset>
      </section>

      <div className="my-3 flex flex-wrap items-center justify-between gap-x-3">
        <p role="status" className={filtered.length ? "py-3 text-sm text-muted-foreground" : "sr-only"}>
          {filtered.length > 0
            ? `Menampilkan ${visible.length} dari ${filtered.length} konten`
            : "Tidak ada konten yang cocok"}
        </p>
        {canReset && filtered.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            className="min-h-11 text-primary"
            onClick={resetFilters}
          >
            Atur ulang
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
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
      ) : (
        <div className="rounded-2xl border border-dashed bg-card px-4 py-12 text-center sm:py-16">
          <h2 className="text-lg font-semibold">Konten tidak ditemukan</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Coba kata kunci lain atau ubah filter untuk melihat lebih banyak konten.
          </p>
          {canReset && (
            <Button
              type="button"
              variant="outline"
              className="mt-5 min-h-11 rounded-full px-4"
              onClick={resetFilters}
            >
              Atur ulang
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
