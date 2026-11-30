import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AuthProvider } from "@/lib/auth-context";
import { ArticleStoreProvider } from "@/lib/article-store";
import { InteractionStoreProvider } from "@/lib/interaction-store";
import { NotificationStoreProvider } from "@/lib/notification-store";
import { ProgressProvider } from "@/lib/progress-store";
import { MissionAwarder } from "@/components/missions/mission-awarder";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { PwaRegister } from "@/components/layout/pwa-register";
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
    images: [
      {
        url: "/images/covers/cover-api-unggun.jpg",
        width: 1200,
        height: 630,
        alt: "Anggota Pramuka di sekitar api unggun — Pramuka.net",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pramuka.net — Platform Kepanduan Indonesia",
    description:
      "Platform komunitas kepanduan Indonesia untuk berbagi ilmu dan semangat Pramuka.",
    images: ["/images/covers/cover-api-unggun.jpg"],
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
        <ThemeProvider>
          <AuthProvider>
            <ArticleStoreProvider>
              <InteractionStoreProvider>
                <ProgressProvider>
                  <NotificationStoreProvider>
                    <MissionAwarder />
                    <Navbar />
                    <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
                    <Footer />
                  </NotificationStoreProvider>
                </ProgressProvider>
              </InteractionStoreProvider>
            </ArticleStoreProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
