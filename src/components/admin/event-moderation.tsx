"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CheckCircle, Clock, ExternalLink, MapPin, Trash2, Users, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, ApiError } from "@/lib/api-client";
import {
  contactHref,
  eventHref,
  formatEventDate,
  useModerationEvents,
  type EventItem,
  type EventStatus,
} from "@/lib/event-store";

const statusGroups = [
  { value: "menunggu", label: "Menunggu Review", icon: Clock, color: "text-yellow-600" },
  { value: "diterima", label: "Diterima", icon: CheckCircle, color: "text-green-600" },
  { value: "ditolak", label: "Ditolak", icon: XCircle, color: "text-red-500" },
] as const;
const pageSize = 20;

type Decision = { status: "diterima" | "ditolak" | "menunggu" } | "delete";

export function ModerationEventQueue({ moderatorId }: { moderatorId: string }) {
  const { events, isLoading, error, reload } = useModerationEvents(moderatorId);
  const [status, setStatus] = useState<EventStatus>("menunggu");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [notice, setNotice] = useState("");
  const mounted = useRef(false);
  const visible = events.filter((event) => event.status === status);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  function chooseStatus(value: EventStatus) {
    setStatus(value);
    setExpandedId(null);
    setVisibleCount(pageSize);
  }

  function refreshQueue() {
    setExpandedId(null);
    setNotice("");
    reload();
  }

  function decisionDone(event: EventItem, decision: Decision) {
    if (!mounted.current) return;
    setExpandedId(null);
    setNotice(
      decision === "delete" ? "Event dihapus." :
      decision.status === "menunggu" ? "Penerbitan dibatalkan; event kembali ke antrean." :
      decision.status === "ditolak" && event.status === "diterima" ? "Event ditarik dari publikasi." :
      `Event ${decision.status}.`,
    );
    reload();
  }

  return (
    <div>
      {notice && <p role="status" className="mb-4 rounded-md bg-muted p-3 text-sm">{notice}</p>}
      {isLoading && <p role="status">Memuat event moderasi…</p>}
      {error && (
        <div role="alert" className="space-y-2 text-destructive">
          <p>{error}</p>
          <Button variant="outline" onClick={refreshQueue}>Coba Lagi</Button>
        </div>
      )}
      {!isLoading && !error && (
        <>
          <div className="mb-8 flex flex-wrap items-center gap-3" aria-label="Filter status moderasi event">
            {statusGroups.map(({ value, label, icon: Icon, color }) => (
              <Button
                key={value}
                type="button"
                variant={status === value ? "default" : "outline"}
                aria-pressed={status === value}
                onClick={() => chooseStatus(value)}
              >
                <Icon aria-hidden="true" className={status === value ? undefined : color} />
                {label} ({events.filter((event) => event.status === value).length})
              </Button>
            ))}
            <Button type="button" variant="ghost" onClick={refreshQueue}>Muat Ulang</Button>
          </div>
          <section aria-label="Daftar event moderasi" className="space-y-4">
            {visible.length === 0 && (
              <p className="rounded-lg border p-6 text-center text-muted-foreground">Tidak ada event dengan status ini.</p>
            )}
            {visible.slice(0, visibleCount).map((event) => (
              <Card key={event.id}>
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{event.organizer}</Badge>
                        <Badge variant="outline">{formatEventDate(event.eventDate, event.eventTime)}</Badge>
                      </div>
                      <h2 className="break-words text-lg font-semibold">{event.title}</h2>
                      <p className="break-words text-sm text-muted-foreground">{event.location}</p>
                      <p className="text-xs text-muted-foreground">
                        {event.author.name} (@{event.author.username}) · {new Date(event.createdAt).toLocaleDateString("id-ID")}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      aria-expanded={expandedId === event.id}
                      aria-controls={`review-event-${event.id}`}
                      onClick={() => setExpandedId((selected) => selected === event.id ? null : event.id)}
                    >
                      {expandedId === event.id ? "Tutup Tinjauan" : "Lihat Event"}
                    </Button>
                  </div>
                  <div id={`review-event-${event.id}`} hidden={expandedId !== event.id}>
                    {expandedId === event.id && (
                      <ReviewEvent
                        key={`${event.id}:${event.version}`}
                        id={event.id}
                        onChanged={decisionDone}
                        onReload={refreshQueue}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            {visibleCount < visible.length && (
              <Button variant="outline" onClick={() => setVisibleCount((count) => count + pageSize)}>
                Tampilkan Event Lainnya
              </Button>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function ReviewEvent({
  id, onChanged, onReload,
}: {
  id: string;
  onChanged: (event: EventItem, decision: Decision) => void;
  onReload: () => void;
}) {
  const [event, setEvent] = useState<EventItem | null>(null);
  const [error, setError] = useState("");
  const [stale, setStale] = useState(false);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const path = `/api/events/moderation/${encodeURIComponent(id)}`;

  useEffect(() => {
    const controller = new AbortController();
    api<{ event: EventItem }>(path, { signal: controller.signal }).then(({ event }) => {
      if (!controller.signal.aborted) setEvent(event);
    }, (error: Error) => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [path]);

  async function apply(decision: Decision) {
    if (!event || stale || inFlight.current) return;
    if (decision === "delete" && !window.confirm("Hapus event ini secara permanen dari situs?")) return;
    if (decision !== "delete" && decision.status === "ditolak" &&
      event.status === "diterima" && !window.confirm("Tarik event ini dari publikasi?")) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await api(path, {
        method: decision === "delete" ? "DELETE" : "PATCH",
        data: { version: event.version, ...(decision === "delete" ? {} : decision) },
      });
      onChanged(event, decision);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Keputusan belum tersimpan.");
      setStale(error instanceof ApiError && (error.status === 404 || error.status === 409));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  const contactLink = event ? contactHref(event.contact.value) : null;

  return (
    <div className="mt-4 space-y-4 border-t pt-4">
      {error && (
        <div role="alert" className="space-y-2 text-sm text-destructive">
          <p>{error}</p>
          {(!event || stale) && <Button variant="outline" onClick={onReload}>Muat Ulang Daftar</Button>}
        </div>
      )}
      {!event && !error && <p role="status">Memuat isi event…</p>}
      {event && (
        <>
          <h3 className="break-words font-semibold">{event.title}</h3>
          {event.posterUrl && (
            <div className="relative max-w-lg overflow-hidden rounded-lg border">
              <Image src={event.posterUrl} alt={`Poster ${event.title}`} width={800} height={400} unoptimized className="h-48 w-full object-cover" />
            </div>
          )}
          <dl className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <CalendarDays aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <dd>{formatEventDate(event.eventDate, event.eventTime)}</dd>
            </div>
            <div className="flex items-start gap-2">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <dd className="break-words">{event.location}</dd>
            </div>
            <div className="flex items-start gap-2">
              <Users aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <dd className="break-words">{event.organizer}</dd>
            </div>
          </dl>
          <p className="whitespace-pre-wrap break-words rounded-lg bg-muted/50 p-4 text-sm">{event.description}</p>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-medium">Kontak:</span> {event.contact.name} ·{" "}
              {contactLink ? (
                <a href={contactLink} {...(contactLink.startsWith("https://wa.me/") ? { target: "_blank", rel: "noreferrer" } : {})} className="text-primary underline">
                  {event.contact.value}
                </a>
              ) : (
                <span className="break-all">{event.contact.value}</span>
              )}
            </p>
            {event.socialLinks.length > 0 && (
              <ul className="space-y-1">
                {event.socialLinks.map((link) => (
                  <li key={`${link.label}:${link.url}`}>
                    <a href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary underline">
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      {link.label}: <span className="break-all">{link.url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {event.status !== "diterima" && (
              <Button disabled={busy || stale} onClick={() => apply({ status: "diterima" })}>
                <CheckCircle aria-hidden="true" /> {event.status === "ditolak" ? "Terima Ulang" : "Terima & Terbitkan"}
              </Button>
            )}
            {event.status === "menunggu" && (
              <Button variant="destructive" disabled={busy || stale} onClick={() => apply({ status: "ditolak" })}>
                <XCircle aria-hidden="true" /> Tolak
              </Button>
            )}
            {event.status === "diterima" && (
              <>
                <Link href={eventHref(event)} className="mr-2 text-sm text-primary underline">Buka Event Publik</Link>
                <Button variant="outline" disabled={busy || stale} onClick={() => apply({ status: "menunggu" })}>
                  <XCircle aria-hidden="true" /> Batal Terbit
                </Button>
              </>
            )}
            <Button variant="destructive" disabled={busy || stale} onClick={() => apply("delete")}>
              <Trash2 aria-hidden="true" /> Hapus Event
            </Button>
            {busy && <p role="status" className="text-sm text-muted-foreground">Menyimpan keputusan…</p>}
          </div>
        </>
      )}
    </div>
  );
}
