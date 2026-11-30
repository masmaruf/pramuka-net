import type { Article } from "./types";

const contributionPrefix = "kontribusi-";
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

export function articleSlugHref(slug: string): string {
  return slug.startsWith(contributionPrefix)
    ? `/baca?artikel=${encodeURIComponent(slug)}`
    : `/artikel/${encodeURIComponent(slug)}`;
}

export function articleHref(article: Pick<Article, "id" | "slug">): string {
  return articleSlugHref(article.slug);
}
