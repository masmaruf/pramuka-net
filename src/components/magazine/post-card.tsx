import Image from "next/image";
import type { Article } from "@/lib/types";
import { articleHref } from "@/lib/article-url";
import { cardCover } from "@/lib/cover-src";
import { topicTone } from "@/lib/topics";
import { cn } from "@/lib/utils";
import { TopicBadge } from "./topic-badge";

type Post = Pick<Article, "title" | "slug" | "permalinkSlug" | "kind" | "excerpt" | "thumbnailUrl" | "category" | "publishedAt" | "createdAt">;

export function postDate(post: Pick<Post, "publishedAt" | "createdAt">, long = false) {
  return new Date(post.publishedAt ?? post.createdAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: long ? "long" : "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

/** Tautan judul yang membentang menutupi seluruh kartu (`after:` menjadi area klik). */
const stretched = "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none";

/** Sampul gambar; bila tidak ada, gradasi warna topik supaya kartu tetap utuh. */
function Cover({ post, preload = false, className }: { post: Post; preload?: boolean; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br", topicTone(post.category.slug).tile, className)}>
      {post.thumbnailUrl && (
        <Image
          src={cardCover(post.thumbnailUrl)}
          alt=""
          fill
          unoptimized
          preload={preload}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
        />
      )}
    </div>
  );
}

/** Gambar penuh dengan judul di atas gradasi gelap (artikel utama dan Pilihan Redaksi). */
export function PostOverlay({
  post,
  size = "md",
  preload = false,
  className,
}: {
  post: Post;
  size?: "lg" | "md";
  preload?: boolean;
  className?: string;
}) {
  return (
    <article className={cn("group relative isolate overflow-hidden rounded-2xl text-white", className)}>
      <Cover post={post} preload={preload} className={cn("absolute inset-0 -z-10", size === "lg" ? "min-h-80" : "min-h-64")} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent" aria-hidden="true" />
      <div className={cn("flex h-full flex-col justify-end gap-2 p-5", size === "lg" ? "min-h-80 sm:min-h-[26rem] sm:p-7" : "min-h-64")}>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <TopicBadge slug={post.category.slug} name={post.category.name} />
          <time dateTime={post.publishedAt ?? post.createdAt} className="font-medium text-white/90">{postDate(post)}</time>
        </div>
        <h3 className={cn("font-heading leading-tight font-bold text-balance", size === "lg" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>
          <a href={articleHref(post)} className={stretched}>{post.title}</a>
        </h3>
        {size === "lg" && <p className="line-clamp-2 max-w-prose text-sm text-white/85 sm:text-base">{post.excerpt}</p>}
      </div>
    </article>
  );
}

/** Gambar di atas, judul dan meta di bawah. */
export function PostStack({ post, preload = false, className }: { post: Post; preload?: boolean; className?: string }) {
  return (
    <article className={cn("group relative flex flex-col overflow-hidden rounded-xl border bg-card", className)}>
      <Cover post={post} preload={preload} className="aspect-[16/10] w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-3 font-heading text-lg leading-snug font-bold text-balance group-hover:text-primary">
          <a href={articleHref(post)} className={stretched}>{post.title}</a>
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
          <time dateTime={post.publishedAt ?? post.createdAt}>{postDate(post)}</time>
          <TopicBadge slug={post.category.slug} name={post.category.name} />
        </div>
      </div>
    </article>
  );
}

/** Baris: teks di kiri, gambar di kanan (daftar halaman topik). */
export function PostRow({ post, className }: { post: Post; className?: string }) {
  return (
    <article className={cn("group relative grid gap-4 border-b py-5 first:pt-0 sm:grid-cols-[1fr_14rem]", className)}>
      <div className="order-2 flex min-w-0 flex-col gap-2 sm:order-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <TopicBadge slug={post.category.slug} name={post.category.name} />
          <time dateTime={post.publishedAt ?? post.createdAt}>{postDate(post)}</time>
        </div>
        <h3 className="font-heading text-xl leading-snug font-bold text-balance group-hover:text-primary">
          <a href={articleHref(post)} className={stretched}>{post.title}</a>
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
      </div>
      <Cover post={post} className="order-1 aspect-[16/10] w-full rounded-xl sm:order-2 sm:aspect-[4/3]" />
    </article>
  );
}

/** Thumbnail kecil di kiri, tanggal dan judul di kanan (sidebar dan daftar blok topik). */
export function PostMini({ post, className }: { post: Post; className?: string }) {
  return (
    <article className={cn("group relative flex items-start gap-3 border-b py-3 last:border-b-0", className)}>
      <Cover post={post} className="size-16 shrink-0 rounded-lg" />
      <div className="min-w-0">
        <time dateTime={post.publishedAt ?? post.createdAt} className="block text-xs text-muted-foreground">{postDate(post)}</time>
        <h3 className="mt-0.5 font-heading text-sm leading-snug font-bold group-hover:text-primary">
          <a href={articleHref(post)} className={stretched}>{post.title}</a>
        </h3>
      </div>
    </article>
  );
}
