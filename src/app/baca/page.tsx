import type { Metadata } from "next";
import { ContributionReader } from "./reader";

export const metadata: Metadata = { title: "Artikel Komunitas", robots: { index: false, follow: true } };

export default function BacaPage() {
  return (
    <>
      <div id="article-preview" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
      <ContributionReader />
    </>
  );
}
