"use client";

import Link from "next/link";
import { Newspaper, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/article/article-card";
import { articles as seedArticles } from "@/lib/data";
import { useArticleStore } from "@/lib/article-store";

export default function BeritaPage() {
  const { submittedArticles } = useArticleStore();
  const accepted = submittedArticles.filter(
    (a) => a.status === "diterima" && a.kind === "berita"
  );
  const berita = [...accepted, ...seedArticles.filter((a) => a.kind === "berita")].sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.createdAt).getTime() -
      new Date(a.publishedAt ?? a.createdAt).getTime()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Kabar <span className="hl">Pramuka</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Berita dan kabar terbaru dari Gerakan Pramuka — kegiatan, prestasi,
          dan pengumuman komunitas.
        </p>
      </div>

      {berita.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {berita.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed py-20 text-center">
          <Newspaper className="mx-auto mb-4 h-12 w-12 text-primary/60" />
          <p className="text-lg font-medium">Belum ada kabar yang diterbitkan</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
            Kanal Kabar Pramuka masih menunggu kabar pertama. Punya liputan
            kegiatan, prestasi regu, atau pengumuman Pramuka? Kirim kabarmu —
            setelah moderasi, kabar akan tampil di sini.
          </p>
          <Link href="/kirim-artikel" className="mt-6 inline-block">
            <Button className="gap-2 rounded-full">
              <PenLine className="h-4 w-4" />
              Kirim Kabar
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
