"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";
import { useGoogleAccount } from "@/lib/google-account";
import { AuthDivider, GoogleSignInButton } from "@/components/account/google-sign-in-button";

/** Hanya jalur internal yang boleh jadi tujuan setelah masuk; selain itu kembali ke Profil. */
function safeNext(raw: string | null) {
  if (!raw || !/^\/(?!\/)[\w\-./?=&%]*$/.test(raw) || raw.startsWith("/login") || raw.startsWith("/register")) return null;
  return raw;
}

export default function LoginPage() {
  const router = useRouter();
  const [next, setNext] = useState<string | null>(null);
  useEffect(() => {
    // Dibaca setelah hidrasi agar halaman tetap statis tanpa Suspense.
    const timer = window.setTimeout(() => setNext(safeNext(new URLSearchParams(window.location.search).get("next"))), 0);
    return () => window.clearTimeout(timer);
  }, []);
  const { login, resetPassword, refreshUser, user, isLoading, error: sessionError } = useAuth();
  const google = useGoogleAccount();
  const [username, setUsername] = useState("");
  const [resetting, setResetting] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && !sessionError && !recoveryCode && !loading) router.replace(next ?? "/profil");
  }, [user, sessionError, recoveryCode, loading, router, next]);

  if (user && !sessionError && !recoveryCode && !loading) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    const submittedUsername = String(form.get("username") ?? "");
    const password = String(form.get("password") ?? "");
    setError("");
    if (resetting && password !== form.get("confirm")) {
      setError("Konfirmasi kata sandi tidak sama");
      return;
    }
    setUsername(submittedUsername);
    setLoading(true);
    try {
      if (resetting) {
        setRecoveryCode(await resetPassword(submittedUsername, String(form.get("recoveryCode") ?? ""), password));
      } else {
        await login(submittedUsername, password);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Permintaan akun gagal");
    } finally {
      setLoading(false);
    }
  }

  function showReset(value: boolean) {
    setResetting(value);
    setRecoveryCode("");
    setError("");
  }

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardContent className="px-5 sm:px-8">
          {recoveryCode ? (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold">Kata sandi berhasil diubah</h1>
              <p role="status" className="text-sm text-muted-foreground">
                Simpan kode pemulihan yang baru sekarang. Kode ini hanya ditampilkan sekali dan menggantikan kode lama.
              </p>
              <code className="block select-all break-all rounded-md bg-muted p-3 text-center text-sm">
                {recoveryCode}
              </code>
              <Button className="h-11 w-full" onClick={() => showReset(false)}>Kembali ke halaman masuk</Button>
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
                <h1 className="text-2xl font-bold">{resetting ? "Atur ulang kata sandi" : "Masuk ke Pramuka.net"}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {resetting
                    ? "Gunakan username dan kode pemulihan akunmu."
                    : "Gunakan username dan kata sandi akunmu."}
                </p>
                {next && !resetting && (
                  <p role="status" className="mt-3 rounded-md bg-primary/10 px-3 py-2 text-sm">
                    Masuk dulu untuk melanjutkan. Kamu akan kembali ke halaman tadi setelah berhasil.
                  </p>
                )}
              </div>
              <form key={resetting ? "reset" : "login"} method="post" onSubmit={handleSubmit}>
                <fieldset className="space-y-4" disabled={loading}>
                  <div>
                    <label htmlFor="username" className="mb-1.5 block text-sm font-medium">Username</label>
                    <Input
                      id="username"
                      name="username"
                      autoComplete="username"
                      autoCapitalize="none"
                      spellCheck={false}
                      className="h-11"
                      maxLength={20}
                      required
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                    />
                  </div>
                  {resetting && (
                    <div>
                      <label htmlFor="recovery-code" className="mb-1.5 block text-sm font-medium">Kode pemulihan</label>
                      <Input
                        id="recovery-code"
                        name="recoveryCode"
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        className="h-11"
                        maxLength={40}
                        required
                      />
                    </div>
                  )}
                  <div>
                    <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                      {resetting ? "Kata sandi baru" : "Kata sandi"}
                    </label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete={resetting ? "new-password" : "current-password"}
                      className="h-11"
                      required
                      minLength={resetting ? 12 : undefined}
                      maxLength={128}
                      aria-describedby={resetting ? "password-hint" : undefined}
                    />
                    {resetting && <p id="password-hint" className="mt-1 text-xs text-muted-foreground">Minimal 12 karakter.</p>}
                  </div>
                  {resetting && (
                    <div>
                      <label htmlFor="confirm" className="mb-1.5 block text-sm font-medium">Ulangi kata sandi baru</label>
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
                  )}
                  {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                  <Button className="h-11 w-full" type="submit">
                    {loading ? "Memproses…" : resetting ? "Atur ulang kata sandi" : "Masuk"}
                  </Button>
                </fieldset>
              </form>
              <div className="mt-4 text-center">
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-primary hover:underline disabled:opacity-50"
                  onClick={() => showReset(!resetting)}
                  disabled={loading}
                >
                  {resetting ? "Kembali ke halaman masuk" : "Lupa kata sandi?"}
                </button>
              </div>
              {!resetting && google.available && (
                <>
                  <AuthDivider />
                  <GoogleSignInButton />
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Hanya untuk akun yang sudah ditautkan. Setelah masuk dengan kata sandi, tautkan Google dari halaman Profil.
                  </p>
                </>
              )}
              {!resetting && (
                <p className="mt-6 text-center text-sm text-muted-foreground">
                  Belum punya akun?{" "}
                  <Link href="/register" className="font-medium text-primary hover:underline">Daftar sekarang</Link>
                </p>
              )}
              <p className="mt-4 text-center text-sm text-muted-foreground">
                Artikel publik bisa dibaca tanpa akun. Butuh bantuan?{" "}
                <Link href="/hubungi" className="underline hover:text-foreground">Hubungi kami</Link>.
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
