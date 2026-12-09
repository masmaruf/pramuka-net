"use client";

import { Suspense, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CheckCircle, ImagePlus, PenLine, Send, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { api, ApiError } from "@/lib/api-client";
import { ARTICLE_KIND_LABELS, isBacaanKind } from "@/lib/article-kind";
import { useArticleStore, type ArticleDraft, type Submission } from "@/lib/article-store";
import { articleHref, isContributionId } from "@/lib/article-url";
import { useAuth } from "@/lib/auth-context";
import { POINTS_PER_ARTICLE } from "@/lib/constants";
import { categories } from "@/lib/data";
import type { ArticleKind } from "@/lib/types";

const coverTypes = ["image/jpeg", "image/png", "image/webp"];
const coverMaxBytes = 512 * 1024;
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const rules = [
  "Gunakan bahasa Indonesia yang baik dan benar",
  "Pastikan informasi akurat dan bisa diverifikasi",
  "Hindari konten promosi atau iklan",
  "Sertakan sumber jika mengutip data",
  "Maksimal 3 artikel baru dalam 7 hari",
];

function LoadingSubmission() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p role="status" className="text-muted-foreground">Memuat formulir artikel…</p>
    </div>
  );
}

export default function KirimArtikelPage() {
  return (
    <Suspense fallback={<LoadingSubmission />}>
      <KirimArtikelContent />
    </Suspense>
  );
}

function KirimArtikelContent() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const editId = useSearchParams().get("edit");

  useEffect(() => {
    if (!isLoading && !user) {
      const back = editId === null ? "/kirim-artikel" : `/kirim-artikel?edit=${encodeURIComponent(editId)}`;
      router.replace(`/login?next=${encodeURIComponent(back)}`);
    }
  }, [user, isLoading, router, editId]);

  if (!user) return <LoadingSubmission />;
  return editId === null
    ? <SubmissionForm key={`${user.id}:new`} />
    : <EditSubmission key={`${user.id}:${editId}`} editId={editId} ownerId={user.id} />;
}

function EditSubmission({ editId, ownerId }: { editId: string; ownerId: string }) {
  const [article, setArticle] = useState<Submission | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(!isContributionId(editId));
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!isContributionId(editId)) return;
    const controller = new AbortController();
    const signal = controller.signal;
    api<{ article: Submission }>(`/api/articles/mine/${encodeURIComponent(editId)}`, { signal }).then(
      ({ article }) => {
        if (signal.aborted) return;
        if (article?.author.id === ownerId) setArticle(article);
        else setNotFound(true);
      },
      (error: Error) => {
        if (signal.aborted) return;
        if (error instanceof ApiError && (error.status === 404 || error.status === 403)) setNotFound(true);
        else setError(error.message);
      },
    );
    return () => controller.abort();
  }, [editId, ownerId, revision]);

  if (article && article.status !== "diterima") return <SubmissionForm article={article} />;
  if (!article && !error && !notFound) return <LoadingSubmission />;
  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 py-10">
      <h1 className="text-2xl font-bold">
        {article ? "Artikel Sudah Terbit" : notFound ? "Artikel Tidak Ditemukan" : "Formulir Tidak Dapat Dimuat"}
      </h1>
      <p className="text-muted-foreground">
        {article ? "Artikel yang telah terbit tidak dapat diedit dari formulir ini." :
          notFound ? "Kiriman tidak tersedia untuk akunmu." : error}
      </p>
      <div className="flex flex-wrap gap-2">
        {article && <a href={articleHref(article)} className={buttonVariants()}>Baca Artikel</a>}
        {error && (
          <Button onClick={() => { setError(""); setRevision((revision) => revision + 1); }}>Coba Lagi</Button>
        )}
        <Link href="/profil" className={buttonVariants({ variant: "outline" })}>Kembali ke Profil</Link>
      </div>
    </div>
  );
}

function SubmissionForm({ article }: { article?: Submission }) {
  const { submitArticle, editArticle } = useArticleStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileReaderRef = useRef<FileReader | null>(null);
  const inFlight = useRef(false);
  const [title, setTitle] = useState(article?.title ?? "");
  const [categoryId, setCategoryId] = useState(article?.category.id ?? "");
  const [kind, setKind] = useState<ArticleKind>(article?.kind ?? "materi");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(article?.thumbnailUrl ?? null);
  const [tags, setTags] = useState(article?.tags.map((tag) => tag.name) ?? []);
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState("");
  const [coverError, setCoverError] = useState("");
  const [loadingCover, setLoadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const wordCount = content.trim().match(/\S+/g)?.length ?? 0;

  useEffect(() => () => {
    const reader = fileReaderRef.current;
    fileReaderRef.current = null;
    reader?.abort();
  }, []);

  function handleThumbnail(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || fileReaderRef.current) return;
    if (!coverTypes.includes(file.type)) {
      setCoverError("Gunakan gambar JPG, PNG, atau WebP.");
      return;
    }
    if (file.size === 0 || file.size > coverMaxBytes) {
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

  function addTag(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 5) setTags([...tags, tag]);
    setTagInput("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || fileReaderRef.current) return;
    setError("");
    if (!title.trim() || !categoryId || !excerpt.trim()) {
      setError("Isi judul, kategori, dan ringkasan artikel.");
      return;
    }
    if (wordCount < 50) {
      setError("Artikel minimal 50 kata.");
      return;
    }
    const draft: ArticleDraft = {
      title: title.trim(), categoryId, kind, excerpt: excerpt.trim(), content: content.trim(), thumbnailUrl, tags,
    };
    inFlight.current = true;
    setSaving(true);
    try {
      if (article) await editArticle(article, draft);
      else await submitArticle(draft);
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof ApiError && error.status === 409
        ? "Kiriman telah berubah. Salin perubahanmu sebelum membuka kembali artikel dari profil."
        : error instanceof Error ? error.message : "Artikel belum tersimpan.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setTitle("");
    setCategoryId("");
    setExcerpt("");
    setContent("");
    setThumbnailUrl(null);
    setTags([]);
    setTagInput("");
    setKind("materi");
    setCoverError("");
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <CheckCircle aria-hidden="true" className="mx-auto mb-4 h-16 w-16 text-primary" />
        <h1 className="text-3xl font-bold">Artikel Terkirim!</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Artikelmu sedang menunggu moderasi. Kamu akan mendapat notifikasi hasilnya.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {article ? (
            <Link href="/kirim-artikel" className={buttonVariants()}>Kirim Artikel Baru</Link>
          ) : (
            <Button onClick={resetForm}>Kirim Artikel Lagi</Button>
          )}
          <Link href="/profil" className={buttonVariants({ variant: "outline" })}>Lihat Profil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <PenLine aria-hidden="true" className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">{article ? "Edit Artikel" : "Kirim Artikel"}</h1>
          <p className="text-muted-foreground">
            {article ? "Perbarui artikelmu lalu kirim ulang untuk moderasi" : "Bagikan pengetahuan kepanduanmu kepada komunitas Pramuka Indonesia"}
          </p>
        </div>
      </div>

      {article?.decisionReason && (
        <p className="mb-6 whitespace-pre-wrap break-words rounded-lg border bg-muted/50 p-4 text-sm">
          <span className="font-medium">Catatan moderator:</span> {article.decisionReason}
        </p>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="lg:col-span-2">
          <fieldset disabled={saving} className="min-w-0 space-y-6">
            <div>
              <label htmlFor="title" className="mb-1.5 block text-sm font-medium">Judul Artikel</label>
              <Input
                id="title"
                required
                maxLength={120}
                placeholder="Contoh: Teknik Membuat Simpul Tali yang Benar..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="category" className="mb-1.5 block text-sm font-medium">Topik</label>
              <select id="category" required value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className={inputClass}>
                <option value="">Pilih topik tulisan</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="kind" className="mb-1.5 block text-sm font-medium">Jenis Konten</label>
              <select id="kind" value={kind} onChange={(event) => {
                const value = event.target.value;
                if (value === "materi" || isBacaanKind(value)) setKind(value);
              }} className={inputClass}>
                {Object.entries(ARTICLE_KIND_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                Pilih Materi untuk panduan belajar, Berita untuk liputan atau pengumuman, Artikel untuk ulasan, dan Bacaan Ringan untuk cerita singkat atau tip.
              </p>
            </div>
            <div>
              <p className="mb-1.5 text-sm font-medium">Gambar Sampul (opsional)</p>
              {thumbnailUrl && (
                <div className="relative mb-2 overflow-hidden rounded-lg border">
                  <Image
                    src={thumbnailUrl}
                    alt="Pratinjau sampul"
                    width={800}
                    height={400}
                    className="h-48 w-full object-cover"
                    unoptimized
                  />
                  <button
                    type="button"
                    disabled={loadingCover}
                    aria-label="Hapus gambar sampul"
                    onClick={() => { setThumbnailUrl(null); setCoverError(""); }}
                    className="absolute right-2 top-2 grid min-h-11 min-w-11 place-items-center rounded-full bg-black/60 p-0 text-white"
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              )}
              <Button type="button" variant="outline" disabled={loadingCover} onClick={() => fileInputRef.current?.click()}>
                <ImagePlus aria-hidden="true" />
                {loadingCover ? "Memuat gambar…" : thumbnailUrl ? "Ganti Gambar" : "Pilih Gambar"}
              </Button>
              <input ref={fileInputRef} type="file" accept={coverTypes.join(",")} onChange={handleThumbnail} hidden />
              <p className="mt-1 text-xs text-muted-foreground">JPG, PNG, atau WebP · Maks. 512 KB</p>
              {coverError && <p role="alert" className="mt-1 text-sm text-destructive">{coverError}</p>}
            </div>
            <div>
              <label htmlFor="excerpt" className="mb-1.5 block text-sm font-medium">Ringkasan</label>
              <textarea
                id="excerpt"
                required
                maxLength={320}
                rows={2}
                placeholder="Tulis ringkasan singkat artikel (2–3 kalimat)..."
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="content" className="mb-1.5 block text-sm font-medium">Isi Artikel</label>
              <textarea
                id="content"
                required
                maxLength={20_000}
                rows={12}
                aria-describedby="content-description content-count"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                className={inputClass}
              />
              <p id="content-description" className="mt-1 text-xs text-muted-foreground">
                Gunakan teks biasa dan pisahkan paragraf dengan baris kosong. Untuk membuat subjudul, tulis judul bagian dalam satu baris pendek sendiri, dipisah baris kosong. Daftar diawali &quot;• &quot;. HTML tidak diolah.
              </p>
              <p id="content-count" className="mt-1 text-xs text-muted-foreground">{wordCount} kata · Minimal 50 kata</p>
            </div>
            <div>
              <label htmlFor="tags" className="mb-1.5 block text-sm font-medium">Tag</label>
              <div className="flex flex-wrap items-center gap-2 rounded-md border bg-background px-3 py-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <button type="button" aria-label={`Hapus tag ${tag}`} onClick={() => setTags(tags.filter((item) => item !== tag))}>
                      <X aria-hidden="true" className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
                <input
                  id="tags"
                  className="min-w-24 flex-1 bg-transparent text-sm"
                  maxLength={35}
                  disabled={tags.length >= 5}
                  placeholder="Tambah tag (Enter)"
                  value={tagInput}
                  onChange={(event) => setTagInput(event.target.value)}
                  onKeyDown={addTag}
                />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Maks. 5 tag</p>
            </div>
            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                {error}
              </p>
            )}
            <Button type="submit" size="lg" disabled={saving || loadingCover} className="w-full gap-2">
              <Send aria-hidden="true" className="h-4 w-4" />
              {saving ? "Menyimpan…" : article ? "Simpan & Kirim Ulang" : "Kirim untuk Moderasi"}
            </Button>
          </fieldset>
        </form>
        <div className="space-y-6">
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-3 font-semibold">Panduan Penulisan</h2>
              <ul className="space-y-2">
                {rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {rule}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-3 font-semibold">Proses Moderasi</h2>
              <p className="text-sm text-muted-foreground">
                Tim moderator akan meninjau artikelmu sebelum publikasi. Kamu akan mendapat notifikasi hasil moderasi.
              </p>
              <Separator className="my-3" />
              <p className="text-sm text-muted-foreground">
                Setelah diterima, kamu akan mendapat{" "}
                <span className="font-medium text-primary">+{POINTS_PER_ARTICLE} poin</span>.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
