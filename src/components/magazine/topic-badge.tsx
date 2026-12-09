import { cn } from "@/lib/utils";
import { topicHref, topicTone } from "@/lib/topics";

/**
 * Badge topik terisi. Tautannya `relative z-10` agar tetap bisa diklik di atas
 * tautan membentang pada kartu (kartu tidak boleh memuat tautan bersarang).
 */
export function TopicBadge({ slug, name, className }: { slug: string; name: string; className?: string }) {
  return (
    <a
      href={topicHref(slug)}
      className={cn(
        "relative z-10 inline-flex min-h-6 items-center rounded-md px-2 text-xs font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
        topicTone(slug).badge,
        className,
      )}
    >
      {name}
    </a>
  );
}
