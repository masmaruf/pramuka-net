# Pramuka.net

Sumber [www.pramuka.net](https://www.pramuka.net/), platform pembelajaran Pramuka yang diterbitkan ke proyek Cloudflare Pages `pramuka-net`.

## Menjalankan lokal

Gunakan Node.js seri 22 atau lebih baru yang didukung Wrangler.

```bash
npm ci
npm run db:local
```

`npm run dev` hanya menjalankan antarmuka Next.js. Untuk menguji login dan semua fitur akun pada runtime Cloudflare yang sama:

```bash
npm run build
npm start -- --port 8797
npm run account:invite -- --local pembina_uji
```
Buka URL lokal yang dicetak Wrangler. `npm start` menyajikan `out/` dengan tanggal kompatibilitas yang sama dengan Pages produksi; perintah ini tidak mengunggah data atau memicu deploy. Jalankan build lagi setelah mengubah kode.

## Sumber data

Materi bawaan tetap berasal dari [`src/lib/data.ts`](src/lib/data.ts). [`functions/`](functions/) menangani API dengan binding D1 `DB`: akun, sesi, progres, simpanan, suka, komentar, kontribusi, notifikasi, dan peringkat. Database lokal, preview, dan produksi terpisah. Jangan mengimpor database dari repo Worker yang lama atau mengunggah data demo `localStorage`. Pengguna lama perlu akun baru; browser akan menghapus kunci kredensial demo yang lama.

Pendaftaran memakai kode sekali pakai yang terikat ke username dan berlaku 24 jam. Jalankan `npm run account:invite -- --preview <username>` untuk preview, atau `npm run account:invite -- --production <username>` hanya untuk akun yang telah disetujui. Bagikan kode secara privat. Setelah daftar, pengguna harus menyimpan kode pemulihan; reset kata sandi membatalkan seluruh sesi lama. Tidak ada email pemulihan, akun admin bawaan, atau kata sandi di Git. Sesi memakai cookie `HttpOnly`, `Secure` pada HTTPS, dan kedaluwarsa setelah tujuh hari.

Pendaftaran dan profil menyediakan empat golongan peserta didik, serta Pembina, Pelatih, Anggota Dewasa, dan Umum. Pilihan kategori tidak mengubah hak akses. Filter materi dan misi khusus golongan tetap berdasarkan golongan peserta didik yang tercantum pada materi.

Setelah operator mendaftar, promosikan username yang sudah diverifikasi melalui akses DBA ke lingkungan **yang dimaksud**. Jangan menyalin akun dari preview ke produksi. Contoh untuk preview:

```bash
npx --yes wrangler@4.103.0 d1 execute DB --remote --env preview --command "UPDATE users SET role='moderator' WHERE username='pembina_uji'"
```

Artikel kontributor dipublikasikan setelah persetujuan moderator. Tautannya `/baca?artikel=<slug>`; slug materi bawaan `/artikel/<slug>` tidak berubah. Isi kontribusi berupa teks biasa. Sampul mendukung JPG, PNG, dan WebP hingga 512 KB. Kiriman belum terbit dan notifikasi hanya dapat dibaca oleh pihak yang berwenang.

## Masuk dan daftar dengan Google

Tombol Google hanya muncul pada origin yang sudah dikonfigurasi. Di [Google Auth Platform](https://console.cloud.google.com/auth/clients), buat klien OAuth tipe **Web application** yang terpisah untuk preview dan produksi. Daftarkan URL callback berikut pada klien masing-masing:

| Lingkungan | Redirect URI |
| --- | --- |
| Preview | `https://feat-google-oauth.pramuka-net.pages.dev/api/google/callback` |
| Produksi | `https://www.pramuka.net/api/google/callback` |

Di **Cloudflare Pages → Settings → Variables and Secrets**, set `GOOGLE_OAUTH_ORIGIN` ke origin tanpa garis miring akhir, `GOOGLE_CLIENT_ID` ke ID klien, dan `GOOGLE_CLIENT_SECRET` sebagai **Secret**. Gunakan kredensial yang sesuai untuk lingkungan tersebut. Jangan simpan secret di Git atau salin ke chat. Tambahkan akun penguji di Google saat aplikasi masih berstatus Testing.

Jalankan migrasi D1 `0005_google_oauth.sql` sebelum deploy. Untuk preview, deploy cabang `feat/google-oauth` dengan Wrangler. Setelah konfigurasi tersedia, uji persetujuan Google, pendaftaran dengan undangan, masuk ulang, penautan dari profil, pelepasan tautan, dan pembatalan dari halaman Google. URL tanpa `www` tetap mendukung login biasa; OAuth hanya menerima origin yang terdaftar.

Pendaftaran Google tetap memerlukan undangan dan menghasilkan kode pemulihan. Pengguna lama dapat menautkan Google dari profil dengan mengonfirmasi kata sandi Pramuka.net. Aplikasi menyimpan ID Google saja, bukan email atau token Google. Reset kata sandi membatalkan semua sesi dan melepaskan tautan Google; pengguna dapat menautkannya kembali dengan kata sandi baru.

## Persiapan rilis

Untuk preview, jalankan `npm run db:preview`, `npm run build`, lalu `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch feat/production-accounts`. Verifikasi binding preview, akun di browser kedua, penolakan lintas akun, pemulihan, moderasi, dan URL lama.

Di katalog, buka **Filter** dan gabungkan golongan, kategori, dan jenis konten. Periksa jumlah hasil, tautan dengan parameter filter, dan tombol Atur ulang. Thumbnail kartu materi memakai rasio 16:9, sedangkan thumbnail daftar ringkas di beranda memakai 4:3, termasuk saat gambar belum tersedia.

Sebelum rilis produksi, tetapkan operator moderasi, prosedur permintaan penghapusan data, dan verifikasi persetujuan wali sebelum mengeluarkan undangan untuk pengguna anak. Publik dapat membaca materi tanpa akun.

Setelah ada persetujuan rilis, jalankan migrasi **produksi** dari commit yang sudah diuji (`npx --yes wrangler@4.103.0 d1 migrations apply DB --remote`), lalu deploy artefaknya dengan `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch master --commit-hash <sha>`. Verifikasi API, cookie dan URL publik di `www.pramuka.net`. Jika rilis harus dibatalkan, kembalikan deployment Cloudflare sebelumnya; jangan hapus database atau memundurkan migrasi sambil pengguna masih dapat menulis.
