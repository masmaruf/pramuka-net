import { notFound } from "next/navigation";
import { StaticArticle } from "@/components/article/static-article";
import { staticArticleMetadata } from "@/lib/article-meta";
import { getArticleBySlug, getMateri } from "@/lib/data";

export function generateStaticParams() {
  return getMateri().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getMaterial({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.permalinkSlug) notFound();
  return article;
}

export async function generateMetadata(props: Props) {
  return staticArticleMetadata(await getMaterial(props));
}

export default async function MaterialArticlePage(props: Props) {
  return <StaticArticle article={await getMaterial(props)} />;
}
