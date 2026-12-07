# Pramuka.net

Sumber [www.pramuka.net](https://www.pramuka.net/), platform pembelajaran dan komunitas Pramuka yang diterbitkan ke proyek Cloudflare Pages `pramuka-net`.

Untuk pengembangan berikutnya, lihat [audit kesiapan dan roadmap Pramuka.net](docs/audit-dan-roadmap.md): peta konten, onboarding, Google Search, media sosial, dan persiapan trafik.

## Tumpukan dan alat

- **Antarmuka:** Next.js static export, React, TypeScript, Tailwind CSS, shadcn/ui dan Base UI. Hasil build disimpan di `out/`.
- **Server:** Cloudflare Pages Functions dan D1; Wrangler menjalankan migrasi, preview, dan deploy.
- **Repo:** `master` menjadi sumber produksi. GitHub Actions menjalankan `npm ci` dan `npm run check` pada PR dan push ke `master`. `check` membangun situs dan memeriksa artefak, pengalihan, serta metadata SEO. CI tidak membutuhkan kredensial Cloudflare dan tidak menerbitkan situs. Dependabot mengusulkan pembaruan npm dan Actions bulanan melalui PR.
- **Editor:** Ekstensi ESLint dan Tailwind CSS IntelliSense direkomendasikan di [`.vscode/extensions.json`](.vscode/extensions.json), tetapi tidak wajib.

## Menjalankan lokal

Gunakan Node.js 22 seperti pada `.nvmrc` dan CI.

```bash
npm ci
npm run db:local
```

Jika D1 baru belum memiliki penulis untuk migrasi historis `0013`, siapkan dahulu akun arsip sintetis **hanya untuk lokal/preview**. Jalankan perintah berikut terhadap D1 lokal atau tambahkan `--remote --env preview` untuk preview:

```bash
npx --yes wrangler@4.103.0 d1 execute DB --local --command "INSERT INTO users (id, username, name, role, password_salt, password_hash, recovery_code_hash, created_at) SELECT '25bd39ec-4fde-4db9-9e0b-0232f797223c', 'arsip_preview', 'Penulis Arsip (Preview)', 'contributor', lower(hex(randomblob(32))), lower(hex(randomblob(32))), lower(hex(randomblob(32))), '2026-12-02T00:00:00.000Z' WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = '25bd39ec-4fde-4db9-9e0b-0232f797223c')"
```

Jalankan ulang migrasi, lalu ubah `status` akun sintetis menjadi `nonaktif`. Untuk menyediakan sembilan artikel redaksi, jalankan `node scripts/import-bacaan-redaksi.mjs` dan jalankan SQL yang dihasilkan dengan `wrangler d1 execute DB --local --file scripts/import-bacaan-redaksi.sql` (atau `--remote --env preview` untuk preview). Jangan jalankan *seed* ini terhadap produksi yang sudah mempunyai artikelnya.

`npm run dev` hanya menjalankan antarmuka Next.js. Untuk menguji login dan semua fitur akun pada runtime Cloudflare yang sama:

```bash
npm run build
npm start -- --port 8797
```
Buka URL lokal yang dicetak Wrangler. `npm start` menyajikan `out/` dengan tanggal kompatibilitas yang sama dengan Pages produksi; perintah ini tidak mengunggah data atau memicu deploy. Jalankan build lagi setelah mengubah kode.

## Sumber data

Materi bawaan tetap berasal dari [`src/lib/data.ts`](src/lib/data.ts). [`functions/`](functions/) menangani API dengan binding D1 `DB`: akun, sesi, progres, simpanan, suka, komentar, kontribusi, notifikasi, dan peringkat. Database lokal, preview, dan produksi terpisah. Jangan mengimpor database dari repo Worker yang lama atau mengunggah data demo `localStorage`. Pengguna lama perlu akun baru; browser akan menghapus kunci kredensial demo yang lama.

Pendaftaran baru memakai username dan kata sandi, tanpa undangan atau email. Pendaftar harus menyatakan usia minimal 18 tahun; tanggal lahir tidak dikumpulkan. Siaga dan Penggalang tidak tersedia pada pendaftaran baru. Akun yang sudah ada tidak diubah. Kategori profil tetap tidak mengubah hak akses. Setelah daftar, simpan kode pemulihan; reset kata sandi membatalkan seluruh sesi lama. Sesi memakai cookie `HttpOnly`, `Secure` pada HTTPS, dan kedaluwarsa setelah tujuh hari.

**Google sign-in** hanya masuk ke akun yang sudah ditautkan dan hanya aktif bila `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` terpasang di Cloudflare Pages. Pendaftaran baru tetap lewat formulir (konfirmasi 18+). Setelah masuk dengan kata sandi, pengguna menautkan Google dari Profil (`GET /api/auth/google?mode=link`) dan dapat melepasnya (`POST /api/auth/google/unlink`); hanya `sub` Google yang disimpan di `users.google_sub`. `GET /api/auth/google/status` melaporkan `available` dan `linked`, dan tombolnya hanya tampil bila `available`. Tanpa secret, awal dan callback menjawab `503`. Tambahkan `https://www.pramuka.net/api/auth/google/callback` sebagai Authorized redirect URI di Google Cloud (OAuth client tipe Web) dan `http://localhost:8788/api/auth/google/callback` untuk uji lokal.

Setelah operator mendaftar, promosikan username yang sudah diverifikasi melalui akses DBA ke lingkungan **yang dimaksud**. Jangan menyalin akun dari preview ke produksi. Contoh untuk preview:

```bash
npx --yes wrangler@4.103.0 d1 execute DB --remote --env preview --command "UPDATE users SET role='moderator' WHERE username='pembina_uji'"
```

Artikel kontributor berupa teks biasa dan baru dapat dibaca publik setelah persetujuan moderator. Untuk menerbitkan, moderator mengonfirmasi pemeriksaan sumber, izin media, dan data pribadi anak. Jika menolak atau menarik artikel, moderator wajib memberi alasan; alasan terkirim ke notifikasi penulis dan tidak masuk API publik. Penulis dapat menggunakan jalur [keberatan](https://www.pramuka.net/hubungi#keberatan-moderasi). Sampul mendukung JPG, PNG, dan WebP hingga 512 KB.

D1 menjadi sumber publikasi untuk `/bacaan`, `/bacaan/<slug>`, `/rss.xml`, dan entri dinamis `/sitemap.xml`. Pages Functions menyajikan naskah dan metadata di HTML awal. Slug internal tetap menjadi kunci aktivitas. URL lama menuju canonical saat naskah terbit; artikel yang ditarik memberi `404` dan keluar dari daftar, RSS, serta sitemap tanpa build ulang. Slug Materi statis `/artikel/<slug>` tidak berubah. Kiriman jenis Materi tanpa permalink tetap memakai `/baca?artikel=<slug>`.

Pencarian Bacaan mencocokkan judul, ringkasan, topik, dan tag; filter dapat dibagikan seperti `/bacaan?jenis=artikel&q=regu`. RSS memuat maksimal 20 tulisan nonmateri terbaru. Naskah HTML editorial milik `redaksi` disanitasi. Gunakan `<h2 id="nama-bagian">Judul polos</h2>` agar bagian masuk daftar isi dan `figure` dengan teks alternatif untuk ilustrasi tambahan. Sitemap menggunakan sampul D1 saat tersedia; `public/sitemap.xml` hanya memuat URL tetap.

## Persiapan rilis

1. Terapkan migrasi D1 preview: `npm run db:preview`. Jalankan `npm run check`, lalu `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch p0-readiness`.
2. Di preview, uji daftar 18+, masuk, pemulihan, dan keluar. Gunakan akun sintetis yang berbeda untuk penulis dan moderator. Uji draf, persetujuan, penarikan artikel bersampul, pemeliharaan slug saat edit, notifikasi penulis, dan bahwa URL serta sampul publik, RSS dan sitemap mengikuti keputusan.
3. Periksa versi seluler, pengalihan `/berita` dan URL lama, metadata halaman informasi, serta status respons sebelum dan sesudah publikasi. Promosi pendaftaran berskala besar tetap menunggu penetapan operator moderasi dan penghapusan data.

Setelah ada persetujuan rilis, jalankan migrasi **produksi** dari commit yang sudah diuji (`npx --yes wrangler@4.103.0 d1 migrations apply DB --remote`), lalu deploy artefaknya dengan `npx --yes wrangler@4.103.0 pages deploy out --project-name pramuka-net --branch master --commit-hash <sha>`. Verifikasi API, cookie dan URL publik di `www.pramuka.net`. Jika rilis harus dibatalkan, kembalikan deployment Cloudflare sebelumnya; jangan hapus database atau memundurkan migrasi sambil pengguna masih dapat menulis.
