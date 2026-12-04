"use client";

import { Eye, Calendar, Star, Clock, CheckCircle2, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Article } from "@/lib/types";
import { ARTICLE_KIND_LABELS, isBacaanKind } from "@/lib/article-kind";
import { articleHref } from "@/lib/article-url";
import { cn, getInitials } from "@/lib/utils";
import { estimateReadTime } from "@/lib/reading";
import { useAuth } from "@/lib/auth-context";
import { useActivity } from "@/lib/activity-context";
import { ArticleThumbnail } from "./article-thumbnail";

export function ArticleCard({ article, featured = false, compactMeta = false }: { article: Article & { wordCount?: number }; featured?: boolean; compactMeta?: boolean }) {
  const { user } = useAuth();
  const { completed } = useActivity();
  const reduceMotion = useReducedMotion();
  const done = !!user && completed.includes(article.slug);
  const hasEditorialCover = article.thumbnailWidth === 1200 && article.thumbnailHeight === 630;
  // Level: golongan bila ada (mis. Penggalang, Penegak); bila tidak ada,
  // badge kategori di bawah sudah menjadi penanda level bacaan.
  const levelLabel = article.golongan?.length
    ? article.golongan.length >= 4
      ? "Semua golongan"
      : article.golongan.join(" · ")
    : null;
  const readTime = compactMeta ? 0 : article.wordCount === undefined
    ? estimateReadTime(article.content)
    : Math.max(1, Math.round(article.wordCount / 200));
  const publishedAt = article.publishedAt ?? article.createdAt;
  const publishedDate = new Date(publishedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
  return (
    // Hover: naik sedikit (transform saja, tanpa layout ulang). Mati bila
    // pengguna mengatur prefers-reduced-motion.
    <motion.a
      href={articleHref(article)}
      className="group block h-full min-w-0 rounded-xl"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Card className={cn("h-full gap-0 py-0 transition-shadow group-hover:shadow-md", featured && "md:grid md:grid-cols-[2fr_3fr]")}>
        <ArticleThumbnail
          src={article.thumbnailUrl}
          preload={featured}
          className={cn(
            hasEditorialCover && "aspect-[40/21] group-hover:[&>img]:scale-100!",
            featured && (hasEditorialCover ? "md:self-center" : "md:aspect-auto md:h-full md:min-h-48"),
          )}
        />
        <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
          {compactMeta ? (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs">{article.category.name}</Badge>
              {done && (
                <Badge className="gap-1 bg-primary text-primary-foreground text-xs">
                  <CheckCircle2 className="h-3 w-3" />
                  Selesai dibaca
                </Badge>
              )}
            </div>
          ) : (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {isBacaanKind(article.kind) && <Badge variant="outline">{ARTICLE_KIND_LABELS[article.kind]}</Badge>}
              <Badge variant="secondary" className="text-xs">{article.category.name}</Badge>
              {levelLabel && (
                <Badge variant="outline" className="gap-1 text-xs">
                  <Users className="h-3 w-3" />
                  {levelLabel}
                </Badge>
              )}
              {article.isEditorPick && (
                <Badge className="gap-1 bg-accent text-accent-foreground text-xs">
                  <Star className="h-3 w-3" />
                  Editor Pick
                </Badge>
              )}
              {done && (
                <Badge className="gap-1 bg-primary text-primary-foreground text-xs">
                  <CheckCircle2 className="h-3 w-3" />
                  Selesai dibaca
                </Badge>
              )}
            </div>
          )}

          <h3 className={cn("mb-2 font-bold leading-tight break-words group-hover:text-primary", featured ? "text-xl sm:text-2xl" : "text-lg")}>
            {article.title}
          </h3>

          <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
            {article.excerpt}
          </p>

          {compactMeta ? (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-3 text-xs text-muted-foreground">
              <span className="min-w-0 truncate">{article.author.name}</span>
              <time className="shrink-0" dateTime={publishedAt}>{publishedDate}</time>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-3">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-[10px]">{getInitials(article.author.name)}</AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">{article.author.name}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{readTime} mnt</span>
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{article.views.toLocaleString("id-ID")}</span>
                <span className="flex items-center gap-1">
                  <Calendar aria-hidden="true" className="h-3 w-3" />
                  <time dateTime={publishedAt}>{publishedDate}</time>
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.a>
  );
}
