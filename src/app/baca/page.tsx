import type { Metadata } from "next";
import { Suspense } from "react";
import { ContributionReader, ReadingStatus } from "./reader";

export const metadata: Metadata = { title: "Artikel Komunitas" };

export default function BacaPage() {
  return (
    <Suspense fallback={<ReadingStatus />}>
      <ContributionReader />
    </Suspense>
  );
}
