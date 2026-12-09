import { categories } from "@/lib/data";
import { topicHref, topicTone } from "@/lib/topics";
import { cn } from "@/lib/utils";

/** Ubin delapan topik: gradasi warna dan label, tautan ke halaman topik. */
export function TopicTiles({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4", className)}>
      {categories.map(({ id, name, slug }) => {
        const tone = topicTone(slug);
        return (
          <li key={id}>
            <a
              href={topicHref(slug)}
              className={cn(
                "group flex min-h-24 flex-col justify-end rounded-xl bg-gradient-to-br p-4 text-white focus-visible:outline-2 focus-visible:outline-offset-2",
                tone.tile,
              )}
            >
              <span className="text-xs font-medium text-white/85">{tone.blurb}</span>
              <span className="font-heading text-base leading-tight font-bold group-hover:underline">{name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
