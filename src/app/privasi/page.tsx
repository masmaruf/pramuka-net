import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
};

export default function PrivasiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-3xl font-bold">Kebijakan Privasi</h1>
      <p className="mb-10 text-sm text-muted-foreground">
        Berlaku untuk akun yang disimpan di server Pramuka.net.
      </p>

      <div className="space-y-8 text-muted-foreground">
        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            1. Informasi yang Kami Kumpulkan
          </h2>
          <p className="mb-2">
            Kami mengumpulkan informasi yang Anda berikan secara langsung saat:
          </p>
          <ul className="ml-6 list-disc space-y-2">
            <li>Mendaftar akun (nama tampilan, nama pengguna, golongan atau kategori, serta kata sandi dan gudep jika digunakan).</li>
            <li>Mengirim artikel (konten, kategori, dan tag).</li>
            <li>Menggunakan fitur belajar dan interaksi (progres, artikel tersimpan, suka, komentar, dan notifikasi).</li>
            <li>Jika Anda memilih Google untuk masuk atau mendaftar, kami menyimpan pengenal akun Google untuk menghubungkan akun. Kami tidak menyimpan alamat email, kata sandi, atau token Google.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            2. Penggunaan Informasi
          </h2>
          <p>Informasi yang dikumpulkan digunakan untuk:</p>
          <ul className="ml-6 mt-2 list-disc space-y-2">
            <li>Mengelola akun dan autentikasi pengguna</li>
            <li>Menampilkan profil dan artikel yang diterbitkan</li>
            <li>Mengirim notifikasi terkait status artikel dan badge</li>
            <li>Meningkatkan kualitas layanan platform</li>
            <li>Mencegah penyalahgunaan dan menjaga keamanan</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            3. Penyimpanan Data
          </h2>
          <p>
            Data akun dan aktivitas disimpan di Cloudflare D1. Kata sandi dan kode pemulihan disimpan dalam bentuk hash, bukan teks asli. Progres, artikel tersimpan, dan notifikasi hanya tersedia untuk akun yang bersangkutan. Data demo yang dahulu tersimpan di browser tidak diimpor.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            4. Berbagi Data
          </h2>
          <p>Kami tidak menjual data pribadi Anda. Informasi hanya dibagikan:</p>
          <ul className="ml-6 mt-2 list-disc space-y-2">
            <li>Nama tampilan penulis dicantumkan pada artikel terbit; nama pengguna ditampilkan pada komentar dan papan peringkat bersama poin dan jumlah kontribusi.</li>
            <li>Jika diwajibkan oleh hukum yang berlaku</li>
            <li>Dengan Cloudflare sebagai penyedia hosting dan penyimpanan.</li>
            <li>Dengan Google saat Anda menggunakan opsi masuk dengan Google.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            5. Cookie
          </h2>
          <p>
            Cookie sesi menjaga akun tetap masuk sampai maksimal tujuh hari dan tidak dapat dibaca oleh skrip halaman. Pilihan tema tetap disimpan di perangkat.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            6. Hak Pengguna
          </h2>
          <p>Anda berhak untuk:</p>
          <ul className="ml-6 mt-2 list-disc space-y-2">
            <li>Mengakses data pribadi yang kami simpan</li>
            <li>Memperbarui atau mengoreksi informasi Anda</li>
            <li>Meminta penghapusan akun dan data Anda</li>
            <li>Menarik persetujuan penggunaan data kapan saja</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            7. Keamanan
          </h2>
          <p>
            Kami menerapkan langkah keamanan teknis dan organisasi untuk
            melindungi data Anda, termasuk enkripsi data, akses terbatas, dan
            monitoring keamanan. Namun, tidak ada sistem yang 100% aman dan kami
            tidak dapat menjamin keamanan absolut.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-foreground">
            8. Kontak
          </h2>
          <p>
            Untuk pertanyaan tentang kebijakan privasi ini, hubungi kami di{" "}
            <a href="/hubungi" className="text-primary hover:underline">
              halaman kontak
            </a>{" "}
            atau email ke redaksi@pramuka.net.
          </p>
        </section>
      </div>
    </div>
  );
}
