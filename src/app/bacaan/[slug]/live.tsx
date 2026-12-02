"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StaticArticle } from "@/components/article/static-article";
import { buttonVariants } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api-client";
import type { Contribution } from "@/lib/article-store";
import type { Article } from "@/lib/types";

/**
 * Halaman detail Bacaan: konten awal dari hardcode (prarender, SEO),
 * lalu diganti versi database bila ada — supaya edit admin di CMS
 * langsung terlihat tanpa menunggu build berikutnya. Bila artikel
 * ditarik dari publikasi, tampilkan 404; bila API gagal, tetap
 * tampilkan versi hardcode.
 */
export function BacaanDetailLive({ article: staticArticle, permalinkSlug }: { article: Article; permalinkSlug: string }) {
  const [article, setArticle] = useState<Article>(staticArticle);
  const [withdrawn, setWithdrawn] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    api<{ article: Contribution }>(`/api/articles/${encodeURIComponent(permalinkSlug)}`, { signal: controller.signal }).then(
      ({ article: dbArticle }) => {
        if (!controller.signal.aborted && dbArticle?.status === "diterima") setArticle(dbArticle);
      },
      (error: Error) => {
        if (
          !controller.signal.aborted &&
          error instanceof ApiError &&
          error.status === 404 &&
          (error.data as { withdrawn?: boolean } | undefined)?.withdrawn
        ) {
          setWithdrawn(true);
        }
      },
    );
    return () => controller.abort();
  }, [permalinkSlug]);

  if (withdrawn) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 px-4 py-20 text-center">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="text-3xl font-bold">Artikel Tidak Ditemukan</h1>
        <p className="text-muted-foreground">Artikel ini tidak tersedia untuk publik.</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/bacaan" className={buttonVariants({ variant: "outline" })}>Kembali ke Bacaan</Link>
        </div>
      </div>
    );
  }

  return <StaticArticle article={article} />;
}
