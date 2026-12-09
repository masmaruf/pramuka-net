"use client";

import { ArticleCard } from "./article-card";
import { PostStack } from "@/components/magazine/post-card";
import { SectionHeader } from "@/components/magazine/section-header";
import { useFeed } from "@/lib/bacaan-feed";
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
  return isBacaanKind(article.kind)
    ? <RelatedBacaan article={article} />
    : <RelatedMateri article={article} channelLabel={channelLabel} />;
}

/**
 * "Baca Juga" untuk Bacaan: satu halaman kecil dari topik yang sama, dilengkapi
 * tulisan terbaru bila topiknya belum cukup. Tidak memuat seluruh katalog.
 */
function RelatedBacaan({ article }: { article: Article }) {
  const sameTopic = useFeed({ limit: 7, topic: article.category.slug });
  const latest = useFeed({ limit: 7 });
  const seen = new Set([article.id]);
  const picks = [...sameTopic.articles, ...latest.articles]
    .filter((candidate) => !seen.has(candidate.id) && seen.add(candidate.id))
    .slice(0, 3);
  if (picks.length === 0) return null;
  return (
    <section aria-labelledby="related-articles-title" className="mt-12 border-t pt-8">
      <SectionHeader id="related-articles-title" title="Baca Juga" href={`/topik/${article.category.slug}`} hrefLabel={article.category.name} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {picks.map((post) => <PostStack key={post.id} post={post} />)}
      </div>
    </section>
  );
}

function RelatedMateri({ article, channelLabel }: { article: Article; channelLabel: string }) {
  const { articles: communityArticles } = usePublicArticles("materi");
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
