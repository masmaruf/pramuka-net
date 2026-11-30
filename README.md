# Pramuka.net

Sumber [www.pramuka.net](https://www.pramuka.net/), platform pembelajaran Pramuka yang diterbitkan ke proyek Cloudflare Pages `pramuka-net`.

## Menjalankan lokal

Gunakan Node.js seri 22 atau lebih baru yang didukung Wrangler.

```bash
npm ci
npm run dev
```

Untuk memeriksa hasil ekspor statis seperti yang dilayani Cloudflare Pages:

```bash
npm run build
npm start
```

Buka URL lokal yang dicetak Wrangler. `npm start` menyajikan `out/` dengan tanggal kompatibilitas yang sama dengan Pages produksi; perintah ini tidak mengunggah data atau memicu deploy. Jalankan build lagi setelah mengubah kode.

## Sumber data

Materi publik berasal dari [`src/lib/data.ts`](src/lib/data.ts) dan disertakan saat build. Proyek Pages ini tidak memakai D1. Akun demo, progres, komentar, dan artikel yang dibuat lewat antarmuka tersimpan di `localStorage` browser; data tersebut tidak ikut diunggah dengan Wrangler atau dibagikan ke perangkat lain.

Untuk menyamakan checkout dengan situs aktif, cocokkan commit sumber di `wrangler pages deployment list --project-name pramuka-net --environment production` dengan commit di GitHub. Jangan mengimpor data D1 dari proyek lain ke checkout ini.

## Persiapan rilis

Saat menguji tampilan, cek beranda dan katalog pada layar sempit. Pastikan menu seluler menahan fokus serta bisa ditutup dengan Escape, tombol tutup, atau ketukan di luar panel. Uji pilihan tema terang/gelap/sistem dan filter materi melalui keyboard; setelah masuk dengan akun demo lokal, cek juga menu akun dan panel notifikasi.

Di katalog, buka **Filter** dan gabungkan golongan, kategori, dan jenis konten. Periksa jumlah hasil, tautan dengan parameter filter, dan tombol Atur ulang. Thumbnail kartu materi memakai rasio 16:9, sedangkan thumbnail daftar ringkas di beranda memakai 4:3, termasuk saat gambar belum tersedia.

Uji beranda, tautan program, enam URL artikel dari [`public/sitemap.xml`](public/sitemap.xml), dan aset gambar di hasil `npm start`. Gunakan cabang nonproduksi untuk preview Pages; jangan jalankan `pages:deploy` sebagai perintah preview. Sebelum menyebut fitur akun atau progres sebagai layanan produksi, gunakan autentikasi dan penyimpanan di server, bukan data demo di browser.
