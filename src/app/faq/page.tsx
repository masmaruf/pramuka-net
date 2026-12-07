import type { Metadata } from "next";
import { socialImage } from "@/lib/social-image";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const url = "/faq";
const title = "Pertanyaan Umum";
const description = "Jawaban atas pertanyaan tentang akun, belajar, poin, badge, dan pengiriman artikel di Pramuka.net.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const groups: { title: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    title: "Akun",
    items: [
      {
        q: "Apakah Pramuka.net gratis?",
        a: "Ya. Membuat akun dan membaca seluruh materi di Pramuka.net gratis.",
      },
      {
        q: "Bagaimana cara mendaftar?",
        a: (
          <>
            Untuk sementara, pendaftaran mandiri hanya untuk usia 18 tahun ke atas
            hingga ada proses persetujuan orang tua atau wali. Jika memenuhi syarat, buka halaman{" "}
            <Link href="/register" className="text-primary hover:underline">
              Daftar
            </Link>{" "}
            dan buat akun tanpa kode undangan. Anda cukup menyatakan bahwa usia Anda
            18 tahun ke atas tanpa memberikan tanggal lahir. Gunakan nama pengguna dan
            kata sandi untuk masuk. Bila tombol Google tampil di halaman masuk, akun yang sudah ada dapat menautkannya dari halaman Profil; pendaftaran baru tetap lewat formulir.
            Ketentuan ini tidak mengubah akun yang sudah ada, dan materi publik tetap bisa dibaca tanpa akun.
          </>
        ),
      },
      {
        q: "Berapa lama saya tetap masuk (login)?",
        a: "Sesi masuk bertahan sampai maksimal tujuh hari. Setelah itu Anda perlu masuk kembali.",
      },
      {
        q: "Bagaimana jika saya lupa kata sandi?",
        a: (
          <>
            Gunakan kode pemulihan yang Anda simpan saat membuat akun untuk mengatur
            ulang kata sandi. Jika kode itu hilang, gunakan{" "}
            <Link href="/hubungi#bantuan-akun" className="text-primary hover:underline">Bantuan Akun</Link>.
          </>
        ),
      },
      {
        q: "Bisakah saya menghapus akun saya?",
        a: (
          <>
            Bisa. Anda berhak meminta penghapusan akun beserta data Anda, sesuai{" "}
            <Link href="/privasi" className="text-primary hover:underline">
              Kebijakan Privasi
            </Link>
            . Sampaikan permintaan melalui halaman{" "}
            <Link href="/hubungi#hapus-data" className="text-primary hover:underline">
              Penghapusan Akun atau Data
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    title: "Belajar, Poin, dan Badge",
    items: [
      {
        q: "Bagaimana cara menandai materi sudah selesai dibaca?",
        a: "Buka materi apa pun lalu tekan tombol \u201cTandai selesai dibaca\u201d. Progres Anda tersimpan di akun dan bisa dilihat di profil.",
      },
      {
        q: "Bagaimana poin dihitung?",
        a: "Setiap materi yang diselesaikan memberi 10 poin, dan setiap artikel yang diterima moderator memberi 50 poin. Menyelesaikan misi juga memberi poin tambahan. Peringkat di leaderboard diurutkan berdasarkan total poin.",
      },
      {
        q: "Apa itu misi?",
        a: "Misi adalah tantangan belajar, misalnya menyelesaikan materi golongan tertentu atau mengirim artikel pertama. Ada 7 misi dengan hadiah 10–50 poin, termasuk \u201cKontributor Pertama\u201d untuk artikel pertama yang diterima.",
      },
      {
        q: "Bagaimana cara mendapatkan badge?",
        a: (
          <>
            Badge didapat otomatis dari aktivitas Anda, misalnya{" "}
            <em>Pembaca Pertama</em> setelah menyelesaikan 1 materi,{" "}
            <em>Penjelajah Materi</em> setelah 5 materi,{" "}
            <em>Penulis Perdana</em> setelah artikel pertama terbit, dan{" "}
            <em>Api Semangat</em> setelah menulis 3 artikel dalam sebulan.
            Daftar lengkap 10 badge ada di halaman{" "}
            <Link href="/badge" className="text-primary hover:underline">
              Badge
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    title: "Kirim Artikel dan Moderasi",
    items: [
      {
        q: "Bagaimana cara mengirim artikel?",
        a: (
          <>
            Masuk ke akun Anda, lalu buka halaman{" "}
            <Link href="/kirim-artikel" className="text-primary hover:underline">
              Kirim Artikel
            </Link>{" "}
            dan isi judul, ringkasan, kategori, serta isi artikel. Baca dulu{" "}
            <Link href="/panduan" className="text-primary hover:underline">
              Panduan Kontribusi
            </Link>{" "}
            sebelum mengirim.
          </>
        ),
      },
      {
        q: "Berapa lama artikel saya ditinjau?",
        a: "Tidak ada tenggat peninjauan yang dijanjikan. Lihat status artikel Anda di halaman Profil.",
      },
      {
        q: "Apa syarat artikel bisa diterbitkan?",
        a: "Isi artikel minimal 50 kata, orisinal, akurat dan bisa diverifikasi, relevan dengan kepanduan, memakai bahasa Indonesia yang baik, dan tidak mengandung SARA, kekerasan, konten dewasa, atau promosi komersial.",
      },
      {
        q: "Berapa banyak artikel yang boleh saya kirim?",
        a: "Maksimal 3 artikel baru dalam 7 hari untuk setiap akun.",
      },
      {
        q: "Artikel saya ditolak. Apakah bisa dikirim ulang?",
        a: (
          <>
            Bisa. Sunting artikel yang ditolak dari halaman Profil dan kirim ulang untuk
            ditinjau. Untuk meminta penjelasan atau peninjauan ulang keputusan, gunakan{" "}
            <Link href="/hubungi#keberatan-moderasi" className="text-primary hover:underline">Keberatan Moderasi</Link>.
          </>
        ),
      },
      {
        q: "Apakah artikel saya bisa dihapus setelah terbit?",
        a: (
          <>
            Untuk meminta penarikan atau koreksi artikel yang sudah terbit, gunakan{" "}
            <Link href="/hubungi#lapor-konten" className="text-primary hover:underline">Laporan atau Koreksi Konten</Link>.
          </>
        ),
      },
    ],
  },
  {
    title: "Tentang Platform",
    items: [
      {
        q: "Apa itu Pramuka.net?",
        a: "Pramuka.net adalah platform komunitas pembelajaran Pramuka Indonesia: jalur belajar per golongan, materi dan bacaan, misi, badge, dan ruang berbagi artikel antarsesama anggota Pramuka.",
      },
      {
        q: "Apakah saya harus menjadi anggota Pramuka untuk memakai Pramuka.net?",
        a: "Tidak. Siapa pun boleh membaca materi publik tanpa akun. Jika berusia 18 tahun ke atas, Anda dapat mendaftar tanpa harus menjadi anggota Pramuka.",
      },
      {
        q: "Di mana saya bisa melaporkan masalah atau memberi masukan?",
        a: (
          <>
            Melalui halaman{" "}
            <Link href="/hubungi" className="text-primary hover:underline">
              Hubungi Kami
            </Link>{" "}
            atau email ke redaksi@pramuka.net.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <HelpCircle className="mb-4 h-10 w-10 text-primary" />
        <h1 className="text-3xl font-bold">Pertanyaan Umum</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Jawaban atas pertanyaan yang sering ditanyakan tentang Pramuka.net
        </p>
      </div>

      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-5 text-2xl font-bold">{group.title}</h2>
            <div className="space-y-4">
              {group.items.map((item) => (
                <Card key={item.q}>
                  <CardContent className="p-5">
                    <h3 className="font-semibold">{item.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        Tidak menemukan jawaban?{" "}
        <Link href="/hubungi" className="text-primary hover:underline">
          Hubungi kami
        </Link>{" "}
        — kami senang membantu.
      </p>
    </div>
  );
}
