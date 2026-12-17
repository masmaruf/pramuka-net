import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rekomendasi Perlengkapan",
  description: "Rekomendasi perlengkapan Pramuka pilihan redaksi Pramuka.net melalui tautan afiliasi Shopee.",
};

export default function RekomendasiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
