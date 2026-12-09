import Link from "next/link";
import { AnalyticsSettingsButton } from "@/components/layout/analytics-consent";
import { BrandIcon } from "@/components/ui/brand-icon";
import { FooterTerbaru } from "@/components/layout/footer-terbaru";
import { SocialLinks } from "@/components/magazine/social-links";
import { categories } from "@/lib/data";
import { topicHref } from "@/lib/topics";

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const exploreLinks = [
  { href: "/artikel", label: "Materi Belajar" },
  { href: "/bacaan", label: "Bacaan & Berita" },
  { href: "/event", label: "Event" },
  { href: "/kirim-artikel", label: "Kirim Tulisan" },
];

// Peringkat dan Lencana sengaja tidak ada di menu utama: pengguna yang masuk
// menjangkaunya dari halaman profil.
const infoLinks = [
  { href: "/panduan", label: "Panduan Kontribusi" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/faq", label: "Pertanyaan Umum" },
  { href: "/hubungi", label: "Hubungi Kami" },
  { href: "/kebijakan", label: "Kebijakan Moderasi" },
  { href: "/syarat", label: "Syarat & Ketentuan" },
  { href: "/privasi", label: "Kebijakan Privasi" },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-lg font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <BrandIcon id="logo" className="size-6" /> Pramuka.net
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Belajar Pramuka gratis: materi, bacaan, dan agenda untuk pelajar, pembina, dan orang tua.
            </p>
            <SocialLinks className="mt-3" />
          </div>

          <nav aria-label="Topik bacaan">
            <h2 className="mb-1 font-heading text-xs font-bold tracking-widest uppercase">Topik</h2>
            <ul>
              {categories.map(({ id, name, slug }) => (
                <li key={id}><a href={topicHref(slug)} className={linkClass}>{name}</a></li>
              ))}
            </ul>
          </nav>

          <FooterTerbaru />

          <nav aria-label="Jelajahi">
            <h2 className="mb-1 font-heading text-xs font-bold tracking-widest uppercase">Jelajahi</h2>
            <ul>
              {exploreLinks.map(({ href, label }) => (
                <li key={href}>
                  {href === "/bacaan" || href === "/event" ? <a href={href} className={linkClass}>{label}</a> : <Link href={href} className={linkClass}>{label}</Link>}
                </li>
              ))}
              <li><a href="/rss.xml" className={linkClass}>RSS Bacaan</a></li>
            </ul>
          </nav>

          <nav aria-label="Tautan kaki halaman">
            <h2 className="mb-1 font-heading text-xs font-bold tracking-widest uppercase">Informasi</h2>
            <ul>
              {infoLinks.map(({ href, label }) => (
                <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
              ))}
              <li><AnalyticsSettingsButton /></li>
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t pt-4 text-center text-xs text-muted-foreground sm:text-left">
          © 2026 Pramuka.net · Satya Darma Pramuka
        </p>
      </div>
    </footer>
  );
}
