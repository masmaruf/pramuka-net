"use client";

import Link from "next/link";
import { Eye, Calendar, Star, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Article } from "@/lib/types";
import { articleHref } from "@/lib/article-url";
import { getInitials } from "@/lib/utils";
import { estimateReadTime } from "@/lib/reading";
import { useAuth } from "@/lib/auth-context";
import { useActivity } from "@/lib/activity-context";
import { ArticleThumbnail } from "./article-thumbnail";

export function ArticleCard({ article }: { article: Article & { wordCount?: number } }) {
  const { user } = useAuth();
  const { completed } = useActivity();
  const done = !!user && completed.includes(article.slug);
  const readTime = article.wordCount === undefined
    ? estimateReadTime(article.content)
    : Math.max(1, Math.round(article.wordCount / 180));
  return (
    <Link href={articleHref(article)} className="group block min-w-0 rounded-xl">
      <Card className="h-full gap-0 py-0 transition-shadow group-hover:shadow-md">
        <ArticleThumbnail src={article.thumbnailUrl} />
        <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {article.category.name}
            </Badge>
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

          <h3 className="mb-2 text-lg font-semibold leading-tight group-hover:text-primary">
            {article.title}
          </h3>

          <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-3">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-[10px]">
                  {getInitials(article.author.name)}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">
                {article.author.name}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {readTime} mnt
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {article.views.toLocaleString("id-ID")}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(article.createdAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
