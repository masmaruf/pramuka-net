"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api-client";

type GoogleStatus = { enabled: boolean; pending: boolean; linked: boolean };

export function useGoogleStatus() {
  const [status, setStatus] = useState<GoogleStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) setResult(new URLSearchParams(window.location.search).get("google"));
    });
    api<GoogleStatus>("/api/google/status", { signal: controller.signal })
      .then((value) => { if (!controller.signal.aborted) setStatus(value); })
      .catch(() => { if (!controller.signal.aborted) setStatus(null); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  return { status, setStatus, loading, result, setResult };
}

export function useGoogleStart(intent: "login" | "register") {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function start() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { authorizationUrl } = await api<{ authorizationUrl: string }>("/api/google/start", {
        method: "POST", data: { intent },
      });
      redirectToGoogle(authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tidak dapat membuka Google. Silakan coba lagi.");
      setBusy(false);
    }
  }

  return { busy, error, start };
}

export function redirectToGoogle(authorizationUrl: string) {
  const url = new URL(authorizationUrl);
  if (url.origin !== "https://accounts.google.com") {
    throw new Error("Tidak dapat membuka Google. Silakan coba lagi.");
  }
  window.location.assign(url.href);
}

export function GoogleNotice({ result }: { result: string | null }) {
  if (result === "cancelled") {
    return <p role="status" className="text-sm text-muted-foreground">Proses dengan Google dibatalkan.</p>;
  }
  const message = result === "error" ? "Proses dengan Google gagal. Silakan coba lagi."
    : result === "conflict" ? "Akun Google ini sudah terhubung dengan akun Pramuka.net lain."
    : null;
  return message && <p role="alert" className="text-sm text-destructive">{message}</p>;
}

export function GoogleButton({ label, busy, disabled, onClick }: {
  label: string;
  busy: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button type="button" variant="outline" className="h-11 w-full gap-2 border-[#747775] bg-white text-[#1f1f1f] hover:bg-[#f8faff] hover:text-[#1f1f1f]" disabled={disabled || busy} onClick={onClick}>
      <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h10.9c-.5 2.5-1.9 4.6-4 6v5h6.5c3.8-3.5 6.2-8.7 6.2-14.7z" />
        <path fill="#34A853" d="M24 44c5.4 0 10-1.8 13.4-4.8l-6.5-5c-1.8 1.2-4.1 1.9-6.9 1.9-5.2 0-9.6-3.5-11.2-8.2H6.1v5.2C9.5 39.6 16.2 44 24 44z" />
        <path fill="#FBBC05" d="M12.8 27.9c-.4-1.2-.6-2.5-.6-3.9s.2-2.7.6-3.9v-5.2H6.1C4.8 17.6 4 20.7 4 24s.8 6.4 2.1 9.1z" />
        <path fill="#EA4335" d="M24 11.9c3 0 5.6 1 7.6 3l5.7-5.7C34 6 29.4 4 24 4 16.2 4 9.5 8.4 6.1 14.9l6.7 5.2c1.6-4.7 6-8.2 11.2-8.2z" />
      </svg>
      {busy ? "Membuka Google…" : label}
    </Button>
  );
}
