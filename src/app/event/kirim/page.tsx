"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CalendarPlus, CheckCircle, ImagePlus, Plus, Send, Trash2, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ApiError } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { submitEvent, todayLocal, type EventDraft, type SocialLink } from "@/lib/event-store";

const posterTypes = ["image/jpeg", "image/png", "image/webp"];
const posterMaxBytes = 512 * 1024;
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const rules = [
  "Event berkaitan dengan Gerakan Pramuka di Indonesia",
  "Cantumkan tanggal, jam, dan lokasi yang jelas dan benar",
  "Poster memuat nama event dan penyelenggara",
  "Kontak yang dicantumkan benar-benar bisa dihubungi",
  "Maksimal 3 event baru dalam 7 hari",
];

export default function KirimEventPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.replace(`/login?next=${encodeURIComponent("/event/kirim")}`);
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <p role="status" className="text-muted-foreground">Memuat formulir event…</p>
      </div>
    );
  }
  return <KirimEventForm key={user.id} />;
}

function KirimEventForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileReaderRef = useRef<FileReader | null>(null);
  const inFlight = useRef(false);
  const [title, setTitle] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([{ label: "", url: "" }]);
  const [error, setError] = useState("");
  const [posterError, setPosterError] = useState("");
  const [loadingPoster, setLoadingPoster] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => () => {
    const reader = fileReaderRef.current;
    fileReaderRef.current = null;
    reader?.abort();
  }, []);

  function handlePoster(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || fileReaderRef.current) return;
    if (!posterTypes.includes(file.type)) {
      setPosterError("Gunakan gambar JPG, PNG, atau WebP.");
      return;
    }
    if (file.size === 0 || file.size > posterMaxBytes) {
      setPosterError("Pilih file gambar yang tidak kosong dan maksimal 512 KB.");
      return;
    }

    setPosterError("");
    setLoadingPoster(true);
    const reader = new FileReader();
    fileReaderRef.current = reader;
    reader.onloadend = () => {
      if (fileReaderRef.current !== reader) return;
      fileReaderRef.current = null;
      setLoadingPoster(false);
      if (typeof reader.result === "string") setPosterUrl(reader.result);
      else setPosterError("Gambar tidak dapat dibaca. Silakan pilih ulang.");
    };
    reader.readAsDataURL(file);
  }

  function updateSocialLink(index: number, field: keyof SocialLink, value: string) {
    setSocialLinks(socialLinks.map((link, i) => i === index ? { ...link, [field]: value } : link));
  }

  function cleanSocialLinks(): SocialLink[] {
    return socialLinks
      .map((link) => ({ label: link.label.trim(), url: link.url.trim() }))
      .filter((link) => link.label || link.url);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || fileReaderRef.current) return;
    setError("");
    if (!title.trim() || !organizer.trim() || !eventDate || !location.trim() ||
      !description.trim() || !contactName.trim() || !contactValue.trim()) {
      setError("Isi nama event, penyelenggara, tanggal, lokasi, deskripsi, dan kontak.");
      return;
    }
    const links = cleanSocialLinks();
    const invalidLink = links.find((link) => !link.label || !/^https?:\/\/\S+$/.test(link.url));
    if (invalidLink) {
      setError("Setiap media sosial harus berisi nama dan tautan yang diawali http:// atau https://.");
      return;
    }
    if (links.length > 5) {
      setError("Gunakan maksimal 5 tautan media sosial.");
      return;
    }
    const draft: EventDraft = {
      title: title.trim(),
      organizer: organizer.trim(),
      eventDate,
      eventTime: eventTime || null,
      location: location.trim(),
      description: description.trim(),
      posterUrl,
      contactName: contactName.trim(),
      contactValue: contactValue.trim(),
      socialLinks: links,
    };
    inFlight.current = true;
    setSaving(true);
    try {
      await submitEvent(draft);
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof ApiError && error.status === 429
        ? "Maksimal 3 event baru dalam 7 hari."
        : error instanceof Error ? error.message : "Event belum tersimpan.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  function resetForm() {
    setSubmitted(false);
    setTitle("");
    setOrganizer("");
    setEventDate("");
    setEventTime("");
    setLocation("");
    setDescription("");
    setPosterUrl(null);
    setContactName("");
    setContactValue("");
    setSocialLinks([{ label: "", url: "" }]);
    setPosterError("");
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <CheckCircle aria-hidden="true" className="mx-auto mb-4 h-16 w-16 text-primary" />
        <h1 className="text-3xl font-bold">Event Terkirim!</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Eventmu sedang menunggu moderasi. Kamu akan mendapat notifikasi hasilnya.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={resetForm}>Kirim Event Lagi</Button>
          <Link href="/event" className={buttonVariants({ variant: "outline" })}>Lihat Daftar Event</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <CalendarPlus aria-hidden="true" className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Kirim Event</h1>
          <p className="text-muted-foreground">
            Bagikan kegiatan Pramukamu kepada komunitas se-Indonesia
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="lg:col-span-2">
          <fieldset disabled={saving} className="min-w-0 space-y-6">
            <div>
              <label htmlFor="title" className="mb-1.5 block text-sm font-medium">Nama Event</label>
              <Input
                id="title"
                required
                maxLength={120}
                placeholder="Contoh: Jambore Ranting Kasihan 2026"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="organizer" className="mb-1.5 block text-sm font-medium">Penyelenggara</label>
              <Input
                id="organizer"
                required
                maxLength={120}
                placeholder="Contoh: Kwarran Kasihan / Gudep 05-001"
                value={organizer}
                onChange={(event) => setOrganizer(event.target.value)}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="event-date" className="mb-1.5 block text-sm font-medium">Tanggal</label>
                <input
                  id="event-date"
                  type="date"
                  required
                  min={todayLocal()}
                  value={eventDate}
                  onChange={(event) => setEventDate(event.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="event-time" className="mb-1.5 block text-sm font-medium">Jam (opsional)</label>
                <input
                  id="event-time"
                  type="time"
                  value={eventTime}
                  onChange={(event) => setEventTime(event.target.value)}
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-muted-foreground">Waktu setempat (WIB).</p>
              </div>
            </div>
            <div>
              <label htmlFor="location" className="mb-1.5 block text-sm font-medium">Lokasi</label>
              <Input
                id="location"
                required
                maxLength={200}
                placeholder="Contoh: Bumi Perkemahan Taman Tunas, Bantul"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>
            <div>
              <p className="mb-1.5 text-sm font-medium">Poster Event (opsional)</p>
              {posterUrl && (
                <div className="relative mb-2 overflow-hidden rounded-lg border">
                  <Image
                    src={posterUrl}
                    alt="Pratinjau poster"
                    width={800}
                    height={400}
                    className="h-48 w-full object-cover"
                    unoptimized
                  />
                  <button
                    type="button"
                    disabled={loadingPoster}
                    aria-label="Hapus poster"
                    onClick={() => { setPosterUrl(null); setPosterError(""); }}
                    className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white"
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              )}
              <Button type="button" variant="outline" disabled={loadingPoster} onClick={() => fileInputRef.current?.click()}>
                <ImagePlus aria-hidden="true" />
                {loadingPoster ? "Memuat gambar…" : posterUrl ? "Ganti Poster" : "Pilih Poster"}
              </Button>
              <input ref={fileInputRef} type="file" accept={posterTypes.join(",")} onChange={handlePoster} hidden />
              <p className="mt-1 text-xs text-muted-foreground">JPG, PNG, atau WebP · Maks. 512 KB</p>
              {posterError && <p role="alert" className="mt-1 text-sm text-destructive">{posterError}</p>}
            </div>
            <div>
              <label htmlFor="description" className="mb-1.5 block text-sm font-medium">Deskripsi</label>
              <textarea
                id="description"
                required
                maxLength={2000}
                rows={6}
                placeholder="Jelaskan kegiatan, peserta yang diundang, biaya bila ada, dan hal penting lainnya…"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-muted-foreground">{description.length}/2000 karakter</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Nama Kontak</label>
                <Input
                  id="contact-name"
                  required
                  maxLength={80}
                  placeholder="Nama narahubung"
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                />
              </div>
              <div>
                <label htmlFor="contact-value" className="mb-1.5 block text-sm font-medium">WhatsApp / Email</label>
                <Input
                  id="contact-value"
                  required
                  maxLength={120}
                  placeholder="cth. 081234567890 atau nama@email.id"
                  value={contactValue}
                  onChange={(event) => setContactValue(event.target.value)}
                />
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-sm font-medium">Media Sosial Penyelenggara (opsional)</p>
              <div className="space-y-3">
                {socialLinks.map((link, index) => (
                  <div key={index} className="flex flex-wrap items-start gap-2">
                    <input
                      aria-label={`Nama media sosial ${index + 1}`}
                      className={`${inputClass} w-32`}
                      maxLength={40}
                      placeholder="cth. Instagram"
                      value={link.label}
                      onChange={(event) => updateSocialLink(index, "label", event.target.value)}
                    />
                    <input
                      aria-label={`Tautan media sosial ${index + 1}`}
                      className={`${inputClass} min-w-52 flex-1`}
                      maxLength={200}
                      placeholder="https://instagram.com/…"
                      value={link.url}
                      onChange={(event) => updateSocialLink(index, "url", event.target.value)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Hapus media sosial ${index + 1}`}
                      disabled={socialLinks.length === 1 && !link.label && !link.url}
                      onClick={() => setSocialLinks(socialLinks.filter((_, i) => i !== index))}
                    >
                      <X aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              {socialLinks.length < 5 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setSocialLinks([...socialLinks, { label: "", url: "" }])}
                >
                  <Plus aria-hidden="true" /> Tambah Media Sosial
                </Button>
              )}
              <p className="mt-1 text-xs text-muted-foreground">Maks. 5 tautan. Tautan tampil di halaman detail event.</p>
            </div>
            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                {error}
              </p>
            )}
            <Button type="submit" size="lg" disabled={saving || loadingPoster} className="w-full gap-2">
              <Send aria-hidden="true" className="h-4 w-4" />
              {saving ? "Menyimpan…" : "Kirim untuk Moderasi"}
            </Button>
          </fieldset>
        </form>
        <div className="space-y-6">
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-3 font-semibold">Panduan Pengiriman</h2>
              <ul className="space-y-2">
                {rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {rule}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h2 className="mb-3 font-semibold">Proses Moderasi</h2>
              <p className="text-sm text-muted-foreground">
                Tim moderator akan meninjau eventmu sebelum ditampilkan di halaman Event. Kamu akan mendapat notifikasi hasil moderasi.
              </p>
              <Separator className="my-3" />
              <p className="text-sm text-muted-foreground">
                Event yang sudah diterima tampil di daftar Event beserta poster, kontak, dan media sosial penyelenggara.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
