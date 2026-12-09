import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/data";
import { socialImage } from "@/lib/social-image";
import { topicTone } from "@/lib/topics";
import { siteUrl } from "@/lib/article-meta";
import { TopicFeed } from "./feed";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

async function getTopic({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  return { category, tone: topicTone(slug), url: `${siteUrl}/topik/${slug}` };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { category, tone, url } = await getTopic(props);
  const title = `${category.name}: Bacaan Pramuka`;
  return {
    title,
    description: tone.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${title} | Pramuka.net`,
      description: tone.description,
      url,
      siteName: "Pramuka.net",
      locale: "id_ID",
      images: [{ ...socialImage, alt: `${category.name} — Pramuka.net` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | Pramuka.net`, description: tone.description, images: [socialImage] },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  };
}

export default async function TopicPage(props: Props) {
  const { category, tone, url } = await getTopic(props);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name}: Bacaan Pramuka`,
      description: tone.description,
      url,
      inLanguage: "id-ID",
      isPartOf: { "@type": "WebSite", name: "Pramuka.net", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Bacaan & Berita", item: `${siteUrl}/bacaan` },
        { "@type": "ListItem", position: 3, name: category.name, item: url },
      ],
    },
  ];
  return (
    <>
      {schema.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
      ))}
      <TopicFeed slug={category.slug} name={category.name} description={tone.description} />
    </>
  );
}
