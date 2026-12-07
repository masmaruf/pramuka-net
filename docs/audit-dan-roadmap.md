# Audit awal dan roadmap Pramuka.net

**Keputusan awal:** pertahankan Materi, Bacaan, dan Event sebagai tiga pintu masuk yang berbeda. Pengunjung boleh membaca tanpa akun. Lakukan promosi konten secara bertahap; jangan membuat kampanye pendaftaran besar sebelum alur akun, pelindungan pengguna anak, dan penarikan publikasi lolos uji.

**Baseline:** [master `55dc8d5`](https://github.com/masmaruf/pramuka-net/commit/55dc8d54e97ef1c6c8d9dcdc722e00b5000f13ff), cocok dengan deployment Cloudflare Pages yang diaudit. Bukti di bawah berasal dari HTML dan API publik, pembacaan kode, serta pemeriksaan anonim di Chromium seluler. Audit ini tidak membuat akun, mengubah D1, mengirim pesan, atau menguji beban produksi. Keterindeksan Google, trafik aktual, pratinjau di aplikasi sosial, dan kapasitas puncak belum terverifikasi.

## 1. Peta website dan konten

| Kanal | Fungsi dan kondisi sekarang | Arah pengembangan |
| --- | --- | --- |
| [Beranda](https://www.pramuka.net/), [Materi](https://www.pramuka.net/artikel), [Program](https://www.pramuka.net/program/sku) | Belajar publik tanpa akun. Enam materi bawaan dan empat halaman program: SKU, SKK, Kursus Pembina, Jambore & Kemah. SKU sudah punya pengantar dan tautan materi; daftar yang ditampilkan masih campuran, bukan jalur yang dikurasi per golongan. | Susun jalur Siaga, Penggalang, Penegak, dan Pandega. Tambahkan jalur praktis untuk pembina dan pelatih. Setiap unit punya hasil belajar, latihan, sumber, dan langkah berikutnya. |
| [Bacaan](https://www.pramuka.net/bacaan) | Artikel, berita, dan bacaan ringan dengan pencarian, filter jenis/topik, permalink `/bacaan/<slug>`, serta [RSS](https://www.pramuka.net/rss.xml). Sudah ada kelompok topik SKU/TKU, kode kehormatan, Penggalang, Saka, dan kepanduan dunia. | Jadikan bacaan pendukung untuk kebutuhan yang tidak cukup dijawab Materi. Hubungkan seri seperti Saka lewat tautan nyata. Pisahkan karya yang menjawab pertanyaan belajar dari liputan bertanggal. |
| [Berita](https://www.pramuka.net/bacaan?jenis=berita) | Jenis konten di Bacaan, bukan kanal terpisah. `/berita` mengarah permanen ke tab ini. API mencatat satu publikasi bertipe berita. | Terbitkan liputan yang memiliki waktu, lokasi, penyelenggara, dan sumber. Jangan menambah volume dengan pengumuman kedaluwarsa atau cerita fiksi yang diberi label berita. |
| [Event](https://www.pramuka.net/event) | Agenda publik dengan alur kirim dan moderasi. Halaman dan API tidak menampilkan event terbit pada saat audit. | Mulai dari beberapa agenda mitra yang terverifikasi. Cantumkan waktu/zona waktu, lokasi, penyelenggara, syarat, tautan resmi, dan status perubahan/pembatalan. Pisahkan agenda dari laporan sesudah acara. |
| [FAQ](https://www.pramuka.net/faq), [Panduan](https://www.pramuka.net/panduan), [Hubungi](https://www.pramuka.net/hubungi), [Tentang](https://www.pramuka.net/tentang), [Kebijakan](https://www.pramuka.net/kebijakan), [Privasi](https://www.pramuka.net/privasi), [Syarat](https://www.pramuka.net/syarat) | Informasi layanan, kontribusi, dan bantuan sudah punya halaman. Beberapa teks dan canonical belum sesuai kondisi sebenarnya. | Tetapkan pemilik isi. Samakan jawaban layanan dengan UI/API, dan jadikan bantuan mudah dijangkau dari daftar, pemulihan, dan halaman artikel. |
| [Daftar](https://www.pramuka.net/register), [Masuk](https://www.pramuka.net/login), profil, badge, peringkat, kontribusi | Akun menambah simpanan, progres, komentar, misi, badge, dan fasilitas kontribusi. Formulir baru menggunakan username dan kata sandi, tanpa undangan; ada tombol Google, tetapi belum berfungsi di produksi. | Tawarkan akun setelah pembaca melihat manfaatnya. Buat proses bantuan/penghapusan yang dapat dijalankan dan jelaskan data yang akan terlihat publik sebelum pengguna mengirimkannya. |

**Inventaris terukur:** sitemap berisi 52 URL, termasuk 6 detail Materi dan 29 detail Bacaan. API Bacaan juga mengembalikan 29 tulisan terbit (24 artikel, 4 bacaan ringan, 1 berita); API Materi mengembalikan 0 kiriman terbit dan API Event 0 agenda. Jangan menjumlahkan sitemap, data bawaan, dan D1: sebagian naskah redaksi dicatat di lebih dari satu sumber. RSS menyajikan 20 entri terbaru. Jumlah URL sitemap bukan jumlah halaman yang sudah diindeks Google.

## 2. Temuan audit

### Pengguna baru dan operasional

- **Akun:** pada layar 390 px, formulir `/register` terbuka tanpa overflow. Kolom yang terlihat adalah nama tampilan, username, kategori, gudep/sekolah opsional, dan kata sandi. Tidak ada kolom email, kode undangan, atau persetujuan wali khusus. Kode server mengonfirmasi jalur username tanpa undangan. Syarat, README sebelumnya, dan pesan fallback Google menyebut email; FAQ menyatakan Google dapat langsung dipakai. `GET /api/auth/google` merespons **503** dengan pesan belum dikonfigurasi. Pendaftaran sungguhan dan callback Google tidak diuji.
- **Anak dan identitas publik:** Siaga dan Penggalang tersedia di formulir, tetapi anjuran pendampingan di Syarat bukan bukti persetujuan wali. Penulis dan komentar dapat memperlihatkan identitas publik, begitu pula leaderboard menurut kebijakan privasi. Putuskan pelindungan usia, proses persetujuan yang sesuai, minimisasi data, serta prosedur penghapusan dan pelaporan sebelum meningkatkan akuisisi akun. Tinjau [UU Pelindungan Data Pribadi, termasuk Pasal 25](https://peraturan.bpk.go.id/Download/224884/UU_Nomor_27_Tahun_2022.pdf) bersama penanggung jawab privasi; ini bukan penilaian kepatuhan hukum.
- **Moderasi:** FAQ dan Panduan menyebut minimum 200 kata; API kontribusi menerapkan 50 kata. Tentukan aturan per jenis atau satu batas bersama, lalu samakan formulir, API, dan panduan. Target tinjauan 1–3 hari kerja dan balasan kontak 1–2 hari kerja tertulis di situs; kapasitas tim dan fungsi kotak masuk belum diuji.
- **Penarikan publikasi:** pembaca Bacaan dapat mengirim versi prarender lalu mengganti isi dari D1 lewat JavaScript. Saat API menandai artikel ditarik, komponen menampilkan pesan 404 di browser, tetapi itu tidak dengan sendirinya mengubah status HTTP atau menyingkirkan HTML awal dari crawler. Ini risiko dari kode, bukan uji penarikan di produksi. Jangan mengandalkan UI saja untuk koreksi, hak cipta, atau penghapusan data.

### Google Search dan media sosial

- **Sudah ada:** [sitemap](https://www.pramuka.net/sitemap.xml), [robots.txt](https://www.pramuka.net/robots.txt), URL deskriptif, pengalihan lama, Rich Text, judul/ringkasan, serta JSON-LD `Article` dan `BreadcrumbList` pada sampel detail Materi/Bacaan. Sampel artikel Saka yang ada di D1 juga menampilkan naskah pada HTML awal. Sampel domain tanpa `www` merespons `200` dan menunjuk canonical `www`.
- **Perlu diperbaiki:** sampel `/artikel`, `/faq`, `/hubungi`, `/tentang`, `/panduan`, `/kebijakan`, `/privasi`, dan `/syarat` tercantum di sitemap, tetapi canonical menunjuk beranda. Tetapkan canonical ke dirinya sendiri untuk halaman yang memang ingin diindeks. Tetapkan `noindex` untuk halaman akun, panel, dan formulir yang tidak ditargetkan untuk Search; jangan mengandalkan blokir `robots.txt` untuk mencegah indeks atau menjaga akses. Pertahankan query filter sebagai variasi, bukan URL sitemap baru. Putuskan satu host publik dan uji pengalihan apex ke `www` jika dipilih.
- **Penemuan publikasi:** URL ditulis di `public/sitemap.xml` dan detail diarahkan oleh parameter yang diketahui saat build. Buktikan alur artikel baru: dari moderator menyetujui menjadi `200` pada URL kanonis, ada naskah/metadata di HTML awal, masuk sitemap/RSS, dan bisa diakses tanpa akun. Buktikan kebalikannya saat ditarik: `404`/`410` atau pengalihan pengganti yang sah di HTTP, tidak ada naskah yang ditarik di HTML awal, katalog, RSS, atau sitemap. Jika rute tetap statis, prosedur sinkronisasi/ekspor dan rilis harus menjadi bagian dari alur tersebut.
- **Pratinjau berbagi:** metadata dan gambar dapat diambil untuk contoh [Peran Anggota Regu](https://www.pramuka.net/bacaan/peran-anggota-regu) serta [Kompetensi Lulusan Saka](https://www.pramuka.net/bacaan/revitalisasi-saka-kompetensi-lulusan-pendidikan-saka). Pada [SKU dan TKU](https://www.pramuka.net/bacaan/sku-dan-tku-pramuka), kartu kecil memakai logo; `/event` tidak mengirim `og:image` pada sampel. Tambahkan sampul yang tepat ke tujuan kampanye prioritas dan verifikasi tampilan aktual pada WhatsApp, Facebook, dan tautan yang dibuka dari Instagram. Gambar yang bisa diunduh bukan bukti kartu telah tampil di aplikasi tersebut.
- **Belum diukur:** properti Search Console, pemilihan canonical oleh Google, status indeks, kueri masuk, CTR, dan Core Web Vitals lapangan. Verifikasi properti domain, kirim sitemap, lalu jalankan URL Inspection pada beranda, katalog Materi, satu Materi, satu Bacaan editorial, satu Bacaan yang berasal dari D1, dan Event jika sudah ada agendanya. Jangan menjanjikan peringkat atau keterindeksan dari keberadaan sitemap.

### Trafik dan infrastruktur

- **Pertahankan stack:** Next.js/React/TypeScript/Tailwind, Cloudflare Pages untuk hasil ekspor, Pages Functions/D1 untuk kebutuhan dinamis, Wrangler untuk rilis, dan GitHub Actions untuk build serta validasi artefak. Tidak ada kebutuhan ganti framework atau tambah CMS eksternal sebelum alur CMS yang ada dibuktikan.
- **Beban yang naik bersama katalog:** satu respons API Bacaan sekitar 29 KiB untuk 29 entri dan `private, no-store`. `useListing` mengambil semua halaman cursor sebelum hasil lengkap tersedia. Ukur panggilan API pada beranda, Bacaan, dan artikel; tampilkan halaman pertama lebih dulu, lalu gunakan pagination/filter yang tidak mengambil semua data pada setiap kunjungan. Jika menambah cache publik, siapkan invalidasi saat edit/tarik dan jangan cache sesi, profil, draf, atau respons pribadi.
- **Bobot gambar:** sampul api unggun dan pertolongan pertama yang diuji sekitar 616 dan 652 KiB; contoh sampul Bacaan sekitar 44 KiB. Prioritaskan versi sesuai lebar layar untuk hero/kartu Materi. Gunakan media berukuran intrinsik dan uji LCP/CLS sebelum mengubah halaman lain.
- **Tidak ada klaim kapasitas puncak:** sebelum kampanye besar, tetapkan perkiraan kunjungan dari operator, catat baseline 4xx/5xx, waktu respons, dan konsumsi Functions/D1 di dashboard, lalu uji skenario ringan di preview. Siapkan pemantauan, operator saat rilis, rollback Pages, dan aturan berhenti kampanye. Jangan menjalankan uji beban terhadap produksi sebagai bagian audit ini.
- **Pengukuran bertahap:** gunakan Search Console untuk trafik organik dan, setelah tinjauan privasi, pertimbangkan Cloudflare Web Analytics untuk baseline trafik umum. Ukur konversi akun secara agregat bila memang diperlukan. Angka tayangan Materi yang didefinisikan di data bawaan bukan baseline analitik pengunjung.

## 3. Backlog dengan kriteria selesai

| Prioritas | Pekerjaan | Kriteria selesai | Pemilik peran |
| --- | --- | --- | --- |
| P0 | Selaraskan onboarding dan bantuan | UI, FAQ, Syarat, dan Privasi menyebut cara daftar yang sama; tombol Google hanya muncul jika tersedia. Di preview, daftar–masuk–pemulihan–keluar diuji di ponsel, dan status karya/badge pengguna tetap akurat. | Produk + engineering |
| P0 | Tetapkan pelindungan pengguna anak dan tata kelola moderasi | Alur persetujuan atau pembatasan akun anak disetujui, data yang terlihat publik ditinjau, jalur lapor/hapus diuji, serta moderator dan petugas cadangan ditetapkan. Pastikan batas kata, target tanggapan, dan alur keberatan dipublikasikan sesuai operasional. | Privasi + operasional |
| P0 | Satukan status CMS dengan permukaan publik | Fixture preview membuktikan draf tidak dapat diakses; terbit tampil pada URL, metadata, sitemap, dan RSS; penyuntingan tidak mengubah kunci progres; artikel ditarik tak lagi muncul di HTML awal dan feed. Masukkan uji HTTP historis dan uji lintas peran ke checklist rilis. | Engineering + redaksi |
| P1 | Rapikan SEO halaman utama | Halaman target sitemap merespons `200`, canonical konsisten, halaman pribadi tidak dijadikan landing search, URL lama tetap berfungsi. Search Console mengonfirmasi akses crawl lewat sampel URL inspeksi; catat cakupan indeks terpisah dari cek teknis. | Engineering + SEO |
| P1 | Siapkan distribusi sosial dan pemantauan trafik | Pratinjau nyata tampil pada tautan prioritas, UTM memakai nama kanal/kampanye tanpa PII, dashboard/alert dan rollback diuji, serta respons awal dan gambar lebih ringan berdasarkan pengukuran. | Distribusi + operasi |
| P2 | Isi jalur belajar dan agenda secara rutin | Redaksi menunjuk halaman utama per topik, menerbitkan atau menyegarkan konten yang tidak duplikatif, serta mendapatkan agenda/liputan dari sumber yang bisa ditinjau. Evaluasi kategori berdasarkan kueri dan kebutuhan pembaca, bukan jumlah tulisan saja. | Redaksi + pembina |

### Checklist implementasi kesiapan

- [x] Daftar dengan username dan kata sandi untuk usia 18+ berdasarkan konfirmasi pengguna, tanpa menyimpan tanggal lahir. Akun lama dan akses baca publik tetap tersedia.
- [x] Tombol dan endpoint Google ditunda; panduan akun, privasi, dan syarat diselaraskan.
- [x] Moderator wajib memeriksa sumber, izin media, serta data anak sebelum terbit. Penolakan dan penarikan artikel meminta alasan untuk notifikasi privat. Panduan dan formulir memakai minimum 50 kata.
- [x] Satu status D1 mengendalikan URL Bacaan, sampul publik, katalog, sitemap, dan RSS. Naskah dapat dibaca tanpa JavaScript; permalink dan kunci progres tetap saat edit.
- [x] Halaman informasi memiliki canonical masing-masing; halaman akun dan kiriman memakai `noindex`. Halaman Event memiliki gambar cadangan untuk kartu berbagi.
- [x] Halaman Hubungi menyediakan jalur bantuan akun, laporan/koreksi, penghapusan data, dan keberatan moderasi; menu navigasi utama tidak lagi menampilkan Program, tanpa menghapus URL halaman Program.
- [x] Halaman Bacaan menampilkan navigasi seri Saka yang hanya menautkan artikel berstatus terbit di D1.
- [x] Bacaan memuat 9 artikel per halaman melalui cursor; pencarian/filter tetap berjalan pada hasil yang dimuat dan memberi tahu pembaca saat masih ada halaman berikutnya.
- [x] Metadata Bacaan diperjelas dengan `CollectionPage`, canonical, deskripsi dan gambar sosial; kartu Bacaan hanya menampilkan kategori, penulis, tanggal, dan progres baca bila tersedia.
- [x] Detail artikel Materi/Bacaan memakai metadata sosial dan schema `Article`/`NewsArticle` serta `BreadcrumbList`; daftar isi dapat dibuka/tutup dengan keyboard, dan tampilan ponsel lulus cek overflow di staging/lokal.
- [x] Event memuat tiga agenda bertanggal dari sumber resmi (migrasi `0016_agenda_resmi.sql`): Jambore Dunia ke-26 (30 Juli 2027, WOSM dan Edaran III Kwarnas), Hari Pramuka ke-66 (14 Agustus 2027, Kwarnas), dan JOTA-JOTI (15 Oktober 2027, WOSM). Rencana nasional 2027 tanpa tanggal pasti (LT V Penggalang, Pitaran Pelatih) ditambahkan setelah Kwarnas menerbitkan edaran. Setiap agenda mencantumkan tautan sumber dan tanggal pemeriksaan.
- [x] Tag verifikasi Google Search Console (token tag HTML) terpasang di layout. Langkah yang tersisa dilakukan di akun Google: tekan Verify, lalu kirim `https://www.pramuka.net/sitemap.xml` dan periksa beranda, satu Materi, satu Bacaan, dan satu detail Event. Sitemap sudah memuat detail Event (`/event/<slug>`).
- [x] GA4 (`G-R3T3QKR3VR`) hanya dimuat setelah pengunjung menekan Izinkan pada banner analitik; menolak atau menarik izin menghentikan pengiriman dan menghapus cookie `_ga`. Halaman masuk, daftar, profil, admin, dan formulir kiriman tidak diukur; sinyal Google dan personalisasi iklan dimatikan. Kebijakan Privasi bagian 6 menjelaskannya. Meta Pixel belum dipasang.
- [ ] Verifikasi alur mailbox setelah pengguna menekan mailto; formulir Hubungi belum mengirim pesan langsung. Tetapkan penanggung jawab dan cadangan, lalu uji penanganan laporan atau permintaan penghapusan yang sebenarnya. Akun lama tidak diubah; tinjau perlindungannya sebelum memperluas akses bagi pengguna anak.
- [ ] Verifikasi Search Console, kartu nyata di WhatsApp/Facebook, metrik performa lapangan, dan ambang operasional sebelum promosi akun berskala besar.
- [ ] Uji batas CPU login pada deployment dengan melihat metrik Workers serta jenis paket aktif. Workers Free membatasi CPU 10 ms per permintaan, sedangkan paket Paid memiliki batas berbeda; jangan menurunkan faktor hash kata sandi untuk melewati limit. [Dokumentasi limit CPU](https://developers.cloudflare.com/workers/platform/limits/#cpu-time).

## 4. Standar penerbitan dan distribusi

| Jenis | Isi minimum sebelum terbit | Langkah berikutnya untuk pembaca |
| --- | --- | --- |
| Materi / panduan belajar | Golongan atau sasaran, tujuan, prasyarat, langkah latihan, batas keselamatan bila relevan, sumber, dan tanggal tinjau. Untuk P3K, api, atau risiko lapangan, gunakan rujukan resmi terkini dan pemeriksa yang kompeten. Bacaan bukan sertifikasi atau pengganti pembina. | Buka latihan/seri berikutnya; tawarkan simpan progres tanpa menutup naskah. |
| Artikel atau bacaan ringan | Pertanyaan atau gagasan yang spesifik, contoh asli, label fiksi jika perlu, tautan internal, serta media berizin dengan teks alternatif. | Baca tulisan terkait, buka Materi yang relevan, atau ikuti RSS. |
| Berita atau event | Siapa, apa, kapan, di mana, penyelenggara, sumber, status terkini, dan pemeriksaan hak foto. Jangan memuat data anak atau lokasi sensitif tanpa dasar yang sesuai. | Buka pengumuman resmi atau agenda; sediakan cara melaporkan koreksi. |
| Informasi layanan | Pemilik halaman, langkah yang sesuai dengan produk, pilihan bantuan, dan riwayat pembaruan. | Selesaikan kebutuhan tanpa akun jika memungkinkan; arahkan ke dukungan bila buntu. |

Mulai dari konten yang sudah ada, bukan membuat URL serupa: halaman SKU mengarah ke penjelasan SKU/TKU; halaman Bacaan menautkan empat tulisan Saka sebagai seri yang hanya menampilkan URL masih terbit; jadikan administrasi, program mingguan, dan Persami sebagai rangkaian Penggalang. Untuk setiap unggahan sosial, bagikan URL kanonis tulisan atau agenda yang relevan, bukan semua ke beranda. Contoh penamaan kampanye: `utm_source=whatsapp&utm_medium=social&utm_campaign=latihan-penggalang`. Jangan masukkan username, email, atau nomor telepon ke UTM atau analitik.

### Penyiapan Search Console dan analitik

- Gunakan properti Domain `pramuka.net` di Google Search Console dan verifikasi dengan TXT record pada DNS Cloudflare; ini mencakup host `www` dan lebih stabil daripada tag HTML. Setelah verifikasi, kirim sitemap `https://www.pramuka.net/sitemap.xml` dan periksa URL Bacaan serta satu halaman detail.
- Verifikasi HTML: token dibaca dari `GOOGLE_SITE_VERIFICATION` saat build dan, bila kosong, memakai token yang tertanam di `src/app/layout.tsx` (nilainya memang publik di HTML). Verifikasi DNS TXT tetap lebih stabil dan dapat ditambahkan di samping tag ini.
- GA4: lihat `src/lib/analytics.ts` dan `src/components/layout/analytics-consent.tsx`. Pengiriman halaman otomatis (termasuk perpindahan riwayat di sisi klien) memakai pengaturan Enhanced Measurement properti GA4. Alamat halaman dapat memuat kata pencarian (`/bacaan?q=`); mematikan "Page changes based on browser history events" menghindarinya, tetapi perpindahan halaman di sisi klien tidak lagi tercatat. Tinjau juga retensi data dan pengaturan pengguna anak di konsol GA4. Jangan kirim PII di parameter event.

## 5. Tolok ukur dan keputusan rilis

| Area | Ukur | Gerbang sebelum promosi |
| --- | --- | --- |
| Pengguna baru | Mulai daftar → akun dibuat → aksi pertama (misalnya menyimpan bacaan); kegagalan login/pemulihan dan permintaan bantuan. | Uji akun dan privasi beres di preview; dukungan dan moderasi punya penanggung jawab. Jangan paksa daftar untuk membaca. |
| Google Search | URL ditemukan dan terindeks, canonical terpilih, impresi, klik, CTR per kelompok materi/bacaan. | Audit sampel pada Search Console; status indeks yang belum tersedia dicatat, bukan dianggap lulus. |
| Sosial | Kartu tautan dari kanal kampanye, kunjungan dengan UTM, klik ke materi terkait, dan sumber sesi. | Kartu dan halaman dibuka dari perangkat nyata; isi dan tujuan tautan cocok. |
| Keandalan | 5xx/429, latensi API, kuota/galat D1, dan Core Web Vitals seluler. Target lapangan p75: LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1. | Ada baseline dan rencana alert/rollback. Gunakan data lapangan saat cukup sampel; skor lab bukan bukti kemampuan menahan lonjakan. |

**Keputusan saat audit:** konten publik sudah bisa dibaca dan dibagikan, jadi distribusi terbatas ke Materi/Bacaan dapat dimulai tanpa ajakan mendaftar. Tunda promosi akun berskala besar sampai P0 selesai. Ukur dan tinjau temuan per rilis; halaman dan kegagalan yang paling sering dialami menjadi urutan pekerjaan berikutnya.

## Referensi operasional

- Repo: [README](../README.md), [GitHub Actions](../.github/workflows/quality.yml), [cek ekspor](../tests/export.test.mjs), [binding Wrangler](../wrangler.json), [sitemap](../public/sitemap.xml), [pengalihan](../public/_redirects), [katalog klien](../src/lib/article-store.tsx).
- Google: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [URL Inspection](https://support.google.com/webmasters/answer/9012289), [Core Web Vitals](https://web.dev/articles/vitals).
