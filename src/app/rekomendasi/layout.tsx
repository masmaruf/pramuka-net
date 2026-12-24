import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";

const url = "/rekomendasi";
const title = "Rekomendasi Perlengkapan";
const description = "Rekomendasi perlengkapan Pramuka pilihan redaksi Pramuka.net melalui tautan afiliasi Shopee.";

// Canonical dan Open Graph sendiri: tanpa ini halaman mewarisi canonical, og:url, dan
// og:title beranda dari layout akar, sehingga mesin pencari menganggapnya duplikat beranda.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RekomendasiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
