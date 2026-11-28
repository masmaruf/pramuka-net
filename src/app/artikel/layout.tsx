import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Materi Pramuka",
  description: "Kumpulan materi pembelajaran kepanduan dari kontributor Pramuka seluruh Indonesia",
};

export default function ArtikelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
