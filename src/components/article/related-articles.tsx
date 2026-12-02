"use client";

import { ArticleCard } from "./article-card";
import { Separator } from "@/components/ui/separator";
import { isBacaanKind } from "@/lib/article-kind";
import { usePublicArticles } from "@/lib/article-store";
import { articles as staticArticles, mergeArticles } from "@/lib/data";
import { getRelatedArticles } from "@/lib/related-articles";
import type { Article } from "@/lib/types";

/**
 * Seksi "Bacaan/Materi Terkait" di bawah artikel. Kandidatnya gabungan
 * artikel statis dan artikel komunitas yang diterima (D1), jadi pembaca
 * yang selesai membaca satu artikel komunitas diarahkan ke artikel
 * berikutnya, bukan jalan buntu. Selama daftar komunitas belum termuat,
 * kandidat statis tetap tampil lebih dulu.
 */
export function RelatedArticles({
  article,
  channelLabel,
}: {
  article: Article;
  channelLabel: string;
}) {
  const channel = isBacaanKind(article.kind) ? "bacaan" : "materi";
  const { articles: communityArticles } = usePublicArticles(channel);
  const related = getRelatedArticles(article, mergeArticles(staticArticles, communityArticles));

  if (related.length === 0) return null;

  return (
    <>
      <Separator className="my-10" />
      <section aria-labelledby="related-articles-title">
        <h2 id="related-articles-title" className="mb-6 text-2xl font-bold">
          {channelLabel} Terkait
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((relatedArticle) => (
            <ArticleCard key={relatedArticle.id} article={relatedArticle} />
          ))}
        </div>
      </section>
    </>
  );
}
