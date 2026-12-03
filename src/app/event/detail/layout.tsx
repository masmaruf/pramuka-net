import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Event",
  description: "Detail kegiatan Pramuka dari mitra dan penyelenggara komunitas se-Indonesia.",
  // The static shell has no event content without a runtime query parameter.
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function EventDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
