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
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/article/article-card";
import { articles, siteStats, badges, categories, getBerita } from "@/lib/data";
import { getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

/* Gaya NU Online Institute: judul ekstra-tebal, kata kedua berstabilo kuning */
function SectionTitle({
  first,
  second,
  desc,
  center,
}: {
  first: string;
  second: string;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 ${center ? "text-center" : ""}`}>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        {first} <span className="hl">{second}</span>
      </h2>
      {desc && <p className="mt-2 text-muted-foreground">{desc}</p>}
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
  const byViews = [...articles].sort((a, b) => b.views - a.views);
  const byDate = [...articles].sort(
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
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="secondary" className="mb-4 rounded-full text-sm">
                Platform Pembelajaran Pramuka
              </Badge>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Belajar Pramuka, <span className="hl">Kapan Saja</span> di Mana
                Saja
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Bergabunglah dengan ribuan anggota lainnya dalam perjalanan
                menuntut ilmu kepanduan. Akses materi SKU, SKK, dan teknik
                kepramukaan — gratis, mandiri, dan terstruktur per golongan.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/artikel">
                  <Button size="lg" className="rounded-full gap-2">
                    <Play className="h-4 w-4" />
                    Mulai Belajar Gratis
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="lg" variant="outline" className="rounded-full">
                    Buat Profil
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <span>
                  <strong className="text-lg">
                    {siteStats.totalMembers.toLocaleString("id-ID")}
                  </strong>{" "}
                  <span className="text-muted-foreground">Anggota</span>
                </span>
                <span>
                  <strong className="text-lg">
                    {siteStats.totalArticles}
                  </strong>{" "}
                  <span className="text-muted-foreground">Materi</span>
                </span>
                <span>
                  <strong className="text-lg">{categories.length}</strong>{" "}
                  <span className="text-muted-foreground">Kategori</span>
                </span>
              </div>
            </div>

            {/* Kartu materi unggulan */}
            <Link href={`/artikel/${featured.slug}`} className="group block">
              <Card className="overflow-hidden rounded-3xl transition-all hover:shadow-lg">
                {featured.thumbnailUrl && (
                  <div className="relative h-64 w-full overflow-hidden sm:h-72">
                    <Image
                      src={featured.thumbnailUrl}
                      alt={featured.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      unoptimized
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                      Unggulan
                    </span>
                  </div>
                )}
                <CardContent className="p-6">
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
                  <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="text-[10px]">
                          {getInitials(featured.author.name)}
                        </AvatarFallback>
                      </Avatar>
                      {featured.author.name}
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
      <section className="bg-[#EDEEF0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Program"
            second="Unggulan"
            desc="Empat jalur utama belajar dan berkarya di Gerakan Pramuka."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <Link key={p.title} href={`/program/${p.slug}`} className="group block">
                <div
                  className="relative flex h-64 flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                  style={{ backgroundColor: p.bg, color: p.fg }}
                >
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                  <div className="absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-white/10" />
                  <p.icon className="relative h-9 w-9" />
                  <div className="relative">
                    <h3 className="text-2xl font-extrabold">{p.title}</h3>
                    <p className="text-sm font-semibold" style={{ color: p.sub }}>
                      {p.subtitle}
                    </p>
                    <p className="mt-2 text-sm opacity-90">{p.desc}</p>
                    <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-current opacity-80 transition-all group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Materi Terbaru + Jalur Belajar */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-8 flex items-end justify-between">
                <SectionTitle first="Materi" second="Terbaru" />
                <Link
                  href="/artikel"
                  className="mb-8 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Lihat Semua
                </Link>
              </div>
              <Link href={`/artikel/${latest.slug}`} className="group block">
                <Card className="overflow-hidden rounded-3xl transition-all hover:shadow-lg">
                  {latest.thumbnailUrl && (
                    <div className="relative h-56 w-full overflow-hidden sm:h-64">
                      <Image
                        src={latest.thumbnailUrl}
                        alt={latest.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        unoptimized
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-[#FFEB4E] px-3 py-1 text-xs font-bold text-[#181B1E]">
                        Terbaru
                      </span>
                    </div>
                  )}
                  <CardContent className="p-6">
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
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {new Date(latest.createdAt).toLocaleDateString(
                          "id-ID",
                          { day: "numeric", month: "long", year: "numeric" }
                        )}
                      </span>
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
                    className="group flex gap-4 rounded-2xl border bg-card p-3 transition-all hover:shadow-md"
                  >
                    {a.thumbnailUrl ? (
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={a.thumbnailUrl}
                          alt={a.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="rounded-full text-xs">
                          {a.category.name}
                        </Badge>
                        <span className="rounded-full bg-[#FFEB4E] px-2 py-0.5 text-[11px] font-bold text-[#181B1E]">
                          Mandiri
                        </span>
                      </div>
                      <h4 className="truncate font-bold group-hover:text-primary">
                        {a.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {a.author.name} ·{" "}
                        {a.views.toLocaleString("id-ID")} dibaca · Gratis
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Panel Jalur Belajar */}
            <aside className="h-fit rounded-3xl border-2 border-primary/30 bg-card p-6 lg:sticky lg:top-24">
              <h3 className="text-2xl font-extrabold">
                Jalur <span className="hl">Belajar</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Pilih jalur sesuai golonganmu, dari Siaga sampai Pandega.
              </p>
              <div className="mt-5 space-y-4">
                {jalur.map((j) => (
                  <Link
                    key={j.name}
                    href={`/artikel?golongan=${j.name}`}
                    className="group flex items-start justify-between gap-3 rounded-2xl bg-muted/50 p-4 transition-all hover:bg-muted"
                  >
                    <div>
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
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                ))}
              </div>
              <Link href="/artikel" className="mt-5 block text-center text-sm font-semibold text-primary underline underline-offset-4">
                Lihat Semua Materi →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Materi Mandiri */}
      <section className="bg-[#EDEEF0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <SectionTitle
              first="Materi"
              second="Mandiri"
              desc="Belajar sendiri sesuai waktumu — semua materi gratis."
            />
            <Link
              href="/artikel"
              className="mb-8 text-sm font-semibold text-primary underline underline-offset-4"
            >
              Lihat Semua
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Populer */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Materi"
            second="Populer"
            desc="Materi yang paling banyak dibaca komunitas minggu ini."
          />
          <div className="space-y-4">
            {populer.map((a, i) => (
              <Link
                key={a.id}
                href={`/artikel/${a.slug}`}
                className="group flex items-center gap-5 rounded-2xl border bg-card p-4 transition-all hover:shadow-md sm:p-5"
              >
                <span className="text-4xl font-extrabold text-primary/25 transition-all group-hover:text-primary/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {a.thumbnailUrl ? (
                  <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:block">
                    <Image
                      src={a.thumbnailUrl}
                      alt={a.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold group-hover:text-primary">
                    {a.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {a.category.name} · {a.author.name}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  {a.views.toLocaleString("id-ID")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kabar Pramuka — kanal berita */}
      <section className="bg-[#EDEEF0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <SectionTitle
              first="Kabar"
              second="Pramuka"
              desc="Berita dan kabar terbaru dari Gerakan Pramuka Indonesia."
            />
            <Link
              href="/berita"
              className="mb-8 text-sm font-semibold text-primary underline underline-offset-4"
            >
              Lihat Semua Kabar
            </Link>
          </div>
          {berita.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {berita.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed bg-card py-12 text-center">
              <p className="text-lg font-medium">
                Kabar terbaru segera hadir
              </p>
              <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                Kanal Kabar Pramuka menampung liputan kegiatan, prestasi, dan
                pengumuman komunitas. Punya kabar? Kirim lewat halaman
                kontribusi.
              </p>
              <Link href="/kirim-artikel" className="mt-6 inline-block">
                <Button className="gap-2 rounded-full">
                  Kirim Kabar
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Reputasi / Badge */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Reputasi Lintas"
            second="Ekosistem"
            desc="Badge, challenge, dan karya menjadi portofolio publik Pramuka-mu"
            center
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {badges.map((badge) => (
              <Card key={badge.id} className="rounded-3xl text-center">
                <CardContent className="p-4">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold">{badge.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    {badge.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Alur belajar */}
      <section className="bg-primary/5 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            first="Alur Belajar"
            second="Seamless"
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
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="text-3xl font-extrabold">
            Siap Mulai <span className="hl">Belajar Pramuka?</span>
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Satukan materi, badge, dan progres belajar dalam satu identitas
            komunitas yang mudah dibagikan.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/artikel">
              <Button size="lg" className="rounded-full gap-2">
                Mulai Belajar Gratis
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
