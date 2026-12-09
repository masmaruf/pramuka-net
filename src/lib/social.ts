import type { IconId } from "./brand-icons";

export type SocialId = "instagram" | "youtube" | "facebook" | "tiktok" | "whatsapp" | "x" | "threads" | "telegram";

export const SOCIAL_PLATFORMS: readonly { id: SocialId; label: string; icon: IconId; hosts: readonly string[] }[] = [
  { id: "instagram", label: "Instagram", icon: "instagram", hosts: ["instagram.com"] },
  { id: "youtube", label: "YouTube", icon: "youtube", hosts: ["youtube.com", "youtu.be"] },
  { id: "facebook", label: "Facebook", icon: "facebook", hosts: ["facebook.com", "fb.com"] },
  { id: "tiktok", label: "TikTok", icon: "tiktok", hosts: ["tiktok.com"] },
  { id: "whatsapp", label: "Saluran WhatsApp", icon: "whatsapp", hosts: ["whatsapp.com", "wa.me"] },
  { id: "x", label: "X", icon: "x", hosts: ["x.com", "twitter.com"] },
  { id: "threads", label: "Threads", icon: "threads", hosts: ["threads.net", "threads.com"] },
  { id: "telegram", label: "Telegram", icon: "telegram", hosts: ["t.me", "telegram.me"] },
];

/**
 * Alamat akun resmi Pramuka.net. ISI DI SINI: satu baris per platform, alamat lengkap `https://...`.
 * Akun yang kosong atau tidak valid tidak ditampilkan di mana pun (footer, sidebar, data terstruktur).
 * Contoh: instagram: "https://www.instagram.com/akun_resmi"
 */
export const SOCIAL_ACCOUNTS: Partial<Record<SocialId, string>> = {
  instagram: "https://www.instagram.com/pramukanetmedia/",
  whatsapp: "https://whatsapp.com/channel/0029Vb9TFL2It5s0RBOYCC3C",
  threads: "https://www.threads.com/@pramukanetmedia",
};

export interface SocialLink {
  id: SocialId;
  label: string;
  icon: IconId;
  href: string;
}

/** Hanya alamat https yang host-nya cocok dengan platformnya yang lolos. */
export function socialLinks(accounts: Partial<Record<SocialId, string>> = SOCIAL_ACCOUNTS): SocialLink[] {
  const links: SocialLink[] = [];
  for (const { id, label, icon, hosts } of SOCIAL_PLATFORMS) {
    const raw = accounts[id]?.trim();
    if (!raw) continue;
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      continue;
    }
    const host = url.hostname.replace(/^www\./, "");
    if (url.protocol !== "https:" || !hosts.some((allowed) => host === allowed || host.endsWith(`.${allowed}`))) continue;
    links.push({ id, label, icon, href: url.href });
  }
  return links;
}
