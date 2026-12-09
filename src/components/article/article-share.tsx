"use client";

import { useState } from "react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { shareTargets } from "@/lib/share";
import { cn } from "@/lib/utils";

const buttonClass =
  "inline-flex size-11 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Tombol bagikan standar: Salin tautan, Facebook, WhatsApp, X, Threads (lihat `shareTargets`).
 * `rail` menyusun tombol vertikal untuk kolom samping artikel.
 */
export function ArticleShare({ url, title, rail = false, className }: { url: string; title: string; rail?: boolean; className?: string }) {
  const [feedback, setFeedback] = useState<"copied" | "failed" | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("copied");
    } catch {
      setFeedback("failed");
    }
  }

  return (
    <div className={cn("flex items-center gap-2", rail ? "flex-col" : "flex-wrap", className)}>
      <span className="text-sm text-muted-foreground">Bagikan</span>
      {shareTargets(url, title).map((target) =>
        target.href ? (
          <a key={target.id} href={target.href} target="_blank" rel="noopener noreferrer" aria-label={target.label} className={buttonClass}>
            <BrandIcon id={target.icon} />
          </a>
        ) : (
          <button key={target.id} type="button" aria-label={target.label} onClick={copy} className={buttonClass}>
            <BrandIcon id={feedback === "copied" ? "check" : target.icon} className={feedback === "copied" ? "text-primary" : undefined} />
          </button>
        ),
      )}
      <p role="status" className={feedback ? "basis-full text-sm text-muted-foreground" : "sr-only"}>
        {feedback === "copied" ? "Tautan disalin." : feedback === "failed" ? "Tautan tidak bisa disalin. Salin alamat halaman secara manual." : null}
      </p>
    </div>
  );
}
