import { cn } from "@/lib/utils";
import { topicHref, topicTone } from "@/lib/topics";

const base = "inline-flex min-h-6 items-center rounded-md px-2 text-xs font-semibold text-white";

/**
 * Badge topik terisi dengan warna tokennya (`--topic-<slug>`), sama di Bacaan, Materi, dan beranda.
 * - Bawaan: tautan ke halaman topik, `relative z-10` agar tetap bisa diklik di atas tautan
 *   membentang pada kartu.
 * - `href` string: tautan ke tujuan lain (mis. katalog Materi per kategori).
 * - `href={null}`: label tanpa tautan, untuk di dalam kartu yang seluruhnya sudah berupa tautan
 *   (tautan tidak boleh bersarang).
 */
export function TopicBadge({ slug, name, href, className }: { slug: string; name: string; href?: string | null; className?: string }) {
  const tone = topicTone(slug).badge;
  if (href === null) return <span className={cn(base, tone, className)}>{name}</span>;
  return (
    <a
      href={href ?? topicHref(slug)}
      className={cn(base, "relative z-10 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2", tone, className)}
    >
      {name}
    </a>
  );
}
