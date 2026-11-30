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
