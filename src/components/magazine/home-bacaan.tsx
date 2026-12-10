"use client";

import { useFeed } from "@/lib/bacaan-feed";
import { topicTone } from "@/lib/topics";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { PostMini, PostOverlay, PostStack } from "./post-card";
import { SectionHeader } from "./section-header";
import { WidgetAgenda, WidgetIkuti, WidgetKirim, WidgetTopik } from "./sidebar";
import { TopicTiles } from "./topic-tiles";

function GridSkeleton({ count }: { count: number }) {
  return (
    <div aria-busy="true" className="grid gap-5 sm:grid-cols-2">
      {Array.from({ length: count }, (_, index) => <div key={index} className="h-72 animate-pulse rounded-xl bg-muted" />)}
    </div>
  );
}

/** Blok per topik: satu tulisan besar dan daftar thumbnail; disembunyikan bila tulisannya sedikit. */
function TopicBlock({ slug }: { slug: string }) {
  const { status, articles } = useFeed({ limit: 5, topic: slug });
  const name = categories.find((category) => category.slug === slug)?.name ?? slug;
  if (status !== "ready" || articles.length < 3) return null;
  const [lead, ...list] = articles;
  return (
    <section aria-labelledby={`blok-${slug}`} className={cn("rounded-3xl p-5 sm:p-7", topicTone(slug).soft)}>
      <SectionHeader id={`blok-${slug}`} title={name} href={`/topik/${slug}`} hrefLabel={`Semua ${name}`} />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <PostStack post={lead} />
        <div>{list.map((post) => <PostMini key={post.id} post={post} />)}</div>
      </div>
    </section>
  );
}

export function PilihanBand() {
  const { status, articles } = useFeed({ limit: 3, pilihan: true });
  if (status !== "ready" || articles.length < 3) return null;
  return (
    <section aria-labelledby="beranda-pilihan" className="bg-band py-12 text-band-foreground sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader id="beranda-pilihan" title="Pilihan Redaksi" href="/bacaan" hrefLabel="Semua bacaan" inverted />
        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((post) => <PostOverlay key={post.id} post={post} />)}
        </div>
      </div>
    </section>
  );
}

/** Bagian Bacaan di beranda: ubin topik, Terbaru + sidebar, lalu blok per topik. Pilihan Redaksi ada di pita terpisah. */
export function HomeBacaan() {
  const { status, articles } = useFeed({ limit: 6 });
  return (
    <>
      <section aria-labelledby="beranda-topik" className="border-y bg-muted/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader id="beranda-topik" title="Jelajahi Topik" href="/bacaan" hrefLabel="Semua bacaan" />
          <TopicTiles />
          <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <section aria-labelledby="beranda-terbaru" className="min-w-0">
              <SectionHeader id="beranda-terbaru" title="Bacaan & Berita Terbaru" href="/bacaan" />
              {status === "loading" && <GridSkeleton count={4} />}
              {status === "error" && (
                <p className="text-muted-foreground">Bacaan terbaru belum bisa dimuat. <a href="/bacaan" className="underline">Buka katalog Bacaan</a>.</p>
              )}
              {status === "ready" && (
                <div className="grid gap-5 max-sm:[&>*:nth-child(n+5)]:hidden sm:grid-cols-2">
                  {articles.map((post) => <PostStack key={post.id} post={post} />)}
                </div>
              )}
            </section>
            <aside aria-label="Sidebar beranda" className="mt-12 space-y-8 lg:mt-0">
              <WidgetKirim />
              <WidgetIkuti />
              <div className="hidden lg:block"><WidgetTopik /></div>
              <WidgetAgenda />
            </aside>
          </div>
        </div>
      </section>
      <PilihanBand />
      <section aria-label="Bacaan per topik" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <TopicBlock slug="pengetahuan-dasar" />
          <TopicBlock slug="kemping-petualangan" />
        </div>
      </section>
    </>
  );
}
