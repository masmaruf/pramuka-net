import { ICONS, type IconId } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";

/** Ikon SVG inline dari `brand-icons.ts` (data tepercaya milik repo, bukan input pengguna). */
export function BrandIcon({ id, className }: { id: IconId; className?: string }) {
  const { mode, inner } = ICONS[id];
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5 shrink-0", className)}
      {...(mode === "fill"
        ? { fill: "currentColor" }
        : { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" })}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
