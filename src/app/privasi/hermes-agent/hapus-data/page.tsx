import type { Metadata } from "next";
import Link from "next/link";

const title = "Penghapusan Data Pengguna Hermes Agent";
const description = "Petunjuk untuk meminta penghapusan data pengguna yang dikelola oleh Hermes Agent.";
const contact = "redaksi@pramuka.net";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privasi/hermes-agent/hapus-data" },
};

export default function HermesAgentDataDeletionPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header>
        <h1 className="mb-2 text-3xl font-bold">{title}</h1>
        <p className="text-muted-foreground">
          Anda dapat meminta tim Distro Pramuka menghapus data pribadi yang dikelola melalui Hermes Agent.
        </p>
      </header>

      <section className="space-y-3 text-muted-foreground">
        <h2 className="text-xl font-bold text-foreground">Cara mengajukan permintaan</h2>
        <ol className="ml-6 list-decimal space-y-2">
          <li>
            Kirim email ke{" "}
            <a href={`mailto:${contact}?subject=Penghapusan%20Data%20Hermes%20Agent`} className="text-primary underline">
              {contact}
            </a>
            {" "}dengan subjek <strong>Penghapusan Data Hermes Agent</strong>.
          </li>
          <li>
            Sertakan kanal yang Anda gunakan, nomor WhatsApp atau pengenal akun terkait, perkiraan tanggal
            percakapan, dan data yang ingin dihapus. Hindari menyertakan kata sandi, kode verifikasi, atau token akses.
          </li>
          <li>
            Kami dapat meminta konfirmasi kepemilikan akun. Setelah meninjau permintaan, kami akan mengabarkan
            hasilnya melalui email, termasuk jika sebagian data harus disimpan untuk memenuhi kewajiban hukum.
          </li>
        </ol>
        <p>
          Permintaan ini mencakup data dalam sistem yang kami kelola. Untuk data dalam akun WhatsApp, Facebook,
          atau Instagram Anda, gunakan pengaturan privasi dan penghapusan data di layanan Meta terkait.
        </p>
      </section>

      <section lang="en" className="space-y-3 text-muted-foreground">
        <h2 className="text-xl font-bold text-foreground">User data deletion instructions</h2>
        <p>
          To request deletion of your personal data from Hermes Agent, email{" "}
          <a href={`mailto:${contact}?subject=Hermes%20Agent%20Data%20Deletion`} className="text-primary underline">
            {contact}
          </a>
          {" "}with the subject <strong>Hermes Agent Data Deletion</strong>.
        </p>
        <p>
          Include the messaging channel, the relevant WhatsApp number or account identifier, the approximate date
          of the interaction, and the data you want deleted. Keep passwords, verification codes, and access tokens
          private. We may verify your ownership of the account and will email you with the outcome. Legal obligations
          may require us to retain some data.
        </p>
      </section>

      <Link href="/privasi/hermes-agent" className="inline-block text-primary underline">
        Kebijakan Privasi Hermes Agent
      </Link>
    </article>
  );
}

