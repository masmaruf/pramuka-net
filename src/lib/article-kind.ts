import type { ArticleKind } from "./types";

export const ARTICLE_KIND_LABELS = {
  materi: "Materi",
  berita: "Berita",
  artikel: "Artikel",
  "bacaan-ringan": "Bacaan Ringan",
} satisfies Record<ArticleKind, string>;

export const BACAAN_KINDS = ["berita", "artikel", "bacaan-ringan"] as const;
export type BacaanKind = (typeof BACAAN_KINDS)[number];

export function isBacaanKind(kind: string | null | undefined): kind is BacaanKind {
  return BACAAN_KINDS.some((value) => value === kind);
}

export function bacaanHref(kind?: BacaanKind, topic?: string) {
  const search = new URLSearchParams();
  if (kind) search.set("jenis", kind);
  if (topic) search.set("kategori", topic);
  return search.size ? `/bacaan?${search}` : "/bacaan";
}
