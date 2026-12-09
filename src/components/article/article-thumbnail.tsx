import Image from "next/image";
import { preload } from "react-dom";
import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";
import { cardCover, staticCoverSet } from "@/lib/cover-src";
import { cn } from "@/lib/utils";

const CARD_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function ArticleThumbnail({
  src,
  compact = false,
  preload: eager = false,
  zoom = true,
  sizes,
  className,
  children,
}: {
  src?: string;
  compact?: boolean;
  /** Gambar paling atas halaman (LCP): dimuat lebih dulu dengan prioritas tinggi. */
  preload?: boolean;
  zoom?: boolean;
  /** Atribut `sizes` untuk gambar responsif; bawaan menyesuaikan kartu. */
  sizes?: string;
  className?: string;
  children?: ReactNode;
}) {
  const set = src ? staticCoverSet(src) : null;
  const imageSizes = sizes ?? (compact ? "112px" : CARD_SIZES);
  if (set && eager) preload(set.src, { as: "image", imageSrcSet: set.srcSet, imageSizes, fetchPriority: "high" });
  const imageClass = cn("object-cover motion-safe:transition-transform", zoom && "motion-safe:group-hover:scale-105");
  return (
    <div
      data-slot="article-thumbnail"
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden bg-primary/10",
        compact ? "aspect-[4/3] w-20 self-start rounded-xl sm:w-28" : "aspect-video w-full",
        className,
      )}
    >
      {set ? (
        // eslint-disable-next-line @next/next/no-img-element -- export statis tanpa optimizer; srcset disiapkan sendiri
        <img
          src={set.src}
          srcSet={set.srcSet}
          sizes={imageSizes}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : undefined}
          className={cn("absolute inset-0 size-full", imageClass)}
        />
      ) : src ? (
        <Image src={cardCover(src, eager)} alt="" fill unoptimized preload={eager} className={imageClass} />
      ) : (
        <BookOpen aria-hidden="true" className={cn("text-primary/60", compact ? "size-6" : "size-10")} />
      )}
      {children}
    </div>
  );
}
