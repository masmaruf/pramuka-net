import type { ArticleKind } from "./types";

export const ARTICLE_KIND_LABELS = {
  materi: "Materi Belajar",
  berita: "Berita",
  artikel: "Artikel",
  "bacaan-ringan": "Bacaan Ringan",
} satisfies Record<ArticleKind, string>;

export const BACAAN_KINDS = ["berita", "artikel", "bacaan-ringan"] as const;
export type BacaanKind = (typeof BACAAN_KINDS)[number];

export function isBacaanKind(kind: string | null | undefined): kind is BacaanKind {
  return BACAAN_KINDS.some((value) => value === kind);
}

export const BACAAN_QUERY_LIMIT = 100;

export function normalizeBacaanQuery(value: string | null) {
  return (value ?? "").slice(0, BACAAN_QUERY_LIMIT).replace(/[\uD800-\uDBFF]$/, "").trim().replace(/\s+/g, " ");
}

export function bacaanHref(kind?: BacaanKind, topic?: string, query?: string) {
  const search = new URLSearchParams();
  if (kind) search.set("jenis", kind);
  if (topic) search.set("kategori", topic);
  if (query) {
    const normalized = normalizeBacaanQuery(query);
    if (normalized) search.set("q", normalized);
  }
  return search.size ? `/bacaan?${search}` : "/bacaan";
}
