"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import { GOLONGAN_LIST, KATEGORI_TAMBAHAN } from "@/lib/constants";
import type { KategoriAnggota } from "@/lib/types";

export default function RegisterPage() {
  const router = useRouter();
  const { register, refreshUser, user, isLoading, error: sessionError } = useAuth();
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && !sessionError && !recoveryCode && !loading) router.replace("/profil");
  }, [user, sessionError, recoveryCode, loading, router]);

  if (user && !sessionError && !recoveryCode && !loading) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    setError("");
    if (password !== form.get("confirm")) {
      setError("Konfirmasi kata sandi tidak sama");
      return;
    }
    const ageConfirmed = form.get("ageConfirmed") === "yes";
    if (!ageConfirmed) {
      setError("Konfirmasi bahwa kamu berusia 18 tahun atau lebih");
      return;
    }
    setLoading(true);
    try {
      setRecoveryCode(await register({
        name: String(form.get("name") ?? ""),
        username: String(form.get("username") ?? ""),
        password,
        golongan: form.get("golongan") as KategoriAnggota,
        gudep: String(form.get("gudep") ?? ""),
        ageConfirmed,
      }));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Pendaftaran gagal");
    } finally {
      setLoading(false);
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
                Kode ini hanya ditampilkan sekali. Simpan di tempat yang aman; kamu akan membutuhkannya jika lupa kata sandi.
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
                  Pendaftaran akun baru gratis dan sementara hanya untuk usia 18 tahun ke atas.
                  Gunakan nama tampilan yang boleh muncul pada artikel terbit.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Artikel publik tetap bisa dibaca tanpa akun. Butuh bantuan?{" "}
                  <Link href="/hubungi" className="underline hover:text-foreground">Hubungi kami</Link>.
                </p>
              </div>
              <form method="post" onSubmit={handleSubmit}>
                <fieldset className="space-y-4" disabled={loading}>
                  <label htmlFor="age-confirmed" className="flex items-start gap-2 text-sm font-medium">
                    <input
                      id="age-confirmed"
                      name="ageConfirmed"
                      type="checkbox"
                      value="yes"
                      className="mt-0.5 size-4 shrink-0 accent-primary"
                      required
                    />
                    Saya menyatakan bahwa saya berusia 18 tahun atau lebih.
                  </label>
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
                    <label htmlFor="golongan" className="mb-1.5 block text-sm font-medium">Golongan atau kategori</label>
                    <select
                      id="golongan"
                      name="golongan"
                      required
                      defaultValue=""
                      className="min-h-11 w-full rounded-lg border bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="" disabled>Pilih golongan atau kategori</option>
                      <optgroup label="Golongan peserta didik">
                        {GOLONGAN_LIST.filter(({ name }) => name !== "Siaga" && name !== "Penggalang").map(({ name, age }) => (
                          <option key={name} value={name}>{name} · {name === "Penegak" ? "18–20 tahun untuk pendaftaran" : age}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Kategori lainnya">
                        {KATEGORI_TAMBAHAN.map((name) => (
                          <option key={name} value={name}>{name}</option>
                        ))}
                      </optgroup>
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
