import Image from "next/image";
import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sampul Materi bawaan (`/images/covers/cover-*.jpg`, 1280 px) punya varian `-640.jpg`
 * untuk kartu dan thumbnail kecil. Sampul hero (preload) dan sumber lain tetap memakai berkasnya.
 */
function cardSrc(src: string, preload: boolean) {
  if (preload) return src;
  return src.replace(/^(\/images\/covers\/cover-[a-z0-9-]+?)\.jpg$/, "$1-640.jpg");
}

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
          src={cardSrc(src, preload)}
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
