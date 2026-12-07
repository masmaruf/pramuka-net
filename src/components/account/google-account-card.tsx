"use client";

import { useState, useSyncExternalStore } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/account/google-sign-in-button";
import { useGoogleAccount } from "@/lib/google-account";

const subscribeNothing = () => () => {};

/** Kartu di halaman Profil untuk menautkan atau melepas akun Google. Tersembunyi bila Google belum dikonfigurasi dan belum tertaut. */
export function GoogleAccountCard() {
  const { isLoading, available, linked, unlink } = useGoogleAccount();
  const search = useSyncExternalStore(subscribeNothing, () => window.location.search, () => "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (isLoading || (!available && !linked)) return null;

  async function handleUnlink() {
    if (busy || !window.confirm("Lepas tautan akun Google? Kamu tetap bisa masuk dengan username dan kata sandi.")) return;
    setBusy(true);
    setError("");
    try {
      await unlink();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tautan tidak dapat dilepas. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="mb-8" id="akun-google">
      <CardContent className="p-6">
        <h2 className="mb-2 font-semibold">Akun Google</h2>
        {linked && new URLSearchParams(search).get("google") === "tertaut" && (
          <p role="status" className="mb-3 rounded-lg bg-primary/10 p-3 text-sm">Akun Google berhasil ditautkan.</p>
        )}
        <p className="mb-4 text-sm text-muted-foreground">
          {linked
            ? "Akun Google tertaut: kamu bisa masuk dengan tombol Google di halaman masuk. Kami hanya menyimpan pengenal akun Google, bukan email atau namamu."
            : "Tautkan akun Google agar bisa masuk dengan satu ketukan. Kata sandi tetap berlaku. Kami hanya menyimpan pengenal akun Google, bukan email atau namamu."}
        </p>
        {linked ? (
          <Button type="button" variant="outline" className="min-h-11" onClick={handleUnlink} disabled={busy}>
            {busy ? "Memproses…" : "Lepas tautan Google"}
          </Button>
        ) : (
          <GoogleSignInButton href="/api/auth/google?mode=link" className="sm:w-auto sm:px-5">Tautkan akun Google</GoogleSignInButton>
        )}
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
