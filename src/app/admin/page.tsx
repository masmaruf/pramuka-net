"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, CheckCircle, Clock, Pencil, Shield, Star, Trash2, XCircle } from "lucide-react";
import { AnalyticsCharts } from "@/components/admin/analytics-charts";
import { ModerationEventQueue } from "@/components/admin/event-moderation";
import { MembersAdmin } from "@/components/admin/members-admin";
import { AffiliateAdmin } from "@/components/admin/affiliate-admin";
import { ArticleThumbnail } from "@/components/article/article-thumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api-client";
import { ARTICLE_KIND_LABELS } from "@/lib/article-kind";
import { categories } from "@/lib/data";
import { useArticleStore, useModerationArticles, type Submission } from "@/lib/article-store";
import { articleHref } from "@/lib/article-url";
import { useAuth } from "@/lib/auth-context";
import type { ArticleKind, ArticleStatus } from "@/lib/types";

const statusGroups = [
  { value: "menunggu", label: "Menunggu Review", icon: Clock, color: "text-warning" },
  { value: "diterima", label: "Diterima", icon: CheckCircle, color: "text-success" },
  { value: "ditolak", label: "Ditolak", icon: XCircle, color: "text-destructive" },
] as const;
const pageSize = 20;
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

type Decision = { status: "diterima" | "ditolak" | "menunggu" } | { isEditorPick: boolean } | "delete" | "edit";

export default function AdminPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"moderasi" | "event" | "member" | "afiliasi">("moderasi");
  const allowed = user?.role === "admin" || user?.role === "moderator";

  useEffect(() => {
    if (!isLoading && !allowed) router.replace("/");
  }, [allowed, isLoading, router]);

  if (isLoading || !user || !allowed) return null;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <Shield aria-hidden="true" className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Panel Admin</h1>
          <p className="text-muted-foreground">
            {tab === "moderasi"
              ? "Tinjau dan kelola kiriman komunitas sebelum dipublikasikan."
              : tab === "event"
                ? "Tinjau dan kelola kiriman event sebelum ditampilkan di halaman Event."
                : tab === "member"
                  ? "Lihat dan kelola member serta keanggotaannya."
                  : "Kelola produk afiliasi Shopee yang tampil di bawah artikel dan halaman rekomendasi."}
          </p>
        </div>
      </div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Bagian panel admin">
        <Button
          type="button"
          role="tab"
          aria-selected={tab === "moderasi"}
          variant={tab === "moderasi" ? "default" : "outline"}
          onClick={() => setTab("moderasi")}
        >
          Moderasi Artikel
        </Button>
        <Button
          type="button"
          role="tab"
          aria-selected={tab === "event"}
          variant={tab === "event" ? "default" : "outline"}
          onClick={() => setTab("event")}
        >
          Moderasi Event
        </Button>
        <Button
          type="button"
          role="tab"
          aria-selected={tab === "member"}
          variant={tab === "member" ? "default" : "outline"}
          onClick={() => setTab("member")}
        >
          Member
        </Button>
        {user.role === "admin" && (
          <Button
            type="button"
            role="tab"
            aria-selected={tab === "afiliasi"}
            variant={tab === "afiliasi" ? "default" : "outline"}
            onClick={() => setTab("afiliasi")}
          >
            Produk Afiliasi
          </Button>
        )}
      </div>
      {tab === "moderasi" ? (
        <ModerationQueue key={user.id} moderatorId={user.id} />
      ) : tab === "event" ? (
        <ModerationEventQueue key={user.id} moderatorId={user.id} />
      ) : tab === "member" ? (
        <MembersAdmin key={user.id} currentUserId={user.id} />
      ) : (
        <AffiliateAdmin key={user.id} />
      )}
    </div>
  );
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
      decision === "edit" ? "Artikel diperbarui." :
      !("status" in decision) ? "Pilihan editor diperbarui." :
      decision.status === "menunggu" ? "Penerbitan dibatalkan; artikel kembali ke antrean." :
      decision.status === "ditolak" && article.status === "diterima" ? "Artikel ditarik dari publikasi." :
      `Artikel ${decision.status}.`,
    );
    reload();
    if (article.author.id === moderatorId) {
      reloadOwn();
      if (typeof decision === "object" && "status" in decision && (decision.status === "diterima" || article.status === "diterima")) {
        refreshUser().catch(() => {
          setNotice("Keputusan tersimpan. Muat ulang halaman untuk memperbarui statistik akunmu.");
        });
      }
    }
  }

  return (
    <div>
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
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [kind, setKind] = useState<ArticleKind>("materi");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [coverError, setCoverError] = useState("");
  const [loadingCover, setLoadingCover] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileReaderRef = useRef<FileReader | null>(null);
  const [reason, setReason] = useState("");
  const [editorialChecked, setEditorialChecked] = useState(false);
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
  useEffect(() => () => {
    fileReaderRef.current?.abort();
    fileReaderRef.current = null;
  }, []);

  function handleThumbnail(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || fileReaderRef.current) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setCoverError("Gunakan gambar JPG, PNG, atau WebP.");
      return;
    }
    if (file.size === 0 || file.size > 512 * 1024) {
      setCoverError("Pilih file gambar yang tidak kosong dan maksimal 512 KB.");
      return;
    }

    setCoverError("");
    setLoadingCover(true);
    const reader = new FileReader();
    fileReaderRef.current = reader;
    reader.onloadend = () => {
      if (fileReaderRef.current !== reader) return;
      fileReaderRef.current = null;
      setLoadingCover(false);
      if (typeof reader.result === "string") setThumbnailUrl(reader.result);
      else setCoverError("Gambar tidak dapat dibaca. Silakan pilih ulang.");
    };
    reader.readAsDataURL(file);
  }

  function startEdit() {
    if (!article) return;
    setTitle(article.title);
    setCategoryId(article.category.id);
    setKind(article.kind ?? "materi");
    setExcerpt(article.excerpt);
    setContent(article.content);
    setTagsText(article.tags.map((tag) => tag.name).join(", "));
    setThumbnailUrl(article.thumbnailUrl ?? null);
    setCoverError("");
    setError("");
    setEditing(true);
  }

  async function saveEdit() {
    if (!article || inFlight.current || loadingCover) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await api(path, {
        method: "PATCH",
        data: {
          version: article.version,
          title: title.trim(),
          categoryId,
          kind,
          excerpt: excerpt.trim(),
          content: content.trim(),
          tags: tagsText.split(",").map((tag) => tag.trim()).filter(Boolean),
          thumbnailUrl,
        },
      });
      setEditing(false);
      onChanged(article, "edit");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Perubahan belum tersimpan.");
      setStale(error instanceof ApiError && (error.status === 404 || error.status === 409));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function apply(decision: Decision) {
    if (!article || stale || inFlight.current || decision === "edit") return;
    if (decision === "delete" && !window.confirm("Hapus artikel ini secara permanen dari situs?")) return;
    if (decision !== "delete" && "status" in decision && decision.status === "ditolak" &&
      article.status === "diterima" && !window.confirm("Tarik artikel ini dari publikasi?")) return;
    const statusChange = typeof decision === "object" && "status" in decision;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await api(path, {
        method: decision === "delete" ? "DELETE" : "PATCH",
        data: {
          version: article.version,
          ...(decision === "delete" ? {} : decision),
          ...(statusChange ? { reason, editorialChecked } : {}),
        },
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
      {article && editing && (
        <div className="space-y-4">
          <div>
            <label htmlFor={`edit-title-${article.id}`} className="mb-1.5 block text-sm font-medium">Judul</label>
            <input id={`edit-title-${article.id}`} className={inputClass} value={title} maxLength={120}
              onChange={(event) => setTitle(event.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`edit-category-${article.id}`} className="mb-1.5 block text-sm font-medium">Kategori</label>
              <select id={`edit-category-${article.id}`} className={inputClass} value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`edit-kind-${article.id}`} className="mb-1.5 block text-sm font-medium">Jenis</label>
              <select id={`edit-kind-${article.id}`} className={inputClass} value={kind}
                onChange={(event) => setKind(event.target.value as ArticleKind)}>
                {(Object.keys(ARTICLE_KIND_LABELS) as ArticleKind[]).map((value) => (
                  <option key={value} value={value}>{ARTICLE_KIND_LABELS[value]}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor={`edit-excerpt-${article.id}`} className="mb-1.5 block text-sm font-medium">Ringkasan</label>
            <textarea id={`edit-excerpt-${article.id}`} className={inputClass} rows={3} value={excerpt} maxLength={320}
              onChange={(event) => setExcerpt(event.target.value)} />
          </div>
          <div>
            <label htmlFor={`edit-content-${article.id}`} className="mb-1.5 block text-sm font-medium">Isi artikel</label>
            <textarea id={`edit-content-${article.id}`} className={inputClass} rows={12} value={content} maxLength={20000}
              onChange={(event) => setContent(event.target.value)} />
          </div>
          <div>
            <p className="mb-1.5 text-sm font-medium">Gambar sampul (opsional)</p>
            {thumbnailUrl && <ArticleThumbnail src={thumbnailUrl} className="mb-2 max-w-lg rounded-lg" />}
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" disabled={busy || loadingCover} onClick={() => fileInputRef.current?.click()}>
                {loadingCover ? "Memuat gambar…" : thumbnailUrl ? "Ganti Gambar" : "Pilih Gambar"}
              </Button>
              {thumbnailUrl && (
                <Button type="button" variant="outline" disabled={busy || loadingCover} onClick={() => setThumbnailUrl(null)}>
                  Hapus Gambar
                </Button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleThumbnail}
                className="sr-only"
                tabIndex={-1}
                aria-label="Pilih gambar sampul JPG, PNG, atau WebP"
              />
            </div>
            {coverError && <p role="alert" className="mt-1 text-sm text-destructive">{coverError}</p>}
          </div>
          <div>
            <label htmlFor={`edit-tags-${article.id}`} className="mb-1.5 block text-sm font-medium">Tag (pisahkan dengan koma, maks. 5)</label>
            <input id={`edit-tags-${article.id}`} className={inputClass} value={tagsText}
              onChange={(event) => setTagsText(event.target.value)} />
          </div>
          <p className="text-xs text-muted-foreground">Isi artikel minimal 50 kata. Status artikel tidak berubah setelah diedit.</p>
          <div className="flex flex-wrap gap-2">
            <Button disabled={busy || loadingCover} onClick={saveEdit}>Simpan Perubahan</Button>
            <Button variant="outline" disabled={busy} onClick={() => setEditing(false)}>Batal</Button>
            {busy && <p role="status" className="text-sm text-muted-foreground">Menyimpan perubahan…</p>}
          </div>
        </div>
      )}
      {article && !editing && (
        <>
          <h3 className="break-words font-semibold">{article.title}</h3>
          <p className="break-words text-sm text-muted-foreground">{article.excerpt}</p>
          {article.thumbnailUrl && <ArticleThumbnail src={article.thumbnailUrl} className="max-w-lg rounded-lg" />}
          <div className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted/50 p-4 text-sm">
            {article.content}
          </div>
          {article.decisionReason && <p className="text-sm">Alasan keputusan sebelumnya: {article.decisionReason}</p>}
          {article.status !== "diterima" && (
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" checked={editorialChecked} onChange={(event) => setEditorialChecked(event.target.checked)} />
              Saya telah memeriksa sumber, izin media, dan bahwa naskah tidak menampilkan data pribadi anak.
            </label>
          )}
          {article.status !== "ditolak" && (
            <label className="block space-y-1 text-sm">
              <span>Alasan penolakan atau penarikan (10–400 karakter; hanya untuk penulis dan moderator)</span>
              <textarea className={inputClass} maxLength={400} rows={2} value={reason} onChange={(event) => setReason(event.target.value)} />
            </label>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {article.status !== "diterima" && (
              <Button disabled={busy || stale || !editorialChecked} onClick={() => apply({ status: "diterima" })}>
                <CheckCircle aria-hidden="true" /> {article.status === "ditolak" ? "Terima Ulang" : "Terima & Terbitkan"}
              </Button>
            )}
            {article.status !== "ditolak" && (
              <Button variant="destructive" disabled={busy || stale || reason.trim().length < 10} onClick={() => apply({ status: "ditolak" })}>
                <XCircle aria-hidden="true" /> Tolak
              </Button>
            )}
            {article.status === "diterima" && (
              <>
                <a href={articleHref(article)} className="mr-2 text-sm text-primary underline">Buka Artikel Publik</a>
                <Button variant="outline" disabled={busy || stale} onClick={() => apply({ isEditorPick: !article.isEditorPick })}>
                  <Star aria-hidden="true" /> {article.isEditorPick ? "Hapus Editor Pick" : "Jadikan Editor Pick"}
                </Button>
                <Button variant="outline" disabled={busy || stale || reason.trim().length < 10} onClick={() => apply({ status: "menunggu" })}>
                  <XCircle aria-hidden="true" /> Batal Terbit
                </Button>
              </>
            )}
            <Button variant="outline" disabled={busy || stale} onClick={startEdit}>
              <Pencil aria-hidden="true" /> Edit Isi
            </Button>
            <Button variant="destructive" disabled={busy || stale} onClick={() => apply("delete")}>
              <Trash2 aria-hidden="true" /> Hapus Artikel
            </Button>
            {busy && <p role="status" className="text-sm text-muted-foreground">Menyimpan keputusan…</p>}
          </div>
        </>
      )}
    </div>
  );
}
