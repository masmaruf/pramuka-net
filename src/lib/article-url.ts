import type { Article } from "./types";

const contributionIdPattern = /^kontribusi-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const contributionSlugPattern = /^kontribusi-(?:[a-z0-9-]{1,48}-)?[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export function isContributionId(id: string): boolean {
  return contributionIdPattern.test(id);
}

export function isContributionSlug(slug: string): boolean {
  return contributionSlugPattern.test(slug);
}

export function isContributionArticle(article: Pick<Article, "id">): boolean {
  return isContributionId(article.id);
}

export function articleHref({ slug, permalinkSlug, kind }: Pick<Article, "slug" | "permalinkSlug" | "kind">): string {
  if (permalinkSlug) return `/bacaan/${encodeURIComponent(permalinkSlug)}`;
  if (kind && kind !== "materi") return `/bacaan/${encodeURIComponent(slug)}`;
  if (isContributionSlug(slug)) return `/baca?artikel=${encodeURIComponent(slug)}`;
  return `/artikel/${encodeURIComponent(slug)}`;
}
