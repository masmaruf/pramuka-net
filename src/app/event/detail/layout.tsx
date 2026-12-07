import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Event",
  description: "Detail kegiatan Pramuka dari mitra dan penyelenggara komunitas se-Indonesia.",
  // The static shell has no event content without a runtime query parameter.
  // /event/<slug> is served by functions/event/[slug].js with its own canonical and index rules.
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function EventDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div id="event-preview" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />
      <div id="event-app">{children}</div>
    </>
  );
}
