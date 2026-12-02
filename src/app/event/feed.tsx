"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  eventHref,
  formatEventDate,
  isUpcoming,
  usePublicEvents,
  type EventItem,
} from "@/lib/event-store";

const pageSize = 9;

function EventPoster({ event, className }: { event: EventItem; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden bg-primary/10 ${className ?? "aspect-video w-full"}`}>
      {event.posterUrl ? (
        <Image src={event.posterUrl} alt={`Poster ${event.title}`} fill unoptimized className="object-cover" />
      ) : (
        <CalendarDays aria-hidden="true" className="size-10 text-primary/60" />
      )}
    </div>
  );
}

function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card">
      <Link href={eventHref(event)} prefetch={false} aria-label={event.title} className="block">
        <EventPoster event={event} />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="flex items-center gap-1.5 text-sm font-medium text-primary">
          <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" />
          {formatEventDate(event.eventDate, event.eventTime)}
        </p>
        <h3 className="text-lg font-bold break-words">
          <Link href={eventHref(event)} prefetch={false} className="hover:underline">
            {event.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm text-muted-foreground break-words">{event.description}</p>
        <div className="mt-auto space-y-1 pt-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Users aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="truncate">{event.organizer}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="truncate">{event.location}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

function EventSection({ id, title, events }: { id: string; title: string; events: EventItem[] }) {
  const [limit, setLimit] = useState(pageSize);
  if (events.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mb-10">
      <h2 id={id} className="mb-4 text-xl font-bold">{title}</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.slice(0, limit).map((event) => <EventCard key={event.id} event={event} />)}
      </div>
      {events.length > limit && (
        <div className="mt-8 text-center">
          <Button type="button" variant="outline" className="min-h-11" onClick={() => setLimit(limit + pageSize)}>
            Muat lebih banyak
          </Button>
        </div>
      )}
    </section>
  );
}

export function EventFeed() {
  const { events, isLoading, error, reload } = usePublicEvents();
  const upcoming = useMemo(() => events.filter(isUpcoming), [events]);
  const past = useMemo(() => events.filter((event) => !isUpcoming(event)).reverse(), [events]);

  return (
    <>
      {error && (
        <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border p-3 text-sm">
          <p>Event terbaru belum dapat dimuat.</p>
          <Button type="button" size="sm" variant="outline" onClick={reload}>Coba Lagi</Button>
        </div>
      )}
      {isLoading && <p role="status" className="mb-4 text-sm text-muted-foreground">Memuat event komunitas…</p>}
      {!isLoading && events.length === 0 && !error && (
        <p className="rounded-2xl border border-dashed bg-card px-4 py-10 text-center text-muted-foreground">
          Belum ada event yang diterbitkan. Punya kegiatan Pramuka?{" "}
          <Link href="/event/kirim" className="font-medium text-primary underline">Kirim eventmu</Link> untuk ditinjau moderator.
        </p>
      )}
      <EventSection id="event-mendatang" title="Mendatang" events={upcoming} />
      <EventSection id="event-lalu" title="Sudah Berlalu" events={past} />
    </>
  );
}
