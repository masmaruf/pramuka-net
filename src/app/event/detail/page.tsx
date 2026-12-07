"use client";

import { Suspense, useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, Mail, MapPin, MessageCircle, Send, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { contactHref, formatEventDate, useEventDetail } from "@/lib/event-store";

export default function EventDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <p role="status" className="text-muted-foreground">Memuat event…</p>
        </div>
      }
    >
      <EventDetailContent />
    </Suspense>
  );
}

const prettyPath = /^\/event\/(event-[a-z0-9-]+)\/?$/;
const subscribeNothing = () => () => {};
const genericMetadata = [
  'link[rel="canonical"]', 'meta[name="description"]', 'meta[name="robots"]',
  'meta[name^="twitter:"]', 'meta[property^="og:"]',
].map((selector) => `${selector}:not([data-event-meta])`).join(", ");

function EventDetailContent() {
  // /event/<slug> is served by Pages with the same shell as /event/detail?event=<slug>.
  const pathname = useSyncExternalStore(subscribeNothing, () => window.location.pathname, () => "");
  const slug = useSearchParams().get("event") ?? prettyPath.exec(pathname)?.[1] ?? null;
  const { event, isLoading, error } = useEventDetail(slug);
  const settled = pathname !== "" && !isLoading;

  // Drop the server-rendered preview once the live record (or its absence) is known.
  useEffect(() => {
    if (settled) document.getElementById("event-preview")?.replaceChildren();
  }, [settled]);

  // Next hydrates the generic shell's metadata (noindex, "Detail Event"); keep the head Pages sent for this event.
  useEffect(() => {
    if (!document.head.querySelector("[data-event-meta]")) return;
    const title = document.querySelector("#event-preview h1")?.textContent;
    if (!title) return;
    const path = window.location.pathname;
    const fullTitle = `${title} | Pramuka.net`;
    function restoreEventMetadata() {
      if (window.location.pathname !== path) return;
      if (document.title !== fullTitle) document.title = fullTitle;
      for (const element of document.head.querySelectorAll(genericMetadata)) {
        element.removeAttribute(element.tagName === "LINK" ? "rel" : element.hasAttribute("name") ? "name" : "property");
      }
    }
    restoreEventMetadata();
    const observer = new MutationObserver(restoreEventMetadata);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  if (pathname === "" || isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <p role="status" className="text-muted-foreground">Memuat event…</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Event Tidak Ditemukan</h1>
        <p className="text-muted-foreground">
          {error ?? "Event ini mungkin belum diterbitkan atau sudah dihapus."}
        </p>
        <Link href="/event" className={buttonVariants()}>Kembali ke Daftar Event</Link>
      </div>
    );
  }

  const contactLink = contactHref(event.contact.value);
  const isEmail = event.contact.value.includes("@");

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href="/event"
        className="mb-6 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Semua Event
      </Link>

      <article>
        {event.posterUrl ? (
          <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-2xl border bg-primary/10">
            <Image src={event.posterUrl} alt={`Poster ${event.title}`} fill unoptimized className="object-cover" />
          </div>
        ) : (
          <div className="mb-6 grid aspect-video w-full place-items-center rounded-2xl border bg-primary/10">
            <CalendarDays aria-hidden="true" className="size-12 text-primary/60" />
          </div>
        )}

        <h1 className="text-3xl font-extrabold tracking-tight break-words sm:text-4xl">{event.title}</h1>

        <dl className="mt-6 space-y-3 rounded-2xl border bg-card p-5">
          <div className="flex items-start gap-3">
            <CalendarDays aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Tanggal &amp; Jam</dt>
              <dd className="font-medium">{formatEventDate(event.eventDate, event.eventTime)}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Lokasi</dt>
              <dd className="font-medium break-words">{event.location}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <dt className="text-xs font-medium text-muted-foreground">Penyelenggara</dt>
              <dd className="font-medium break-words">{event.organizer}</dd>
              <dd className="text-sm text-muted-foreground">Dikirim oleh {event.author.name} (@{event.author.username})</dd>
            </div>
          </div>
        </dl>

        <section aria-labelledby="event-deskripsi" className="mt-8">
          <h2 id="event-deskripsi" className="mb-3 text-xl font-bold">Tentang Event</h2>
          <p className="whitespace-pre-wrap break-words text-muted-foreground">{event.description}</p>
        </section>

        <section aria-labelledby="event-kontak" className="mt-8">
          <h2 id="event-kontak" className="mb-3 text-xl font-bold">Kontak Penyelenggara</h2>
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="font-semibold">{event.contact.name}</p>
                <p className="text-sm text-muted-foreground break-all">{event.contact.value}</p>
              </div>
              {contactLink && (
                <a
                  href={contactLink}
                  {...(contactLink.startsWith("https://wa.me/") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={buttonVariants({ className: "min-h-11" })}
                >
                  {isEmail ? <Mail aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
                  {isEmail ? "Kirim Email" : "Hubungi via WhatsApp"}
                </a>
              )}
            </CardContent>
          </Card>
        </section>

        {event.socialLinks.length > 0 && (
          <section aria-labelledby="event-medsos" className="mt-8">
            <h2 id="event-medsos" className="mb-3 text-xl font-bold">Media Sosial Penyelenggara</h2>
            <ul className="space-y-2">
              {event.socialLinks.map((link) => (
                <li key={`${link.label}:${link.url}`}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg px-2 py-1 font-medium text-primary hover:bg-muted hover:underline"
                  >
                    <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    {link.label}
                    <span className="text-sm font-normal text-muted-foreground break-all">{link.url}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 flex flex-wrap gap-3 border-t pt-6">
          <Link href="/event" className={buttonVariants({ variant: "outline" })}>Lihat Event Lain</Link>
          <Link href="/event/kirim" className={buttonVariants()}>
            <Send aria-hidden="true" /> Kirim Eventmu
          </Link>
        </div>
      </article>
    </div>
  );
}
