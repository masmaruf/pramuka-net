import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Akun",
  description: "Bergabung dengan komunitas Pramuka.net — daftar gratis",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
