"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useActivity } from "@/lib/activity-context";

const completionClass = "h-auto min-h-11 max-w-full gap-2 rounded-full px-4 py-2 text-left whitespace-normal";

export function MarkCompleteButton({ slug }: { slug: string }) {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const { completed, setProgress, loading } = useActivity();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (isLoading) return null;

  if (!user) {
    return (
      <Link href={`/login?next=${encodeURIComponent(pathname)}`} className={buttonVariants({ variant: "outline", className: completionClass })}>
        <Circle aria-hidden="true" className="size-4" />
        Masuk untuk menandai selesai dibaca
      </Link>
    );
  }

  const done = completed.includes(slug);

  async function toggle() {
    setBusy(true);
    setError("");
    try {
      await setProgress(slug, !done);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Progres tidak bisa disimpan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
    <Button
      variant={done ? "default" : "outline"}
      className={completionClass}
      onClick={toggle}
      disabled={busy || loading}
      aria-pressed={done}
    >
      {done ? (
        <>
          <CheckCircle2 aria-hidden="true" className="size-4" />
          Selesai dibaca — ketuk untuk batalkan
        </>
      ) : (
        <>
          <Circle aria-hidden="true" className="size-4" />
          Tandai selesai dibaca
        </>
      )}
    </Button>
      {error && <p role="alert" className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}
