"use client";

import { useEffect } from "react";
import { missions, missionProgress } from "@/lib/missions";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/lib/progress-store";
import { useArticleStore } from "@/lib/article-store";

/**
 * Pemberi poin misi otomatis: berjalan di latar, memeriksa misi yang baru
 * selesai lalu menambah poin pengguna — sekali per misi (dijaga daftar
 * misi yang sudah diklaim di localStorage).
 */
export function MissionAwarder() {
  const { user, updateUser } = useAuth();
  const { getCompleted, getMissionsDone, claimMission } = useProgress();
  const { getAcceptedByAuthor } = useArticleStore();

  useEffect(() => {
    if (!user) return;
    const completed = getCompleted(user.id);
    const done = getMissionsDone(user.id);
    // Hanya artikel kiriman yang diterima (bukan hitungan awal akun demo)
    const accepted = getAcceptedByAuthor(user.username).length;
    const newly = missions.filter((m) => {
      if (done.includes(m.id)) return false;
      const p = missionProgress(m, completed, accepted);
      return p.current >= p.total;
    });
    if (newly.length === 0) return;
    newly.forEach((m) => claimMission(m.id, user.id));
    const total = newly.reduce((sum, m) => sum + m.points, 0);
    updateUser({ points: user.points + total });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });

  return null;
}
