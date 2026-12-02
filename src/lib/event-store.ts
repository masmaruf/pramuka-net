"use client";

import { useEffect, useState } from "react";
import { api } from "./api-client";

export interface SocialLink {
  label: string;
  url: string;
}

export type EventStatus = "menunggu" | "diterima" | "ditolak";

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  organizer: string;
  eventDate: string;
  eventTime?: string;
  location: string;
  description: string;
  posterUrl?: string;
  contact: { name: string; value: string };
  socialLinks: SocialLink[];
  author: { id: string; name: string; username: string };
  status: EventStatus;
  createdAt: string;
  publishedAt?: string;
  version?: number;
}

export interface EventDraft {
  title: string;
  organizer: string;
  eventDate: string;
  eventTime: string | null;
  location: string;
  description: string;
  posterUrl: string | null;
  contactName: string;
  contactValue: string;
  socialLinks: SocialLink[];
}

const emptyEvents: EventItem[] = [];

// Tautan dalam aplikasi memakai rute statis /event/detail (pola /baca?artikel=):
// export statis tidak bisa membuat halaman /event/[slug] untuk slug dinamis
// dari D1. URL cantik /event/<slug> tetap hidup lewat rewrite _redirects.
export function eventHref(event: Pick<EventItem, "slug">): string {
  return `/event/detail?event=${encodeURIComponent(event.slug)}`;
}

/** Tanggal event dalam format Indonesia, mis. "Sabtu, 20 Desember 2026". */
export function formatEventDate(eventDate: string, eventTime?: string): string {
  const date = new Date(`${eventDate}T00:00:00`);
  const text = Number.isNaN(date.getTime())
    ? eventDate
    : date.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return eventTime ? `${text} · ${eventTime} WIB` : text;
}

/** Tanggal hari ini (lokal) sebagai YYYY-MM-DD, untuk memisah event mendatang dan lalu. */
export function todayLocal(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isUpcoming(event: Pick<EventItem, "eventDate">): boolean {
  return event.eventDate >= todayLocal();
}

/** Tautan kontak: mailto untuk email, wa.me untuk nomor WA, null bila bukan keduanya. */
export function contactHref(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.includes("@") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return `mailto:${trimmed}`;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length >= 9 && digits.length <= 15) {
    const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
    return `https://wa.me/${normalized}`;
  }
  return null;
}

export async function submitEvent(data: EventDraft): Promise<{ id: string; slug: string }> {
  return api<{ id: string; slug: string }>("/api/events", { method: "POST", data });
}

export function usePublicEvents() {
  const [events, setEvents] = useState<EventItem[]>(emptyEvents);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  function reload() {
    setIsLoading(true);
    setRevision((value) => value + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    api<{ events: EventItem[] }>("/api/events", { signal: controller.signal }).then(
      ({ events }) => {
        if (!controller.signal.aborted) {
          setEvents(events);
          setError(null);
          setIsLoading(false);
        }
      },
      (error: Error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
          setIsLoading(false);
        }
      },
    );
    return () => controller.abort();
  }, [revision]);

  return { events, isLoading, error, reload };
}

export function useEventDetail(slug: string | null) {
  const [event, setEvent] = useState<EventItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    const controller = new AbortController();
    api<{ event: EventItem }>(`/api/events/${encodeURIComponent(slug)}`, { signal: controller.signal }).then(
      ({ event }) => {
        if (!controller.signal.aborted) {
          setEvent(event);
          setError(null);
          setIsLoading(false);
        }
      },
      (error: Error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
          setIsLoading(false);
        }
      },
    );
    return () => controller.abort();
  }, [slug]);

  return { event, isLoading: slug ? isLoading : false, error: slug ? error : "Tautan event tidak lengkap." };
}

export function useModerationEvents(moderatorId: string) {
  const [events, setEvents] = useState<EventItem[]>(emptyEvents);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  function reload() {
    setIsLoading(true);
    setRevision((value) => value + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    api<{ events: EventItem[]; viewerId?: string }>("/api/events/moderation", { signal: controller.signal }).then(
      ({ events, viewerId }) => {
        if (controller.signal.aborted) return;
        if (viewerId !== moderatorId) throw new Error("Sesi akun berubah. Muat ulang halaman sebelum mencoba lagi.");
        setEvents(events);
        setError(null);
        setIsLoading(false);
      },
      (error: Error) => {
        if (!controller.signal.aborted) {
          setError(error.message);
          setIsLoading(false);
        }
      },
    );
    return () => controller.abort();
  }, [moderatorId, revision]);

  return { events, isLoading, error, reload };
}
