import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Judul seksi huruf kapital kecil, dengan tautan "Semua" opsional di kanan. */
export function SectionHeader({
  id,
  title,
  href,
  hrefLabel = "Semua",
  as: Heading = "h2",
  inverted = false,
  className,
  children,
}: {
  id?: string;
  title: string;
  href?: string;
  hrefLabel?: string;
  as?: "h2" | "h3";
  inverted?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("mb-5 flex items-end justify-between gap-4", className)}>
      <Heading id={id} className="font-heading text-sm font-bold tracking-widest uppercase">{title}</Heading>
      {children}
      {href && (
        <a
          href={href}
          className={cn(
            "inline-flex min-h-11 items-center gap-1 text-xs font-bold tracking-wider uppercase hover:underline",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          {hrefLabel} <ArrowRight aria-hidden="true" className="size-3.5" />
        </a>
      )}
    </div>
  );
}
