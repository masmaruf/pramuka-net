"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { PostOverlay, PostRow } from "@/components/magazine/post-card";
import { SectionHeader } from "@/components/magazine/section-header";
import { BacaanSidebar } from "@/components/magazine/sidebar";
import { Button, buttonVariants } from "@/components/ui/button";
import { api } from "@/lib/api-client";
import type { Contribution } from "@/lib/article-store";
import { topicTone } from "@/lib/topics";
import { cn } from "@/lib/utils";

const PAGE = 13;

type State = { status: "loading" | "ready" | "error"; articles: Contribution[]; next: string | null; more: boolean };

/** Halaman topik: banner, tiga tulisan utama, daftar baris dengan "muat lebih banyak", dan sidebar. */
export function TopicFeed({ slug, name, description }: { slug: string; name: string; description: string }) {
  const [state, setState] = useState<State>({ status: "loading", articles: [], next: null, more: false });
  const [revision, setRevision] = useState(0);
  const generation = useRef(0);

  const load = useCallback(async (cursor: string | null, signal?: AbortSignal) => {
    const params = new URLSearchParams({ kanal: "bacaan", limit: String(PAGE), kategori: slug });
    if (cursor) params.set("cursor", cursor);
    return api<{ articles: Contribution[]; nextCursor: string | null }>(`/api/articles?${params}`, { signal });
  }, [slug]);

  useEffect(() => {
    const controller = new AbortController();
    const mine = ++generation.current;
    load(null, controller.signal).then(
      (page) => { if (mine === generation.current) setState({ status: "ready", articles: page.articles, next: page.nextCursor, more: false }); },
      () => { if (!controller.signal.aborted) setState({ status: "error", articles: [], next: null, more: false }); },
    );
    return () => controller.abort();
  }, [load, revision]);

  async function loadMore() {
    if (!state.next || state.more) return;
    setState((previous) => ({ ...previous, more: true }));
    try {
      const page = await load(state.next);
      setState((previous) => {
        const seen = new Set(previous.articles.map((article) => article.id));
        return { status: "ready", articles: [...previous.articles, ...page.articles.filter((article) => !seen.has(article.id))], next: page.nextCursor, more: false };
      });
    } catch {
      setState((previous) => ({ ...previous, more: false, status: "error" }));
    }
  }

  const { status, articles } = state;
  const [lead, second, third, ...rest] = articles;
  const tone = topicTone(slug);

  return (
    <div>
      <header className="border-b bg-muted/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_28rem] lg:items-center lg:px-8">
          <div>
            <nav aria-label="Jejak navigasi" className="mb-4 text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li><Link href="/" className="hover:text-primary">Beranda</Link></li>
                <li aria-hidden="true">/</li>
                <li><a href="/bacaan" className="hover:text-primary">Bacaan & Berita</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-foreground">{name}</li>
              </ol>
            </nav>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
            <p className="mt-3 max-w-prose text-lg text-muted-foreground">{description}</p>
          </div>
          <div aria-hidden={status !== "ready"}>
            {lead ? (
              <PostOverlay post={lead} preload className="h-full" />
            ) : status === "loading" ? (
              // Ruang untuk artikel unggulan sambil memuat, supaya isi di bawahnya tidak melompat.
              <div className="min-h-64 animate-pulse rounded-2xl bg-muted" />
            ) : (
              <div className={cn("hidden min-h-48 rounded-2xl bg-gradient-to-br lg:block", tone.tile)} />
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12 lg:px-8">
        <div className="min-h-[85svh] min-w-0">
          {status === "loading" && <div aria-busy="true" role="status" className="h-96 animate-pulse rounded-2xl bg-muted"><span className="sr-only">Memuat tulisan…</span></div>}
          {status === "error" && articles.length === 0 && (
            <div role="alert" className="rounded-xl border p-5">
              <p>Tulisan di topik ini belum bisa dimuat.</p>
              <Button type="button" variant="outline" className="mt-3 min-h-11" onClick={() => { setState({ status: "loading", articles: [], next: null, more: false }); setRevision((value) => value + 1); }}>Coba lagi</Button>
            </div>
          )}
          {status === "ready" && articles.length === 0 && (
            <div className="rounded-2xl border p-8 text-center">
              <h2 className="text-xl font-bold">Belum ada tulisan di topik ini</h2>
              <p className="mt-2 text-muted-foreground">Jadilah yang pertama menulis tentang {name.toLowerCase()}.</p>
              <a href="/kirim-artikel" className={buttonVariants({ className: "mt-4 min-h-11 rounded-full" })}><PenLine aria-hidden="true" /> Kirim Tulisan</a>
            </div>
          )}
          {(second || third) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {second && <PostOverlay post={second} />}
              {third && <PostOverlay post={third} />}
            </div>
          )}
          {rest.length > 0 && (
            <section aria-labelledby="topik-terbaru" className="mt-10">
              <SectionHeader id="topik-terbaru" title="Terbaru" />
              <div>{rest.map((post) => <PostRow key={post.id} post={post} />)}</div>
            </section>
          )}
          {status === "error" && articles.length > 0 && (
            <p role="alert" className="mt-4 text-sm text-destructive">Tulisan berikutnya belum bisa dimuat. Coba lagi.</p>
          )}
          {state.next && (
            <div className="mt-6 text-center">
              <Button type="button" variant="outline" className="min-h-11 rounded-full px-6" disabled={state.more} onClick={loadMore}>
                {state.more ? "Memuat…" : "Muat lebih banyak"}
              </Button>
            </div>
          )}
        </div>
        <aside aria-label="Sidebar" className="mt-12 lg:mt-0">
          <BacaanSidebar activeTopic={slug} />
        </aside>
      </div>
    </div>
  );
}
