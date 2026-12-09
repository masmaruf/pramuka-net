"use client";

import { useEffect, useRef, useState } from "react";
import { useFeed } from "@/lib/bacaan-feed";
import { articleHref } from "@/lib/article-url";

const linkClass =
  "block rounded-sm py-2 text-sm leading-snug text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Items() {
  const { status, articles } = useFeed({ limit: 5 });
  if (status === "error") return <p className="text-sm text-muted-foreground">Belum bisa dimuat. <a className="underline" href="/bacaan">Buka Bacaan</a>.</p>;
  if (status === "loading") return <div aria-busy="true" className="space-y-2">{[0, 1, 2, 3].map((i) => <div key={i} className="h-4 animate-pulse rounded bg-muted" />)}</div>;
  return (
    <ul>
      {articles.slice(0, 5).map((post) => <li key={post.id}><a href={articleHref(post)} className={linkClass}>{post.title}</a></li>)}
    </ul>
  );
}

/** Daftar tulisan terbaru di footer. Dimuat hanya saat footer mendekati layar agar tidak menambah permintaan di setiap halaman. */
export function FooterTerbaru() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || near) return;
    const observer = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setNear(true); observer.disconnect(); } }, { rootMargin: "200px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [near]);
  return (
    <section ref={ref} aria-label="Bacaan terbaru" className="min-h-40">
      <h2 className="mb-1 font-heading text-xs font-bold tracking-widest uppercase">Terbaru</h2>
      {near && <Items />}
    </section>
  );
}
