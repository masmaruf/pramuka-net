import Link from "next/link";
import {
  Users,
  BookOpen,
  UserCheck,
  Globe2,
  ArrowRight,
  PenLine,
  Shield,
  Award,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/article/article-card";
import { articles, siteStats, badges, getEditorPicks } from "@/lib/data";

const stats = [
  {
    label: "Profil Komunitas",
    value: siteStats.totalMembers.toLocaleString("id-ID"),
    icon: Users,
  },
  {
    label: "Karya Terhubung",
    value: siteStats.totalArticles.toLocaleString("id-ID"),
    icon: BookOpen,
  },
  {
    label: "Jembatan Ekosistem",
    value: "3 situs",
    icon: Globe2,
  },
];

const steps = [
  {
    icon: UserCheck,
    title: "Buat Profil",
    desc: "Lengkapi identitas Pramuka dan tampilkan jejak kontribusimu",
  },
  {
    icon: PenLine,
    title: "Kirim Kontribusi",
    desc: "Ajukan artikel, ide, atau karya untuk diarahkan ke PramukaUpdate",
  },
  {
    icon: Shield,
    title: "Terbit & Praktik",
    desc: "Karya terbit di PramukaUpdate, materi dipraktikkan di MateriPramuka",
  },
  {
    icon: Award,
    title: "Bangun Reputasi",
    desc: "Kumpulkan badge, karya, dan pencapaian sebagai portofolio publik",
  },
];

export default function HomePage() {
  const editorPicks = getEditorPicks();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4 text-sm">
              🇮🇩 Profil & Reputasi Pramuka Indonesia
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Satu Profil,
              <br />
              <span className="text-primary">Banyak Kontribusi</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Pramuka.net menjadi lapisan identitas komunitas: profil publik, badge, karya terbit, dan jembatan menuju PramukaUpdate serta MateriPramuka.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/artikel">
                <Button size="lg" className="gap-2">
                  Lihat Karya Komunitas
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline">
                  Buat Profil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Bridge */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { label: "Baca", title: "PramukaUpdate", href: "https://www.pramukaupdate.id", desc: "Media SEO, artikel, panduan, dan isu aktual Pramuka." },
              { label: "Praktik", title: "MateriPramuka", href: "https://materipramuka.com", desc: "Challenge, materi terstruktur, XP, sertifikat, dan reward." },
              { label: "Diakui", title: "Pramuka.net", href: "/", desc: "Profil publik, badge, karya, dan reputasi komunitas." },
            ].map((item) => (
              <Card key={item.title} className="border-primary/15">
                <CardContent className="space-y-3 p-6">
                  <Badge variant="secondary">{item.label}</Badge>
                  <h2 className="text-xl font-bold">{item.title}</h2>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                  <Link href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                    <Button variant="ghost" className="gap-1 px-0">Kunjungi <ArrowRight className="h-4 w-4" /></Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Editor Picks */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Karya Pilihan Komunitas</h2>
              <p className="mt-1 text-muted-foreground">
                Artikel dan ide terbaik diarahkan menjadi karya terbit di PramukaUpdate
              </p>
            </div>
            <Link href="/artikel">
              <Button variant="ghost" className="gap-1">
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editorPicks.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Ruang Kontribusi</h2>
              <p className="mt-1 text-muted-foreground">
                Preview kontribusi komunitas sebelum diarahkan menjadi bacaan utama di PramukaUpdate
              </p>
            </div>
            <Link href="/artikel">
              <Button variant="ghost" className="gap-1">
                Lihat Semua
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 6).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Badge Highlights */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold">Reputasi Lintas Ekosistem</h2>
            <p className="mt-1 text-muted-foreground">
              Badge, challenge, dan karya menjadi portofolio publik Pramuka-mu
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {badges.map((badge) => (
              <Card key={badge.id} className="text-center">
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

      {/* How It Works */}
      <section className="bg-primary/5 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold">Alur Ekosistem Seamless</h2>
            <p className="mt-1 text-muted-foreground">
              Baca di PramukaUpdate, praktik di MateriPramuka, lalu tampilkan pencapaianmu di Pramuka.net.
            </p>
          </div>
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
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="text-3xl font-bold">
            Siap Bangun Profil Pramuka Digital?
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Satukan karya, badge, dan progres belajar dalam satu identitas komunitas yang mudah dibagikan.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Buat Profil
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
