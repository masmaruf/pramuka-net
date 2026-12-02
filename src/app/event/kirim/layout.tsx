import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kirim Event",
  description: "Kirim kegiatan Pramuka dari organisasimu untuk ditampilkan di halaman Event Pramuka.net setelah moderasi.",
};

export default function KirimEventLayout({ children }: { children: React.ReactNode }) {
  return children;
}
