import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AuthProvider } from "@/lib/auth-context";
import { ArticleStoreProvider } from "@/lib/article-store";
import { ActivityProvider } from "@/lib/activity-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionConfigProvider } from "@/components/motion/motion-config";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { PwaRegister } from "@/components/layout/pwa-register";
import { AnalyticsConsent } from "@/components/layout/analytics-consent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.pramuka.net";

export const metadata: Metadata = {
  title: {
    default: "Pramuka.net — Platform Kepanduan Indonesia",
    template: "%s | Pramuka.net",
  },
  description:
    "Web pembelajaran dan materi Pramuka Indonesia: SKU, SKK, teknik kepramukaan, dan jalur belajar Siaga sampai Pandega. Belajar mandiri, gratis.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  // Token verifikasi Google Search Console (tag HTML). Nilainya publik di HTML; GOOGLE_SITE_VERIFICATION menimpanya bila perlu.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION ?? "0ZVZ2T0WO0Ec4Wgdzp40rP3sVGKPNBmZ0WIiAX8pddo" },
  keywords: [
    "pramuka",
    "kepanduan",
    "pramuka indonesia",
    "artikel pramuka",
    "gerakan pramuka",
    "badge pramuka",
    "komunitas pramuka",
  ],
  authors: [{ name: "Pramuka.net" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Pramuka.net",
    title: "Pramuka.net — Platform Kepanduan Indonesia",
    description:
      "Belajar Pramuka kapan saja di mana saja: materi SKU, SKK, dan teknik kepramukaan untuk Siaga sampai Pandega.",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pramuka.net — Platform Kepanduan Indonesia",
    description:
      "Platform komunitas kepanduan Indonesia untuk berbagi ilmu dan semangat Pramuka.",
    images: [socialImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="alternate" type="application/rss+xml" title="RSS Bacaan Pramuka" href="/rss.xml" />
        <meta name="theme-color" content="#007C74" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Pramuka.net" />
        <link rel="apple-touch-icon" href="/icons/icon.svg" />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only z-80 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-2"
        >
          Lewati ke konten utama
        </a>
        <PwaRegister />
        <MotionConfigProvider>
        <ThemeProvider>
          <AuthProvider>
            <ArticleStoreProvider>
              <ActivityProvider>
                <Navbar />
                <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
                <Footer />
                <AnalyticsConsent />
              </ActivityProvider>
            </ArticleStoreProvider>
          </AuthProvider>
        </ThemeProvider>
        </MotionConfigProvider>
      </body>
    </html>
  );
}
