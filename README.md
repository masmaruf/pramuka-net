# Pramuka.net

Sumber [www.pramuka.net](https://www.pramuka.net/), platform pembelajaran dan komunitas Pramuka yang diterbitkan ke proyek Cloudflare Pages `pramuka-net`.

Untuk pengembangan berikutnya, lihat [audit kesiapan dan roadmap Pramuka.net](docs/audit-dan-roadmap.md): peta konten, onboarding, Google Search, media sosial, dan persiapan trafik.

## Tumpukan dan alat

- **Antarmuka:** Next.js static export, React, TypeScript, Tailwind CSS, shadcn/ui dan Base UI. Hasil build disimpan di `out/`.
- **Server:** Cloudflare Pages Functions dan D1; Wrangler menjalankan migrasi, preview, dan deploy.
- **Repo:** `master` menjadi sumber produksi. GitHub Actions menjalankan `npm ci` dan `npm run check` pada PR dan push ke `master`. `check` membangun situs dan memeriksa tautan kanonis Bacaan, sitemap gambar, serta pengalihan di artefak. CI tidak membutuhkan kredensial Cloudflare dan tidak menerbitkan situs. Dependabot mengusulkan pembaruan npm dan Actions bulanan melalui PR.
- **Editor:** Ekstensi ESLint dan Tailwind CSS IntelliSense direkomendasikan di [`.vscode/extensions.json`](.vscode/extensions.json), tetapi tidak wajib.

## Menjalankan lokal

Gunakan Node.js 22 seperti pada `.nvmrc` dan CI.

```bash
npm ci
npm run db:local
```

`npm run dev` hanya menjalankan antarmuka Next.js. Untuk menguji login dan semua fitur akun pada runtime Cloudflare yang sama:

```bash
npm run build
npm start -- --port 8797
```
Buka URL lokal yang dicetak Wrangler. `npm start` menyajikan `out/` dengan tanggal kompatibilitas yang sama dengan Pages produksi; perintah ini tidak mengunggah data atau memicu deploy. Jalankan build lagi setelah mengubah kode.

## Sumber data

Materi bawaan tetap berasal dari [`src/lib/data.ts`](src/lib/data.ts). [`functions/`](functions/) menangani API dengan binding D1 `DB`: akun, sesi, progres, simpanan, suka, komentar, kontribusi, notifikasi, dan peringkat. Database lokal, preview, dan produksi terpisah. Jangan mengimpor database dari repo Worker yang lama atau mengunggah data demo `localStorage`. Pengguna lama perlu akun baru; browser akan menghapus kunci kredensial demo yang lama.

Pendaftaran terbuka dengan username dan kata sandi, tanpa kode undangan atau kolom email. Setelah daftar, pengguna harus menyimpan kode pemulihan; reset kata sandi membatalkan seluruh sesi lama. Tidak ada email pemulihan, akun admin bawaan, atau kata sandi di Git. Sesi memakai cookie `HttpOnly`, `Secure` pada HTTPS, dan kedaluwarsa setelah tujuh hari.

## Masuk dengan Google

Tombol "Lanjutkan dengan Google" ada di halaman `/login` dan `/register`. Alurnya memakai OAuth 2.0 (Authorization Code, scope `openid email profile`); endpointnya `GET /api/auth/google` (mulai) dan `GET /api/auth/google/callback`. Akun Google baru dibuat otomatis dengan username dari alamat email dan golongan kosong (dilengkapi di profil); akun yang sudah tertaut langsung masuk. Kredensial dibaca dari env `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` — tanpa keduanya tombol tetap tampil tetapi endpoint menjawab 503 dan alur username + kata sandi tetap tersedia.

Buat kredensialnya di [Google Cloud Console](https://console.cloud.google.com/apis/credentials):

1. Buat/pilih proyek, lalu **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
2. Application type: **Web application**. Isi **Authorized redirect URIs** dengan persis:
   - `https://www.pramuka.net/api/auth/google/callback` (produksi)
   - `http://127.0.0.1:8788/api/auth/google/callback` (dev lokal, bila diuji dari mesin ini)
3. Salin Client ID dan Client Secret, lalu:
   - Lokal: salin `.dev.vars.example` ke `.dev.vars` dan isi keduanya (file ini tidak di-commit).
   - Produksi: setel sebagai secret/variabel Pages `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` di dashboard Cloudflare (Pages → pramuka-net → Settings → Environment variables), lalu deploy ulang.
4. Terapkan migrasi `0007_google_signin.sql` ke D1 lingkungan yang dimaksud sebelum deploy (`npm run db:local` untuk lokal; `npx --yes wrangler@4.103.0 d1 migrations apply DB --remote` untuk produksi).

Pendaftaran dan profil menyediakan empat golongan peserta didik, serta Pembina, Pelatih, Anggota Dewasa, dan Umum. Pilihan kategori tidak mengubah hak akses. Filter materi dan misi khusus golongan tetap berdasarkan golongan peserta didik yang tercantum pada materi.

Setelah operator mendaftar, promosikan username yang sudah diverifikasi melalui akses DBA ke lingkungan **yang dimaksud**. Jangan menyalin akun dari preview ke produksi. Contoh untuk preview:

```bash
npx --yes wrangler@4.103.0 d1 execute DB --remote --env preview --command "UPDATE users SET role='moderator' WHERE username='pembina_uji'"
```

Artikel kontributor dipublikasikan setelah persetujuan moderator. Tautannya `/baca?artikel=<slug>`; slug materi bawaan `/artikel/<slug>` tidak berubah. Isi kontribusi berupa teks biasa. Sampul mendukung JPG, PNG, dan WebP hingga 512 KB. Kiriman belum terbit dan notifikasi hanya dapat dibaca oleh pihak yang berwenang.

Kanal publik `/bacaan` memisahkan Berita, Artikel, dan Bacaan Ringan dari katalog pembelajaran `/artikel`. Tulisan editorial memakai permalink `/bacaan/<permalinkSlug>`, misalnya `/bacaan/peran-anggota-regu`. Nilai `slug` lama tetap menjadi kunci aktivitas, simpanan, dan komentar. Cloudflare Pages mengalihkan URL editorial `/artikel/<slug>` dan kanal `/berita` melalui `public/_redirects`; cantumkan hanya URL kanonis di sitemap. Filter jenis dan topik bisa dibagikan seperti `/bacaan?jenis=berita&kategori=umum`. Kiriman nonmateri yang disetujui dapat tampil di kanal dan beranda menurut tanggal terbit.

Pencarian Bacaan mencocokkan judul, ringkasan, topik, dan tag; parameter `q` bisa digabung dengan filter, misalnya `/bacaan?jenis=artikel&q=regu`. [RSS Bacaan](https://www.pramuka.net/rss.xml) memuat hingga 20 tulisan terbaru dari redaksi dan kiriman nonmateri yang sudah dipublikasikan. Feed tidak membutuhkan akun dan mengikuti status moderasi.

Naskah bawaan ditulis dengan HTML semantik di repo, bukan dengan HTML kiriman pengguna. Gunakan `<h2 id="nama-bagian">Judul polos</h2>` agar bagian muncul di daftar isi. Gunakan `figure` dengan teks alternatif, ukuran intrinsik, dan keterangan untuk gambar tambahan. Sampul editorial berukuran 1200 × 630 piksel; regenerasi ilustrasi JPG dengan `node scripts/generate-bacaan-covers.mjs` setelah `npm ci`. Isi `thumbnailAlt` dan perbarui URL gambar di `public/sitemap.xml` saat mengganti sampul.

## Persiapan rilis

Untuk preview, jalankan `npm run db:preview`, `npm run build`, lalu `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch feat/production-accounts`. Verifikasi binding preview, akun di browser kedua, penolakan lintas akun, pemulihan, moderasi, dan URL lama.

Untuk perubahan kanal Bacaan, pastikan migrasi `0006_bacaan.sql` sudah diterapkan sebelum deploy. Uji tab jenis, filter topik, pengalihan `/berita`, serta kiriman baru dari formulir hingga tampil setelah moderasi. Di katalog Materi, uji gabungan filter golongan dan kategori serta tombol Atur ulang. Sampul Bacaan memakai rasio 1200:630, kartu Materi 16:9, dan thumbnail daftar ringkas di beranda 4:3.

Sebelum rilis produksi, tetapkan operator moderasi, prosedur permintaan penghapusan data, dan verifikasi persetujuan wali untuk pengguna anak. Publik dapat membaca materi tanpa akun.

Setelah ada persetujuan rilis, jalankan migrasi **produksi** dari commit yang sudah diuji (`npx --yes wrangler@4.103.0 d1 migrations apply DB --remote`), lalu deploy artefaknya dengan `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch master --commit-hash <sha>`. Verifikasi API, cookie dan URL publik di `www.pramuka.net`. Jika rilis harus dibatalkan, kembalikan deployment Cloudflare sebelumnya; jangan hapus database atau memundurkan migrasi sambil pengguna masih dapat menulis.
