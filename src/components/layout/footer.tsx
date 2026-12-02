import Link from "next/link";

import { categories } from "@/lib/data";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { href: "/artikel", label: "Materi Pramuka" },
      { href: "/bacaan", label: "Bacaan Pramuka" },
      { href: "/program/sku", label: "Program SKU" },
      { href: "/program/skk", label: "Program SKK" },
      { href: "/program/kursus-pembina", label: "Kursus Pembina" },
      { href: "/program/jambore-kemah", label: "Jambore & Kemah" },
      { href: "/badge", label: "Badge & Reputasi" },
      { href: "/leaderboard", label: "Leaderboard" },
      { href: "/panduan", label: "Panduan Kontribusi" },
    ],
  },
  {
    title: "Kategori Materi",
    links: categories.map(({ slug, name }) => ({
      href: `/artikel?kategori=${slug}`,
      label: name,
    })),
  },
  {
    title: "Informasi",
    links: [
      { href: "/tentang", label: "Tentang Kami" },
      { href: "/kebijakan", label: "Kebijakan Moderasi" },
      { href: "/faq", label: "Pertanyaan Umum" },
      { href: "/hubungi", label: "Hubungi Kami" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/syarat", label: "Syarat & Ketentuan" },
      { href: "/privasi", label: "Kebijakan Privasi" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <div className="min-w-0 max-w-xs">
            <Link
              href="/"
              className="inline-flex min-h-9 items-center gap-2 rounded-sm text-lg font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span aria-hidden="true">⚜️</span> Pramuka.net
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Web pembelajaran dan materi Pramuka: jalur belajar per golongan, badge, dan reputasi komunitas.
            </p>
          </div>

          <nav
            aria-label="Tautan kaki halaman"
            className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-4"
          >
            {footerGroups.map(({ title, links }) => (
              <div key={title} className="min-w-0">
                <h2 className="mb-2 text-sm font-semibold">{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-block min-h-9 max-w-full rounded-sm py-2 text-sm text-muted-foreground underline-offset-4 wrap-anywhere hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t pt-6 text-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-muted-foreground">
            © 2026 Pramuka.net · Satya Darma Pramuka
          </p>
          <p className="text-xs text-muted-foreground">
            Dibuat dengan ❤️ untuk Gerakan Pramuka Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
