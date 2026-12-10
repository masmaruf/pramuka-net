"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  SETTINGS_EVENT,
  disableAnalytics,
  enableAnalytics,
  readConsent,
  saveConsent,
  type AnalyticsConsent,
} from "@/lib/analytics";

/** Banner persetujuan analitik. Analitik tidak berjalan sebelum pengunjung menekan "Izinkan". */
export function AnalyticsConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const consent = readConsent();
    if (consent === "granted") enableAnalytics();
    // Banner dibuka setelah hidrasi, bukan saat render, agar HTML server dan klien tetap sama.
    const timer = consent === null ? window.setTimeout(() => setOpen(true), 0) : undefined;
    const reopen = () => setOpen(true);
    window.addEventListener(SETTINGS_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(SETTINGS_EVENT, reopen);
    };
  }, []);

  function choose(value: AnalyticsConsent) {
    saveConsent(value);
    if (value === "granted") enableAnalytics();
    else disableAnalytics();
    setOpen(false);
  }

  if (!open) return null;

  return (
    <section
      aria-labelledby="analitik-judul"
      className="fixed inset-x-0 bottom-0 z-70 border-t bg-card px-4 py-2.5 text-card-foreground shadow-lg sm:p-5"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="text-xs leading-snug sm:text-sm">
          <h2 id="analitik-judul" className="text-sm font-bold">Izinkan analitik?</h2>
          <p className="mt-0.5 text-muted-foreground sm:mt-1">
            <span className="sm:hidden">
              Google Analytics agregat, bukan untuk iklan, dan hanya berjalan jika kamu mengizinkan. Di bawah 18 tahun,
              minta izin orang tua atau wali.{" "}
            </span>
            <span className="hidden sm:inline">
              Kami ingin memakai Google Analytics untuk mengetahui halaman yang dibaca. Data bersifat agregat, tidak dipakai untuk iklan,
              dan tidak dikaitkan dengan akunmu. Analitik hanya berjalan jika kamu mengizinkan; pengunjung di bawah 18 tahun sebaiknya
              meminta izin orang tua atau wali.{" "}
            </span>
            <Link href="/privasi#analitik" className="py-2 font-medium text-primary underline underline-offset-4">Selengkapnya</Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline" className="min-h-11 flex-1 px-4 sm:flex-none" onClick={() => choose("denied")}>Tolak</Button>
          <Button type="button" className="min-h-11 flex-1 px-4 sm:flex-none" onClick={() => choose("granted")}>Izinkan</Button>
        </div>
      </div>
    </section>
  );
}

/** Tombol di footer untuk membuka kembali pilihan analitik. */
export function AnalyticsSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}
      className="inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      Pengaturan analitik
    </button>
  );
}
