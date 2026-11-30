import Link from "next/link";
import Image from "next/image";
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
  Tent,
  Eye,
  Calendar,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/article/article-card";
import { badges, categories, getBerita, getMateri } from "@/lib/data";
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
  const berita = getBerita().slice(0, 3);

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
              <Badge variant="secondary" className="mb-4 h-auto max-w-full rounded-full whitespace-normal">
                Platform Pembelajaran Pramuka
              </Badge>
              <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Belajar Pramuka, <span className="hl">Kapan Saja</span> di Mana
                Saja
              </h1>
              <p className="mt-4 max-w-xl text-base text-muted-foreground sm:mt-5 sm:text-lg">
                Pelajari SKU, SKK, dan teknik kepramukaan secara mandiri. Pilih
                materi gratis sesuai golonganmu, dari Siaga sampai Pandega.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
                <Link href="/artikel" className={primaryAction}>
                  Mulai Belajar Gratis
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a href="#program" className={secondaryAction}>
                  Jelajahi Program
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm text-muted-foreground sm:mt-8 sm:gap-x-6">
                <li><strong className="text-foreground">{materi.length}</strong> Materi</li>
                <li><strong className="text-foreground">{categories.length}</strong> Kategori</li>
                <li><strong className="text-foreground">{programs.length}</strong> Program</li>
              </ul>
            </div>

            {/* Kartu materi unggulan */}
            <Link
              href={`/artikel/${featured.slug}`}
              className={cn("group block min-w-0 rounded-3xl", linkFocus)}
            >
              <Card className="gap-0 rounded-3xl py-0 transition-shadow group-hover:shadow-lg">
                {featured.thumbnailUrl && (
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={featured.thumbnailUrl}
                      alt=""
                      fill
                      className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                      unoptimized
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                      Unggulan
                    </span>
                  </div>
                )}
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
          <SectionTitle
            id="judul-program"
            first="Program"
            second="Unggulan"
            desc="Pelajari syarat kecakapan, kursus pembina, dan kegiatan perkemahan."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/program/${p.slug}`}
                className={cn(
                  "group relative flex min-h-52 min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-3xl p-5 transition-shadow hover:shadow-lg sm:min-h-56",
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
            ))}
          </div>
        </div>
      </section>

      {/* Materi Terbaru + Jalur Belajar */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            <div className="min-w-0 lg:col-span-2">
              <SectionTitle
                first="Materi"
                second="Terbaru"
                more={{ href: "/artikel", label: "Semua Materi" }}
              />
              <Link
                href={`/artikel/${latest.slug}`}
                className={cn("group block min-w-0 rounded-3xl", linkFocus)}
              >
                <Card className="gap-0 rounded-3xl py-0 transition-shadow group-hover:shadow-lg">
                  {latest.thumbnailUrl && (
                    <div className="relative h-44 w-full overflow-hidden sm:h-64">
                      <Image
                        src={latest.thumbnailUrl}
                        alt=""
                        fill
                        className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
                        unoptimized
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                        Terbaru
                      </span>
                    </div>
                  )}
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
              <div className="mt-6 space-y-4">
                {latestList.map((a) => (
                  <Link
                    key={a.id}
                    href={`/artikel/${a.slug}`}
                    className={cn(
                      "group flex min-w-0 gap-3 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md sm:gap-4",
                      linkFocus
                    )}
                  >
                    {a.thumbnailUrl ? (
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-28">
                        <Image
                          src={a.thumbnailUrl}
                          alt=""
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 sm:h-20 sm:w-28">
                        <BookOpen aria-hidden="true" className="size-6 text-primary" />
                      </div>
                    )}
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
          <SectionTitle
            first="Materi"
            second="Mandiri"
            desc="Belajar sendiri sesuai waktumu — semua materi gratis."
            more={{ href: "/artikel", label: "Semua Materi" }}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {materi.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Populer */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Materi"
            second="Populer"
            desc="Materi dengan jumlah tayangan terbanyak."
          />
          <div className="space-y-4">
            {populer.map((a, i) => (
              <Link
                key={a.id}
                href={`/artikel/${a.slug}`}
                className={cn(
                  "group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-2xl border bg-card p-3 transition-shadow hover:shadow-md sm:flex sm:gap-5 sm:p-5",
                  linkFocus
                )}
              >
                <span aria-hidden="true" className="row-span-2 self-start text-2xl font-extrabold text-primary/60 sm:self-auto sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {a.thumbnailUrl ? (
                  <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:block">
                    <Image
                      src={a.thumbnailUrl}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold wrap-anywhere group-hover:text-primary">
                    {a.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground wrap-anywhere">
                    {a.category.name} · {a.author.name}
                  </p>
                </div>
                <span className="col-start-2 flex shrink-0 items-center gap-1 text-xs text-muted-foreground sm:text-sm">
                  <Eye aria-hidden="true" className="size-4 shrink-0" />
                  {a.views.toLocaleString("id-ID")} <span className="sr-only">kali dibaca</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kabar Pramuka — kanal berita */}
      <section className="border-y bg-muted/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Kabar"
            second="Pramuka"
            desc="Berita dan kabar terbaru dari Gerakan Pramuka Indonesia."
            more={{ href: "/berita", label: "Semua Kabar" }}
          />
          {berita.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {berita.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed bg-card px-4 py-8 text-center sm:px-6 sm:py-12">
              <p className="text-lg font-medium">
                Kabar terbaru segera hadir
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                Kanal Kabar Pramuka menampung liputan kegiatan, prestasi, dan
                pengumuman komunitas. Punya kabar? Kirim lewat halaman
                kontribusi.
              </p>
              <Link href="/kirim-artikel" className={cn(primaryAction, "mt-6")}>
                Kirim Kabar
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Reputasi / Badge */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Reputasi Lintas"
            second="Ekosistem"
            desc="Badge, challenge, dan karya menjadi portofolio publik Pramuka-mu"
            center
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {badges.map((badge) => (
              <Card key={badge.id} className="min-w-0 rounded-3xl py-0 text-center">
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
            ))}
          </div>
        </div>
      </section>

      {/* Alur belajar */}
      <section className="bg-primary/5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Alur Belajar"
            second="di Pramuka.net"
            desc="Baca materinya, praktikkan di latihan, lalu tampilkan pencapaianmu di Pramuka.net."
            center
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center">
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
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
        </div>
      </section>
    </>
  );
}
