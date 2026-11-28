"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth-context";
import { GOLONGAN_LIST } from "@/lib/constants";
import type { Golongan } from "@/lib/types";

export default function RegisterPage() {
  const router = useRouter();
  const { register, user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    golongan: "" as "" | Golongan,
    gudep: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace("/profil");
  }, [user, router]);

  if (user) return null;

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = "Nama lengkap minimal 3 karakter";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Format email tidak valid";
    if (!/^[a-z0-9_]{3,20}$/.test(form.username.trim()))
      e.username = "Username 3–20 karakter: huruf kecil, angka, underscore";
    if (!form.golongan) e.golongan = "Pilih golonganmu";
    if (form.password.length < 8) e.password = "Kata sandi minimal 8 karakter";
    if (form.confirm !== form.password)
      e.confirm = "Konfirmasi kata sandi tidak sama";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    setLoading(true);
    const result = await register({
      name: form.name.trim(),
      email: form.email.trim(),
      username: form.username.trim(),
      password: form.password,
      golongan: form.golongan || undefined,
      gudep: form.gudep.trim() || undefined,
    });
    setLoading(false);

    if (result.ok) {
      router.push("/profil");
    } else {
      setError(result.error || "Registrasi gagal");
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold">Daftar Akun</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Bergabung dengan komunitas Pramuka.net — gratis, dan progres
              belajarmu tersimpan
            </p>
          </div>

          <Button variant="outline" className="mb-4 w-full gap-2" disabled>
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Daftar dengan Google
          </Button>

          <div className="relative my-6">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
              atau
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                Nama Lengkap
              </label>
              <Input
                id="name"
                placeholder="Nama sesuai KTA Pramuka"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="username" className="mb-1.5 block text-sm font-medium">
                Username
              </label>
              <Input
                id="username"
                placeholder="username_pramuka"
                value={form.username}
                onChange={(e) => update("username", e.target.value)}
                aria-invalid={!!errors.username}
              />
              {errors.username && <p className="mt-1 text-xs text-destructive">{errors.username}</p>}
            </div>

            <div>
              <label htmlFor="golongan" className="mb-1.5 block text-sm font-medium">
                Golongan
              </label>
              <select
                id="golongan"
                value={form.golongan}
                onChange={(e) => update("golongan", e.target.value)}
                aria-invalid={!!errors.golongan}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">Pilih golonganmu</option>
                {GOLONGAN_LIST.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.name} · {g.age}
                  </option>
                ))}
              </select>
              {errors.golongan && <p className="mt-1 text-xs text-destructive">{errors.golongan}</p>}
              <p className="mt-1 text-xs text-muted-foreground">
                Golongan menentukan jalur belajar dan misi yang kamu terima.
              </p>
            </div>

            <div>
              <label htmlFor="gudep" className="mb-1.5 block text-sm font-medium">
                Asal Gudep / Sekolah <span className="font-normal text-muted-foreground">(opsional)</span>
              </label>
              <Input
                id="gudep"
                placeholder="cth. Gudep 05.123 Yogyakarta"
                value={form.gudep}
                onChange={(e) => update("gudep", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                Kata Sandi
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Min. 8 karakter"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                aria-invalid={!!errors.password}
              />
              {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium">
                Konfirmasi Kata Sandi
              </label>
              <Input
                id="confirm"
                type="password"
                placeholder="Ulangi kata sandi"
                value={form.confirm}
                onChange={(e) => update("confirm", e.target.value)}
                aria-invalid={!!errors.confirm}
              />
              {errors.confirm && <p className="mt-1 text-xs text-destructive">{errors.confirm}</p>}
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button className="w-full rounded-full" type="submit" disabled={loading}>
              {loading ? "Memproses..." : "Daftar Sekarang"}
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Dengan mendaftar, kamu menyetujui{" "}
            <Link href="/syarat" className="underline hover:text-foreground">
              Syarat &amp; Ketentuan
            </Link>{" "}
            dan{" "}
            <Link href="/privasi" className="underline hover:text-foreground">
              Kebijakan Privasi
            </Link>{" "}
            kami.
          </p>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Masuk
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
