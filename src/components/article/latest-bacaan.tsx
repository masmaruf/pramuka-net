"use client";

import { usePublicArticles } from "@/lib/article-store";
import { ArticleCard } from "./article-card";

export function LatestBacaan() {
  const { articles, error } = usePublicArticles("bacaan-terbaru");
  if (error) return <p className="text-muted-foreground">Bacaan terbaru belum bisa dimuat. <a href="/bacaan" className="underline">Buka katalog Bacaan</a>.</p>;
  const latest = articles.slice(0, 3);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {latest.map((article) => <ArticleCard key={article.id} article={article} />)}
    </div>
  );
}
