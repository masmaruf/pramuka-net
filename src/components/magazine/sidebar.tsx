"use client";

import { CalendarDays, PenLine, Rss } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useFeed } from "@/lib/bacaan-feed";
import { GOLONGAN_LIST } from "@/lib/constants";
import { categories } from "@/lib/data";
import { eventHref, formatEventDate, isUpcoming, usePublicEvents } from "@/lib/event-store";
import { socialLinks } from "@/lib/social";
import { topicHref } from "@/lib/topics";
import { cn } from "@/lib/utils";
import { PostMini } from "./post-card";
import { SocialLinks } from "./social-links";
import { SectionHeader } from "./section-header";

function Skeleton({ rows }: { rows: number }) {
  return (
    <div aria-busy="true" className="space-y-3">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex gap-3">
          <div className="size-16 shrink-0 animate-pulse rounded-lg bg-muted" />
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Daftar tulisan kecil. Tulisan `exclude` (artikel yang sedang dibuka) tidak ditampilkan. */
function PostList({
  title,
  href,
  query,
  exclude,
  rows,
  hideWhenEmpty = false,
}: {
  title: string;
  href?: string;
  query: Parameters<typeof useFeed>[0];
  exclude?: string;
  rows: number;
  hideWhenEmpty?: boolean;
}) {
  const { status, articles } = useFeed(query);
  const items = articles.filter((article) => article.slug !== exclude && article.permalinkSlug !== exclude).slice(0, rows);
  if (status === "ready" && items.length === 0 && hideWhenEmpty) return null;
  return (
    <section aria-label={title}>
      <SectionHeader title={title} href={href} className="mb-2" />
      {status === "loading" && <Skeleton rows={rows} />}
      {status === "error" && <p className="text-sm text-muted-foreground">Belum bisa dimuat. <a className="underline" href="/bacaan">Buka Bacaan</a>.</p>}
      {status === "ready" && items.map((post) => <PostMini key={post.id} post={post} />)}
    </section>
  );
}

export function WidgetPilihan({ exclude, rows = 4 }: { exclude?: string; rows?: number }) {
  return <PostList title="Pilihan Redaksi" href="/bacaan" query={{ limit: rows + 1, pilihan: true }} exclude={exclude} rows={rows} hideWhenEmpty />;
}

export function WidgetTerbaru({ exclude, rows = 5 }: { exclude?: string; rows?: number }) {
  return <PostList title="Terbaru" href="/bacaan" query={{ limit: rows + 1 }} exclude={exclude} rows={rows} />;
}

export function WidgetTopik({ active }: { active?: string }) {
  return (
    <section aria-label="Topik">
      <SectionHeader title="Topik" className="mb-2" />
      <ul className="divide-y">
        {categories.map(({ id, name, slug }) => (
          <li key={id}>
            <a
              href={topicHref(slug)}
              aria-current={active === slug ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-between text-sm hover:text-primary hover:underline",
                active === slug ? "font-bold text-primary" : "text-foreground",
              )}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Pintasan jalur belajar menurut golongan (katalog Materi). */
export function WidgetGolongan() {
  return (
    <section aria-label="Jalur belajar">
      <SectionHeader title="Jalur Belajar" className="mb-2" />
      <ul className="divide-y">
        {GOLONGAN_LIST.map(({ name }) => (
          <li key={name}>
            <a href={`/artikel?golongan=${encodeURIComponent(name)}`} className="flex min-h-11 items-center text-sm hover:text-primary hover:underline">{name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WidgetAgenda() {
  const { events, isLoading, error } = usePublicEvents();
  const upcoming = events.filter(isUpcoming).slice(0, 3);
  if (error || (!isLoading && upcoming.length === 0)) return null;
  return (
    <section aria-label="Agenda">
      <SectionHeader title="Agenda" href="/event" className="mb-2" />
      {isLoading ? (
        <div aria-busy="true" className="h-24 animate-pulse rounded-lg bg-muted" />
      ) : (
        <ul className="divide-y">
          {upcoming.map((event) => (
            <li key={event.id} className="py-3">
              <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
                <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />
                {formatEventDate(event.eventDate, event.eventTime)}
              </p>
              <a href={eventHref(event)} className="mt-0.5 block font-heading text-sm leading-snug font-bold hover:text-primary hover:underline">{event.title}</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Ajakan kirim tulisan dan RSS; pengganti kotak newsletter (belum ada layanan email). */
export function WidgetKirim() {
  return (
    <section aria-label="Ikuti dan berkontribusi" className="rounded-2xl bg-primary p-5 text-primary-foreground">
      <p className="text-xs font-bold tracking-widest uppercase opacity-80">Tulisanmu di sini</p>
      <h2 className="mt-2 font-heading text-xl leading-snug font-bold">Punya pengalaman atau ilmu kepramukaan?</h2>
      <p className="mt-2 text-sm opacity-90">Kirim tulisanmu. Setiap tulisan diperiksa moderator sebelum terbit.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href="/kirim-artikel" className={buttonVariants({ variant: "secondary", className: "min-h-11 rounded-full" })}>
          <PenLine aria-hidden="true" /> Kirim Tulisan
        </a>
        <a
          href="/rss.xml"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-foreground/40 px-4 text-sm font-semibold hover:bg-primary-foreground/10"
        >
          <Rss aria-hidden="true" className="size-4" /> RSS
        </a>
      </div>
    </section>
  );
}

/** Ikon akun resmi; tidak tampil bila belum ada akun di `src/lib/social.ts`. */
export function WidgetIkuti() {
  const links = socialLinks();
  if (links.length === 0) return null;
  return (
    <section aria-label="Ikuti kami">
      <SectionHeader title="Ikuti Kami" className="mb-3" />
      <SocialLinks />
    </section>
  );
}

/** Susunan standar sidebar Bacaan: Pilihan Redaksi, Terbaru, Topik, Agenda, ajakan. */
export function BacaanSidebar({ exclude, activeTopic, className }: { exclude?: string; activeTopic?: string; className?: string }) {
  return (
    <div className={cn("space-y-8", className)}>
      <WidgetPilihan exclude={exclude} />
      <WidgetTerbaru exclude={exclude} />
      <WidgetKirim />
      <WidgetIkuti />
      <WidgetTopik active={activeTopic} />
      <WidgetAgenda />
    </div>
  );
}
