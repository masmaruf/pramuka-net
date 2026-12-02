import { articles } from "../../../src/lib/data";
import { body, endpoint, fail, json, requiredString } from "../../_shared/http.js";
import { getSession, requireSession } from "../../_shared/session.js";
import { leaderboard } from "../../_shared/stats.js";

const staticSlugs = new Set(articles.map(({ slug }) => slug));
// Slug kanonis di URL (/bacaan/<permalinkSlug>) dipetakan ke slug internal,
// supaya API aktivitas menerima identitas publik yang sama dengan sitemap.
const permalinkSlugs = new Map(
  articles.filter((article) => article.permalinkSlug).map(({ permalinkSlug, slug }) => [permalinkSlug, slug]),
);
const tables = { bookmark: "bookmarks", progress: "reading_progress", like: "likes" };
const pageSize = 25;
const dateNow = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";

async function knownSlug(db, slug) {
  if (typeof slug !== "string" || slug.length > 120 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(404, "Artikel tidak ditemukan.");
  const canonical = permalinkSlugs.get(slug) ?? slug;
  if (!staticSlugs.has(canonical) && !await db.prepare("SELECT 1 FROM contributions WHERE slug = ? AND status = 'diterima'").bind(canonical).first()) {
    fail(404, "Artikel tidak ditemukan.");
  }
  return canonical;
}

async function notificationList(db, userId) {
  const [list, count] = await db.batch([
    db.prepare(`SELECT id, type, title, message, created_at AS createdAt, read_at IS NOT NULL AS read
      FROM notifications WHERE user_id = ? ORDER BY created_at DESC, id DESC LIMIT 50`).bind(userId),
    db.prepare("SELECT COUNT(*) AS count FROM notifications WHERE user_id = ? AND read_at IS NULL").bind(userId),
  ]);
  return { notifications: list.results.map((row) => ({ ...row, read: Boolean(row.read) })), unreadCount: count.results[0].count };
}

async function articleActivity(db, slug, user, cursor) {
  if (cursor && !/^[\da-f-]{36}$/.test(cursor)) fail(400, "Posisi komentar tidak valid.");
  const [likes, comments] = await db.batch([
    db.prepare("SELECT COUNT(*) AS count, COALESCE(MAX(user_id = ?), 0) AS liked FROM likes WHERE article_slug = ?")
      .bind(user?.id ?? "", slug),
    db.prepare(`SELECT c.id, u.username AS author, c.content, c.created_at AS createdAt,
       (c.user_id = ?) AS owned
      FROM comments c JOIN users u ON u.id = c.user_id
      WHERE c.article_slug = ? AND (? IS NULL OR (c.created_at, c.id) < (
        SELECT created_at, id FROM comments WHERE id = ? AND article_slug = ?
      )) ORDER BY c.created_at DESC, c.id DESC LIMIT ?`)
      .bind(user?.id ?? "", slug, cursor, cursor, slug, pageSize + 1),
  ]);
  return {
    likeCount: likes.results[0].count, liked: Boolean(likes.results[0].liked),
    comments: comments.results.slice(0, pageSize).map((row) => ({ ...row, canDelete: Boolean(row.owned) || user?.role === "admin" || user?.role === "moderator" })),
    nextCursor: comments.results.length > pageSize ? comments.results[pageSize - 1].id : null,
  };
}

export const onRequest = endpoint(async ({ request, env, params }) => {
  const url = new URL(request.url);
  const [resource, id, extra] = Array.isArray(params.route) ? params.route : [params.route];
  const { DB: db } = env;
  if (!extra && request.method === "GET") {
    if (resource === "leaderboard" && !id) return json({ entries: await leaderboard(db) });
    if (resource === "article" && id) {
      const slug = await knownSlug(db, id);
      return json(await articleActivity(db, slug, await getSession(request, env), url.searchParams.get("cursor")));
    }
    if (resource === "me" && !id) {
      const user = await requireSession(request, env);
      const [[progress, saved], notices] = await Promise.all([
        db.batch([
          db.prepare("SELECT article_slug FROM reading_progress WHERE user_id = ? ORDER BY created_at DESC").bind(user.id),
          db.prepare("SELECT article_slug FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC").bind(user.id),
        ]),
        notificationList(db, user.id),
      ]);
      return json({ completed: progress.results.map((row) => row.article_slug), bookmarks: saved.results.map((row) => row.article_slug), ...notices });
    }
    if (resource === "notifications" && !id) {
      return json(await notificationList(db, (await requireSession(request, env)).id));
    }
  }

  if (request.method === "PUT" && !id && Object.hasOwn(tables, resource)) {
    const user = await requireSession(request, env);
    const data = await body(request);
    const slug = await knownSlug(db, data.slug);
    if (typeof data.enabled !== "boolean") fail(400, "Status tidak valid.");
    const table = tables[resource];
    const statement = data.enabled
      ? `INSERT INTO ${table} (user_id, article_slug) VALUES (?, ?) ON CONFLICT DO NOTHING`
      : `DELETE FROM ${table} WHERE user_id = ? AND article_slug = ?`;
    await db.prepare(statement).bind(user.id, slug).run();
    if (resource === "like") {
      const likeCount = await db.prepare("SELECT COUNT(*) AS count FROM likes WHERE article_slug = ?").bind(slug).first("count");
      return json({ enabled: data.enabled, likeCount });
    }
    return json({ enabled: data.enabled });
  }

  if (request.method === "POST" && resource === "comments" && !id) {
    const user = await requireSession(request, env);
    const data = await body(request);
    const slug = await knownSlug(db, data.slug);
    const content = requiredString(data.content, 1, 1000, "Komentar");
    const commentId = crypto.randomUUID();
    const result = await db.prepare(`INSERT INTO comments (id, article_slug, user_id, content)
      SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM comments
      WHERE user_id = ? AND created_at >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-1 hour')) < 10
      RETURNING created_at AS createdAt`).bind(commentId, slug, user.id, content, user.id).first();
    if (!result) fail(429, "Terlalu banyak komentar. Coba lagi nanti.");
    return json({ comment: { id: commentId, author: user.username, content, createdAt: result.createdAt, canDelete: true } }, 201);
  }

  if (request.method === "DELETE" && resource === "comments" && id && !extra) {
    const user = await requireSession(request, env);
    const canModerate = user.role === "admin" || user.role === "moderator";
    const result = await db.prepare("DELETE FROM comments WHERE id = ? AND (user_id = ? OR ? = 1)")
      .bind(id, user.id, Number(canModerate)).run();
    if (!result.meta.changes) fail(404, "Komentar tidak ditemukan.");
    return json({ ok: true });
  }

  if (resource === "notifications" && !id && ["PATCH", "DELETE"].includes(request.method)) {
    const user = await requireSession(request, env);
    if (request.method === "DELETE") await db.prepare("DELETE FROM notifications WHERE user_id = ?").bind(user.id).run();
    else {
      const data = await body(request);
      if (data.id === null) await db.prepare(`UPDATE notifications SET read_at = ${dateNow} WHERE user_id = ? AND read_at IS NULL`).bind(user.id).run();
      else {
        const notificationId = requiredString(data.id, 1, 100, "Notifikasi");
        const result = await db.prepare(`UPDATE notifications SET read_at = COALESCE(read_at, ${dateNow}) WHERE id = ? AND user_id = ?`).bind(notificationId, user.id).run();
        if (!result.meta.changes) fail(404, "Notifikasi tidak ditemukan.");
      }
    }
    return json(await notificationList(db, user.id));
  }
  fail(404, "Endpoint tidak ditemukan.");
});
