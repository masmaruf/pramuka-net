import Link from "next/link";

import { categories } from "@/lib/data";

const footerLinks = {
  platform: [
    { href: "/artikel", label: "Materi Pramuka" },
    { href: "/berita", label: "Berita Pramuka" },
    { href: "/program/sku", label: "Program SKU" },
    { href: "/program/skk", label: "Program SKK" },
    { href: "/program/kursus-pembina", label: "Kursus Pembina" },
    { href: "/program/jambore-kemah", label: "Jambore & Kemah" },
    { href: "/badge", label: "Badge & Reputasi" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/panduan", label: "Panduan Kontribusi" },
  ],
  info: [
    { href: "/tentang", label: "Tentang Kami" },
    { href: "/kebijakan", label: "Kebijakan Moderasi" },
    { href: "/hubungi", label: "Hubungi Kami" },
  ],
  legal: [
    { href: "/syarat", label: "Syarat & Ketentuan" },
    { href: "/privasi", label: "Kebijakan Privasi" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold text-primary">⚜️ Pramuka.net</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Web pembelajaran dan materi Pramuka: jalur belajar per golongan, badge, dan reputasi komunitas.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Platform</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Kategori Materi</h4>
            <ul className="mt-3 space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/artikel?kategori=${cat.slug}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Informasi</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Legal</h4>
            <ul className="mt-3 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-10 border-t pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Pramuka.net · Satya Darma Pramuka
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Dibuat dengan ❤️ untuk Gerakan Pramuka Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
