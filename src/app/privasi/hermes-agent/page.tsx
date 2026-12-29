import type { Metadata } from "next";

const title = "Kebijakan Privasi Hermes Agent";
const description = "Cara Hermes Agent memproses pesan, data layanan pelanggan, dan permintaan penghapusan data.";
const contact = "redaksi@pramuka.net";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privasi/hermes-agent" },
};

export default function HermesAgentPrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="mb-2 text-3xl font-bold">{title}</h1>
        <p className="text-sm text-muted-foreground">
          Terakhir diperbarui <time dateTime="2026-12-29">29 Desember 2026</time>.
        </p>
      </header>

      <div className="space-y-8 text-muted-foreground">
        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">Siapa yang mengelola data</h2>
          <p>
            Tim Distro Pramuka mengelola Hermes Agent untuk menangani percakapan dan aktivitas layanan pelanggan
            pada kanal bisnis yang terhubung, termasuk WhatsApp, Messenger, dan Instagram. Kebijakan ini
            menjelaskan pemrosesan data oleh Hermes Agent dan alat yang dipakai untuk menjalankan layanan tersebut.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">Data yang kami proses</h2>
          <ul className="ml-6 list-disc space-y-2">
            <li>Nama tampilan, nomor WhatsApp atau pengenal akun, serta profil yang disediakan oleh kanal terkait.</li>
            <li>Isi pesan, lampiran yang Anda kirim, dan informasi yang Anda berikan tentang permintaan Anda.</li>
            <li>Waktu, pengenal pesan dan percakapan, status pengiriman, serta catatan teknis untuk menelusuri kendala.</li>
            <li>Interaksi dengan halaman bisnis, seperti komentar dan balasan, jika kanal tersebut terhubung.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">Untuk apa data digunakan</h2>
          <p>
            Kami memproses data untuk menerima dan menjawab pesan, meneruskan permintaan kepada tim yang menangani,
            menindaklanjuti layanan yang Anda minta, serta menjaga keamanan dan keandalan integrasi. Jika pemrosesan
            memerlukan persetujuan, Anda dapat menariknya melalui kontak di bawah ini.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">Sistem yang menangani data</h2>
          <p>
            Meta mengirimkan event dari kanal bisnis yang terhubung. Chatwoot menangani kontak dan percakapan, dan
            n8n menjalankan alur otomatis untuk pesan yang diteruskan. Cloudflare meneruskan trafik ke layanan ini
            dan dapat mencatat metadata teknis permintaan. Tim yang menangani layanan menggunakan data sesuai
            tugasnya. Data juga dapat disampaikan jika diwajibkan oleh hukum.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">Penyimpanan data</h2>
          <p>
            Lama penyimpanan bergantung pada kebutuhan penanganan percakapan, pemeliharaan layanan, dan kewajiban
            hukum yang berlaku. Permintaan penghapusan dapat diajukan untuk data yang kami kelola. Penyimpanan data
            dalam layanan Meta juga mengikuti ketentuan dan pengaturan privasi Meta.
          </p>
        </section>

        <section id="hapus-data" className="scroll-mt-24">
          <h2 className="mb-3 text-xl font-bold text-foreground">Akses, koreksi, dan penghapusan data</h2>
          <p>
            Untuk meminta akses, koreksi, atau penghapusan data Hermes Agent, kirim email ke{" "}
            <a href={`mailto:${contact}?subject=Permintaan%20Data%20Hermes%20Agent`} className="text-primary underline">
              {contact}
            </a>
            . Sebutkan kanal yang Anda gunakan, nomor atau pengenal akun terkait, perkiraan tanggal percakapan, dan
            data yang ingin Anda akses, koreksi, atau hapus. Jangan kirim kata sandi, kode verifikasi, atau token akses.
          </p>
          <p className="mt-3">
            Kami dapat memeriksa kepemilikan akun sebelum memproses permintaan. Kami akan mengabarkan hasilnya,
            termasuk jika sebagian data masih harus disimpan karena kewajiban hukum. Alamat yang sama dapat
            digunakan untuk pertanyaan tentang kebijakan ini.
          </p>
        </section>
      </div>
    </article>
  );
}

