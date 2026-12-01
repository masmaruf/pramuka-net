import { notFound } from "next/navigation";
import { StaticArticle, staticArticleMetadata } from "@/components/article/static-article";
import { bacaanAwal } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return bacaanAwal.map(({ permalinkSlug }) => ({ slug: permalinkSlug }));
}

async function getBacaan({ params }: Props) {
  const { slug } = await params;
  const article = bacaanAwal.find((item) => item.permalinkSlug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: Props) {
  return staticArticleMetadata(await getBacaan(props));
}

export default async function BacaanArticlePage(props: Props) {
  return <StaticArticle article={await getBacaan(props)} />;
}
