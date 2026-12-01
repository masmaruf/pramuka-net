"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Award,
  Calendar,
  FileText,
  Star,
  Trophy,
  LogOut,
  Bookmark,
  Pencil,
  Trash2,
  BookOpen,
  CheckCircle2,
  Printer,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth-context";
import { useArticleStore, usePublicArticles } from "@/lib/article-store";
import { badges as allBadges, articles as seedArticles, getArticleBySlug } from "@/lib/data";
import { getBadgeProgress } from "@/lib/gamification";
import { useActivity } from "@/lib/activity-context";
import { articleHref } from "@/lib/article-url";
import { KategoriAnggotaOptions } from "@/components/account/kategori-anggota-options";
import { GOLONGAN_LIST, ROLE_LABELS } from "@/lib/constants";
import type { KategoriAnggota } from "@/lib/types";
import { badgeIconMap } from "@/lib/icon-map";
import { getInitials } from "@/lib/utils";
import { GoogleNotice, redirectToGoogle, useGoogleStatus } from "@/components/account/google-auth";
import { api } from "@/lib/api-client";

export default function ProfilPage() {
  const { user, logout, isLoading, error: sessionError, refreshUser, updateUser } = useAuth();
  const router = useRouter();
  const { getByAuthor, getAcceptedByAuthor, getAcceptedCategories, deleteArticle, ownLoading, ownError, reloadOwn } = useArticleStore();
  const { articles: published } = usePublicArticles();
  const { completed: completedSlugs, bookmarks, loading: activityLoading, error: activityError, refresh } = useActivity();
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", golongan: "", gudep: "", bio: "" });
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const { status: googleStatus, setStatus: setGoogleStatus, result: googleResult, setResult: setGoogleResult } = useGoogleStatus();
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleError, setGoogleError] = useState("");
  const [googleMessage, setGoogleMessage] = useState("");

  useEffect(() => {
    if (!isLoading && !user && !sessionError) router.replace("/login");
  }, [user, isLoading, router, sessionError]);

  const userArticles = user ? getByAuthor(user.username) : [];

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">Memuat...</p>
      </div>
    );
  }

  if (!user) {
    return sessionError ? (
      <div className="mx-auto max-w-xl space-y-3 px-4 py-12">
        <p role="alert" className="text-destructive">{sessionError}</p>
        <Button onClick={() => void refreshUser().catch(() => undefined)}>Coba lagi</Button>
      </div>
    ) : null;
  }

  const earnedBadges = allBadges.filter((badge) => user.badges.includes(badge.id));
  const resolveArticle = (slug: string) => getArticleBySlug(slug) ?? published.find((article) => article.slug === slug);
  const lockedBadges = allBadges.filter((b) => !earnedBadges.includes(b));
  const progressBadges = lockedBadges.slice(0, 4);

  function openEdit() {
    if (!user) return;
    setEditForm({
      name: user.name,
      golongan: user.golongan ?? "",
      gudep: user.gudep ?? "",
      bio: user.bio ?? "",
    });
    setEditOpen(true);
  }

  async function perform(action: () => Promise<unknown>) {
    setBusy(true);
    setActionError("");
    try {
      await action();
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Perubahan tidak bisa disimpan.");
    } finally {
      setBusy(false);
    }
  }

  function handleSaveEdit() {
    void perform(async () => {
      await updateUser({
        name: editForm.name.trim(),
        golongan: editForm.golongan as KategoriAnggota | "",
        gudep: editForm.gudep.trim(),
        bio: editForm.bio.trim(),
      });
      setEditOpen(false);
    });
  }

  function handleLogout() {
    void perform(async () => {
      await logout();
      router.push("/");
    });
  }

  async function changeGoogleLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || googleBusy || !googleStatus?.enabled) return;
    const form = event.currentTarget;
    const password = String(new FormData(form).get("password") ?? "");
    form.reset();
    setGoogleBusy(true);
    setGoogleError("");
    setGoogleMessage("");
    setGoogleResult(null);
    try {
      if (googleStatus.linked) {
        await api<{ ok: true }>("/api/auth/google-link", { method: "DELETE", data: { password } });
        setGoogleStatus({ ...googleStatus, linked: false });
        setGoogleMessage("Tautan akun Google diputus.");
        setGoogleBusy(false);
      } else {
        const { authorizationUrl } = await api<{ authorizationUrl: string }>("/api/auth/google-link", {
          method: "POST", data: { password },
        });
        redirectToGoogle(authorizationUrl);
      }
    } catch (cause) {
      setGoogleError(cause instanceof Error ? cause.message : "Tidak dapat mengubah tautan akun Google.");
      setGoogleBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {actionError && <p role="alert" className="mb-4 text-sm text-destructive">{actionError}</p>}
      {activityError && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border p-3">
          <p role="alert" className="text-sm text-destructive">Aktivitas akun: {activityError}</p>
          <Button onClick={refresh} variant="outline">Muat ulang aktivitas</Button>
        </div>
      )}
      {/* Profile Header */}
      <Card className="mb-8">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <Badge variant="secondary">
                  {ROLE_LABELS[user.role] || user.role}
                </Badge>
                {user.golongan && (
                  <Badge className="bg-primary text-primary-foreground">
                    {user.golongan}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground">@{user.username}</p>
              {user.gudep && (
                <p className="mt-1 text-sm text-muted-foreground">{user.gudep}</p>
              )}
              {user.bio && (
                <p className="mt-2 text-sm">{user.bio}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Bergabung{" "}
                  {new Date(user.joinDate).toLocaleDateString("id-ID", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  {user.articleCount} artikel
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  {user.points} poin
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="gap-1 rounded-full" onClick={openEdit}>
                <Pencil className="h-4 w-4" />
                Ubah Profil
              </Button>
              <Button variant="outline" size="sm" disabled={busy || googleBusy} className="gap-1 rounded-full" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Keluar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {(googleStatus?.enabled || googleResult) && (
        <Card className="mb-8">
          <CardContent className="space-y-3 p-6">
            <h2 className="font-semibold">Akun Google</h2>
            <GoogleNotice result={googleResult} />
            {googleStatus?.linked && googleResult === "linked" && (
              <p role="status" className="text-sm text-muted-foreground">Akun Google berhasil ditautkan.</p>
            )}
            {googleStatus?.enabled && (
              <>
                <p className="text-sm text-muted-foreground">
                  {googleStatus.linked
                    ? "Akun Google tertaut. Putuskan tautan terlebih dahulu untuk menggantinya."
                    : "Tautkan akun Google agar bisa masuk dengan Google."}
                </p>
                <p id="google-password-hint" className="text-sm text-muted-foreground">
                  Belum punya kata sandi? Pastikan kode pemulihanmu tersimpan sebelum keluar, lalu pilih
                  {" "}“Lupa kata sandi?” di halaman masuk untuk membuat kata sandi. Ini juga memutus tautan Google yang ada.
                </p>
                <form method="post" onSubmit={changeGoogleLink}>
                  <fieldset className="space-y-3" disabled={busy || googleBusy}>
                    <div>
                      <label htmlFor="google-password" className="mb-1.5 block text-sm font-medium">Kata sandi saat ini</label>
                      <Input id="google-password" name="password" type="password" autoComplete="current-password"
                        aria-describedby="google-password-hint" className="max-w-sm" required maxLength={128} />
                    </div>
                    <Button type="submit" variant="outline">
                      {googleBusy ? "Memproses…" : googleStatus.linked ? "Putuskan tautan Google" : "Tautkan akun Google"}
                    </Button>
                  </fieldset>
                </form>
              </>
            )}
            {googleError && <p role="alert" className="text-sm text-destructive">{googleError}</p>}
            {googleMessage && <p role="status" className="text-sm text-muted-foreground">{googleMessage}</p>}
          </CardContent>
        </Card>
      )}

      {editOpen && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="mb-4 font-semibold">Ubah Profil</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="edit-name" className="mb-1.5 block text-sm font-medium">
                  Nama Lengkap
                </label>
                <Input
                  id="edit-name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="edit-golongan" className="mb-1.5 block text-sm font-medium">
                  Golongan atau kategori
                </label>
                <select
                  id="edit-golongan"
                  value={editForm.golongan}
                  onChange={(e) => setEditForm({ ...editForm, golongan: e.target.value })}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Belum dipilih</option>
                  <KategoriAnggotaOptions />
                </select>
              </div>
              <div>
                <label htmlFor="edit-gudep" className="mb-1.5 block text-sm font-medium">
                  Asal Gudep / Sekolah (opsional)
                </label>
                <Input
                  id="edit-gudep"
                  placeholder="cth. Gudep 05.123 Yogyakarta"
                  value={editForm.gudep}
                  onChange={(e) => setEditForm({ ...editForm, gudep: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="edit-bio" className="mb-1.5 block text-sm font-medium">
                  Bio singkat (opsional)
                </label>
                <Input
                  id="edit-bio"
                  placeholder="cth. Pembina Penggalang, suka berkemah"
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <Button onClick={handleSaveEdit} disabled={busy} className="rounded-full">
                Simpan Perubahan
              </Button>
              <Button variant="outline" onClick={() => setEditOpen(false)} className="rounded-full">
                Batal
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Nama pengguna tetap agar identitas kontribusimu konsisten.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Statistik */}
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-4 font-semibold">Statistik</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Poin</span>
                  <span className="font-bold text-primary">{user.points}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Artikel Diterbitkan</span>
                  <span className="font-bold">{user.articleCount}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Badge Diraih</span>
                  <span className="font-bold">{earnedBadges.length}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Role</span>
                  <Badge variant="outline">{ROLE_LABELS[user.role]}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Menuju Badge */}
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-4 font-semibold">Progress Menuju Badge</h2>
              <div className="space-y-4">
                {progressBadges.map((badge) => {
                  const earned = user.badges.includes(badge.id);
                  const accepted = getAcceptedByAuthor(user.username);
                  const cats = getAcceptedCategories(user.username);
                  const totalAccepted = user.articleCount;
                  const now = new Date();
                  const monthly = accepted.filter((a) => {
                    if (!a.publishedAt) return false;
                    const d = new Date(a.publishedAt);
                    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                  }).length;
                  const bp = getBadgeProgress(badge.id, totalAccepted, monthly, cats.length, completedSlugs);
                  const pct = earned ? 100 : bp.total > 0 ? (bp.current / bp.total) * 100 : 0;
                  const Icon = badgeIconMap[badge.icon] || Award;
                  return (
                    <div key={badge.id}>
                      <div className="mb-1 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{badge.name}</span>
                        </div>
                        {earned ? (
                          <Badge className="bg-primary/10 text-primary text-xs">Diraih</Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">{bp.current}/{bp.total}</span>
                        )}
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Badge Diraih */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Badge Diraih</h2>
              </div>
              {earnedBadges.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {earnedBadges.map((badge) => {
                    const Icon = badgeIconMap[badge.icon] || Award;
                    return (
                      <div
                        key={badge.id}
                        className="flex items-center gap-3 rounded-lg border p-3"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{badge.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {badge.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Belum ada badge. Mulai kontribusi untuk mendapatkan badge
                  pertamamu!
                </p>
              )}

              {lockedBadges.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    Badge berikutnya
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {lockedBadges.map((badge) => (
                      <Badge key={badge.id} variant="outline" className="opacity-50">
                        {badge.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Artikel Saya */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold">Artikel Saya</h2>
                </div>
                <Link href="/artikel">
                  <Button variant="ghost" size="sm">
                    Lihat Semua
                  </Button>
                </Link>
              </div>
              {ownError ? (
                <div className="space-y-2">
                  <p role="alert" className="text-sm text-destructive">{ownError}</p>
                  <Button onClick={reloadOwn} variant="outline">Muat ulang kiriman</Button>
                </div>
              ) : ownLoading ? (
                <p role="status" className="text-sm text-muted-foreground">Memuat kiriman…</p>
              ) : userArticles.length > 0 ? (
                <div className="space-y-3">
                  {userArticles.map((article) => {
                    const canEdit = article.status !== "diterima";
                    return (
                      <div
                        key={article.id}
                        className="rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 flex-1">
                            {article.status === "diterima" ? (
                              <Link href={articleHref(article)} className="text-sm font-medium hover:underline">{article.title}</Link>
                            ) : (
                              <h3 className="text-sm font-medium">{article.title}</h3>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-2">
                            <Badge
                              variant={
                                article.status === "diterima"
                                  ? "default"
                                  : article.status === "menunggu"
                                    ? "secondary"
                                    : "destructive"
                              }
                              className="text-xs"
                            >
                              {article.status}
                            </Badge>
                            {canEdit && (
                              <>
                                <Link
                                  href={`/kirim-artikel?edit=${article.id}`}
                                  aria-label={`Ubah ${article.title}`}
                                  className={buttonVariants({ variant: "ghost", size: "icon" })}
                                >
                                  <Pencil aria-hidden="true" className="size-4" />
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-7 w-7 text-destructive"
                                  disabled={busy}
                                  aria-label={`Hapus ${article.title}`}
                                  onClick={() => void perform(() => deleteArticle(article.id))}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {article.category.name} ·{" "}
                          {new Date(article.createdAt).toLocaleDateString("id-ID")}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Belum ada artikel. Mulai menulis artikelmu!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Materi Saya — progres jalur belajar */}
          <Card id="materi-saya" className="scroll-mt-24">
            <CardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Materi Saya</h2>
              </div>
              <div className="mb-5 space-y-3">
                {GOLONGAN_LIST.map((g) => {
                  const total = seedArticles.filter((a) => a.golongan?.includes(g.name)).length;
                  const done = completedSlugs.filter(
                    (s) => getArticleBySlug(s)?.golongan?.includes(g.name)
                  ).length;
                  const pct = total > 0 ? (done / total) * 100 : 0;
                  return (
                    <div key={g.name}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium">
                          {g.name}{" "}
                          <span className="text-xs font-normal text-muted-foreground">
                            · {g.age}
                          </span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {done}/{total} materi
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              {activityLoading ? (
                <p role="status" className="text-sm text-muted-foreground">Memuat progres…</p>
              ) : completedSlugs.length > 0 ? (
                <div className="space-y-3">
                  {completedSlugs.map((slug) => {
                    const article = resolveArticle(slug);
                    if (!article) return null;
                    return (
                      <Link
                        key={slug}
                        href={articleHref(article)}
                        className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium">{article.title}</h3>
                          <p className="text-xs text-muted-foreground">
                            {article.category.name}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Belum ada materi yang diselesaikan. Buka materi lalu tandai
                    selesai dibaca.
                  </p>
                  <Link href="/artikel" className="mt-3 inline-block">
                    <Button size="sm" variant="outline" className="rounded-full">
                      Cari Materi
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Artikel Disimpan (Bookmark) */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center gap-2">
                <Bookmark className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Artikel Disimpan</h2>
              </div>
              {(() => {
                if (activityLoading) return <p role="status" className="text-sm text-muted-foreground">Memuat simpanan…</p>;
                const saved = bookmarks.map(resolveArticle).filter((article) => article !== undefined);
                if (saved.length === 0) {
                  return (
                    <div className="rounded-lg border border-dashed p-6 text-center">
                      <p className="text-sm text-muted-foreground">
                        Belum ada artikel yang disimpan. Tekan ikon bookmark di artikel untuk menyimpan.
                      </p>
                    </div>
                  );
                }
                return (
                  <div className="space-y-3">
                    {saved.map((article) => (
                      <Link
                        key={article.id}
                        href={articleHref(article)}
                        className="block rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <h3 className="text-sm font-medium">{article.title}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {article.category.name} · {article.author.name}
                        </p>
                      </Link>
                    ))}
                  </div>
                );
              })()}
            </CardContent>
          </Card>

          {/* Kartu Lencana — versi offline */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Printer className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold">Kartu Lencana (Offline)</h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1 rounded-full"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" />
                  Cetak / Simpan PDF
                </Button>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Cetak kartu ini sebagai lencana offline — tunjukkan saat
                kegiatan Pramuka.
              </p>
              <div className="print-area mx-auto max-w-sm rounded-3xl border-2 border-primary bg-card p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Pramuka.net · Kartu Lencana
                </p>
                <Avatar className="mx-auto mb-3 mt-4 h-16 w-16">
                  <AvatarFallback className="text-xl">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <p className="text-lg font-bold">{user.name}</p>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
                <div className="mt-3 flex justify-center gap-2">
                  {user.golongan && <Badge>{user.golongan}</Badge>}
                  <Badge variant="secondary">{ROLE_LABELS[user.role]}</Badge>
                </div>
                <p className="mt-4 text-sm">
                  <strong>{earnedBadges.length}</strong> badge diraih ·{" "}
                  <strong>{user.points}</strong> poin
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Bergabung{" "}
                  {new Date(user.joinDate).toLocaleDateString("id-ID", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
