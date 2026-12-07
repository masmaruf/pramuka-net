import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PenLine, Rss } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BacaanFeed } from "./feed";

const description = "Artikel, berita, dan bacaan ringan tentang Pramuka—dari keterampilan dan kegiatan hingga Satuan Karya serta kepanduan dunia. Baca gratis di Pramuka.net.";
const url = "https://www.pramuka.net/bacaan";
const rssUrl = "/rss.xml";
const image = {
  url: "/images/bacaan/kanal-bacaan-ai.jpg",
  width: 1200,
  height: 630,
  alt: "Anggota Pramuka membaca dan membahas buku bersama di teras sekolah.",
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Bacaan Pramuka",
  description,
  url,
  inLanguage: "id-ID",
  isPartOf: { "@type": "WebSite", name: "Pramuka.net", url: "https://www.pramuka.net" },
  publisher: { "@type": "Organization", name: "Pramuka.net", url: "https://www.pramuka.net" },
};
export const metadata: Metadata = {
  title: "Bacaan Pramuka: Artikel, Berita & Cerita",
  description,
  alternates: {
    canonical: url,
    types: { "application/rss+xml": [{ url: rssUrl, title: "RSS Bacaan Pramuka" }] },
  },
  openGraph: {
    type: "website",
    title: "Bacaan Pramuka: Artikel, Berita & Cerita | Pramuka.net",
    description,
    url,
    siteName: "Pramuka.net",
    locale: "id_ID",
    images: [image],
  },
  twitter: { card: "summary_large_image", title: "Bacaan Pramuka: Artikel, Berita & Cerita | Pramuka.net", description, images: [image] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

export default function BacaanPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }} />
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Bacaan & <span className="hl">Berita</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a href={rssUrl} className={buttonVariants({ variant: "outline", className: "min-h-11 rounded-full" })}>
            <Rss aria-hidden="true" /> RSS Bacaan
          </a>
          <Link href="/kirim-artikel" className={buttonVariants({ variant: "outline", className: "min-h-11 rounded-full" })}>
            <PenLine aria-hidden="true" /> Kirim Tulisan
          </Link>
        </div>
      </header>
      <Suspense fallback={<div id="bacaan-preview" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />}>
        <BacaanFeed />
      </Suspense>
    </div>
  );
}
