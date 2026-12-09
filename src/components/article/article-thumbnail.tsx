import Image from "next/image";
import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";
import { cardCover } from "@/lib/cover-src";
import { cn } from "@/lib/utils";

export function ArticleThumbnail({
  src,
  compact = false,
  preload = false,
  zoom = true,
  className,
  children,
}: {
  src?: string;
  compact?: boolean;
  preload?: boolean;
  zoom?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      data-slot="article-thumbnail"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-primary/10",
        compact ? "aspect-[4/3] w-20 self-start rounded-xl sm:w-28" : "aspect-video w-full",
        className,
      )}
    >
      {src ? (
        <Image
          src={cardCover(src, preload)}
          alt=""
          fill
          unoptimized
          preload={preload}
          className={cn("object-cover motion-safe:transition-transform", zoom && "motion-safe:group-hover:scale-105")}
        />
      ) : (
        <BookOpen aria-hidden="true" className={cn("text-primary/60", compact ? "size-6" : "size-10")} />
      )}
      {children}
    </div>
  );
}
