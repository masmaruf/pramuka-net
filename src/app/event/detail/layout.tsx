import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Event",
  description: "Detail kegiatan Pramuka dari mitra dan penyelenggara komunitas se-Indonesia.",
};

export default function EventDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
