import type { IconId } from "./brand-icons";

export type ShareId = "copy" | "facebook" | "whatsapp" | "x" | "threads";

export interface ShareTarget {
  id: ShareId;
  label: string;
  icon: IconId;
  /** Tautan tujuan; `copy` tidak punya (ditangani skrip/komponen). */
  href?: string;
}

/**
 * Tombol bagikan yang sama di seluruh situs (kepala artikel, rel desktop, dan akhir artikel;
 * HTML server maupun React): Salin tautan, Facebook, WhatsApp, X, Threads, dengan urutan ini.
 */
export function shareTargets(url: string, title: string): ShareTarget[] {
  const text = `${title} — Pramuka.net`;
  const link = encodeURIComponent(url);
  return [
    { id: "copy", label: "Salin tautan", icon: "copy" },
    { id: "facebook", label: "Bagikan ke Facebook", icon: "facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${link}` },
    { id: "whatsapp", label: "Bagikan ke WhatsApp", icon: "whatsapp", href: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}` },
    { id: "x", label: "Bagikan ke X", icon: "x", href: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${link}` },
    { id: "threads", label: "Bagikan ke Threads", icon: "threads", href: `https://www.threads.net/intent/post?text=${encodeURIComponent(`${text} ${url}`)}` },
  ];
}
