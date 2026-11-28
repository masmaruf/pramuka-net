"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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

type SortKey = "terbaru" | "terpopuler";
type KindFilter = ArticleKind | "semua";

export default function ArtikelPage() {
  const { submittedArticles } = useArticleStore();

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeGolongan, setActiveGolongan] = useState<Golongan | null>(null);
  const [kind, setKind] = useState<KindFilter>("semua");
  const [sort, setSort] = useState<SortKey>("terbaru");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Baca parameter URL setelah mount (tanpa useSearchParams agar halaman
  // tetap ter-prerender penuh saat build — penting untuk SEO).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const kategori = params.get("kategori");
    const golongan = params.get("golongan") as Golongan | null;
    const jenis = params.get("jenis") as ArticleKind | null;
    const urut = params.get("urut") as SortKey | null;
    if (q) setQuery(q);
    if (kategori) setActiveCategory(kategori);
    if (golongan && ["Siaga", "Penggalang", "Penegak", "Pandega"].includes(golongan))
      setActiveGolongan(golongan);
    if (jenis === "materi" || jenis === "berita") setKind(jenis);
    if (urut === "terpopuler") setSort(urut);
  }, []);

  const updateParams = useCallback((patch: Record<string, string | null>) => {
    const params = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(patch)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `${window.location.pathname}?${qs}` : window.location.pathname
    );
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

    if (query.trim()) {
      const q = query.toLowerCase();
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
    window.history.replaceState(null, "", window.location.pathname);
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
    updateParams({ urut: s === "terbaru" ? null : s });
  }

  function handleSearch(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
    updateParams({ q: value.trim() || null });
  }

  const hasActiveFilter =
    !!query.trim() || !!activeCategory || !!activeGolongan || kind !== "semua";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Materi <span className="hl">Pramuka</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Kumpulan pengetahuan dari kontributor Pramuka seluruh Indonesia
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari materi, mis. api unggun, morse, P3K..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
              aria-label="Cari materi"
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-muted-foreground">
              Urutkan
            </label>
            <Select value={sort} onValueChange={(v) => pickSort(v as SortKey)}>
              <SelectTrigger id="sort" className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="terbaru">Terbaru</SelectItem>
                <SelectItem value="terpopuler">Terpopuler</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Jenis konten: Materi vs Berita */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Jenis konten">
          {(["semua", "materi", "berita"] as KindFilter[]).map((k) => (
            <Badge
              key={k}
              variant={kind === k ? "default" : "outline"}
              className="cursor-pointer rounded-full px-3 py-1"
              onClick={() => pickKind(k)}
            >
              {k === "semua" ? "Semua Konten" : k === "materi" ? "Materi" : "Berita"}
            </Badge>
          ))}
        </div>

        {/* Filter golongan */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter golongan">
          <span className="text-sm font-medium text-muted-foreground">Golongan:</span>
          <Badge
            variant={activeGolongan === null ? "default" : "outline"}
            className="cursor-pointer rounded-full px-3 py-1"
            onClick={() => pickGolongan(null)}
          >
            Semua
          </Badge>
          {GOLONGAN_LIST.map((g) => (
            <Badge
              key={g.name}
              variant={activeGolongan === g.name ? "default" : "outline"}
              className="cursor-pointer rounded-full px-3 py-1"
              onClick={() =>
                pickGolongan(activeGolongan === g.name ? null : g.name)
              }
            >
              {g.name} · {g.age}
            </Badge>
          ))}
        </div>

        {/* Filter kategori */}
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <Badge
            variant={activeCategory === null ? "default" : "outline"}
            className="cursor-pointer rounded-full px-3 py-1"
            onClick={() => pickCategory(null)}
          >
            Semua Kategori
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={activeCategory === cat.slug ? "default" : "outline"}
              className="cursor-pointer rounded-full px-3 py-1"
              onClick={() =>
                pickCategory(activeCategory === cat.slug ? null : cat.slug)
              }
            >
              {cat.name} ({categoryCounts[cat.slug] ?? 0})
            </Badge>
          ))}
        </div>
      </div>

      <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">
        Menampilkan {visible.length} dari {filtered.length} konten
        {hasActiveFilter && (
          <>
            {" · "}
            <button
              onClick={resetFilters}
              className="font-medium text-primary underline underline-offset-4"
            >
              Hapus semua filter
            </button>
          </>
        )}
      </p>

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
                className="rounded-full"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Muat Lebih Banyak ({filtered.length - visibleCount} lagi)
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-3xl border border-dashed py-20 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            Konten tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba ubah kata kunci atau filter kategori dan golongan
          </p>
          <Button variant="outline" className="mt-6 rounded-full" onClick={resetFilters}>
            Hapus semua filter
          </Button>
        </div>
      )}
    </div>
  );
}
