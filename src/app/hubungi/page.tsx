import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";
import { Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

const url = "/hubungi";
const title = "Hubungi Kami";
const description = "Hubungi redaksi Pramuka.net untuk bantuan akun, laporan atau koreksi konten, dan permintaan penghapusan data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const contactEmail = "redaksi@pramuka.net";
const topics = [
  {
    id: "bantuan-akun",
    subject: "Bantuan Akun",
    instructions: "Sertakan nama pengguna dan jelaskan kendala masuk atau pemulihan akun.",
  },
  {
    id: "lapor-konten",
    subject: "Laporan atau Koreksi Konten",
    instructions: "Sertakan tautan halaman, bagian yang dilaporkan, serta alasan atau sumber koreksi.",
  },
  {
    id: "hapus-data",
    subject: "Penghapusan Akun atau Data",
    instructions: "Sertakan nama pengguna dan jelaskan apakah Anda ingin menghapus akun, data tertentu, atau konten yang perlu ditarik.",
  },
  {
    id: "keberatan-moderasi",
    subject: "Keberatan Moderasi",
    instructions: "Sertakan nama pengguna, judul atau tautan artikel, keputusan yang dipersoalkan, dan alasan peninjauan ulang.",
  },
];

export default function HubungiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">Hubungi Kami</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Pilih topik untuk membuka draf email, atau tulis langsung ke{" "}
          <a href={`mailto:${contactEmail}`} className="text-primary underline">{contactEmail}</a>.
          Jangan sertakan kata sandi, kode pemulihan, atau dokumen identitas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <section aria-label="Topik bantuan" className="space-y-4 lg:col-span-2">
          {topics.map(({ id, subject, instructions }) => (
            <Card key={id} id={id} className="scroll-mt-24">
              <CardContent className="flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Mail aria-hidden="true" className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold">
                    <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`} className="inline-flex min-h-11 items-center text-primary underline">
                      {subject}
                    </a>
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{instructions}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Contact Form */}
        <Card className="lg:col-span-3">
          <CardContent className="p-6">
            <h2 className="mb-4 text-xl font-bold">Kirim Pesan</h2>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
