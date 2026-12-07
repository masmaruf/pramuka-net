import Link from "next/link";
import { AnalyticsSettingsButton } from "@/components/layout/analytics-consent";

// Footer minimal untuk web app: hanya tautan esensial yang tidak ada di
// navigasi utama. Peringkat dan Lencana sengaja tidak ada di menu utama —
// pengguna yang login menjangkaunya dari halaman profil.
const footerLinks = [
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
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span aria-hidden="true">⚜️</span> Pramuka.net
          </Link>

          <nav aria-label="Tautan kaki halaman">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <AnalyticsSettingsButton />
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-4 border-t pt-4 text-center text-xs text-muted-foreground sm:text-left">
          © 2026 Pramuka.net · Satya Darma Pramuka
        </p>
      </div>
    </footer>
  );
}
