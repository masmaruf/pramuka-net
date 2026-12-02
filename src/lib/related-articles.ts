import { isBacaanKind } from "./article-kind";
import type { Article } from "./types";

/**
 * Artikel terkait untuk halaman detail: kandidat dari kanal yang sama
 * (Bacaan vs Materi), dinilai dari kategori yang sama (+2) dan tag yang
 * sama (+3). Dipakai halaman statis maupun halaman komunitas (/baca)
 * sehingga artikel komunitas yang diterima ikut muncul sebagai terkait.
 */
export function getRelatedArticles(
  current: Article,
  candidates: Article[],
  limit = 3,
): Article[] {
  const currentTags = new Set(current.tags.map((tag) => tag.name.toLowerCase()));
  const bacaan = isBacaanKind(current.kind);
  return candidates
    .filter(
      (article) =>
        article.id !== current.id &&
        article.slug !== current.slug &&
        isBacaanKind(article.kind) === bacaan,
    )
    .map((article) => {
      let score = article.category.id === current.category.id ? 2 : 0;
      for (const tag of article.tags) {
        if (currentTags.has(tag.name.toLowerCase())) score += 3;
      }
      return { article, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ article }) => article);
}
