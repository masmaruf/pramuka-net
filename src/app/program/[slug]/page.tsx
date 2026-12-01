import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Medal,
  Tent,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/article/article-card";
import { programs, getProgramBySlug, getMateri } from "@/lib/data";

const programIcons: Record<string, typeof Compass> = {
  sku: Compass,
  skk: Medal,
  "kursus-pembina": GraduationCap,
  "jambore-kemah": Tent,
};

const programColors: Record<string, { bg: string; fg: string }> = {
  sku: { bg: "#007C74", fg: "#ffffff" },
  skk: { bg: "#005A55", fg: "#ffffff" },
  "kursus-pembina": { bg: "#FFEB4E", fg: "#181B1E" },
  "jambore-kemah": { bg: "#DAF7F4", fg: "#181B1E" },
};

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Program Tidak Ditemukan" };
  const url = `https://www.pramuka.net/program/${program.slug}`;
  return {
    title: `${program.title} — ${program.subtitle}`,
    description: program.desc,
    alternates: { canonical: url },
    openGraph: {
      title: `${program.title} — ${program.subtitle} | Pramuka.net`,
      description: program.desc,
      url,
      type: "website",
      siteName: "Pramuka.net",
      images: [
        {
          url: "https://www.pramuka.net/images/covers/cover-api-unggun.jpg",
          width: 1200,
          height: 630,
          alt: `${program.title} — Pramuka.net`,
        },
      ],
    },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const Icon = programIcons[program.slug] ?? Compass;
  const colors = programColors[program.slug] ?? { bg: "#007C74", fg: "#ffffff" };

  const related = getMateri().filter((a) => {
    if (program.categorySlugs.length > 0) {
      return program.categorySlugs.includes(a.category.slug);
    }
    return a.golongan?.some((g) => program.golongan.includes(g));
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-primary">
              Beranda
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/artikel" className="hover:text-primary">
              Program
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-foreground">
            {program.title}
          </li>
        </ol>
      </nav>

      {/* Hero program */}
      <section
        className="relative overflow-hidden rounded-3xl p-8 sm:p-12"
        style={{ backgroundColor: colors.bg, color: colors.fg }}
      >
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="relative max-w-2xl">
          <Badge
            variant="secondary"
            className="mb-4 rounded-full bg-white/20 text-inherit"
          >
            Program Unggulan
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            {program.title}
          </h1>
          <p className="mt-2 text-lg font-semibold opacity-90">
            {program.subtitle}
          </p>
          <p className="mt-4 text-base opacity-90">{program.desc}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {program.golongan.map((g) => (
              <span
                key={g}
                className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Detail */}
      <section className="mx-auto mt-10 max-w-3xl">
        {program.detail.map((para, i) => (
          <p key={i} className="mb-4 leading-relaxed text-muted-foreground">
            {para}
          </p>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-5">
          <span className="flex items-center gap-2 text-sm">
            <BookOpen className="h-4 w-4 text-primary" />
            <strong>{related.length}</strong> materi terkait
          </span>
          <span className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-primary" />
            Untuk golongan {program.golongan.join(", ")}
          </span>
        </div>
      </section>

      {/* Materi terkait */}
      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight">
          Materi <span className="hl">Terkait</span>
        </h2>
        {related.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed py-12 text-center">
            <p className="text-muted-foreground">
              Belum ada materi untuk program ini. Jadilah kontributor pertama!
            </p>
            <Link href="/kirim-artikel" className="mt-4 inline-block">
              <Button variant="outline" className="rounded-full">
                Kirim Materi
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Program lain */}
      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight">
          Program <span className="hl">Lainnya</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {programs
            .filter((p) => p.slug !== program.slug)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/program/${p.slug}`}
                className="group rounded-3xl border bg-card p-5 transition-all hover:shadow-md"
              >
                <h3 className="font-bold group-hover:text-primary">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Lihat program
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
