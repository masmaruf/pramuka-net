"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import { KategoriAnggotaOptions } from "@/components/account/kategori-anggota-options";
import type { KategoriAnggota } from "@/lib/types";
import { GoogleButton, GoogleNotice, useGoogleStart, useGoogleStatus } from "@/components/account/google-auth";
import { api } from "@/lib/api-client";

export default function RegisterPage() {
  const router = useRouter();
  const { register, refreshUser, user, isLoading, error: sessionError } = useAuth();
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const google = useGoogleStart("register");
  const { status: googleStatus, setStatus: setGoogleStatus, loading: googleStatusLoading, result: googleResult, setResult: setGoogleResult } = useGoogleStatus();
  const [cancellingGoogle, setCancellingGoogle] = useState(false);
  const googlePending = googleResult === "verified" && googleStatus?.enabled === true && googleStatus.pending === true;
  const awaitingGoogle = googleResult === "verified" && googleStatusLoading;
  const busy = loading || google.busy || cancellingGoogle || awaitingGoogle;

  useEffect(() => {
    if (user && !sessionError && !recoveryCode && !loading) router.replace("/profil");
  }, [user, sessionError, recoveryCode, loading, router]);

  if (user && !sessionError && !recoveryCode && !loading) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    setError("");
    if (!googlePending && password !== form.get("confirm")) {
      setError("Konfirmasi kata sandi tidak sama");
      return;
    }
    setLoading(true);
    try {
      setRecoveryCode(await register({
        name: String(form.get("name") ?? ""),
        username: String(form.get("username") ?? ""),
        ...(googlePending ? { google: true } : { password }),
        inviteCode: String(form.get("inviteCode") ?? ""),
        golongan: form.get("golongan") as KategoriAnggota,
        gudep: String(form.get("gudep") ?? ""),
      }));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Pendaftaran gagal");
    } finally {
      setLoading(false);
    }
  }

  async function cancelGoogle() {
    if (busy || !googlePending) return;
    setCancellingGoogle(true);
    setError("");
    try {
      await api<{ ok: true }>("/api/google/cancel", { method: "POST", data: {} });
      setGoogleStatus((status) => status && { ...status, pending: false });
      setGoogleResult(null);
      window.history.replaceState(null, "", "/register");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tidak dapat membatalkan pendaftaran dengan Google.");
    } finally {
      setCancellingGoogle(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardContent className="px-5 sm:px-8">
          {recoveryCode ? (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold">Simpan kode pemulihanmu</h1>
              <p role="status" className="text-sm text-muted-foreground">
                Kode ini hanya ditampilkan sekali. Simpan di tempat yang aman; kamu bisa menggunakannya untuk mengatur ulang atau membuat kata sandi.
              </p>
              <code className="block select-all break-all rounded-md bg-muted p-3 text-center text-sm">
                {recoveryCode}
              </code>
              <Button className="h-11 w-full" onClick={() => router.replace("/profil")}>Saya sudah menyimpan kode</Button>
            </div>
          ) : isLoading ? (
            <p role="status" className="text-center text-sm text-muted-foreground">Memuat sesi akun…</p>
          ) : sessionError ? (
            <div className="space-y-4 text-center">
              <p role="alert" className="text-sm text-destructive">{sessionError}</p>
              <Button onClick={() => { void refreshUser().catch(() => {}); }}>Coba lagi</Button>
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold">Daftar akun Pramuka.net</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pendaftaran memakai undangan. Gunakan nama tampilan yang boleh muncul pada artikel terbit.
                </p>
              </div>
              <div className="mb-4 space-y-3">
                <GoogleNotice result={googleResult} />
                {awaitingGoogle ? (
                  <p role="status" className="text-sm text-muted-foreground">Memeriksa verifikasi Google…</p>
                ) : googlePending ? (
                  <>
                    <p role="status" className="text-sm text-muted-foreground">Akun Google terverifikasi. Lengkapi formulir dengan kode undanganmu.</p>
                    <Button type="button" variant="outline" disabled={busy} onClick={cancelGoogle}>
                      {cancellingGoogle ? "Membatalkan…" : "Batalkan pendaftaran dengan Google"}
                    </Button>
                  </>
                ) : (
                  <>
                    {googleResult === "verified" && (
                      <p role="alert" className="text-sm text-destructive">Verifikasi Google tidak tersedia atau sudah kedaluwarsa. Coba lagi atau daftar dengan kata sandi.</p>
                    )}
                    {googleStatus?.enabled && (
                      <GoogleButton label="Daftar dengan Google" busy={google.busy} disabled={loading} onClick={google.start} />
                    )}
                  </>
                )}
                {google.error && <p role="alert" className="text-sm text-destructive">{google.error}</p>}
              </div>
              <form method="post" onSubmit={handleSubmit}>
                <fieldset className="space-y-4" disabled={busy}>
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Nama tampilan</label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className="h-11"
                      minLength={3}
                      maxLength={80}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="username" className="mb-1.5 block text-sm font-medium">Username</label>
                    <Input
                      id="username"
                      name="username"
                      autoComplete="username"
                      autoCapitalize="none"
                      spellCheck={false}
                      className="h-11"
                      placeholder="username_pramuka"
                      pattern="[A-Za-z0-9_]{3,20}"
                      minLength={3}
                      maxLength={20}
                      required
                      aria-describedby="username-hint"
                    />
                    <p id="username-hint" className="mt-1 text-xs text-muted-foreground">Gunakan 3–20 huruf, angka, atau garis bawah.</p>
                  </div>
                  <div>
                    <label htmlFor="inviteCode" className="mb-1.5 block text-sm font-medium">Kode undangan</label>
                    <Input id="inviteCode" name="inviteCode" required minLength={32} maxLength={32} autoComplete="off"
                      autoCapitalize="none" spellCheck={false} className="h-11" aria-describedby="invite-hint" />
                    <p id="invite-hint" className="mt-1 text-xs text-muted-foreground">Gunakan kode dan nama pengguna yang diberikan pengelola. Kode hanya berlaku sekali.</p>
                  </div>
                  <div>
                    <label htmlFor="golongan" className="mb-1.5 block text-sm font-medium">Golongan atau kategori</label>
                    <select
                      id="golongan"
                      name="golongan"
                      required
                      defaultValue=""
                      className="min-h-11 w-full rounded-lg border bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="" disabled>Pilih golongan atau kategori</option>
                      <KategoriAnggotaOptions />
                    </select>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Jika kamu bukan peserta didik, pilih Pembina, Pelatih, Anggota Dewasa, atau Umum.
                    </p>
                  </div>
                  <div>
                    <label htmlFor="gudep" className="mb-1.5 block text-sm font-medium">
                      Asal Gudep / Sekolah <span className="font-normal text-muted-foreground">(opsional)</span>
                    </label>
                    <Input
                      id="gudep"
                      name="gudep"
                      className="h-11"
                      maxLength={100}
                      placeholder="cth. Gudep 05.123 Yogyakarta"
                    />
                  </div>
                  {!googlePending && !awaitingGoogle && (
                    <>
                      <div>
                        <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Kata sandi</label>
                        <Input
                          id="password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          className="h-11"
                          minLength={12}
                          maxLength={128}
                          required
                          aria-describedby="password-hint"
                        />
                        <p id="password-hint" className="mt-1 text-xs text-muted-foreground">Minimal 12 karakter.</p>
                      </div>
                      <div>
                        <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium">Konfirmasi kata sandi</label>
                        <Input
                          id="confirm"
                          name="confirm"
                          type="password"
                          autoComplete="new-password"
                          className="h-11"
                          maxLength={128}
                          required
                        />
                      </div>
                    </>
                  )}
                  {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                  <Button className="h-11 w-full" type="submit">
                    {loading ? "Memproses…" : "Daftar sekarang"}
                  </Button>
                </fieldset>
              </form>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Dengan mendaftar, kamu menyetujui{" "}
                <Link href="/syarat" className="underline hover:text-foreground">Syarat &amp; Ketentuan</Link>
                {" "}dan{" "}
                <Link href="/privasi" className="underline hover:text-foreground">Kebijakan Privasi</Link> kami.
              </p>
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Sudah punya akun?{" "}
                <Link href="/login" className="font-medium text-primary hover:underline">Masuk</Link>
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
