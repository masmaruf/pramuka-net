"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Bookmark, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth-context";
import { useActivity, type ArticleActivity, type ArticleComment } from "@/lib/activity-context";
import { api } from "@/lib/api-client";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  return `${days} hari lalu`;
}

export function ArticleInteractions({ slug }: { slug: string }) {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const { bookmarks, setBookmark, loading } = useActivity();
  const [snapshot, setSnapshot] = useState<{ key: string; data: ArticleActivity } | null>(null);
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const key = JSON.stringify([slug, user?.id]);
  const activity = snapshot?.key === key ? snapshot.data : null;
  const bookmarked = bookmarks.includes(slug);
  const path = `/api/activity/article/${encodeURIComponent(slug)}`;

  useEffect(() => {
    if (isLoading) return;
    const controller = new AbortController();
    api<ArticleActivity>(path, { signal: controller.signal }).then(
      (data) => { if (!controller.signal.aborted) { setSnapshot({ key, data }); setError(""); } },
      (error: Error) => { if (!controller.signal.aborted) setError(error.message); },
    );
    return () => controller.abort();
  }, [path, key, revision, isLoading]);

  async function perform(action: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Perubahan tidak dapat disimpan.");
    } finally {
      setBusy(false);
    }
  }

  function updateLocal(change: (data: ArticleActivity) => ArticleActivity) {
    setSnapshot((previous) => previous?.key === key ? { key, data: change(previous.data) } : previous);
  }

  function handleComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !commentText.trim()) return;
    void perform(async () => {
      const { comment } = await api<{ comment: ArticleComment }>("/api/activity/comments", { method: "POST", data: { slug, content: commentText } });
      updateLocal((data) => ({ ...data, comments: [comment, ...data.comments] }));
      setCommentText("");
    });
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button
          variant={activity?.liked ? "default" : "outline"}
          aria-label="Sukai artikel"
          aria-pressed={activity?.liked ?? false}
          disabled={!user || busy || !activity}
          onClick={() => void perform(async () => {
            const { enabled, likeCount } = await api<{ enabled: boolean; likeCount: number }>("/api/activity/like", {
              method: "PUT", data: { slug, enabled: !activity?.liked },
            });
            updateLocal((data) => ({ ...data, liked: enabled, likeCount }));
          })}
        >
          <Heart aria-hidden="true" className={activity?.liked ? "fill-current" : ""} />
          {activity?.likeCount ?? "–"}
        </Button>
        <Button
          variant={bookmarked ? "default" : "outline"}
          aria-pressed={bookmarked}
          disabled={!user || busy || loading}
          onClick={() => void perform(() => setBookmark(slug, !bookmarked))}
        >
          <Bookmark aria-hidden="true" className={bookmarked ? "fill-current" : ""} />
          {bookmarked ? "Tersimpan" : "Simpan"}
        </Button>
      </div>
      <Separator className="my-8" />
      <section aria-labelledby={`comments-${slug}`}>
        <h2 id={`comments-${slug}`} className="mb-5 text-xl font-bold">Komentar</h2>
        {error && (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <p role="alert" className="text-sm text-destructive">{error}</p>
            <Button type="button" variant="outline" onClick={() => setRevision((value) => value + 1)}>Muat ulang</Button>
          </div>
        )}
        {user ? (
          <form onSubmit={handleComment} className="mb-6">
            <label htmlFor={`comment-${slug}`} className="mb-1 block text-sm font-medium">Tulis komentar</label>
            <textarea
              id={`comment-${slug}`}
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
              rows={3}
              maxLength={1000}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
            <Button type="submit" className="mt-2" disabled={!commentText.trim() || busy || !activity}>
              <Send aria-hidden="true" /> Kirim
            </Button>
          </form>
        ) : !isLoading && (
          <p className="mb-5 text-sm text-muted-foreground"><Link href={`/login?next=${encodeURIComponent(pathname)}`} className="font-medium text-primary underline">Masuk</Link> untuk menulis komentar.</p>
        )}

        {activity ? (
          <>
            {activity.comments.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada komentar.</p>
            ) : (
              <ul className="divide-y">
                {activity.comments.map((comment) => (
                  <li key={comment.id} className="py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">@{comment.author}</span>
                      <time dateTime={comment.createdAt} className="text-xs text-muted-foreground">{timeAgo(comment.createdAt)}</time>
                      {comment.canDelete && (
                        <Button type="button" aria-label="Hapus komentar" size="icon" variant="ghost" disabled={busy} onClick={() => void perform(async () => {
                          await api(`/api/activity/comments/${comment.id}`, { method: "DELETE" });
                          updateLocal((data) => ({ ...data, comments: data.comments.filter(({ id }) => id !== comment.id) }));
                        })}><Trash2 aria-hidden="true" /></Button>
                      )}
                    </div>
                    <p className="mt-1 wrap-anywhere whitespace-pre-wrap text-sm">{comment.content}</p>
                  </li>
                ))}
              </ul>
            )}
            {activity.nextCursor && (
              <Button type="button" variant="outline" className="mt-4" disabled={busy} onClick={() => void perform(async () => {
                const next = await api<ArticleActivity>(`${path}?cursor=${encodeURIComponent(activity.nextCursor!)}`);
                updateLocal((data) => ({
                  ...data, ...next, comments: [...data.comments, ...next.comments],
                }));
              })}>Muat komentar lainnya</Button>
            )}
          </>
        ) : !error && <p role="status" className="text-sm text-muted-foreground">Memuat komentar…</p>}
      </section>
    </>
  );
}
