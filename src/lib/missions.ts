import type { Golongan } from "./types";
import { articles } from "./data";

export type MissionTarget =
  | { type: "complete-count"; count: number }
  | { type: "complete-golongan"; golongan: Golongan; count: number }
  | { type: "complete-slugs"; slugs: string[] }
  | { type: "submit-accepted"; count: number };

export interface Mission {
  id: string;
  title: string;
  desc: string;
  points: number;
  icon: "book" | "compass" | "globe" | "pen" | "trophy";
  target: MissionTarget;
}

export const missions: Mission[] = [
  {
    id: "m1",
    title: "Langkah Pertama",
    desc: "Selesaikan 1 materi pembelajaran apa pun.",
    points: 10,
    icon: "book",
    target: { type: "complete-count", count: 1 },
  },
  {
    id: "m2",
    title: "Siaga Cekatan",
    desc: "Selesaikan 1 materi untuk golongan Siaga.",
    points: 20,
    icon: "compass",
    target: { type: "complete-golongan", golongan: "Siaga", count: 1 },
  },
  {
    id: "m3",
    title: "Penggalang Tangguh",
    desc: "Selesaikan 3 materi untuk golongan Penggalang.",
    points: 30,
    icon: "compass",
    target: { type: "complete-golongan", golongan: "Penggalang", count: 3 },
  },
  {
    id: "m4",
    title: "Penegak Berkarya",
    desc: "Selesaikan 2 materi untuk golongan Penegak.",
    points: 30,
    icon: "trophy",
    target: { type: "complete-golongan", golongan: "Penegak", count: 2 },
  },
  {
    id: "m5",
    title: "Wawasan Global",
    desc: "Selesaikan materi WOSM dan Peran Pramuka di Kancah Internasional.",
    points: 20,
    icon: "globe",
    target: { type: "complete-slugs", slugs: ["wosm-peran-pramuka-internasional"] },
  },
  {
    id: "m6",
    title: "Pembaca Serius",
    desc: "Selesaikan 5 materi pembelajaran.",
    points: 50,
    icon: "book",
    target: { type: "complete-count", count: 5 },
  },
  {
    id: "m7",
    title: "Kontributor Pertama",
    desc: "Kirim 1 artikel dan diterima moderator.",
    points: 50,
    icon: "pen",
    target: { type: "submit-accepted", count: 1 },
  },
];

export function missionProgress(
  mission: Mission,
  completedSlugs: string[],
  acceptedCount: number
): { current: number; total: number } {
  const t = mission.target;
  switch (t.type) {
    case "complete-count":
      return { current: Math.min(completedSlugs.length, t.count), total: t.count };
    case "complete-golongan": {
      const done = completedSlugs.filter((s) =>
        articles.find((a) => a.slug === s)?.golongan?.includes(t.golongan)
      ).length;
      return { current: Math.min(done, t.count), total: t.count };
    }
    case "complete-slugs": {
      const done = t.slugs.filter((s) => completedSlugs.includes(s)).length;
      return { current: done, total: t.slugs.length };
    }
    case "submit-accepted":
      return { current: Math.min(acceptedCount, t.count), total: t.count };
  }
}
