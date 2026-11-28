import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kabar Pramuka",
  description:
    "Berita dan kabar terbaru Gerakan Pramuka: kegiatan, prestasi, dan pengumuman komunitas Pramuka Indonesia.",
  alternates: { canonical: "https://www.pramuka.net/berita" },
  openGraph: {
    title: "Kabar Pramuka | Pramuka.net",
    description:
      "Berita dan kabar terbaru Gerakan Pramuka: kegiatan, prestasi, dan pengumuman komunitas.",
    url: "https://www.pramuka.net/berita",
  },
};

export default function BeritaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
