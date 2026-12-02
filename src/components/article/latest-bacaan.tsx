"use client";

import { usePublicArticles } from "@/lib/article-store";
import { bacaanAwal, mergeArticles } from "@/lib/data";
import { ArticleCard } from "./article-card";

export function LatestBacaan() {
  const { articles } = usePublicArticles("bacaan-terbaru");
  const latest = mergeArticles(bacaanAwal, articles).sort((a, b) =>
    Date.parse(b.publishedAt ?? b.createdAt) - Date.parse(a.publishedAt ?? a.createdAt)
  ).slice(0, 3);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {latest.map((article) => <ArticleCard key={article.id} article={article} />)}
    </div>
  );
}
