import Link from "next/link";
import {
  Users,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle,
  Compass,
  Medal,
  GraduationCap,
  HeartHandshake,
  Search,
  Tent,
  Eye,
  Calendar,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/article/article-card";
import { FadeIn } from "@/components/motion/motion-primitives";
import { ArticleThumbnail } from "@/components/article/article-thumbnail";
import { LatestBacaan } from "@/components/article/latest-bacaan";
import { bacaanAwal, badges, categories, getMateri } from "@/lib/data";
import { cn, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const linkFocus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const actionClasses = "h-auto min-h-11 max-w-full gap-2 rounded-full px-5 py-2.5 text-center font-semibold whitespace-normal";
const primaryAction = cn(buttonVariants({ size: "lg" }), actionClasses);
const secondaryAction = cn(
  buttonVariants({ size: "lg", variant: "outline" }),
  actionClasses
);

function SectionTitle({
  first,
  second,
  desc,
  center,
  id,
  more,
}: {
  first: string;
  second: string;
  desc?: string;
  center?: boolean;
  id?: string;
  more?: { href: string; label: string };
}) {
  return (
    <div
      className={cn(
        "mb-5 sm:mb-8",
        center && "text-center",
        more && "flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6"
      )}
    >
      <div className={cn("min-w-0", center && "mx-auto max-w-2xl")}>
        <h2 id={id} className="text-2xl font-extrabold tracking-tight sm:text-4xl">
          {first} <span className="hl">{second}</span>
        </h2>
        {desc && <p className="mt-2 text-muted-foreground">{desc}</p>}
      </div>
      {more && (
        <Link
          href={more.href}
          className={cn(
            "inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-semibold text-primary underline underline-offset-4 sm:shrink-0",
            linkFocus
          )}
        >
          {more.label}
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      )}
    </div>
  );
}

const programs = [
  {
    slug: "sku",
    icon: Compass,
    title: "SKU",
    subtitle: "Syarat Kecakapan Umum",
    desc: "Jenjang kecakapan wajib untuk Siaga, Penggalang, Penegak, dan Pandega.",
    bg: "#007C74",
    fg: "#ffffff",
    sub: "#DAF7F4",
  },
  {
    slug: "skk",
    icon: Medal,
    title: "SKK",
    subtitle: "Syarat Kecakapan Khusus",
    desc: "Tanda Kecakapan Khusus sesuai minat, bakat, dan keahlianmu.",
    bg: "#005A55",
    fg: "#ffffff",
    sub: "#DAF7F4",
  },
  {
    slug: "kursus-pembina",
    icon: GraduationCap,
    title: "Kursus Pembina",
    subtitle: "KMD, KML, hingga KPD",
    desc: "Jenjang kursus Pembina Pramuka Mahir Dasar sampai Pelatih.",
    bg: "#FFEB4E",
    fg: "#181B1E",
    sub: "#181B1E",
  },
  {
    slug: "jambore-kemah",
    icon: Tent,
    title: "Jambore & Kemah",
    subtitle: "Kegiatan besar",
    desc: "Perkemahan, jambore, dan pertemuan besar Pramuka di semua tingkat.",
    bg: "#DAF7F4",
    fg: "#181B1E",
    sub: "#007C74",
  },
];

const jalur = [
  {
    name: "Siaga",
    age: "7–10 tahun",
    desc: "Dasar kepanduan lewat permainan, cerita, dan kebiasaan baik.",
  },
  {
    name: "Penggalang",
    age: "11–15 tahun",
    desc: "SKU dan SKK pertama: sandi, tali-temali, kemah, dan regu.",
  },
  {
    name: "Penegak",
    age: "16–20 tahun",
    desc: "Kepemimpinan ambalan, karya, dan pengabdian masyarakat.",
  },
  {
    name: "Pandega",
    age: "21–25 tahun",
    desc: "Racana, pengabdian, dan persiapan menjadi pembina.",
  },
];

// Tiga pintu masuk untuk pengunjung baru — memakai rute & filter yang
// sudah ada (tanpa sistem kategori baru).
const pintuMasuk = [
  {
    icon: GraduationCap,
    title: "Pelajar",
    desc: "Materi belajar dan bacaan dasar sesuai golonganmu, dari Siaga sampai Pandega.",
    href: "/artikel",
    cta: "Lihat materi belajar",
  },
  {
    icon: Users,
    title: "Pembina",
    desc: "Jenjang kursus pembina dan bacaan untuk membina regu, ambalan, dan gugus depan.",
    href: "/program/kursus-pembina",
    cta: "Lihat Kursus Pembina",
  },
  {
    icon: HeartHandshake,
    title: "Orang Tua",
    desc: "Kenali Pramuka: Dasa Darma, lambang, janji, dan kegiatan anak di gugus depan.",
    href: "/bacaan?jenis=artikel",
    cta: "Baca pengantar Pramuka",
  },
];

// Bacaan dasar paling cocok untuk pengunjung baru — dipilih dari artikel
// live (permalink kanonis /bacaan/<slug>), urutan belajar yang disarankan.
const starterSlugs = [
  "makna-lambang-tunas-kelapa",
  "tri-satya-dan-dwi-satya-pramuka",
  "dasa-darma-pramuka",
  "sku-dan-tku-pramuka",
];

const steps = [
  {
    icon: Users,
    title: "Buat Profil",
    desc: "Lengkapi identitas Pramuka dan tampilkan jejak kontribusimu",
  },
  {
    icon: BookOpen,
    title: "Pilih Materi",
    desc: "Ikuti jalur belajar sesuai golongan dan kebutuhanmu",
  },
  {
    icon: CheckCircle,
    title: "Praktik & Raih Badge",
    desc: "Praktikkan materinya, kumpulkan badge dan portofolio publik",
  },
  {
    icon: Award,
    title: "Bangun Reputasi",
    desc: "Karya dan pencapaianmu tampil sebagai profil Pramuka digital",
  },
];

export default function HomePage() {
  const materi = getMateri();
  const byViews = [...materi].sort((a, b) => b.views - a.views);
  const byDate = [...materi].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const featured = byViews.find((a) => a.thumbnailUrl) ?? byViews[0];
  const latest = byDate[0];
  const latestList = byDate.slice(1, 5);
  const populer = byViews.slice(0, 3);
  const starterBacaan = starterSlugs.flatMap((slug) => {
    const article = bacaanAwal.find((a) => a.permalinkSlug === slug);
    return article ? [article] : [];
  });

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pramuka.net",
    url: "https://www.pramuka.net",
    inLanguage: "id",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.pramuka.net/artikel?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pramuka.net",
    url: "https://www.pramuka.net",
    description:
      "Platform pembelajaran dan berita Gerakan Pramuka Indonesia: materi SKU, SKK, jalur belajar Siaga sampai Pandega, serta kabar Pramuka.",
    logo: "https://www.pramuka.net/icons/icon-512.png",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />
      {/* Hero — dua kolom ala NU Institute */}
      <section className="bg-linear-to-b from-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <FadeIn delay={0}>
                <Badge variant="secondary" className="mb-4 h-auto max-w-full rounded-full whitespace-normal">
                  Platform Pembelajaran Pramuka
                </Badge>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                  Belajar Pramuka, <span className="hl">gratis</span> — untuk
                  pelajar, pembina, dan orang tua.
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-4 max-w-xl text-base text-muted-foreground sm:mt-5 sm:text-lg">
                  Materi SKU, SKK, dan teknik kepramukaan, plus bacaan dasar dari
                  Dasa Darma sampai Tunas Kelapa. Pilih sesuai golonganmu, dari
                  Siaga sampai Pandega.
                </p>
              </FadeIn>
              <FadeIn delay={0.24}>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
                  <Link href="/artikel" className={primaryAction}>
                    Mulai Belajar Gratis
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <a href="#program" className={secondaryAction}>
                    Jelajahi Program
                  </a>
                </div>
              </FadeIn>
              <FadeIn delay={0.32}>
              <form
                action="/bacaan"
                method="get"
                role="search"
                aria-label="Cari bacaan"
                className="mt-6 max-w-xl sm:mt-8"
              >
                <label htmlFor="cari-beranda" className="sr-only">
                  Cari bacaan
                </label>
                <div className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      id="cari-beranda"
                      name="q"
                      type="search"
                      maxLength={100}
                      placeholder="Cari bacaan, mis. Dasa Darma atau SKU"
                      className="h-12 w-full rounded-full border bg-background pl-10 pr-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    />
                  </div>
                  <button
                    type="submit"
                    className={cn(buttonVariants({ size: "lg" }), "h-12 shrink-0 rounded-full px-5")}
                  >
                    Cari
                  </button>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mencari materi belajar?{" "}
                  <Link
                    href="/artikel#cari"
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    Cari di katalog materi
                  </Link>
                </p>
              </form>
              </FadeIn>
              <FadeIn delay={0.4}>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm text-muted-foreground sm:mt-8 sm:gap-x-6">
                  <li><strong className="text-foreground">{materi.length}</strong> Materi</li>
                  <li><strong className="text-foreground">{categories.length}</strong> Kategori</li>
                  <li><strong className="text-foreground">{programs.length}</strong> Program</li>
                </ul>
              </FadeIn>
            </div>

            {/* Kartu materi unggulan */}
            <FadeIn delay={0.15} className="min-w-0">
            <Link
              href={`/artikel/${featured.slug}`}
              className={cn("group block min-w-0 rounded-3xl", linkFocus)}
            >
              <Card className="gap-0 rounded-3xl py-0 transition-shadow group-hover:shadow-lg">
                <ArticleThumbnail src={featured.thumbnailUrl} preload>
                  <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                    Unggulan
                  </span>
                </ArticleThumbnail>
                <CardContent className="p-4 sm:p-6">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-full">
                      {featured.category.name}
                    </Badge>
                    <span className="rounded-full bg-[#FFEB4E] px-2.5 py-0.5 text-xs font-bold text-[#181B1E]">
                      Mandiri
                    </span>
                  </div>
                  <h2 className="text-xl font-bold leading-snug group-hover:text-primary">
                    {featured.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {featured.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4 text-sm">
                    <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                      <Avatar aria-hidden="true" className="size-7 shrink-0">
                        <AvatarFallback className="text-[10px]">
                          {getInitials(featured.author.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="wrap-anywhere">{featured.author.name}</span>
                    </span>
                    <span className="font-bold text-primary">Gratis</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Pintu masuk — Pelajar / Pembina / Orang Tua */}
      <section
        aria-labelledby="judul-pintu"
        className="border-b bg-muted/60 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              id="judul-pintu"
              first="Masuk sebagai"
              second="siapa?"
              desc="Pramuka.net dipakai tiga kelompok — pilih jalurmu, langsung sampai ke bacaan yang relevan."
            />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {pintuMasuk.map((p, i) => (
              <FadeIn key={p.title} inView delay={i * 0.08} className="min-w-0">
              <Link
               
                href={p.href}
                className={cn(
                  "group flex h-full min-h-44 min-w-0 flex-col justify-between gap-4 rounded-3xl border bg-card p-5 transition-shadow hover:shadow-lg sm:p-6",
                  linkFocus
                )}
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                  <p.icon aria-hidden="true" className="size-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-extrabold group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {p.cta}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </span>
              </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Mulai dari sini — bacaan dasar untuk pengunjung baru */}
      <section
        id="mulai-dari-sini"
        aria-labelledby="judul-mulai"
        className="py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              id="judul-mulai"
              first="Mulai"
              second="dari sini"
              desc="Baru pertama kali di sini? Empat bacaan dasar ini pengantar paling singkat — lambang, janji, Dasa Darma, lalu SKU dan TKU."
              more={{ href: "/bacaan?jenis=artikel", label: "Semua Artikel Dasar" }}
            />
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {starterBacaan.map((article, i) => (
              <FadeIn key={article.id} inView delay={i * 0.07} className="min-w-0">
                <ArticleCard article={article} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Program Unggulan — empat kartu blok warna */}
      <section
        id="program"
        tabIndex={-1}
        aria-labelledby="judul-program"
        className="border-y bg-muted/60 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              id="judul-program"
              first="Program"
              second="Unggulan"
              desc="Pelajari syarat kecakapan, kursus pembina, dan kegiatan perkemahan."
            />
          </FadeIn>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, i) => (
              <FadeIn key={p.slug} inView delay={i * 0.06} className="min-w-0">
              <Link
               
                href={`/program/${p.slug}`}
                className={cn(
                  "group relative flex h-full min-h-52 min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-3xl p-5 transition-shadow hover:shadow-lg sm:min-h-56",
                  linkFocus
                )}
                style={{ backgroundColor: p.bg, color: p.fg }}
              >
                <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
                <div className="absolute -bottom-14 -left-8 size-32 rounded-full bg-white/10" />
                <div className="relative flex items-center justify-between gap-3">
                  <p.icon aria-hidden="true" className="size-9 shrink-0" />
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                </div>
                <div className="relative">
                  <h3 className="text-2xl font-extrabold">{p.title}</h3>
                  <p className="text-sm font-semibold" style={{ color: p.sub }}>
                    {p.subtitle}
                  </p>
                  <p className="mt-2 text-sm">{p.desc}</p>
                </div>
              </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Materi Terbaru + Jalur Belajar */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            <div className="min-w-0 lg:col-span-2">
              <FadeIn inView>
                <SectionTitle
                  first="Materi"
                  second="Terbaru"
                  more={{ href: "/artikel", label: "Semua Materi" }}
                />
              </FadeIn>
              <FadeIn inView className="min-w-0">
              <Link
                href={`/artikel/${latest.slug}`}
                className={cn("group block min-w-0 rounded-3xl", linkFocus)}
              >
                <Card className="gap-0 rounded-3xl py-0 transition-shadow group-hover:shadow-lg">
                  <ArticleThumbnail src={latest.thumbnailUrl}>
                    <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                      Terbaru
                    </span>
                  </ArticleThumbnail>
                  <CardContent className="p-4 sm:p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="rounded-full">
                        {latest.category.name}
                      </Badge>
                      <span className="rounded-full bg-[#FFEB4E] px-2.5 py-0.5 text-xs font-bold text-[#181B1E]">
                        Mandiri
                      </span>
                    </div>
                    <h3 className="text-xl font-bold leading-snug group-hover:text-primary">
                      {latest.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {latest.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                      <time dateTime={latest.createdAt} className="flex items-center gap-2 text-muted-foreground">
                        <Calendar aria-hidden="true" className="size-4 shrink-0" />
                        {new Date(latest.createdAt).toLocaleDateString(
                          "id-ID",
                          { day: "numeric", month: "long", year: "numeric" }
                        )}
                      </time>
                      <span className="font-bold text-primary">Gratis</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              </FadeIn>
              <div className="mt-6 space-y-4">
                {latestList.map((a, i) => (
                  <FadeIn key={a.id} inView delay={i * 0.05} className="min-w-0">
                  <Link
                   
                    href={`/artikel/${a.slug}`}
                    className={cn(
                      "group flex min-w-0 gap-3 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md sm:gap-4",
                      linkFocus
                    )}
                  >
                    <ArticleThumbnail src={a.thumbnailUrl} compact />
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="h-auto max-w-full rounded-full whitespace-normal wrap-anywhere">
                          {a.category.name}
                        </Badge>
                        <span className="rounded-full bg-[#FFEB4E] px-2 py-0.5 text-[11px] font-bold text-[#181B1E]">
                          Mandiri
                        </span>
                      </div>
                      <h3 className="font-bold wrap-anywhere group-hover:text-primary">
                        {a.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground wrap-anywhere">
                        {a.author.name} ·{" "}
                        {a.views.toLocaleString("id-ID")} dibaca · Gratis
                      </p>
                    </div>
                  </Link>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* Panel Jalur Belajar */}
            <aside
              aria-labelledby="judul-jalur"
              className="h-fit min-w-0 rounded-3xl border-2 border-primary/30 bg-card p-4 sm:p-6 lg:sticky lg:top-24"
            >
              <h2 id="judul-jalur" className="text-2xl font-extrabold">
                Jalur <span className="hl">Belajar</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pilih jalur sesuai golonganmu, dari Siaga sampai Pandega.
              </p>
              <div className="mt-5 space-y-4">
                {jalur.map((j) => (
                  <Link
                    key={j.name}
                    href={`/artikel?golongan=${j.name}`}
                    className={cn(
                      "group flex items-start justify-between gap-3 rounded-2xl bg-muted/50 p-4 transition-colors hover:bg-muted",
                      linkFocus
                    )}
                  >
                    <div className="min-w-0">
                      <p className="font-bold group-hover:text-primary">
                        {j.name}{" "}
                        <span className="text-xs font-semibold text-muted-foreground">
                          · {j.age}
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {j.desc}
                      </p>
                    </div>
                    <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </Link>
                ))}
              </div>
              <Link
                href="/artikel"
                className={cn(
                  "mt-3 inline-flex min-h-9 items-center gap-2 rounded-sm text-sm font-semibold text-primary underline underline-offset-4",
                  linkFocus
                )}
              >
                Lihat Semua Materi
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Materi Mandiri */}
      <section className="border-y bg-muted/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              first="Materi"
              second="Mandiri"
              desc="Belajar sendiri sesuai waktumu — semua materi gratis."
              more={{ href: "/artikel", label: "Semua Materi" }}
            />
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {materi.map((article, i) => (
              <FadeIn key={article.id} inView delay={Math.min(i, 5) * 0.06} className="min-w-0">
                <ArticleCard article={article} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Populer */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              first="Materi"
              second="Populer"
              desc="Materi dengan jumlah tayangan terbanyak."
            />
          </FadeIn>
          <div className="space-y-4">
            {populer.map((a, i) => (
              <FadeIn key={a.id} inView delay={i * 0.06} className="min-w-0">
              <Link
               
                href={`/artikel/${a.slug}`}
                className={cn(
                  "group grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md sm:flex sm:gap-5 sm:p-5",
                  linkFocus
                )}
              >
                <span aria-hidden="true" className="row-span-2 self-start text-2xl font-extrabold text-primary/60 sm:self-auto sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ArticleThumbnail src={a.thumbnailUrl} compact className="row-span-2 self-center" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold wrap-anywhere group-hover:text-primary">
                    {a.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground wrap-anywhere">
                    {a.category.name} · {a.author.name}
                  </p>
                </div>
                <span className="col-start-3 flex shrink-0 items-center gap-1 text-xs text-muted-foreground sm:text-sm">
                  <Eye aria-hidden="true" className="size-4 shrink-0" />
                  {a.views.toLocaleString("id-ID")} <span className="sr-only">kali dibaca</span>
                </span>
              </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bacaan Pramuka */}
      <section className="border-y bg-muted/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              first="Bacaan"
              second="Pramuka"
              desc="Berita kegiatan, artikel, dan bacaan ringan seputar Pramuka."
              more={{ href: "/bacaan", label: "Semua Bacaan" }}
            />
          </FadeIn>
          <FadeIn inView>
            <LatestBacaan />
          </FadeIn>
        </div>
      </section>

      {/* Reputasi / Badge */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              first="Reputasi Lintas"
              second="Ekosistem"
              desc="Badge, challenge, dan karya menjadi portofolio publik Pramuka-mu"
              center
            />
          </FadeIn>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {badges.map((badge, i) => (
              <FadeIn key={badge.id} inView delay={i * 0.04} className="min-w-0">
              <Card className="h-full min-w-0 rounded-3xl py-0 text-center">
                <CardContent className="p-3 sm:p-4">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10 sm:size-14">
                    <Award aria-hidden="true" className="size-7 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold wrap-anywhere">{badge.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {badge.description}
                  </p>
                </CardContent>
              </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Alur belajar */}
      <section className="bg-primary/5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn inView>
            <SectionTitle
              first="Alur Belajar"
              second="di Pramuka.net"
              desc="Baca materinya, praktikkan di latihan, lalu tampilkan pencapaianmu di Pramuka.net."
              center
            />
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <FadeIn key={step.title} inView delay={i * 0.07} className="min-w-0">
              <div className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <step.icon className="h-7 w-7" />
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.desc}
                </p>
              </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16">
        <FadeIn inView className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <CheckCircle aria-hidden="true" className="mx-auto mb-4 size-12 text-primary" />
          <h2 className="text-2xl font-extrabold text-balance sm:text-3xl">
            Siap Mulai <span className="hl">Belajar Pramuka?</span>
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Satukan materi, badge, dan progres belajar dalam satu identitas
            komunitas yang mudah dibagikan.
          </p>
          <div className="mx-auto mt-6 grid max-w-xs grid-cols-1 justify-center gap-3 sm:mt-8 sm:flex sm:max-w-none sm:flex-wrap">
            <Link href="/artikel" className={primaryAction}>
              Mulai Belajar Gratis
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/register" className={secondaryAction}>
              Buat Profil
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
