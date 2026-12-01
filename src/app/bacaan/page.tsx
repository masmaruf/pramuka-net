import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PenLine } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BacaanArchive, BacaanFeed } from "./feed";

const description = "Baca liputan kegiatan, artikel untuk anggota dan pembina, cerita pendek, serta tips Pramuka dari komunitas Indonesia.";
const url = "https://www.pramuka.net/bacaan";
const image = {
  url: "/images/bacaan/kenalkan-bacaan.jpg",
  width: 1200,
  height: 630,
  alt: "Bacaan terbuka dengan kompas dan ilustrasi tenda Pramuka.",
};

export const metadata: Metadata = {
  title: "Bacaan Pramuka",
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: "Bacaan Pramuka | Pramuka.net",
    description,
    url,
    siteName: "Pramuka.net",
    locale: "id_ID",
    images: [image],
  },
  twitter: { card: "summary_large_image", title: "Bacaan Pramuka", description, images: [image] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

export default function BacaanPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Bacaan <span className="hl">Pramuka</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        </div>
        <Link href="/kirim-artikel" className={buttonVariants({ variant: "outline", className: "min-h-11 rounded-full" })}>
          <PenLine aria-hidden="true" /> Kirim Tulisan
        </Link>
      </header>
      <Suspense fallback={<BacaanArchive />}>
        <BacaanFeed />
      </Suspense>
    </div>
  );
}
