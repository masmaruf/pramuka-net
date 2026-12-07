import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";

const url = "/artikel";
const title = "Materi Pramuka";
const description = "Jelajahi materi belajar Pramuka Indonesia: keterampilan kepanduan, sejarah, dan panduan kegiatan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function ArtikelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
