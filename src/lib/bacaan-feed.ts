"use client";

import { useEffect, useState } from "react";
import { api } from "./api-client";
import type { BacaanKind } from "./article-kind";
import type { Contribution } from "./article-store";

export interface FeedQuery {
  /** Jumlah tulisan (1-40, batas API). */
  limit: number;
  topic?: string;
  kind?: BacaanKind;
  /** Hanya Pilihan Redaksi. */
  pilihan?: boolean;
}

const TTL_MS = 60_000;
const cache = new Map<string, { at: number; request: Promise<Contribution[]> }>();

function keyOf({ limit, topic, kind, pilihan }: FeedQuery) {
  return `${limit}|${topic ?? ""}|${kind ?? ""}|${pilihan ? 1 : 0}`;
}

/**
 * Satu halaman kecil Bacaan terbit. Beberapa blok di halaman yang sama (hero,
 * sidebar, blok topik) berbagi satu permintaan selama 60 detik; kegagalan tidak
 * disimpan. Selalu satu halaman: jangan memuat seluruh katalog untuk sebuah blok.
 */
export function fetchFeed(query: FeedQuery): Promise<Contribution[]> {
  const key = keyOf(query);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.request;
  const params = new URLSearchParams({ kanal: "bacaan", limit: String(query.limit) });
  if (query.topic) params.set("kategori", query.topic);
  if (query.kind) params.set("jenis", query.kind);
  if (query.pilihan) params.set("pilihan", "1");
  const request = api<{ articles: Contribution[] }>(`/api/articles?${params}`).then(({ articles }) => articles);
  cache.set(key, { at: Date.now(), request });
  request.catch(() => {
    if (cache.get(key)?.request === request) cache.delete(key);
  });
  return request;
}

export type FeedState = { status: "loading" | "ready" | "error"; articles: Contribution[] };
const loading: FeedState = { status: "loading", articles: [] };

export function useFeed(query: FeedQuery): FeedState {
  const key = keyOf(query);
  const [state, setState] = useState<{ key: string; value: FeedState } | null>(null);

  useEffect(() => {
    let active = true;
    const [limit, topic, kind, pilihan] = key.split("|");
    fetchFeed({
      limit: Number(limit),
      topic: topic || undefined,
      kind: (kind || undefined) as BacaanKind | undefined,
      pilihan: pilihan === "1",
    }).then(
      (articles) => { if (active) setState({ key, value: { status: "ready", articles } }); },
      () => { if (active) setState({ key, value: { status: "error", articles: [] } }); },
    );
    return () => { active = false; };
  }, [key]);

  return state?.key === key ? state.value : loading;
}
