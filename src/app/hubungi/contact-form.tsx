"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CONTACT_EMAIL = "redaksi@pramuka.net";

/**
 * Formulir kontak tanpa backend: pengiriman dilakukan lewat aplikasi email
 * pengunjung (mailto) ke redaksi@pramuka.net.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [`Nama: ${name}`, `Email: ${email}`, "", message].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject || "Pesan dari Pramuka.net",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium"
          >
            Nama
          </label>
          <Input
            id="name"
            placeholder="Nama lengkap"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium"
          >
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="mb-1.5 block text-sm font-medium"
        >
          Subjek
        </label>
        <Input
          id="subject"
          placeholder="Topik pesan"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          required
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium"
        >
          Pesan
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tulis pesanmu di sini..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          className="w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <Button className="w-full" type="submit">
        Kirim Pesan
      </Button>
      {sent ? (
        <p className="text-sm text-muted-foreground">
          Aplikasi email Anda telah dibuka dengan pesan yang sudah terisi —
          tekan kirim di sana untuk menyelesaikan pengiriman ke{" "}
          {CONTACT_EMAIL}.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Formulir ini membuka aplikasi email Anda dan mengirim pesan ke{" "}
          {CONTACT_EMAIL}.
        </p>
      )}
    </form>
  );
}
