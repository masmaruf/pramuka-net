import type { User } from "./types";
import type { Article } from "./types";
import { POINTS_PER_ARTICLE } from "./constants";

interface BadgeRule {
  id: string;
  check: (user: User, acceptedArticles: Article[], acceptedCategories: string[]) => boolean;
}

const badgeRules: BadgeRule[] = [
  {
    id: "b1", // Penulis Perdana — 1 artikel diterbitkan
    check: (_user, articles) => articles.length >= 1,
  },
  {
    id: "b2", // Api Semangat — 3 artikel dalam sebulan
    check: (_user, articles) => {
      const now = new Date();
      const thisMonth = articles.filter((a) => {
        if (!a.publishedAt) return false;
        const d = new Date(a.publishedAt);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
      return thisMonth.length >= 3;
    },
  },
  {
    id: "b3", // Tinta Emas — 5 artikel diterbitkan
    check: (_user, articles) => articles.length >= 5,
  },
  {
    id: "b5", // Elang Agung — 3 kategori berbeda
    check: (_user, _articles, categories) => categories.length >= 3,
  },
];

export function calculateNewBadges(
  user: User,
  acceptedArticles: Article[],
  acceptedCategories: string[]
): string[] {
  const newBadges: string[] = [];
  for (const rule of badgeRules) {
    if (!user.badges.includes(rule.id) && rule.check(user, acceptedArticles, acceptedCategories)) {
      newBadges.push(rule.id);
    }
  }
  return newBadges;
}

export function getPointsReward(): number {
  return POINTS_PER_ARTICLE;
}

/** Badge belajar (b7-b10) dihitung dari materi yang ditandai selesai dibaca. */
export function getLearningBadges(completedSlugs: string[]): string[] {
  const earned: string[] = [];
  if (completedSlugs.length >= 1) earned.push("b7");
  if (completedSlugs.length >= 5) earned.push("b8");
  if (
    ["sejarah-gerakan-pramuka-indonesia", "wosm-peran-pramuka-internasional"].every((s) =>
      completedSlugs.includes(s)
    )
  )
    earned.push("b9");
  if (completedSlugs.includes("pertolongan-pertama-skill-pramuka"))
    earned.push("b10");
  return earned;
}

export function getBadgeProgress(
  badgeId: string,
  acceptedCount: number,
  monthlyCount: number,
  categoryCount: number,
  completedSlugs: string[] = []
): { current: number; total: number } {
  switch (badgeId) {
    case "b1": return { current: Math.min(acceptedCount, 1), total: 1 };
    case "b2": return { current: Math.min(monthlyCount, 3), total: 3 };
    case "b3": return { current: Math.min(acceptedCount, 5), total: 5 };
    case "b4": return { current: 0, total: 100 }; // likes-based, tracked separately
    case "b5": return { current: Math.min(categoryCount, 3), total: 3 };
    case "b6": return { current: 0, total: 6 }; // months active, tracked separately
    case "b7": return { current: Math.min(completedSlugs.length, 1), total: 1 };
    case "b8": return { current: Math.min(completedSlugs.length, 5), total: 5 };
    case "b9": {
      const done = ["sejarah-gerakan-pramuka-indonesia", "wosm-peran-pramuka-internasional"].filter((s) => completedSlugs.includes(s)).length;
      return { current: done, total: 2 };
    }
    case "b10": return { current: completedSlugs.includes("pertolongan-pertama-skill-pramuka") ? 1 : 0, total: 1 };
    default: return { current: 0, total: 1 };
  }
}
