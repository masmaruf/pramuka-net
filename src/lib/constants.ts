import type { Golongan } from "./types";

export const STORAGE_KEYS = {
  AUTH: "pramuka_auth",
  USERS: "pramuka_users",
  ARTICLES: "pramuka_articles",
  INTERACTIONS: "pramuka_interactions",
  NOTIFICATIONS: "pramuka_notifications",
  PROGRESS: "pramuka_progress",
} as const;

export const POINTS_PER_ARTICLE = 50;

export const GOLONGAN_LIST: { name: Golongan; age: string; desc: string }[] = [
  { name: "Siaga", age: "7–10 tahun", desc: "Dasar kepanduan lewat permainan, cerita, dan kebiasaan baik." },
  { name: "Penggalang", age: "11–15 tahun", desc: "SKU dan SKK pertama: sandi, tali-temali, kemah, dan regu." },
  { name: "Penegak", age: "16–20 tahun", desc: "Kepemimpinan ambalan, karya, dan pengabdian masyarakat." },
  { name: "Pandega", age: "21–25 tahun", desc: "Racana, pengabdian, dan persiapan menjadi pembina." },
];

export const ROLE_LABELS: Record<string, string> = {
  member: "Anggota",
  contributor: "Kontributor",
  moderator: "Moderator",
  admin: "Admin",
};
