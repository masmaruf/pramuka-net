import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";
import Link from "next/link";
import { Suspense } from "react";
import { CalendarDays, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { EventFeed } from "./feed";

const description = "Jadwal kegiatan Pramuka se-Indonesia dari mitra dan penyelenggara komunitas: jambore, kursus, lomba, dan pertemuan.";
const url = "https://www.pramuka.net/event";
const image = socialImage;

export const metadata: Metadata = {
  title: "Event Pramuka",
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: "Event Pramuka | Pramuka.net",
    description,
    url,
    siteName: "Pramuka.net",
    locale: "id_ID",
    images: [image],
  },
  twitter: { card: "summary_large_image", title: "Event Pramuka", description, images: [image] },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

export default function EventPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Event <span className="hl">Pramuka</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/event/kirim" className={buttonVariants({ variant: "outline", className: "min-h-11 rounded-full" })}>
            <Send aria-hidden="true" /> Kirim Event
          </Link>
        </div>
      </header>
      {/* Tinggi minimum: daftar event dimuat dari API; tanpa ini footer yang terlihat melompat turun. */}
      <div className="min-h-[85svh]">
      <Suspense
        fallback={
          <p role="status" className="text-muted-foreground">
            <CalendarDays aria-hidden="true" className="mr-2 inline h-4 w-4" />
            Memuat event…
          </p>
        }
      >
        <EventFeed />
      </Suspense>
      </div>
    </div>
  );
}
