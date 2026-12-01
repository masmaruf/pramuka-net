"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BarChart3, CheckCircle, Clock, Shield, Star, Trash2, XCircle } from "lucide-react";
import { AnalyticsCharts } from "@/components/admin/analytics-charts";
import { ArticleThumbnail } from "@/components/article/article-thumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api-client";
import { ARTICLE_KIND_LABELS } from "@/lib/article-kind";
import { useArticleStore, useModerationArticles, type Submission } from "@/lib/article-store";
import { articleHref } from "@/lib/article-url";
import { useAuth } from "@/lib/auth-context";
import type { ArticleStatus } from "@/lib/types";

const statusGroups = [
  { value: "menunggu", label: "Menunggu Review", icon: Clock, color: "text-yellow-600" },
  { value: "diterima", label: "Diterima", icon: CheckCircle, color: "text-green-600" },
  { value: "ditolak", label: "Ditolak", icon: XCircle, color: "text-red-500" },
] as const;
const pageSize = 20;

type Decision = { status: "diterima" | "ditolak" } | { isEditorPick: boolean } | "delete";

export default function AdminPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const allowed = user?.role === "admin" || user?.role === "moderator";

  useEffect(() => {
    if (!isLoading && !allowed) router.replace("/");
  }, [allowed, isLoading, router]);

  if (isLoading || !user || !allowed) return null;
  return <ModerationQueue key={user.id} moderatorId={user.id} />;
}

function ModerationQueue({ moderatorId }: { moderatorId: string }) {
  const { refreshUser } = useAuth();
  const { reloadOwn } = useArticleStore();
  const { articles, isLoading, error, reload } = useModerationArticles(moderatorId);
  const [status, setStatus] = useState<ArticleStatus>("menunggu");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [notice, setNotice] = useState("");
  const mounted = useRef(false);
  const visible = articles.filter((article) => article.status === status);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  function chooseStatus(value: ArticleStatus) {
    setStatus(value);
    setExpandedId(null);
    setVisibleCount(pageSize);
  }

  function refreshQueue() {
    setExpandedId(null);
    setNotice("");
    reload();
  }

  function decisionDone(article: Submission, decision: Decision) {
    if (!mounted.current) return;
    setExpandedId(null);
    setNotice(
      decision === "delete" ? "Artikel dihapus." :
      !("status" in decision) ? "Pilihan editor diperbarui." :
      decision.status === "ditolak" && article.status === "diterima" ? "Artikel ditarik dari publikasi." :
      `Artikel ${decision.status}.`,
    );
    reload();
    if (article.author.id === moderatorId) {
      reloadOwn();
      if (decision !== "delete" && "status" in decision && (decision.status === "diterima" || article.status === "diterima")) {
        refreshUser().catch(() => {
          setNotice("Keputusan tersimpan. Muat ulang halaman untuk memperbarui statistik akunmu.");
        });
      }
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <Shield aria-hidden="true" className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Panel Moderasi</h1>
          <p className="text-muted-foreground">Tinjau dan kelola kiriman komunitas sebelum dipublikasikan.</p>
        </div>
      </div>
      {notice && <p role="status" className="mb-4 rounded-md bg-muted p-3 text-sm">{notice}</p>}
      {isLoading && <p role="status">Memuat artikel moderasi…</p>}
      {error && (
        <div role="alert" className="space-y-2 text-destructive">
          <p>{error}</p>
          <Button variant="outline" onClick={refreshQueue}>Coba Lagi</Button>
        </div>
      )}
      {!isLoading && !error && (
        <>
          <div className="mb-8 flex flex-wrap items-center gap-3" aria-label="Filter status moderasi">
            {statusGroups.map(({ value, label, icon: Icon, color }) => (
              <Button
                key={value}
                type="button"
                variant={status === value ? "default" : "outline"}
                aria-pressed={status === value}
                onClick={() => chooseStatus(value)}
              >
                <Icon aria-hidden="true" className={status === value ? undefined : color} />
                {label} ({articles.filter((article) => article.status === value).length})
              </Button>
            ))}
            <Button type="button" variant="ghost" onClick={refreshQueue}>Muat Ulang</Button>
          </div>
          <section aria-label="Daftar artikel moderasi" className="space-y-4">
            {visible.length === 0 && (
              <p className="rounded-lg border p-6 text-center text-muted-foreground">Tidak ada artikel dengan status ini.</p>
            )}
            {visible.slice(0, visibleCount).map((article) => (
              <Card key={article.id}>
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{article.category.name}</Badge>
                        <Badge variant="outline">{ARTICLE_KIND_LABELS[article.kind ?? "materi"]}</Badge>
                        {article.isEditorPick && <Badge>Editor Pick</Badge>}
                      </div>
                      <h2 className="break-words text-lg font-semibold">{article.title}</h2>
                      <p className="break-words text-sm text-muted-foreground">{article.excerpt}</p>
                      <p className="text-xs text-muted-foreground">
                        {article.author.name} (@{article.author.username}) · {new Date(article.createdAt).toLocaleDateString("id-ID")} · {article.wordCount} kata
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      aria-expanded={expandedId === article.id}
                      aria-controls={`review-${article.id}`}
                      onClick={() => setExpandedId((selected) => selected === article.id ? null : article.id)}
                    >
                      {expandedId === article.id ? "Tutup Tinjauan" : "Lihat Artikel"}
                    </Button>
                  </div>
                  <div id={`review-${article.id}`} hidden={expandedId !== article.id}>
                    {expandedId === article.id && (
                      <ReviewArticle
                        key={`${article.id}:${article.version}`}
                        id={article.id}
                        onChanged={decisionDone}
                        onReload={refreshQueue}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            {visibleCount < visible.length && (
              <Button variant="outline" onClick={() => setVisibleCount((count) => count + pageSize)}>
                Tampilkan Artikel Lainnya
              </Button>
            )}
          </section>
          {articles.length > 0 && (
            <section className="mt-10 border-t pt-8">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                <BarChart3 aria-hidden="true" className="text-primary" /> Analitik Kiriman Komunitas
              </h2>
              <AnalyticsCharts articles={articles} />
            </section>
          )}
        </>
      )}
    </div>
  );
}

function ReviewArticle({
  id, onChanged, onReload,
}: {
  id: string;
  onChanged: (article: Submission, decision: Decision) => void;
  onReload: () => void;
}) {
  const [article, setArticle] = useState<Submission | null>(null);
  const [error, setError] = useState("");
  const [stale, setStale] = useState(false);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const path = `/api/articles/moderation/${encodeURIComponent(id)}`;

  useEffect(() => {
    const controller = new AbortController();
    api<{ article: Submission }>(path, { signal: controller.signal }).then(({ article }) => {
      if (!controller.signal.aborted) setArticle(article);
    }, (error: Error) => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [path]);

  async function apply(decision: Decision) {
    if (!article || stale || inFlight.current) return;
    if (decision === "delete" && !window.confirm("Hapus kiriman ini secara permanen dari situs?")) return;
    if (decision !== "delete" && "status" in decision && decision.status === "ditolak" &&
      article.status === "diterima" && !window.confirm("Tarik artikel ini dari publikasi?")) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await api(path, {
        method: decision === "delete" ? "DELETE" : "PATCH",
        data: { version: article.version, ...(decision === "delete" ? {} : decision) },
      });
      onChanged(article, decision);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Keputusan belum tersimpan.");
      setStale(error instanceof ApiError && (error.status === 404 || error.status === 409));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 space-y-4 border-t pt-4">
      {error && (
        <div role="alert" className="space-y-2 text-sm text-destructive">
          <p>{error}</p>
          {(!article || stale) && <Button variant="outline" onClick={onReload}>Muat Ulang Daftar</Button>}
        </div>
      )}
      {!article && !error && <p role="status">Memuat isi artikel…</p>}
      {article && (
        <>
          <h3 className="break-words font-semibold">{article.title}</h3>
          <p className="break-words text-sm text-muted-foreground">{article.excerpt}</p>
          {article.thumbnailUrl && <ArticleThumbnail src={article.thumbnailUrl} className="max-w-lg rounded-lg" />}
          <div className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted/50 p-4 text-sm">
            {article.content}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {article.status !== "diterima" && (
              <Button disabled={busy || stale} onClick={() => apply({ status: "diterima" })}>
                <CheckCircle aria-hidden="true" /> {article.status === "ditolak" ? "Terima Ulang" : "Terima & Terbitkan"}
              </Button>
            )}
            {article.status === "menunggu" && (
              <Button variant="destructive" disabled={busy || stale} onClick={() => apply({ status: "ditolak" })}>
                <XCircle aria-hidden="true" /> Tolak
              </Button>
            )}
            {article.status === "ditolak" && (
              <Button variant="destructive" disabled={busy || stale} onClick={() => apply("delete")}>
                <Trash2 aria-hidden="true" /> Hapus Kiriman
              </Button>
            )}
            {article.status === "diterima" && (
              <>
                <Link href={articleHref(article)} className="mr-2 text-sm text-primary underline">Buka Artikel Publik</Link>
                <Button variant="outline" disabled={busy || stale} onClick={() => apply({ isEditorPick: !article.isEditorPick })}>
                  <Star aria-hidden="true" /> {article.isEditorPick ? "Hapus Editor Pick" : "Jadikan Editor Pick"}
                </Button>
                <Button variant="destructive" disabled={busy || stale} onClick={() => apply({ status: "ditolak" })}>
                  <XCircle aria-hidden="true" /> Tarik dari Publikasi
                </Button>
              </>
            )}
            {busy && <p role="status" className="text-sm text-muted-foreground">Menyimpan keputusan…</p>}
          </div>
        </>
      )}
    </div>
  );
}
