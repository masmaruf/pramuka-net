import { articles } from "../../src/lib/data";
import { POINTS_PER_ARTICLE } from "../../src/lib/constants";
import { missions } from "../../src/lib/missions";

const progressPoints = 10;
// These SQL fragments are built exclusively from checked-in mission definitions, never request data.
const sqlString = (value) => `'${value.replaceAll("'", "''")}'`;
const missionTerms = missions.map(({ target, points }) => {
  let condition;
  if (target.type === "submit-accepted") condition = `article_count >= ${target.count}`;
  else if (target.type === "complete-count") condition = `read_count >= ${target.count}`;
  else {
    const slugs = target.type === "complete-slugs" ? target.slugs : articles
      .filter((article) => article.golongan?.includes(target.golongan)).map((article) => article.slug);
    const goal = target.type === "complete-slugs" ? slugs.length : target.count;
    condition = slugs.length ? `(
      SELECT COUNT(*) FROM reading_progress
      WHERE user_id = metrics.id AND article_slug IN (${slugs.map(sqlString).join(",")})
    ) >= ${goal}` : "0";
  }
  return `CASE WHEN ${condition} THEN ${points} ELSE 0 END`;
});

function baseQuery(filter) {
  return `WITH metrics AS (
    SELECT u.id, u.username, u.created_at,
      (SELECT COUNT(*) FROM reading_progress WHERE user_id = u.id) AS read_count,
      (SELECT COUNT(*) FROM contributions WHERE author_id = u.id AND status = 'diterima') AS article_count,
      (SELECT COUNT(*) FROM contributions WHERE author_id = u.id AND status = 'diterima' AND published_at >= date('now', 'start of month')) AS monthly_count,
      (SELECT COUNT(DISTINCT category_id) FROM contributions WHERE author_id = u.id AND status = 'diterima') AS category_count,
      (SELECT COUNT(*) FROM likes JOIN contributions AS c ON c.slug = likes.article_slug WHERE c.author_id = u.id AND c.status = 'diterima') AS contribution_likes,
      EXISTS(SELECT 1 FROM reading_progress WHERE user_id = u.id AND article_slug = 'sejarah-gerakan-pramuka-indonesia') AND
        EXISTS(SELECT 1 FROM reading_progress WHERE user_id = u.id AND article_slug = 'wosm-peran-pramuka-internasional') AS has_history,
      EXISTS(SELECT 1 FROM reading_progress WHERE user_id = u.id AND article_slug = 'pertolongan-pertama-skill-pramuka') AS has_first_aid
    FROM users AS u ${filter}
  ) SELECT *, read_count * ${progressPoints} + article_count * ${POINTS_PER_ARTICLE} + ${missionTerms.join(" + ")} AS points FROM metrics`;
}

function badgesFor(row) {
  const badges = [];
  if (row.article_count >= 1) badges.push("b1");
  if (row.monthly_count >= 3) badges.push("b2");
  if (row.article_count >= 5) badges.push("b3");
  if (row.contribution_likes >= 100) badges.push("b4");
  if (row.category_count >= 3) badges.push("b5");
  if ((row.article_count || row.read_count) && new Date(row.created_at) <= sixMonthsAgo()) badges.push("b6");
  if (row.read_count >= 1) badges.push("b7");
  if (row.read_count >= 5) badges.push("b8");
  if (row.has_history) badges.push("b9");
  if (row.has_first_aid) badges.push("b10");
  return badges;
}

function sixMonthsAgo() {
  const date = new Date();
  date.setUTCMonth(date.getUTCMonth() - 6);
  return date;
}

const myStatsSql = baseQuery("WHERE u.id = ?");
const leaderboardSql = baseQuery(`WHERE EXISTS(SELECT 1 FROM reading_progress WHERE user_id = u.id)
  OR EXISTS(SELECT 1 FROM contributions WHERE author_id = u.id AND status = 'diterima')`)
  + " ORDER BY points DESC, article_count DESC, username ASC LIMIT 50";

export async function accountStats(db, userId) {
  const row = await db.prepare(myStatsSql).bind(userId).first();
  return row ? { points: row.points, articleCount: row.article_count, badges: badgesFor(row) } : { points: 0, articleCount: 0, badges: [] };
}

export async function leaderboard(db) {
  const { results } = await db.prepare(leaderboardSql).all();
  return results.map((row, index) => ({
    rank: index + 1, name: row.username, username: row.username,
    points: row.points, articles: row.article_count, badges: badgesFor(row),
  }));
}
