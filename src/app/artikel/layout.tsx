import type { Metadata } from "next";

const url = "/artikel";
const title = "Materi Pramuka";
const description = "Jelajahi materi belajar Pramuka Indonesia: keterampilan kepanduan, sejarah, dan panduan kegiatan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description },
  twitter: { card: "summary", title, description },
};

export default function ArtikelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
