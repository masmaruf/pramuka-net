import type { Metadata } from "next";

// Kerangka untuk /penulis/<username>: isinya diisi server (functions/penulis). Jangan diindeks tanpa nama penulis.
export const metadata: Metadata = { title: "Penulis", robots: { index: false, follow: true } };

export default function PenulisPage() {
  return (
    <main id="main" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div id="penulis-preview" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
    </main>
  );
}
