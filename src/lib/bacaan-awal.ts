import type { BacaanKind } from "./article-kind";
import type { Article, Category } from "./types";
import { getUUArticles } from "./uu-lanjutan";

const editorial = {
  author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
  status: "diterima",
  views: 0,
  thumbnailWidth: 1200,
  thumbnailHeight: 630,
  createdAt: "2026-12-01",
  publishedAt: "2026-12-01",
} as const;

export function getBacaanAwal(categories: Category[]): (Article & { kind: BacaanKind; permalinkSlug: string })[] {
  return [
    {
      ...editorial,
      id: "redaksi-giliran-peran",
      slug: "membagi-peran-agar-semua-anggota-regu-ikut-belajar",
      permalinkSlug: "peran-anggota-regu",
      title: "Membagi Peran agar Semua Anggota Regu Ikut Belajar",
      kind: "artikel",
      excerpt: "Coba rotasi tugas dalam dua putaran latihan, supaya anggota yang baru atau pendiam juga punya kesempatan mengambil keputusan.",
      thumbnailUrl: "/images/bacaan/peran-regu-ai.jpg",
      thumbnailAlt: "Empat anggota Pramuka berdiskusi sambil menyusun menara dari kertas.",
      content: `<p>Empat anggota berdiri di sekitar meja, tetapi orang yang sama memegang alat, memberi arahan, dan menjawab pertanyaan pembina. Regu mungkin menyelesaikan tugas dengan cepat. Namun, saat orang itu absen, belum tentu anggota lain tahu cara memulai. Pembagian peran yang baik mengejar dua hal sekaligus: tugas selesai dan setiap anggota mendapat kesempatan belajar.</p>
<figure><img src="/images/bacaan/peran-regu-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Empat anggota Pramuka berbagi tugas saat menyusun menara kertas bersama."><figcaption>Setiap anggota dapat bergiliran mengusulkan, merakit, mengamati, dan berbagi pelajaran.</figcaption></figure>
<h2 id="bagi-peran">Bagi keputusan, bukan hanya pekerjaan</h2>
<p>Untuk permainan menyusun menara dari kertas bekas, satu anggota memandu diskusi, satu merakit sesuai kesepakatan, satu menjaga waktu, dan satu mengamati bagian yang paling mudah goyah. Pengamat bukan penonton: sebelum putaran berakhir, ia menyampaikan satu usulan yang akan dicoba regu. Jika jumlah anggota berbeda, sesuaikan perannya dengan kebutuhan latihan, bukan sebaliknya.</p>
<h2 id="tukar-peran">Tukar peran setelah putaran pertama</h2>
<p>Sebelum memulai putaran kedua, beri waktu singkat kepada pemegang peran lama untuk menjelaskan apa yang sudah dicoba. Setelah itu, biarkan pemegang peran baru mengambil keputusan. Pembina dapat membantu dengan pertanyaan seperti “Apa dua pilihanmu?” tanpa langsung menentukan jawabannya. Jika ada anggota yang belum siap memberi arahan kepada seluruh regu, ia bisa mulai dengan meminta satu usulan dari temannya.</p>
<p>Misalnya, setelah berganti peran, minta perakit pertama menjelaskan cara melipat alas tanpa membuatkannya lagi. Perakit berikutnya boleh mencoba lipatan yang berbeda; pengamat mencatat bagaimana perubahan itu memengaruhi menara. Dengan begitu, dua putaran menjadi kesempatan membandingkan cara, bukan sekadar mengulang.</p>
<div class="article-table" role="region" aria-labelledby="contoh-rotasi" tabindex="0">
<table>
<caption id="contoh-rotasi">Contoh rotasi untuk empat anggota dalam dua putaran.</caption>
<thead><tr><th scope="col">Peran</th><th scope="col">Putaran 1</th><th scope="col">Putaran 2</th></tr></thead>
<tbody>
<tr><th scope="row">Pemandu</th><td>Nisa</td><td>Bima</td></tr>
<tr><th scope="row">Perakit</th><td>Bima</td><td>Rani</td></tr>
<tr><th scope="row">Penjaga waktu</th><td>Rani</td><td>Fajar</td></tr>
<tr><th scope="row">Pengamat</th><td>Fajar</td><td>Nisa</td></tr>
</tbody>
</table>
</div>
<h2 id="ukur-kesempatan">Ukur kesempatan belajar</h2>
<p>Pada akhir latihan, minta tiap anggota menyebutkan satu hal yang ia coba sendiri dan satu hal yang ia pelajari dari temannya. Bila seseorang hanya bisa menjawab “saya melihat”, tanyakan peran apa yang ingin ia coba minggu depan. Masukkan kesepakatan itu dalam <a href="/bacaan/buku-saku-regu">buku saku regu</a> dan bacakan sebelum tugas berikutnya dibagi.</p>
<aside class="article-note" aria-label="Tip untuk pembina"><p><strong>Tip untuk pembina:</strong> Ketika regu meminta jawaban, beri waktu untuk menguji satu usul sebelum memberi petunjuk. Amati siapa yang belum sempat menyampaikan pendapat, bukan hanya seberapa tinggi menaranya.</p></aside>`,
      category: categories[1],
      tags: [{ id: "regu", name: "regu" }, { id: "kepemimpinan", name: "kepemimpinan" }],
      isEditorPick: true,
    },
    {
      ...editorial,
      id: "redaksi-cek-foto",
      slug: "tiga-cek-sebelum-mengunggah-foto-kegiatan-pramuka",
      permalinkSlug: "cek-foto-kegiatan-pramuka",
      title: "Tiga Cek Sebelum Mengunggah Foto Kegiatan Pramuka",
      kind: "bacaan-ringan",
      excerpt: "Sebelum menekan tombol unggah, cek izin, detail yang terlihat, dan siapa yang dapat melihat foto.",
      thumbnailUrl: "/images/bacaan/cek-foto-ai.jpg",
      thumbnailAlt: "Dua anggota Pramuka meninjau foto kegiatan di ponsel tanpa memperlihatkan wajah.",
      content: `<p>Foto regu bisa jadi kenangan yang baik tanpa harus membuka identitas atau lokasi setiap pesertanya. Luangkan waktu untuk tiga cek ini sebelum mengunggah.</p>
<figure><img src="/images/bacaan/cek-foto-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tangan anggota Pramuka meninjau foto kegiatan yang diburamkan pada ponsel."><figcaption>Periksa izin dan detail yang tertangkap kamera sebelum memilih foto untuk dibagikan.</figcaption></figure>
<h2 id="cek-sebelum-unggah">Cek izin, latar, dan penonton</h2>
<ol>
<li><strong>Cek izin.</strong> Tanyakan apakah orang dalam foto nyaman jika fotonya dibagikan. Jika melibatkan anak, pastikan juga orang tua atau walinya mengizinkan publikasi.</li>
<li><strong>Cek latar.</strong> Perbesar foto untuk melihat apakah ada kartu nama, daftar hadir, nomor telepon, atau alamat yang ikut terpotret. Pilih foto lain jika detail itu tidak bisa dikeluarkan dari bingkai.</li>
<li><strong>Cek penonton.</strong> Foto untuk grup keluarga belum tentu pantas dipasang di akun publik. Hindari membagikan lokasi kegiatan yang masih berlangsung bila tidak diperlukan.</li>
</ol>
<h2 id="pilih-foto-lain">Kapan sebaiknya memilih foto lain?</h2>
<p>Jika ragu, pilih foto perlengkapan atau hasil karya. Misalnya, foto denah buatan regu bisa menggantikan potret peserta saat menulis <a href="/bacaan/menulis-cerita-latihan">cerita latihan</a>. Cek juga bahwa denah itu tidak memuat nama lengkap atau lokasi yang tidak perlu dipublikasikan.</p>
<aside class="article-note" aria-label="Kebiasaan sederhana"><p><strong>Biasakan cek berdua:</strong> sebelum publikasi, minta seorang teman yang tidak memotret untuk melihat bagian tepi foto. Ia mungkin melihat kartu nama atau daftar hadir yang terlewat oleh fotografer.</p></aside>`,
      category: categories[4],
      tags: [{ id: "dokumentasi", name: "dokumentasi" }, { id: "privasi", name: "privasi" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-gudep-kwartir",
      slug: "beda-gugus-depan-dan-kwartir-pramuka",
      permalinkSlug: "gugus-depan-dan-kwartir",
      title: "Apa Bedanya Gugus Depan dan Kwartir?",
      kind: "artikel",
      excerpt: "Gugus depan menyelenggarakan pendidikan kepramukaan. Kwartir mengelola Gerakan Pramuka pada tingkat wilayahnya.",
      thumbnailUrl: "/images/bacaan/gudep-kwartir-ai.jpg",
      thumbnailAlt: "Anggota Pramuka berbincang dengan pembina di tempat latihan gugus depan.",
      content: `<p>Seorang anggota baru ingin tahu jadwal latihan. Temannya sedang membaca pengumuman kegiatan yang melibatkan beberapa gugus depan. Keduanya mencari informasi tentang Pramuka, tetapi tempat bertanya bisa berbeda. Perbedaan itu lebih mudah dipahami jika kita memisahkan tempat anggota berlatih dari organisasi yang mengelola Gerakan Pramuka di suatu wilayah.</p>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Singkatnya:</strong> urusan latihan rutin dimulai dari gugus depan. Untuk kegiatan lintas gugus depan, cek dulu siapa penyelenggaranya dan pada tingkat wilayah mana kegiatan itu diadakan.</p></aside>
<h2 id="gugus-depan">Gugus depan: tempat kegiatan belajar berlangsung</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 menempatkan gugus depan, sering disingkat <em>gudep</em>, sebagai satuan pendidikan dan organisasi terdepan penyelenggara pendidikan kepramukaan. Gugus depan tidak hanya ada di lingkungan pendidikan formal; ada pula yang berbasis komunitas. Jika kamu ingin mengetahui jadwal latihan rutin atau hendak bergabung, mulailah dengan bertanya kepada pembina gugus depan yang bersangkutan.</p>
<h2 id="tingkatan-kwartir">Kwartir: pengelola pada tingkat wilayah</h2>
<p>Kwartir mengelola Gerakan Pramuka secara kolektif pada tiap tingkatan: <strong>ranting</strong> di kecamatan, <strong>cabang</strong> di kabupaten atau kota, <strong>daerah</strong> di provinsi, dan <strong>nasional</strong> untuk lingkup nasional. Kata “cabang” di “Kwartir Cabang” menunjukkan tingkatan wilayah, bukan nama regu atau gugus depan.</p>
<figure>
<img src="/images/bacaan/tingkatan-kwartir.svg" width="1200" height="600" loading="lazy" decoding="async" alt="Empat tingkatan kwartir: ranting di kecamatan, cabang di kabupaten atau kota, daerah di provinsi, dan nasional.">
<figcaption>Empat tingkatan kwartir menurut UU No. 12 Tahun 2010. Gugus depan merupakan satuan penyelenggara pendidikan, bukan tingkatan kwartir.</figcaption>
</figure>
<h2 id="membaca-pengumuman">Contoh saat membaca pengumuman</h2>
<p>Jika sebuah kegiatan diumumkan oleh kwartir cabang, periksa ketentuan dari penyelenggara, terutama siapa yang boleh ikut dan bagaimana pendaftarannya. Tanyakan juga kepada pembina apakah gugus depan akan mengirim peserta. Jangan menganggap semua kegiatan menerima pendaftaran langsung dari perorangan.</p>
<p>Dalam latihan rutin, pembagian kesempatan belajar juga penting. Lihat <a href="/bacaan/peran-anggota-regu">contoh rotasi peran agar setiap anggota regu ikut belajar</a>.</p>
<p><strong>Sumber:</strong> <a href="https://peraturan.bpk.go.id/Details/38554/uu-no-12-tahun-2010">UU No. 12 Tahun 2010 tentang Gerakan Pramuka, JDIH BPK RI</a>, khususnya Pasal 1, 20–23, dan 28–31.</p>`,
      category: categories[1],
      tags: [{ id: "gugus-depan", name: "gugus depan" }, { id: "kwartir", name: "kwartir" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-hujan-di-teras",
      slug: "cerita-pramuka-hujan-di-teras",
      permalinkSlug: "hujan-di-teras",
      title: "Hujan di Teras",
      kind: "bacaan-ringan",
      excerpt: "Cerita pendek: ketika hujan membatalkan permainan di lapangan, Lani menemukan cara lain untuk mendengarkan regunya.",
      thumbnailUrl: "/images/bacaan/hujan-di-teras-ai.jpg",
      thumbnailAlt: "Anggota Pramuka berbagi gagasan di teras sekolah saat hujan.",
      content: `<p><em>Cerita fiksi.</em> Lani sudah menggambar lintasan permainan di buku tulisnya. Ketika hujan turun, pembina mengajak semua masuk ke ruang kelas. Dari jendela, Lani melihat genangan menutupi tanda kapur yang tadi ia buat.</p>
<figure><img src="/images/bacaan/hujan-di-teras-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga anggota Pramuka menggambar peta bersama di teras sekolah saat hujan."><figcaption>Adegan ilustratif dari cerita fiksi: regu tetap bertukar gagasan di teras sekolah.</figcaption></figure>
<p>“Kita mulai dari peta saja,” kata Dita. Ia membalik kertas lintasan dan menggambar kotak-kotak. Tiap orang diminta menambah satu tempat di sekolah yang biasanya luput diperhatikan. Ada rak dengan buku pinjaman, bangku tempat penjaga beristirahat, dan lapangan kecil yang jarang dipakai.</p>
<p>Tak semua orang memilih tempat yang sama. Ketika sebuah bangku digambar dua kali, Dita membiarkannya. “Yang satu buat berteduh,” katanya, “yang satu buat ngobrol.” Lani menyadari bahwa ia sudah hafal denah sekolah, tetapi belum tentu tahu bagaimana teman-temannya menggunakan tempat yang sama.</p>
<p>Lani ingin segera membuat aturan permainan baru. Namun, ia menunggu sampai Ari selesai menggambar. Di sudut petanya ada teras yang tidak pernah ia pikirkan.</p>
<blockquote><p>“Di sini enak buat menunggu adikku pulang,” kata Ari.</p></blockquote>
<p>Lani menoleh ke pintu kelas. Dari sana, teras itu tampak biasa saja: tiang, ubin, dan satu bangku. Bagi Ari, yang penting justru tempat mereka bisa menunggu bersama.</p>
<p>Minggu berikutnya, lintasan lama dipakai lagi. Lani menambahkan satu pertanyaan di pos terakhir: “Tempat mana yang paling ingin kamu tunjukkan pada teman baru?” Kali ini, ia membawa kertas kosong lebih banyak.</p>
<p>Untuk belajar menyusun liputan dari pengalaman nyata, baca <a href="/bacaan/menulis-cerita-latihan">panduan menulis cerita latihan tanpa sekadar membuat daftar kegiatan</a>.</p>`,
      category: categories[6],
      tags: [{ id: "cerita-regu", name: "cerita regu" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-aksi-lingkungan",
      slug: "merancang-aksi-lingkungan-pramuka-dari-masalah-sekitar",
      permalinkSlug: "aksi-lingkungan-pramuka",
      title: "Merancang Aksi Lingkungan dari Masalah di Sekitar",
      kind: "artikel",
      excerpt: "Mulai dari satu temuan yang bisa diamati, coba satu perubahan, lalu cek hasilnya pada latihan berikutnya.",
      thumbnailUrl: "/images/bacaan/aksi-lingkungan-ai.jpg",
      thumbnailAlt: "Anggota Pramuka mengamati titik isi ulang air dan mencatat penggunaan botol pakai ulang.",
      content: `<p>Selesai latihan, regu melihat gelas sekali pakai tertinggal di meja tempat minum. Mengumpulkannya memang perlu, tetapi masalah yang sama mungkin muncul minggu depan. Aksi lingkungan bisa dimulai dengan mencari tahu mengapa sampah itu muncul, lalu mencoba perubahan kecil yang bisa dilakukan berulang.</p>
<figure><img src="/images/bacaan/aksi-lingkungan-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Anggota Pramuka mengamati titik isi ulang air dan mencatat penggunaan botol pakai ulang."><figcaption>Amati kebiasaan di satu titik sebelum menentukan percobaan lingkungan yang sesuai.</figcaption></figure>
<h2 id="amati-masalah">Amati satu tempat sebelum menawarkan solusi</h2>
<p>Ajak anggota memperhatikan satu titik setelah latihan, misalnya meja tempat minum. Catat jumlah benda yang tampak tertinggal, tanpa mengorek wadah sampah. Tanyakan kepada pengelola tempat dan peserta apa yang mereka lihat. Mungkin minuman sudah disajikan dalam gelas sekali pakai, atau tempat pengumpulan gelas tidak terlihat dari meja.</p>
<h2 id="sepakati-percobaan">Sepakati percobaan yang bisa dijalankan</h2>
<p>Dengan izin pengelola, regu bisa mengingatkan peserta membawa botol sendiri dan menyiapkan titik isi ulang yang sudah tersedia. Jangan menganggap semua anggota punya botol cadangan. Sepakati dengan pengelola apakah ada gelas pakai ulang yang bisa dipinjam dan bagaimana gelas itu akan dicuci. Tetapkan siapa yang memasang pemberitahuan dan siapa yang membereskannya.</p>
<h2 id="ukur-hasil">Bandingkan secara jujur</h2>
<p>Hitung lagi pada latihan berikutnya di titik dan waktu yang sama. Catat juga jumlah peserta. Dalam contoh berikut, jumlah gelas memang turun, tetapi jumlah gelas per peserta justru naik.</p>
<div class="article-table" role="region" aria-labelledby="contoh-perbandingan" tabindex="0">
<table>
<caption id="contoh-perbandingan">Contoh menghitung gelas tertinggal per 10 peserta.</caption>
<thead><tr><th scope="col">Latihan</th><th scope="col">Peserta</th><th scope="col">Gelas</th><th scope="col">Per 10 peserta</th></tr></thead>
<tbody>
<tr><th scope="row">Pertama</th><td>60</td><td>7</td><td>1,2</td></tr>
<tr><th scope="row">Kedua</th><td>15</td><td>5</td><td>3,3</td></tr>
</tbody>
</table>
</div>
<p>Angka itu bukan vonis; tanyakan apakah tempat isi ulangnya sulit ditemukan atau pesan pengingatnya terlewat. Perbaiki satu hal lalu amati sekali lagi. Ukuran keberhasilan bukan foto kegiatan, melainkan kebiasaan yang dapat diteruskan regu. Catat keputusan dan langkah berikutnya dalam <a href="/bacaan/buku-saku-regu">buku saku regu</a>.</p>`,
      category: categories[3],
      tags: [{ id: "sampah", name: "sampah" }, { id: "lingkungan", name: "lingkungan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-buku-saku",
      slug: "tiga-catatan-untuk-buku-saku-regu",
      permalinkSlug: "buku-saku-regu",
      title: "Tiga Catatan untuk Buku Saku Regu",
      kind: "bacaan-ringan",
      excerpt: "Buku saku regu tak perlu panjang. Tulis keputusan, pelajaran, dan langkah berikutnya agar latihan tidak mulai dari nol.",
      thumbnailUrl: "/images/bacaan/buku-saku-regu-ai.jpg",
      thumbnailAlt: "Anggota regu Pramuka bersama-sama mencatat hasil latihan di buku saku.",
      content: `<p>Sebelum bubar, buka satu halaman baru di buku saku regu. Tiga baris ini cukup untuk membantu kalian melanjutkan latihan minggu depan.</p>
<figure><img src="/images/bacaan/buku-saku-regu-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Seorang anggota menulis di buku saku sementara dua teman menyampaikan gagasan."><figcaption>Catat keputusan, pelajaran, dan langkah berikutnya agar regu dapat melanjutkan latihan.</figcaption></figure>
<ol>
<li><strong>Keputusan:</strong> “Sabtu depan kita membagi tugas sebelum permainan dimulai.”</li>
<li><strong>Pelajaran:</strong> “Arahan lebih mudah diikuti saat disampaikan satu per satu.”</li>
<li><strong>Langkah berikutnya:</strong> “Giliran Nisa menyiapkan contoh instruksi. Coba dulu selama lima menit.”</li>
</ol>
<p>Tulis tanggal di atasnya. Simpan buku di tempat yang disepakati dan baca tiga catatan itu pada awal pertemuan berikutnya. Kalau langkahnya belum dijalankan, cari tahu kendalanya; tidak perlu menyalin ulang satu halaman. Gunakan catatan ini juga untuk <a href="/bacaan/peran-anggota-regu">mengingat giliran peran</a> setiap anggota.</p>
<details>
<summary>Buka format kosong buku saku</summary>
<ul>
<li><strong>Tanggal dan kegiatan:</strong> …</li>
<li><strong>Keputusan yang disepakati:</strong> …</li>
<li><strong>Pelajaran dari latihan:</strong> …</li>
<li><strong>Langkah berikutnya, penanggung jawab, dan waktu:</strong> …</li>
</ul>
</details>`,
      category: categories[1],
      tags: [{ id: "regu", name: "regu" }, { id: "catatan", name: "catatan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-kanal-bacaan",
      slug: "kenalkan-kanal-bacaan-pramuka",
      permalinkSlug: "kenalkan-bacaan-pramuka",
      title: "Kenalkan, Kanal Bacaan Pramuka",
      kind: "berita",
      excerpt: "Pramuka.net membuka ruang untuk kabar kegiatan, artikel, dan bacaan ringan dari komunitas Pramuka.",
      thumbnailUrl: "/images/bacaan/kanal-bacaan-ai.jpg",
      thumbnailAlt: "Anggota Pramuka membaca dan membahas buku bersama di teras sekolah.",
      content: `<p>Kanal Bacaan Pramuka memberi ruang untuk tulisan yang lebih luas daripada panduan keterampilan. Liputan merekam apa yang terjadi, artikel membantu pembaca memahami sebuah topik, dan bacaan ringan memberi ruang untuk cerita atau tip singkat. Panduan keterampilan dan bahan belajar tetap ada di <a href="/artikel">menu Materi</a>.</p>
<figure><img src="/images/bacaan/kanal-bacaan-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Anggota Pramuka membaca buku bersama dan membahas isinya."><figcaption>Membaca bersama membuka ruang untuk berbagi pengalaman dan gagasan.</figcaption></figure>
<p>Jika ingin mengirim pengalaman kegiatan sebagai tulisan, mulai dari <a href="/bacaan/menulis-cerita-latihan">memilih satu momen dan menjelaskan pelajaran dari latihan</a>.</p>
<h2 id="pilih-bacaan">Pilih jenis bacaan</h2>
<ul>
<li><a href="/bacaan?jenis=berita">Berita</a> untuk liputan kegiatan, prestasi, dan pengumuman.</li>
<li><a href="/bacaan?jenis=artikel">Artikel</a> untuk ulasan, pengalaman pembina, dan wawancara.</li>
<li><a href="/bacaan?jenis=bacaan-ringan">Bacaan Ringan</a> untuk cerita pendek dan tip praktis.</li>
</ul>
<h2 id="kirim-cerita">Kirim cerita dari gugus depan</h2>
<p>Saat menulis liputan, cantumkan waktu, lokasi, dan penyelenggara. Jelaskan apa yang terjadi dan apa yang dipelajari peserta. Pastikan foto dan kutipan yang kamu kirim boleh dipublikasikan, terutama jika melibatkan anak. Gunakan halaman <a href="/kirim-artikel">Kirim Tulisan</a>; karya komunitas tampil setelah ditinjau moderator.</p>`,
      category: categories[6],
      tags: [{ id: "komunitas", name: "komunitas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-cerita-latihan",
      slug: "menceritakan-latihan-pramuka-tanpa-sekadar-absen",
      permalinkSlug: "menulis-cerita-latihan",
      title: "Menulis Cerita Latihan yang Tidak Sekadar Daftar Kegiatan",
      kind: "artikel",
      excerpt: "Mulai dari satu momen kecil, lalu tunjukkan apa yang berubah bagi regu setelah latihan.",
      thumbnailUrl: "/images/bacaan/cerita-latihan-ai.jpg",
      thumbnailAlt: "Anggota Pramuka membahas pengalaman latihan di dekat tenda sambil mencatat.",
      content: `<p>Catatan latihan kerap dimulai dengan daftar kegiatan: apel, permainan, lalu penutupan. Daftar itu berguna untuk arsip. Untuk pembaca yang tidak hadir, pilih satu momen yang memperlihatkan bagaimana regu belajar atau bekerja sama.</p>
<h2 id="pilih-momen">Pilih momen yang layak diceritakan</h2>
<p>Misalnya, saat latihan tenda, dua orang menarik tali ke arah berbeda sehingga tenda miring. Jangan berhenti pada kalimat “regu mengalami kesulitan”. Ceritakan apa yang mereka lihat, siapa yang mengusulkan perubahan, dan bagaimana mereka tahu percobaan berikutnya lebih baik. Tandai contoh sebagai ilustrasi jika bukan kejadian nyata.</p>
<figure>
<img src="/images/bacaan/menemukan-sudut-cerita.svg" width="1200" height="600" loading="lazy" decoding="async" alt="Tiga langkah menyusun cerita latihan: pilih satu momen, ceritakan perubahan, lalu tarik satu pelajaran.">
<figcaption>Gunakan urutan momen, perubahan, dan pelajaran agar pembaca bisa mengikuti cerita meski tidak hadir saat latihan.</figcaption>
</figure>
<h2 id="susun-kerangka">Susun kerangka sebelum menulis</h2>
<p>Sebelum menulis, buat tiga catatan: “Tenda miring ketika tali ditarik bersamaan”, “Regu menyepakati urutan menarik tali”, dan “Berhenti sejenak untuk memberi aba-aba membantu regu bekerja serempak.” Inilah kerangka cerita, bukan tiga kutipan peserta. Jika ingin memakai kutipan langsung, cek kembali kata-kata yang benar-benar diucapkan.</p>
<h2 id="cek-kutipan">Cek kutipan dan tutup dengan pelajaran</h2>
<p>Setelah latihan, ajukan satu pertanyaan kepada peserta: “Apa yang akan kamu lakukan berbeda lain kali?” Dengarkan jawabannya sebelum menyimpulkan sendiri. Mintalah izin sebelum mengutip. Akhiri tulisan dengan satu pelajaran yang bisa dicoba regu lain pada pertemuan berikutnya. Untuk contoh cerita fiksi yang berangkat dari satu momen, baca <a href="/bacaan/hujan-di-teras">“Hujan di Teras”</a>; bedakan jelas fiksi dari liputan kejadian nyata.</p>`,
      category: categories[6],
      tags: [{ id: "komunitas", name: "komunitas" }, { id: "menulis", name: "menulis" }],
      isEditorPick: true,
    },
    {
      ...editorial,
      id: "redaksi-tenda-pulang",
      slug: "tiga-kebiasaan-merawat-tenda-sepulang-kemah",
      permalinkSlug: "merawat-tenda-sepulang-kemah",
      title: "Tiga Kebiasaan Merawat Tenda Sepulang Kemah",
      kind: "bacaan-ringan",
      excerpt: "Tenda yang pulang dalam keadaan baik membuat regu berikutnya bisa langsung berangkat dengan tenang.",
      content: `<p>Selesai berkemah bukan berarti tenda langsung siap disimpan. Luangkan satu sesi singkat sebelum tas masuk gudang.</p>
<figure><img src="/images/bacaan/rawat-tenda-ai.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Anggota Pramuka memeriksa dan membersihkan kain tenda bersama setelah kemah."><figcaption>Periksa kondisi perlengkapan, lalu pastikan tenda benar-benar kering sebelum dilipat dan disimpan.</figcaption></figure>
<ol>
<li><strong>Keringkan sebelum menyimpan.</strong> Jika tenda dilipat saat basah, buka kembali sesampainya di rumah. Angin-anginkan sampai kain dan lipatannya kering.</li>
<li><strong>Hitung komponen saat membereskan.</strong> Cocokkan jumlah pasak, tali, dan tiang dengan daftar perlengkapan regu. Lap kotoran, lalu laporkan bagian yang hilang atau rusak.</li>
<li><strong>Catat kondisi di tas tenda.</strong> Tulis tanggal pemeriksaan dan pekerjaan yang belum selesai. Regu berikutnya tidak harus menebak apakah tenda siap dipakai.</li>
</ol>
<aside class="article-note" aria-label="Contoh catatan regu"><p><strong>Contoh catatan:</strong> “Tenda sudah kering. Kurang satu pasak. Rani mengecek pasak cadangan sebelum latihan Sabtu.” Simpan catatan di tempat yang mudah ditemukan saat perlengkapan dipinjam.</p></aside>
<p>Catatan pemeriksaan bisa dibuat ringkas seperti format <a href="/bacaan/buku-saku-regu">buku saku regu</a>, supaya kondisi tenda diketahui sebelum latihan berikutnya.</p>`,
      thumbnailUrl: "/images/bacaan/rawat-tenda-ai.jpg",
      thumbnailAlt: "Anggota Pramuka bekerja sama membersihkan dan merawat tenda setelah kemah.",
      category: categories[2],
      tags: [{ id: "tenda", name: "tenda" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-833889ea-8444-49dc-a2ee-4f04cd52d478",
      slug: "kontribusi-bakti-sosial-pramuka-yang-tepat-sasaran-cara-men-833889ea-8444-49dc-a2ee-4f04cd52d478",
      permalinkSlug: "bakti-sosial-tepat-sasaran-menentukan-penerima",
      title: "Bakti Sosial Pramuka yang Tepat Sasaran: Cara Menentukan Siapa yang Benar-Benar Butuh",
      kind: "artikel",
      excerpt: "Bakti sosial yang baik dimulai bukan dari apa yang mudah dilakukan, melainkan dari siapa yang benar-benar butuh. Panduan menentukan penerima bakti secara tepat: bertanya ke pengurus setempat, memverifikasi kebutuhan, menyesuaikan kemampuan regu, dan menindaklanjuti sesudahnya.",
      thumbnailUrl: "/api/articles/kontribusi-bakti-sosial-pramuka-yang-tepat-sasaran-cara-men-833889ea-8444-49dc-a2ee-4f04cd52d478/cover",
      thumbnailAlt: "Sampul artikel Bakti Sosial Pramuka yang Tepat Sasaran: Cara Menentukan Siapa yang Benar-Benar Butuh",
      content: `Bakti sosial yang paling sering gagal bukan yang dananya kecil, melainkan yang penerimanya salah. Paket dibagikan ke orang yang tidak membutuhkan, sementara keluarga yang benar-benar kesulitan justru tidak terdata. Agar bakti tidak menjadi sekadar acara foto bersama, penerima harus ditentukan dengan cara yang benar — sebelum satu paket pun dibeli.

Artikel ini fokus pada satu hal: cara menentukan siapa yang benar-benar butuh. Untuk contoh bentuk-bentuk proyek bakti, pembina bisa melihat artikel proyek bakti masyarakat untuk SKU Penegak yang sudah terbit di situs ini.

Mulai dari Pertanyaan, Bukan dari Barang

Kesalahan paling umum adalah memulai dari barang: "kita punya dana sekian, kita beli paket sembako, lalu kita cari penerimanya." Urutan itu terbalik. Urutan yang benar dimulai dari pertanyaan: siapa di lingkungan sekitar yang sedang kesulitan, dan kesulitan apa yang mereka alami?

Bakti yang tepat sasaran selalu dimulai dari kebutuhan penerima, bukan dari kemudahan pelaksana. Bentuk bantuan yang paling mudah dilakukan — misalnya membagikan paket yang sama ke semua orang — sering kali bukan bentuk bantuan yang paling dibutuhkan.

Bertanya ke Pengurus Setempat

Sumber informasi terbaik tentang siapa yang membutuhkan bukanlah asumsi regu, melainkan pengurus setempat: ketua RT, ketua RW, kader posyandu, pengurus masjid atau tempat ibadah, dan karang taruna. Mereka tahu siapa warga yang sedang sakit berkepanjangan, siapa yang kehilangan pekerjaan, siapa lansia yang tinggal sendiri, dan siapa yang baru tertimpa musibah.

Datangi mereka dengan sikap meminta arahan, bukan memberitahu rencana. Jelaskan kemampuan regu secara jujur — berapa orang, berapa dana, bantuan apa yang bisa diberikan — lalu mintalah mereka mengusulkan penerima yang paling membutuhkan. Pengurus setempat juga bisa mencegah kesalahan memalukan, seperti memberi bantuan ke keluarga yang sebenarnya mampu, atau melewatkan keluarga yang paling membutuhkan karena tidak pernah bersuara.

Memverifikasi Kebutuhan, Bukan Sekadar Nama

Nama dari pengurus setempat masih perlu diverifikasi dengan kunjungan singkat. Kunjungan ini bukan inspeksi yang menghakimi, melainkan silaturahmi: berbincang, melihat kondisi, dan mendengar langsung apa yang mereka butuhkan.

Verifikasi penting karena kebutuhan tiap keluarga berbeda. Satu keluarga mungkin paling membutuhkan sembako, keluarga lain paling membutuhkan bantuan membersihkan rumah pasca banjir, keluarga lain lagi paling membutuhkan pendampingan belajar untuk anaknya. Bakti yang memaksakan satu bentuk bantuan untuk semua penerima adalah bakti yang tidak mendengarkan.

Catat hasil kunjungan dengan sederhana: nama keluarga, kondisi yang ditemui, kebutuhan yang disampaikan, dan bentuk bantuan yang disepakati. Catatan ini menjadi dasar pembagian tugas regu — dan menjadi bukti pertanggungjawaban kepada donatur.

Menyesuaikan Kemampuan Regu

Setelah kebutuhan terpetakan, sesuaikan dengan kemampuan regu secara realistis. Lebih baik membantu lima keluarga dengan tuntas daripada dua puluh keluarga dengan setengah-setengah. Bila kebutuhan penerima melebihi kemampuan regu, jangan memaksakan: sampaikan dengan jujur, bantu sebagian yang paling mendesak, dan rujuk sisanya ke pihak yang lebih mampu — misalnya melalui pengurus setempat.

Penyesuaian ini juga berlaku untuk waktu. Bakti yang membutuhkan tindak lanjut — misalnya pendampingan belajar selama sebulan — hanya boleh dijanjikan bila regu benar-benar bisa hadir selama itu. Janji yang tidak ditepati lebih merusak daripada bantuan yang tidak diberikan.

Menindaklanjuti Setelah Kegiatan

Bakti tidak selesai saat paket diserahkan. Satu atau dua minggu kemudian, regu kembali mengunjungi penerima: apakah bantuan bermanfaat, apakah ada kebutuhan lanjutan, dan apakah ada yang perlu diperbaiki dari cara regu bekerja. Kunjungan lanjutan ini sering mengungkap hal yang tidak terlihat pada kunjungan pertama — dan mengubah penerima sekali menjadi hubungan yang berlanjut.

Hasil tindak lanjut dibahas dalam evaluasi regu: berapa penerima yang benar-benar terbantu, di mana proses penentuan penerima meleset, dan apa yang diperbaiki pada bakti berikutnya. Evaluasi yang jujur — termasuk mengakui penerima yang ternyata kurang tepat — adalah cara regu belajar menjadi lebih tepat sasaran dari waktu ke waktu.

Ukuran Keberhasilan yang Sebenarnya

Bakti sosial yang tepat sasaran tidak diukur dari jumlah paket yang dibagikan atau jumlah foto yang diunggah. Ia diukur dari satu pertanyaan sederhana: apakah bantuan sampai ke orang yang benar-benar membutuhkannya, dalam bentuk yang benar-benar mereka butuhkan?

Bila jawabannya ya, bakti itu berhasil — berapa pun jumlahnya. Dan bila regu sudah terbiasa menentukan penerima dengan cara ini, setiap bakti berikutnya akan semakin tepat, semakin dihormati warga, dan semakin bermakna bagi pesertanya sendiri.`,
      category: categories[6],
      tags: [{ id: "bakti-sosial", name: "bakti sosial" }, { id: "kegiatan-pramuka", name: "kegiatan pramuka" }, { id: "penggalang", name: "penggalang" }, { id: "penegak", name: "penegak" }, { id: "masyarakat", name: "masyarakat" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-66635571-2349-4b10-ad0e-b1593883bd27",
      slug: "kontribusi-dari-rencana-sampai-evaluasi-enam-tahap-mengelol-66635571-2349-4b10-ad0e-b1593883bd27",
      permalinkSlug: "enam-langkah-penerapan-manajemen-risiko-alam-terbuka",
      title: "Dari Rencana Sampai Evaluasi: Enam Tahap Mengelola Risiko Kegiatan Alam",
      kind: "artikel",
      excerpt: "Manajemen risiko bukan dokumen yang dibuat sekali lalu disimpan. Ia alur kerja enam tahap yang berjalan dari sebelum kegiatan dimulai sampai setelah kegiatan selesai dan dievaluasi.",
      thumbnailUrl: "/api/articles/kontribusi-dari-rencana-sampai-evaluasi-enam-tahap-mengelol-66635571-2349-4b10-ad0e-b1593883bd27/cover",
      thumbnailAlt: "Sampul artikel Dari Rencana Sampai Evaluasi: Enam Tahap Mengelola Risiko Kegiatan Alam",
      content: `Bukan Dokumen, Melainkan Alur Kerja

Manajemen risiko sering disalahartikan sebagai berkas yang cukup dibuat sekali, ditandatangani, lalu disimpan. Padahal ia adalah alur kerja yang hidup: dimulai sejak kegiatan dirancang, dijaga selama kegiatan berjalan, dan ditutup dengan evaluasi setelah kegiatan selesai. Enam tahap berikut bisa dipakai sebagai kerangka kerja untuk kegiatan luar ruang apa pun, dari jelajah satu hari sampai perkemahan beberapa hari.

Tahap 1: Kenali Bahayanya Sejak Perencanaan

Segera setelah rute dan bentuk kegiatan ditetapkan, susun daftar kemungkinan bahaya untuk tiap segmen: penyeberangan sungai, tanjakan terjal, area terbuka yang panas, atau titik-titik yang jauh dari akses kendaraan. Libatkan pembina pendamping dalam penyusunan daftar ini — makin banyak sudut pandang, makin sedikit titik buta. Gunakan lima kelompok sumber risiko dari artikel sebelumnya sebagai panduan agar tidak ada kelompok yang terlewat.

Tahap 2: Taksir Tingkatnya Secara Realistis

Setiap bahaya yang terdaftar kemudian ditaksir: seberapa mungkin ia terjadi dalam kondisi kegiatan yang direncanakan, seberapa parah dampaknya bila benar-benar terjadi, dan seberapa sulit penyelamatan bila korban berada di titik itu. Penaksiran ini harus realistis — tidak meremehkan, tidak pula membesar-besarkan. Hasilnya adalah gambaran kegiatan mana yang berisiko rendah, sedang, atau tinggi, dan bagian mana yang butuh perhatian lebih.

Tahap 3: Cegah dan Kurangi

Untuk bahaya yang risikonya tinggi, susun langkah pencegahan dan mitigasi: ubah rute, geser jadwal menghindari cuaca buruk, tambah jumlah pendamping, siapkan perlengkapan pengaman, atau sederhanakan aktivitasnya. Prinsipnya sederhana: bila risikonya tidak bisa dihilangkan, ia harus ditekan sampai ke tingkat yang bisa diterima — dan caranya dicatat, bukan hanya diniatkan.

Tahap 4: Siapkan Rencana Tanggap Darurat

Meski semua pencegahan sudah dilakukan, kemungkinan terburuk tetap harus disiapkan. Rencana tanggap darurat (SOP) menjawab pertanyaan-pertanyaan mendasar: siapa yang melakukan apa saat keadaan darurat terjadi, ke mana korban dievakuasi, di mana titik kumpulnya, bagaimana menghubungi puskesmas atau rumah sakit terdekat, dan siapa yang menghubungi orang tua peserta. SOP ini harus diketahui seluruh pembina pendamping, bukan hanya penanggung jawab kegiatan.

Tahap 5: Awasi Secara Aktif Selama Kegiatan

Rencana yang bagus tidak berguna bila ditinggalkan di tenda. Selama kegiatan, pembina mengawasi secara aktif: memeriksa kondisi peserta berkala, memantau perubahan cuaca, dan memastikan aturan tetap dijalankan. Pengawasan aktif juga berarti berani mengubah rencana di tengah jalan — memotong rute, menambah istirahat, atau menghentikan aktivitas — bila kondisi di lapangan berubah. Mengubah rencana bukan tanda gagal; itu tanda pengelolaannya bekerja.

Tahap 6: Evaluasi dan Dokumentasikan Setelah Kegiatan

Setelah kegiatan selesai, luangkan waktu untuk evaluasi: apa yang terjadi di lapangan dibanding prediksi, langkah mana yang berjalan, dan apa yang perlu diperbaiki. Hasil evaluasi didokumentasikan dan menjadi rujukan saat merancang kegiatan berikutnya. Kegiatan yang dievaluasi dengan jujur akan semakin aman dari waktu ke waktu, karena setiap angkatan belajar dari pengalaman angkatan sebelumnya.

Libatkan Peserta Sesuai Tahapannya

Manajemen risiko tidak harus menjadi urusan pembina semata. Peserta didik bisa dilibatkan secara bertahap sesuai usia dan golongannya: Penggalang diajak mengenali bahaya sederhana di sekitarnya dan mematuhi aturan keselamatan; Penegak sudah bisa dilibatkan menyusun daftar bahaya dan langkah pencegahannya. Keterlibatan ini sekaligus pendidikan karakter — peserta belajar bahwa keselamatan adalah tanggung jawab bersama, bukan sekadar perintah dari pembina.

Penutup Seri: Sembilan Sisi Penilaian

Enam tahap ini adalah kerangka kerjanya. Artikel keempat sekaligus penutup seri ini membahas alat penilaiannya: sembilan sisi yang perlu dicek agar keputusan "lanjut atau tunda" sebuah kegiatan didasarkan pada pertimbangan yang utuh, bukan sekadar perasaan.`,
      category: categories[2],
      tags: [{ id: "manajemen-risiko", name: "manajemen risiko" }, { id: "kegiatan-alam-terbuka", name: "kegiatan alam terbuka" }, { id: "sop-kegiatan", name: "sop kegiatan" }, { id: "pembina-pramuka", name: "pembina pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-c6b8085a-9e94-4138-9b33-b04b0618720f",
      slug: "kontribusi-kebun-regu-pramuka-panduan-memulai-dari-pot-atau-c6b8085a-9e94-4138-9b33-b04b0618720f",
      permalinkSlug: "kebun-regu-pramuka-pot-lahan-kecil",
      title: "Kebun Regu Pramuka: Panduan Memulai dari Pot atau Lahan Kecil",
      kind: "artikel",
      excerpt: "Kebun regu tidak membutuhkan lahan luas. Panduan memulai dari pot atau lahan kecil: menentukan tempat, memilih tanaman berdasarkan kondisi lokal, membagi jadwal perawatan, membuat catatan pertumbuhan, dan menghubungkannya dengan pelajaran sains dan pangan.",
      thumbnailUrl: "/api/articles/kontribusi-kebun-regu-pramuka-panduan-memulai-dari-pot-atau-c6b8085a-9e94-4138-9b33-b04b0618720f/cover",
      thumbnailAlt: "Sampul artikel Kebun Regu Pramuka: Panduan Memulai dari Pot atau Lahan Kecil",
      content: `Kebun regu sering tertunda karena satu anggapan: perlu lahan luas. Padahal kebun yang paling berhasil justru yang dimulai kecil — beberapa pot di sudut pangkalan, atau satu bedeng kecil di samping aula. Yang penting bukan luasnya, melainkan kepemilikannya: ada regu yang merasa kebun itu miliknya, dan ada jadwal yang memastikan kebun itu dirawat.

Artikel ini fokus pada kebun skala regu yang dimulai dari pot atau lahan kecil, dengan regu sebagai pemiliknya. Untuk gagasan kebun sekolah dalam bingkai ketahanan pangan, pembina bisa melihat artikel kebun sekolah yang sudah terbit di situs ini.

Menentukan Tempat

Tiga syarat tempat yang baik: cahaya matahari yang cukup sepanjang hari, sumber air yang terjangkau, dan keamanan dari gangguan — hewan, kendaraan, atau orang yang tidak sengaja merusak. Sudut pangkalan yang dekat dengan titik air dan mudah diawasi sering lebih baik daripada lahan luas yang jauh dan sepi.

Mulailah dengan batas yang jelas: berapa pot, atau bedeng sebesar apa. Kebun kecil yang terawat penuh jauh lebih membanggakan daripada kebun besar yang setengah terbengkalai.

Memilih Tanaman Berdasarkan Kondisi Lokal

Inilah langkah yang paling sering salah: memilih tanaman karena terlihat menarik, bukan karena cocok. Tanaman harus dipilih berdasarkan kondisi lokal — cahaya, air, media tanam, musim, dan ruang yang tersedia. Kriteria pilihannya: tahan terhadap kondisi setempat, perawatannya sesuai waktu yang dimiliki regu, dan waktu panennya tidak terlalu lama sehingga peserta sempat melihat hasilnya dalam satu semester.

Untuk jenis tanaman spesifik, jangan menebak: mintalah rekomendasi dinas pertanian atau penyuluh lokal. Mereka tahu varietas apa yang cocok untuk daerah, musim, dan media tanam setempat. Rekomendasi lokal ini adalah bagian dari pelajaran juga — bertanya kepada ahlinya adalah keterampilan, bukan kelemahan.

Membagi Jadwal Perawatan

Kebun mati bukan karena tidak ditanam, melainkan karena tidak ada yang merasa bertanggung jawab. Bagi kebun per regu: tiap regu mengadopsi beberapa pot atau satu bedeng, dengan jadwal perawatan tertulis yang ditempel di papan pangkalan — siapa menyiram hari apa, siapa membersihkan gulma minggu ini.

Jadwal harus realistis dengan kalender latihan: bila latihan hanya seminggu sekali, pilih tanaman dan media yang tidak menuntut penyiraman harian, atau atur piket tambahan yang disepakati bersama. Jadwal yang tidak realistis hanya akan dilanggar, lalu kebun ditinggalkan.

Membuat Catatan Pertumbuhan

Setiap regu memegang buku catatan kebun: tanggal tanam, tinggi tanaman setiap minggu, jumlah daun, hama yang muncul, dan tindakan yang diambil. Catatan ini dibahas singkat setiap bulan: tanaman mana yang tumbuh baik dan kenapa, mana yang bermasalah dan apa solusinya.

Catatan pertumbuhan menghubungkan kebun dengan pelajaran: sains (fotosintesis, siklus hidup, ekosistem tanah), matematika (mengukur pertumbuhan, menghitung hasil), dan pangan (dari mana makanan berasal dan berapa usaha yang dibutuhkan untuk menghasilkannya). Kebun yang dicatat adalah laboratorium hidup; kebun yang tidak dicatat hanya pajangan.

Memanen dan Merayakan

Panen, sekecil apa pun, harus dirayakan: hasil kebun dimasak bersama, dibagikan ke warga pangkalan, atau dipamerkan dengan catatan pertumbuhannya. Perayaan panen menutup lingkaran belajar — dari menanam, merawat, mencatat, sampai menikmati hasil — dan memberi alasan kuat untuk menanam lagi musim berikutnya.

Kebun regu tidak perlu besar untuk mengajarkan hal besar: tanggung jawab yang berlanjut, kesabaran menunggu hasil, dan pemahaman bahwa makanan tidak datang begitu saja. Semua itu bisa dimulai dari satu pot di sudut pangkalan.`,
      category: categories[3],
      tags: [{ id: "kebun-regu", name: "kebun regu" }, { id: "lingkungan", name: "lingkungan" }, { id: "kegiatan-pramuka", name: "kegiatan pramuka" }, { id: "penggalang", name: "penggalang" }, { id: "proyek", name: "proyek" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-fae9698c-f416-44e5-b754-16dfdd05a605",
      slug: "kontribusi-patrimonito-lencana-warisan-dunia-wosm-unesco-un-fae9698c-f416-44e5-b754-16dfdd05a605",
      permalinkSlug: "patrimonito-lencana-warisan-dunia-wosm-unesco",
      title: "Patrimonito: Lencana Warisan Dunia WOSM–UNESCO untuk Penegak dan Pandega",
      kind: "artikel",
      excerpt: "Patrimonito adalah lencana pengakuan Warisan Dunia dari WOSM dan UNESCO untuk anak muda usia 15–26 tahun. Dua tahapnya: Discovery, lalu bakti sukarela di sebuah situs Warisan Dunia — dan Indonesia punya sepuluh situs yang bisa jadi lokasi proyek.",
      thumbnailUrl: "/api/articles/kontribusi-patrimonito-lencana-warisan-dunia-wosm-unesco-un-fae9698c-f416-44e5-b754-16dfdd05a605/cover",
      thumbnailAlt: "Sampul artikel Patrimonito: Lencana Warisan Dunia WOSM–UNESCO untuk Penegak dan Pandega",
      content: `Bayangkan sebuah lencana yang diakui dua lembaga sekaligus: Organisasi Kepanduan Sedunia (WOSM) dan UNESCO. Itulah Patrimonito — lencana pengakuan Warisan Dunia yang menantang anak muda untuk belajar tentang sebuah situs Warisan Dunia, lalu berbuat nyata untuk melestarikannya.

Nama Patrimonito berasal dari bahasa Spanyol dan berarti "warisan kecil". Sosoknya — penjaga warisan muda — sudah lama menjadi maskot Program Pendidikan Warisan Dunia UNESCO. Ketika WOSM dan UNESCO bekerja sama, maskot itu menjadi lencana: Patrimonito Scout Badge.

Siapa yang Bisa Ikut?

Program ini terbuka untuk anak muda usia 15–26 tahun, baik anggota Pramuka maupun bukan. Di Indonesia, sasarannya paling pas adalah Penegak dan Pandega — golongan yang memang sedang dilatih berpikir global dan bertindak lokal.

Tidak ada syarat harus pernah ke luar negeri. Proyeknya justru dikerjakan di situs warisan yang ada di sekitar kita. Yang dibutuhkan adalah rasa ingin tahu tentang warisan budaya dan alam, serta kesediaan meluangkan waktu untuk sebuah proyek sukarela.

Dua Tahap Menuju Lencana

Jalan menuju lencana Patrimonito mengikuti dua tahap dari Scouts of the World Award, kendaraan pendidikan program ini:

1. Discovery — menemukan isu. Peserta mengikuti lokakarya Discovery dan memilih satu tantangan global yang terkait dengan sebuah situs Warisan Dunia atau situs dalam Daftar Tentatif UNESCO. Tantangan itu harus berkaitan dengan pembangunan, perdamaian, atau lingkungan. Tahap ini biasanya berlangsung beberapa hari, dan disarankan dilakukan di situs warisan itu sendiri atau di dekatnya.

2. Voluntary Service — bakti sukarela. Setelah Discovery, peserta merancang dan melaksanakan proyek sukarela di situs tersebut, lalu menulis laporan proyek. Proyek bisa dilakukan sendiri sebagai pemimpin perkemahan atau sebagai relawan dalam proyek yang sudah disiapkan — termasuk proyek World Heritage Volunteers.

Setelah kedua tahap selesai dan laporan diterima, peserta berhak atas lencana Patrimonito dan sertifikatnya. Mereka juga tercatat dalam jaringan Scouts of the World Award.

Desain lencananya sendiri bercerita: bentuk persegi yang terinspirasi lambang Warisan Dunia, dengan sosok Patrimonito di tengah, logo UNESCO dan lambang Pramuka Dunia, serta warna biru UNESCO dan ungu WOSM yang seimbang — simbol dua organisasi yang bekerja bersama.

Sepuluh Situs Warisan Dunia di Indonesia

Indonesia memiliki sepuluh situs dalam Daftar Warisan Dunia UNESCO — enam budaya dan empat alam:

• Budaya: Candi Borobudur, Candi Prambanan, Situs Manusia Purba Sangiran, Lansekap Budaya Provinsi Bali (Subak), Warisan Tambang Batubara Ombilin di Sawahlunto, Sumbu Kosmologis Yogyakarta.

• Alam: Taman Nasional Ujung Kulon, Taman Nasional Komodo, Taman Nasional Lorentz, Warisan Hutan Hujan Tropis Sumatra.

Artinya, hampir setiap Kwartir Daerah punya situs yang terjangkau untuk dijadikan lokasi proyek. Ambalan di Yogyakarta bisa bekerja di sekitar Sumbu Kosmologis; Racana di Jawa Tengah bisa memilih Borobudur atau Sangiran; satuan di Sumatra bisa mengangkat hutan hujan tropis.

Ide Proyek untuk Ambalan dan Racana

Proyek Patrimonito tidak harus besar. Yang penting nyata, terdokumentasi, dan bermanfaat bagi situs serta masyarakat sekitarnya. Beberapa contoh:

• Dokumentasi dan cerita: mewawancarai juru kunci, pemandu, atau warga sekitar situs, lalu menyusunnya menjadi panduan wisata edukasi sederhana atau konten media sosial.

• Bakti dan bersih situs: kerja bakti membersihkan area situs bersama pengelola, lengkap dengan pemilahan sampah dan pencatatan temuan.

• Kampanye kesadaran: pameran foto, pojok warisan di sanggar, atau sesi berbagi di sekolah tentang nilai dan ancaman yang dihadapi situs tersebut.

• Pendampingan wisata: membantu pengelola menyambut pengunjung pada hari-hari ramai, misalnya dengan menjadi pemandu cilik untuk rombongan pelajar.

Setiap proyek sebaiknya dikaitkan dengan satu tantangan global yang jelas — misalnya pelestarian lingkungan, pendidikan, atau perdamaian antarbudaya — karena itulah yang dinilai dalam tahap Discovery.

Cara Memulai di Gudep

• Diskusikan di Dewan Ambalan atau Racana: pilih satu situs yang paling dekat dan satu isu yang paling dirasakan di sana.

• Hubungi pengelola situs: sampaikan rencana proyek dan mintalah izin serta pendampingan. Pengelola situs biasanya menyambut baik inisiatif anak muda.

• Tunjuk koordinator: satu orang Penegak atau Pandega menjadi penanggung jawab, didampingi Pembina sebagai pendamping — bukan sebagai pelaksana.

• Susun rencana tertulis: tujuan, jadwal, pembagian tugas, kebutuhan dana, dan cara mendokumentasikan kegiatan.

• Laksanakan, laporkan, bagikan: selesaikan proyek, tulis laporannya, dan bagikan hasilnya — misalnya lewat media sosial atau dibagikan ke jaringan Scouts of the World Award.

Patrimonito bukan sekadar lencana untuk disematkan di seragam. Ia adalah cara Pramuka ikut menjaga warisan yang menjadi milik bersama umat manusia — dimulai dari situs yang ada di halaman belakang kita sendiri.

Sumber

• Patrimonito – Better World Framework, WOSM (https://sdgs.scout.org/challenges/patrimonito/nso)

• Better World Framework – World Scouting (https://sdgs.scout.org/post/better-world-framework-39)

• World Heritage Education Programme – UNESCO (https://whc.unesco.org/en/wheducation/)`,
      category: categories[7],
      tags: [{ id: "patrimonito", name: "patrimonito" }, { id: "wosm", name: "wosm" }, { id: "unesco", name: "unesco" }, { id: "warisan-dunia", name: "warisan dunia" }, { id: "penegak", name: "penegak" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-8bc47c44-d1ef-4825-8cd7-a99000440d67",
      slug: "kontribusi-revitalisasi-saka-tujuan-pembinaan-anggota-satua-8bc47c44-d1ef-4825-8cd7-a99000440d67",
      permalinkSlug: "revitalisasi-saka-tujuan-pembinaan-anggota-saka",
      title: "Revitalisasi Saka: Tujuan Pembinaan Anggota Satuan Karya",
      kind: "artikel",
      excerpt: "Menurut Pasal 4 Jukran 03 Tahun 2021, pembinaan Saka membentuk warga negara yang cinta tanah air, aktif, produktif, dan kreatif — dengan tiga arah: karakter kebangsaan, karakter kepribadian, dan penguasaan kompetensi.",
      thumbnailUrl: "/api/articles/kontribusi-revitalisasi-saka-tujuan-pembinaan-anggota-satua-8bc47c44-d1ef-4825-8cd7-a99000440d67/cover",
      thumbnailAlt: "Sampul artikel Revitalisasi Saka: Tujuan Pembinaan Anggota Satuan Karya",
      content: `Kwartir Nasional Gerakan Pramuka telah mengeluarkan Petunjuk Penyelenggaraan Gerakan Pramuka Nomor 03 Tahun 2021 tentang Peraturan Satuan Karya. Peraturan ini menggantikan Petunjuk Penyelenggaraan tentang Satuan Karya Pramuka (Saka) yang ditetapkan dengan Keputusan Kwarnas Gerakan Pramuka Nomor 170.A Tahun 2008, yang dianggap sudah tidak sesuai lagi dengan kebutuhan dan perkembangan Gerakan Pramuka.

Mengacu pada Jukran Nomor 03 Tahun 2021, khususnya Pasal 4 tentang tujuan dan sasaran pembinaan Saka, tujuan pembinaan Saka adalah membentuk anggota Saka agar menjadi warga negara yang cinta tanah air, aktif, produktif dan kreatif, memiliki jiwa kerelawanan, kewirausahaan, kemandirian dan profesionalisme, dengan menguasai kompetensi dan kecakapan hidup dalam bidang ilmu pengetahuan, teknologi, seni, etika dan sikap kerja, serta menguasai keahlian dan keterampilan fungsional di bidang tertentu yang selaras dengan perkembangan zaman — yang menjadi solusi untuk memperoleh pendidikan nonformal yang unggul dan berkualitas.

Tiga Arah Tujuan Pembinaan Anggota Saka

Berdasarkan tujuan sebagaimana tercantum dalam Jukran 03 tentang Peraturan Satuan Karya, arah tujuan pembinaan anggota Saka dapat dikelompokkan dalam tiga hal berikut.

Karakter kebangsaan. Membina anggota Satuan Karya Pramuka agar memiliki karakter kebangsaan yang kuat, seperti cinta tanah air, aktif membangun masyarakat, produktif dalam mengelola kekayaan alam dan seisinya untuk meningkatkan kesejahteraan hidup, serta kreatif dalam menciptakan dan mengelola alam dan seisinya untuk kemajuan bersama. Anggota Saka tidak hanya dididik untuk dirinya sendiri, tetapi juga untuk memberi manfaat bagi lingkungannya.

Karakter kepribadian. Membina anggota Satuan Karya Pramuka agar memiliki jiwa kerelawanan, kewirausahaan, dan profesionalisme, sehingga menjadi pribadi yang mandiri dalam kehidupannya. Tiga jiwa ini saling melengkapi: relawan yang mau berbagi, wirausahawan yang mampu menciptakan peluang, dan profesional yang bekerja dengan standar dan tanggung jawab.

Penguasaan kompetensi (skill). Membina anggota Satuan Karya Pramuka agar menguasai kompetensi dan kecakapan hidup dalam bidang ilmu pengetahuan, teknologi, seni, etika dan sikap kerja, serta menguasai keahlian dan keterampilan fungsional di bidang tertentu yang selaras dengan perkembangan zaman. Kompetensi inilah yang membuat lulusan Saka diakui — bukan sekadar pernah ikut kegiatan, tetapi benar-benar mampu bekerja di bidangnya.

Tahapan Pembinaan Anggota Saka

Pada Lampiran 3 Jukran Gerakan Pramuka Nomor 03 Tahun 2021, proses dan tahapan pembinaan anggota Saka digambarkan sebagai perjalanan bertahap. Keanggotaan Saka idealnya berlangsung antara enam bulan sampai dua belas bulan.

Namun demikian, para anggota Saka yang ingin mengembangkan diri lebih lanjut bisa terus menjadi anggota Saka untuk mendalami kompetensi sesuai keinginannya, hingga kompetensi tersebut layak diuji oleh lembaga lain untuk memperoleh sertifikasi kompetensi. Dengan begitu, Saka bukan sekadar tempat singgah, melainkan jalur pembinaan yang bisa mengantar anggotanya sampai pada pengakuan formal atas keahliannya.

Apa Artinya bagi Pembina

Tujuan pembinaan Saka yang dirumuskan dalam Pasal 4 memberi pembina tiga pertanyaan untuk menguji setiap program: apakah kegiatan ini membentuk karakter kebangsaan, apakah ia menumbuhkan kemandirian dan jiwa kerelawanan, dan apakah ia menambah kompetensi yang benar-benar berguna? Program yang hanya mengisi waktu tanpa menjawab ketiganya perlu ditinjau ulang.

Tiga arah itu juga menjelaskan mengapa Saka berbeda dari ekstrakurikuler biasa. Anggota Saka tidak hanya belajar keterampilan, tetapi belajar menjadi warga negara yang aktif dan produktif — yang mengelola kekayaan alam untuk kesejahteraan bersama, menciptakan peluang usaha, dan siap mengabdi sebagai relawan profesional. Itulah ukuran keberhasilan pembinaan Saka yang sesungguhnya.

Artikel ini adalah bagian pertama dari seri Revitalisasi Satuan Karya Pramuka. Baca juga: Kompetensi Lulusan Pendidikan Saka, Tata Cara Mendirikan Pangkalan Saka, dan Pengelolaan Pangkalan Saka.`,
      category: categories[1],
      tags: [{ id: "saka", name: "saka" }, { id: "satuan-karya", name: "satuan karya" }, { id: "pembinaan", name: "pembinaan" }, { id: "pendidikan-kepramukaan", name: "pendidikan kepramukaan" }],
      isEditorPick: false,
    },
    {
      author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-03",
      publishedAt: "2026-12-03",
      id: "kontribusi-9cf4aa2a-f61f-440b-ba6c-e5d7fc0f0bf3",
      slug: "kontribusi-revitalisasi-saka-kompetensi-lulusan-pendidikan-9cf4aa2a-f61f-440b-ba6c-e5d7fc0f0bf3",
      permalinkSlug: "revitalisasi-saka-kompetensi-lulusan-pendidikan-saka",
      title: "Revitalisasi Saka: Kompetensi Lulusan Pendidikan Saka",
      kind: "artikel",
      excerpt: "Tiga kompetensi lulusan pendidikan Saka menurut Jukran 03/2021: job creation, vokasional, dan kader pembangunan bangsa sebagai relawan profesional.",
      thumbnailUrl: "/api/articles/kontribusi-revitalisasi-saka-kompetensi-lulusan-pendidikan-9cf4aa2a-f61f-440b-ba6c-e5d7fc0f0bf3/cover",
      thumbnailAlt: "Sampul artikel Revitalisasi Saka: Kompetensi Lulusan Pendidikan Saka",
      content: `Kwartir Nasional Gerakan Pramuka telah mengeluarkan Petunjuk Penyelenggaraan Gerakan Pramuka Nomor 03 Tahun 2021 tentang Peraturan Satuan Karya. Peraturan ini menggantikan Petunjuk Penyelenggaraan tentang Satuan Karya Pramuka (Saka) yang ditetapkan dengan Keputusan Kwarnas Gerakan Pramuka Nomor 170.A Tahun 2008, yang dianggap sudah tidak sesuai lagi dengan kebutuhan dan perkembangan Gerakan Pramuka.

Mengacu pada Jukran Nomor 03 Tahun 2021, khususnya Bab X Pasal 61, capaian pembelajaran atau kompetensi yang diharapkan dikuasai atau dimiliki oleh anggota Saka terdiri dari kompetensi job creation, vokasional, dan kader pembangunan bangsa — baik yang mampu bekerja sebagai relawan profesional atau talents scouting (sumber rekrutmen) lembaga-lembaga negara. Proses pembinaan Saka harus berbasis kompetensi yang fungsional, sehingga lulusan pendidikan Saka diakui oleh masyarakat ataupun lembaga-lembaga calon penggunanya.

Kata kuncinya adalah fungsional: kompetensi yang dilatih di Saka harus bisa dipakai, bukan sekadar dihafal. Anggota yang mengikuti pembinaan selama dua tahun diharapkan pulang dengan keterampilan nyata — entah itu menciptakan lapangan kerja, menjalankan sebuah profesi, atau memimpin program kerelawanan di masyarakatnya.

Job Creation: Pendidikan Kewirausahaan

Job creation atau pendidikan kewirausahaan adalah pembinaan untuk membekali anggota Saka agar setelah mengikuti pembinaan memiliki kompetensi sehingga mampu menciptakan lapangan kerja berbasis entrepreneurship, khususnya bidang socioentrepreneurship, technoentrepreneurship, dan ecoentrepreneurship.

Setidaknya terdapat empat kompetensi utama yang harus dimiliki oleh seorang entrepreneur dan menjadi materi dalam latihan Saka, yaitu:

• Kompetensi teknik, yaitu kemampuan merancang bangun berupa produk atau sistem operasi yang bisa dijual atau laku di pasar.

• Kompetensi marketing, yaitu kemampuan menemukan pasar, mengidentifikasi pelanggan, mengembangkan strategi penjualan (luring maupun daring), serta menjaga dan mengembangkan kelangsungan usaha.

• Kompetensi finansial, yaitu kemampuan mengelola keuangan usaha, mencari dan mendapatkan modal, mengembangkan modal, serta mengatur penggunaan uang secara tepat dan benar.

• Kompetensi human relations, yaitu kemampuan mengembangkan hubungan personal secara bertanggung jawab — baik hubungan dengan pelanggan, pemasok, pemilik modal, maupun hubungan dengan masyarakat secara luas.

Untuk mendukung kegiatan job creation, pangkalan Saka harus mampu menjalin kerja sama dengan tokoh masyarakat, dunia usaha, dan dunia industri, baik untuk membantu pelatihan menciptakan produk, memasarkan, maupun manajemen keuangan. Dapat pula setiap pangkalan menciptakan satu produk unggulan dan memiliki bapak asuh, baik dari kalangan masyarakat, dunia industri, maupun dunia usaha.

Vokasional: Pendidikan untuk Bekerja

Pendidikan vokasional dapat diartikan sebagai "pendidikan untuk bekerja". Melalui pembinaan ini diharapkan anggota Saka memiliki kompetensi dan kecakapan hidup untuk melaksanakan pekerjaan atau menjabat profesi tertentu. Pendidikan vokasional disebut juga dengan pendidikan keahlian.

Melalui pendidikan keahlian, para anggota Saka diharapkan mampu mengembangkan aspek: pemahaman dan penerapan ilmu pengetahuan dan praktik keahlian profesional tertentu; menguasai kompetensi dan keterampilan fungsional di bidang tertentu; memiliki etika profesi dan sikap kerja yang positif dan produktif; memiliki sikap tanggung jawab terhadap orang lain; mampu mengembangkan keterlibatan dalam pengembangan profesi; dan sikap belajar sepanjang hayat.

Pembinaan anggota Saka berbasis keahlian sangat beragam, mulai dari profesi di bidang kehutanan, lingkungan hidup, pertanian, kebaharian, kedirgantaraan, media kreatif, dan sebagainya.

Kader Pembangunan Bangsa: Relawan Profesional

Pendidikan menjadi kader pembangunan bangsa atau warga negara aktif adalah pembinaan anggota Saka agar memiliki kompetensi atau kecakapan hidup untuk melaksanakan kerja kerelawanan dalam bidang pengembangan dan pemberdayaan masyarakat. Melalui pendidikan ini, pembinaan anggota Saka juga membekali anggota agar menjadi "sumber rekrutmen" tenaga terlatih yang siap mengikuti seleksi menjadi abdi negara, baik ASN maupun TNI/POLRI.

Dalam hal pendidikan kerelawanan, para anggota Saka dilatih pemahaman dan keterampilannya tentang tugas dan etika relawan, bekerja dengan tim, merencanakan dan melaksanakan program, membangun jaringan, pengorganisasian tim, dan melaksanakan evaluasi program kerelawanan. Ke depan, kerelawanan harus dilaksanakan dengan prinsip dan kerja profesional — tuntutan inilah yang kemudian melahirkan istilah dan profesi "relawan profesional".

Artikel ini adalah bagian kedua dari seri Revitalisasi Satuan Karya Pramuka. Baca juga: Tujuan Pembinaan Anggota Satuan Karya, Tata Cara Mendirikan Pangkalan Saka, dan Pengelolaan Pangkalan Saka.`,
      category: categories[1],
      tags: [{ id: "saka", name: "saka" }, { id: "satuan-karya", name: "satuan karya" }, { id: "kompetensi", name: "kompetensi" }, { id: "pendidikan-kepramukaan", name: "pendidikan kepramukaan" }],
      isEditorPick: false,
    },
    {
      author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-03",
      publishedAt: "2026-12-03",
      id: "kontribusi-701582f2-052f-4cee-bd9b-0ab6854f2bc4",
      slug: "kontribusi-revitalisasi-saka-tata-cara-mendirikan-pangkalan-701582f2-052f-4cee-bd9b-0ab6854f2bc4",
      permalinkSlug: "revitalisasi-saka-tata-cara-mendirikan-pangkalan-saka",
      title: "Revitalisasi Saka: Tata Cara Mendirikan Pangkalan Saka",
      kind: "artikel",
      excerpt: "Tata cara mendirikan Pangkalan Saka menurut Jukran 03/2021: siapa pemrakarsa, lokasi administratif dan fisik, pengesahan, dan Sanggar Bakti.",
      thumbnailUrl: "/api/articles/kontribusi-revitalisasi-saka-tata-cara-mendirikan-pangkalan-701582f2-052f-4cee-bd9b-0ab6854f2bc4/cover",
      thumbnailAlt: "Sampul artikel Revitalisasi Saka: Tata Cara Mendirikan Pangkalan Saka",
      content: `Kwartir Nasional Gerakan Pramuka telah mengeluarkan Petunjuk Penyelenggaraan Gerakan Pramuka Nomor 03 Tahun 2021 tentang Peraturan Satuan Karya. Peraturan ini menggantikan Petunjuk Penyelenggaraan tentang Satuan Karya Pramuka (Saka) yang ditetapkan dengan Keputusan Kwarnas Gerakan Pramuka Nomor 170.A Tahun 2008, yang dianggap sudah tidak sesuai lagi dengan kebutuhan dan perkembangan Gerakan Pramuka.

Salah satu isi petunjuk penyelenggaraan tersebut adalah tata cara mendirikan Pangkalan Satuan Karya Pramuka. Pangkalan Saka merupakan ujung tombak pembinaan atau pelaksana layanan pembinaan Satuan Karya Pramuka kepada para anggota. Dengan kedudukan seperti ini, keberadaan pangkalan Saka sangat penting artinya dan menjadi tolok ukur terlaksana atau tidaknya pembinaan Saka.

Siapa yang Berinisiatif Mendirikan

Mengacu pada Pasal 33 Jukran Nomor 03 Tahun 2021, inisiatif pendirian Pangkalan Satuan Karya Pramuka dapat dilaksanakan oleh:

• Pimpinan Saka Tingkat Nasional bersama Kwarnas, yang dimaksudkan sebagai laboratorium "Pangkalan Saka Percontohan Tingkat Nasional". Dalam mendirikan pangkalan percontohan, Pimpinan Saka Nasional bersama Kwarnas menjalin kerja sama dengan Kwarda, Kwarcab, dan Kwarran serta Pinsaka Daerah dan Pinsaka Cabang. Tugas dan wewenang masing-masing pihak dapat diatur dalam Petunjuk Teknis Pendirian Pangkalan Saka Percontohan Tingkat Nasional.

• Pimpinan Saka Tingkat Daerah bersama Kwarda, yang dimaksudkan sebagai laboratorium "Pangkalan Saka Percontohan Tingkat Daerah". Dalam mendirikan pangkalan percontohan daerah, Pimpinan Saka Daerah bersama Kwarda menjalin kerja sama dengan Kwarcab dan Kwarran serta Pinsaka Cabang. Tugas dan wewenang masing-masing pihak dapat diatur dalam Petunjuk Teknis Pendirian Pangkalan Saka Percontohan Tingkat Daerah.

• Pimpinan Saka Tingkat Cabang bersama Kwarcab, yang menjalin kerja sama dengan Kwarran atau langsung berkoordinasi dengan para Pembina Ambalan dan Racana serta para Penegak dan Pandega yang berinisiatif mendirikan Pangkalan Saka di wilayahnya sesuai ketentuan yang berlaku.

Pangkalan Saka Percontohan

Pangkalan Saka Percontohan adalah pangkalan Saka yang pembentukan, pembinaan, dan pengembangannya dibantu secara langsung oleh Pimpinan Saka Nasional maupun Pimpinan Saka Daerah. Bantuan dimaksud mulai dari supervisi, evaluasi, dan monitoring tata kelola serta implementasi kurikulum (penerapan SKK/TKK Saka) hingga bantuan dalam bentuk bantuan SDM terlatih, sarana prasarana latihan, sarana dan prasarana praktik, kerja sama kemitraan, maupun pendanaan.

Pangkalan Saka Percontohan yang dianggap sudah mampu mandiri dan berkembang sesuai standar yang ditetapkan, selanjutnya diserahkan pembinaan dan pengembangannya kepada Pimpinan Saka Cabang, Kwarcab, maupun Kwarran. Dengan demikian, Pangkalan Saka Percontohan menjadi Pangkalan Saka reguler, dengan keterlibatan Pimpinan Saka Nasional dan Pimpinan Saka Daerah sesuai hierarki yang telah ditetapkan.

Lokasi dan Kedudukan Pangkalan Saka

Lokasi Pangkalan Saka dapat dibedakan menjadi dua. Pertama, lokasi secara administratif, pembinaan, dan pengembangan. Kedua, lokasi dalam arti fisik, yaitu tempat para anggota Saka berkumpul, berlatih, mengembangkan diri, dan juga semacam kantor untuk penyelenggaraan tata kelola organisasi dan administrasi Pangkalan Saka.

Lokasi administratif. Pangkalan Saka berkedudukan di bawah koordinasi, pembinaan, dan pengawasan Kwarran atau Kwarcab. Kwartir Cabang yang memiliki wilayah luas — terdiri dari beberapa kecamatan dan tiap kecamatan terdapat potensi atau instansi pengampu Saka — maka Pangkalan Saka di samping didirikan di tingkat Kwartir Cabang dapat pula didirikan di tingkat Kwartir Ranting. Contohnya: Pangkalan Saka Bakti Husada didirikan di Puskesmas, Pangkalan Saka Bhayangkara didirikan di Polsek, dan Pangkalan Saka Wira Kartika didirikan di Koramil.

Lokasi fisik. Pangkalan Saka dapat menggunakan sarana prasarana kantor, pusdiklat, laboratorium, kantor UPT, Balai Besar, dan berbagai sarana prasarana lain yang dimiliki lembaga atau kementerian atau pemerintah pusat pengampu Saka yang berada di wilayah kabupaten/kota atau kecamatan; sarana prasarana serupa yang dimiliki lembaga atau dinas provinsi yang terkait dengan pembinaan Saka; sarana prasarana yang dimiliki lembaga atau dinas kabupaten/kota yang terkait dengan pembinaan Saka; serta sarana prasarana BUMN/BUMD yang terkait dengan lembaga, kementerian, atau dinas pengampu Saka.

Sebagaimana tercantum dalam Pasal 34 Jukran 03 Tahun 2021, pengesahan Pangkalan Saka merupakan wewenang Kwartir Cabang atau Kwarran atas usulan para pemrakarsa.

Sanggar Bakti dan Organisasi Pangkalan

Mengacu pada Pasal 21 Jukran 03 Tahun 2021, Pangkalan Saka dikelola dengan prinsip dari, oleh, dan untuk Pramuka Penegak/Pandega di bawah bimbingan orang dewasa. Penamaan Pangkalan Saka dapat berasal dari nama pahlawan bangsa, tokoh budaya, tokoh ilmu pengetahuan, nama tanaman langka, dan jenis teknologi yang disesuaikan dengan bidang pembinaan masing-masing Saka.

Pangkalan Saka dapat membentuk sekretariat atau tempat kegiatan yang disebut Sanggar Bakti Saka. Dalam bagian penjelasan Jukran 03 Tahun 2021 disebutkan bahwa Pangkalan Saka disebut pula Sanggar Bakti Saka, sebagai wadah untuk menghimpun anggota Saka berlatih dan mengembangkan diri sesuai bidang Saka yang diminatinya.

Organisasi Pangkalan Saka terdiri dari Majelis Pembimbing Saka, Pimpinan Pangkalan Saka, Dewan Saka, dan Dewan Kehormatan Saka. Uraian tugas masing-masing bagian dapat dilihat pada Pasal 21 ayat 5, 6, 7, 8, dan 9 Jukran 03 Tahun 2021, sedangkan organigram Pangkalan Saka tercantum dalam Lampiran II Jukran 03 Tahun 2021. Organigram tersebut bersifat acuan — masing-masing Pangkalan Saka dapat mengembangkannya sesuai situasi dan kondisi yang ada.

Artikel ini adalah bagian ketiga dari seri Revitalisasi Satuan Karya Pramuka. Baca juga: Tujuan Pembinaan Anggota Satuan Karya, Kompetensi Lulusan Pendidikan Saka, dan Pengelolaan Pangkalan Saka.`,
      category: categories[1],
      tags: [{ id: "saka", name: "saka" }, { id: "satuan-karya", name: "satuan karya" }, { id: "pangkalan-saka", name: "pangkalan saka" }, { id: "organisasi-pramuka", name: "organisasi pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-03",
      publishedAt: "2026-12-03",
      id: "kontribusi-00a31b86-0291-4339-9ba5-ed2f6919b3d5",
      slug: "kontribusi-revitalisasi-saka-pengelolaan-pangkalan-saka-00a31b86-0291-4339-9ba5-ed2f6919b3d5",
      permalinkSlug: "revitalisasi-saka-pengelolaan-pangkalan-saka",
      title: "Revitalisasi Saka: Pengelolaan Pangkalan Saka",
      kind: "artikel",
      excerpt: "Cara mengelola Pangkalan atau Sanggar Bakti Saka: keanggotaan, Dewan Saka, peran Pamong dan Instruktur, serta kerja sama untuk peningkatan kapasitas.",
      thumbnailUrl: "/api/articles/kontribusi-revitalisasi-saka-pengelolaan-pangkalan-saka-00a31b86-0291-4339-9ba5-ed2f6919b3d5/cover",
      thumbnailAlt: "Sampul artikel Revitalisasi Saka: Pengelolaan Pangkalan Saka",
      content: `Kwartir Nasional Gerakan Pramuka telah mengeluarkan Petunjuk Penyelenggaraan Gerakan Pramuka Nomor 03 Tahun 2021 tentang Peraturan Satuan Karya. Peraturan ini menggantikan Petunjuk Penyelenggaraan tentang Satuan Karya Pramuka (Saka) yang ditetapkan dengan Keputusan Kwarnas Gerakan Pramuka Nomor 170.A Tahun 2008. Salah satu pertimbangan penggantian ini adalah Jukran Nomor 170.A dianggap sudah tidak sesuai lagi dengan kebutuhan dan perkembangan Gerakan Pramuka.

Salah satu muatan dalam Petunjuk Penyelenggaraan Nomor 03 Tahun 2021 adalah pengelolaan Pangkalan atau Sanggar Bakti Saka sebagai lokasi atau ujung tombak kegiatan dan pembinaan anggota Saka. Prinsip pengelolaannya adalah "dari, oleh, dan untuk" Pramuka Penegak dan Pandega anggota Saka yang bersangkutan, di bawah pembinaan dan bimbingan Pamong dan Instruktur Saka.

Para pengurus dan anggota Dewan Saka, di bawah bimbingan Pamong dan Instruktur Saka, harus mampu membangun Pangkalan atau Sanggar Saka sebagai lingkungan pembinaan anggota Saka yang menyenangkan, saling berbagi dan bergotong royong, bersama-sama meningkatkan kecakapan hidup yang berguna bagi masa depan, serta bersama-sama mengembangkan sarana prasarana dan jaringan kerja sama dengan berbagai pihak. Pangkalan atau Sanggar Bakti Saka harus menjadi lingkungan pendidikan yang sehat dan menyenangkan untuk melatih keterampilan fungsional para anggota Saka.

Unsur-Unsur Pengelolaan Pangkalan Saka

Keanggotaan. Keanggotaan merupakan unsur penting untuk menopang keberadaan Pangkalan atau Sanggar Bakti Saka. Dalam satu pangkalan idealnya terdapat 40 anggota Saka untuk satu angkatan. Masing-masing anggota dikelompokkan dalam krida-krida yang ditetapkan secara nasional atau krida-krida yang disusun berdasarkan kearifan dan kebutuhan lokal. Dalam hal pendirian krida-krida yang bersifat lokal, Pamong dan Instruktur Saka harus melaporkannya kepada Kwartir Cabang melalui Pimpinan Saka.

Untuk menjaga kesinambungan pembinaan, setiap Pangkalan atau Sanggar Bakti Saka melaksanakan tahapan pembinaan dari masa rekrutmen, masa orientasi, masa pembinaan, hingga masa pengembangan. Jangka waktu pembinaan anggota Saka sekurang-kurangnya tiga bulan dan selama-lamanya dua tahun, sesuai Jukran 03 Tahun 2021.

Kepengurusan. Kepengurusan Pangkalan atau Sanggar Bakti Saka dilaksanakan oleh Dewan Saka yang berasal dari para anggota Saka — sekaligus sebagai penerapan prinsip "dari, oleh, dan untuk Pramuka Penegak dan Pandega". Karena itu, keaktifan dan kemampuan pengurus Dewan Saka sangat menentukan berkualitas atau tidaknya sebuah Pangkalan atau Sanggar Bakti Saka.

Peran orang dewasa. Unsur utama orang dewasa dalam pengelolaan Pangkalan atau Sanggar Bakti Saka adalah para Pamong Saka yang dibantu oleh Instruktur Saka. Dalam melaksanakan tugas pokok dan fungsinya, Pamong dan Instruktur Saka harus menerapkan sistem among: ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani.

Pimpinan Saka. Setiap Pangkalan atau Sanggar Bakti Saka berhak mengajukan bantuan kepada Pimpinan Saka Nasional, Daerah, dan Cabang. Bantuan dimaksud baik dalam bentuk sarana prasarana, materi pembinaan, narasumber belajar, pendanaan, program kegiatan, kerja sama dengan instansi lain, pemanfaatan aset kementerian atau lembaga dan dinas yang berada di daerah, baik untuk pangkalan Saka maupun tempat kegiatan Saka, serta penguatan organisasi.

Peningkatan Kapasitas Pangkalan Saka

Kerja sama dengan gudep sekitar. Para pengurus Pangkalan atau Sanggar Bakti Saka — baik Dewan Saka, Pamong, maupun Instruktur Saka — harus menjalin hubungan erat dengan gugus depan di sekitar pangkalan, khususnya ambalan dan racana, sebagai sumber rekrutmen anggota Saka. Kerja sama dapat dilaksanakan melalui saling kunjung, kegiatan ekshibisi, kegiatan bersama, dan mengerjakan proyek bakti bersama.

Kerja sama dengan tokoh masyarakat. Untuk mengembangkan kapasitas organisasi dan meningkatkan kualitas pembinaan anggota Saka, pengurus pangkalan dapat menjalin kerja sama atau meminta dukungan tokoh masyarakat yang terkait dengan bidang Saka masing-masing. Dukungan dimaksud dapat berupa sarana prasarana, bimbingan dan arahan, serta kerja sama program.

Kerja sama dengan lembaga pemerintah. Pengurus pangkalan juga dapat menjalin kerja sama dengan lembaga atau instansi pemerintah di luar instansi pengampu Saka masing-masing. Kerja sama diutamakan pada program pembinaan, misalnya dengan pusat pelatihan tenaga kerja, pusat pelatihan UKM dan koperasi, serta pusat pengembangan sumber daya manusia.

Kerja sama dengan lembaga swasta. Pengurus pangkalan dapat bekerja sama dengan lembaga swasta — dunia usaha, dunia industri, asosiasi profesi, lembaga swadaya masyarakat, dan berbagai potensi masyarakat lainnya — yang dapat mendukung peningkatan kualitas pembinaan dan pengembangan anggota Saka. Kerja sama dapat berupa program bersama, pelatihan, dan tempat magang.

Kerja sama dengan lembaga sertifikasi kompetensi. Meskipun tidak wajib, para anggota Saka yang mengikuti pembinaan selama dua tahun di Pangkalan atau Sanggar Bakti Saka diharapkan telah memiliki keterampilan atau kompetensi yang dapat disertifikasi. Untuk mendukung hal itu, pengurus pangkalan hendaknya menjalin kerja sama dengan lembaga penyelenggara sertifikasi kompetensi sebagai tempat para anggota Saka yang ingin menguji kompetensinya untuk memperoleh sertifikasi.

Artikel ini adalah bagian keempat dari seri Revitalisasi Satuan Karya Pramuka. Baca juga: Tujuan Pembinaan Anggota Satuan Karya, Kompetensi Lulusan Pendidikan Saka, dan Tata Cara Mendirikan Pangkalan Saka.`,
      category: categories[1],
      tags: [{ id: "saka", name: "saka" }, { id: "satuan-karya", name: "satuan karya" }, { id: "pangkalan-saka", name: "pangkalan saka" }, { id: "organisasi-pramuka", name: "organisasi pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-03",
      publishedAt: "2026-12-03",
      id: "kontribusi-1ee95637-df50-438d-829e-d3ac22436e4b",
      slug: "kontribusi-messengers-of-peace-duta-perdamaian-pramuka-duni-1ee95637-df50-438d-829e-d3ac22436e4b",
      permalinkSlug: "messengers-of-peace-duta-perdamaian-pramuka-dunia",
      title: "Messengers of Peace: Duta Perdamaian Pramuka Dunia",
      kind: "artikel",
      excerpt: "Mengenal Messengers of Peace, inisiatif perdamaian WOSM: dampak global, tema aksi, dan cara Pramuka Indonesia ikut serta.",
      thumbnailUrl: "/api/articles/kontribusi-messengers-of-peace-duta-perdamaian-pramuka-duni-1ee95637-df50-438d-829e-d3ac22436e4b/cover",
      thumbnailAlt: "Sampul artikel Messengers of Peace: Duta Perdamaian Pramuka Dunia",
      content: `Apa yang terjadi ketika 57 juta Pramuka di seluruh dunia bergerak dengan satu tujuan yang sama? Jawabannya tercatat dalam angka: sejak 2010, anggota Gerakan Pramuka telah menyumbangkan hampir 3 miliar jam bakti masyarakat untuk Tujuan Pembangunan Berkelanjutan (SDGs) melalui Messengers of Peace — inisiatif utama Organisasi Kepanduan Sedunia (WOSM) untuk perdamaian dan pembangunan.

Inisiatif ini melibatkan anak muda dari hampir semua organisasi Pramuka nasional di dunia. Jumlah aksinya pun luar biasa: lebih dari 16 juta proyek dan aksi lokal telah tercatat, menjangkau lebih dari 4,7 juta penerima manfaat.

Apa Itu Messengers of Peace?

Messengers of Peace — Duta Perdamaian — adalah gerakan global yang membangun budaya damai dan pembangunan berkelanjutan. Pramuka memimpin aksi kemanusiaan, pembangunan perdamaian, kesetaraan gender, dukungan untuk pengungsi, keterlibatan warga, dan banyak lagi.

Filosofinya sederhana: dengan menolong orang lain, Pramuka mewujudkan janji dan darma Pramuka, sekaligus menciptakan dunia yang lebih baik dan lebih inklusif. Perdamaian di sini bukan hanya ketiadaan perang — melainkan solidaritas, dialog, dan pengertian dalam kehidupan sehari-hari.

Program ini juga mendapat dukungan jangka panjang: pendanaan Messengers of Peace dari Kerajaan Arab Saudi baru-baru ini diperpanjang untuk satu dekade ke depan, dan WOSM terus mengadakan pertemuan kepemimpinan muda — termasuk acara di Riyadh yang diikuti 60 Pramuka dari berbagai negara.

Tema-Tema Aksi

Proyek Messengers of Peace dapat mengambil banyak bentuk, selama membawa perdamaian dan kebaikan bagi masyarakat. Tema-tema yang umum:

• Aksi kemanusiaan: tanggap bencana, dapur umum, penggalangan bantuan untuk korban banjir, gempa, atau kebakaran.

• Pembangunan perdamaian: dialog antar kelompok, kegiatan yang mempertemukan anak muda dari latar berbeda, dan kampanye anti perundungan.

• Kesetaraan gender: proyek yang memastikan perempuan dan laki-laki mendapat kesempatan yang sama dalam kegiatan Pramuka dan masyarakat.

• Dukungan untuk pengungsi: pengumpulan pakaian dan kebutuhan pokok, kelas belajar, dan kegiatan persahabatan untuk anak-anak pengungsi.

• Keterlibatan warga: bakti masyarakat, kerja bakti lingkungan, dan advokasi kebijakan yang baik untuk lingkungan sekitar.

Setiap proyek, sekecil apa pun, dapat dicatat dan dibagikan sebagai bagian dari gerakan global ini.

Cara Ikut: Rancang, Laksanakan, Ceritakan

Mengikuti Messengers of Peace tidak membutuhkan pendaftaran yang rumit. Langkahnya mengikuti pola yang sudah akrab bagi Pembina:

• Rancang proyek bersama peserta. Diskusikan di Dewan Regu atau Dewan Ambalan: masalah apa di sekitar kita yang paling membutuhkan uluran tangan? Siapa yang akan dibantu, dan bagaimana caranya?

• Laksanakan dengan peserta sebagai pelaku. Pembina mendampingi, bukan mengambil alih. Pemimpin regu yang memimpin pelaksanaan di lapangan.

• Catat jam dan hasilnya. Hitung jam bakti yang disumbangkan, jumlah penerima manfaat, dan perubahan yang terjadi. Catatan ini menjadi bahan laporan proyek.

• Bagikan ceritanya. Unggah proyek ke scout.org agar tercatat dalam gerakan global, dan ceritakan di media sosial Gudep supaya menginspirasi satuan lain.

Tidak ada batas minimal jam atau besar proyek. Satu aksi bakti di kampung sendiri sudah cukup untuk menjadi seorang Messenger of Peace.

Ide Proyek untuk Pramuka Indonesia

Indonesia adalah negara yang rawan bencana sekaligus kaya keragaman — dua hal yang membuat proyek Messengers of Peace sangat relevan:

• Tanggap bencana: regu siaga bencana di Gudep — pengumpulan logistik, dapur umum, dan pendampingan anak-anak korban bencana.

• Bakti masyarakat: bedah rumah tidak layak huni, perbaikan sarana ibadah atau sekolah, dan santunan untuk warga kurang mampu.

• Dialog antarbudaya: pertukaran kunjungan antar Gudep dari latar berbeda, perkemahan bersama, dan pentas seni lintas budaya.

• Anti perundungan: kampanye di sekolah tentang sikap saling menghormati, dengan Pramuka sebagai teladan.

• Peduli pengungsi: kerja sama dengan lembaga kemanusiaan setempat untuk membantu pengungsi atau pendatang baru di lingkungan sekitar.

Proyek-proyek ini sekaligus melatih kepemimpinan peserta: mereka belajar merencanakan, mengorganisasi, bekerja sama dengan pihak luar, dan mempertanggungjawabkan hasilnya.

Perdamaian Dimulai dari Regu

Messengers of Peace menunjukkan bahwa perdamaian bukan urusan para pemimpin dunia saja. Ia dibangun dari ribuan aksi kecil — seorang Penggalang yang membantu tetangga, sebuah regu yang membersihkan masjid, sebuah Ambalan yang menggalang bantuan untuk korban bencana.

Setiap jam bakti yang dicatat adalah bukti bahwa Pramuka Indonesia adalah bagian dari gerakan itu. Dan setiap proyek yang dibagikan adalah undangan bagi Pramuka lain untuk ikut serta.

Sumber

• Peace – World Scouting (https://www.scout.org/what-we-do/young-people-and-communities/peace)

• Better World Framework – World Scouting (https://sdgs.scout.org/post/better-world-framework-39)`,
      category: categories[7],
      tags: [{ id: "messengers-of-peace", name: "messengers of peace" }, { id: "perdamaian", name: "perdamaian" }, { id: "wosm", name: "wosm" }, { id: "aksi-kemanusiaan", name: "aksi kemanusiaan" }, { id: "sdgs", name: "sdgs" }],
      isEditorPick: false,
    },
    {
      author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-03",
      publishedAt: "2026-12-03",
      id: "kontribusi-7db8c8ae-7135-4105-b661-a86e202b6a82",
      slug: "kontribusi-sembilan-sisi-penilaian-risiko-kegiatan-pramuka-7db8c8ae-7135-4105-b661-a86e202b6a82",
      permalinkSlug: "sembilan-sisi-penilaian-risiko-kegiatan-pramuka",
      title: "Sembilan Sisi Penilaian Risiko Kegiatan Pramuka",
      kind: "artikel",
      excerpt: "Sembilan sisi penilaian risiko kegiatan luar ruang: empat sisi inti dan lima sisi konteks, cara memakai, kaidah keputusan, dan contoh susur sungai.",
      thumbnailUrl: "/api/articles/kontribusi-sembilan-sisi-penilaian-risiko-kegiatan-pramuka-7db8c8ae-7135-4105-b661-a86e202b6a82/cover",
      thumbnailAlt: "Sampul artikel Sembilan Sisi Penilaian Risiko Kegiatan Pramuka",
      content: `Penilaian yang Utuh, Bukan Sekadar Perasaan

Keputusan "kegiatan ini aman" tidak boleh lahir dari perasaan saja. Ada kegiatan yang tampak ringan tetapi menyimpan bahaya besar, dan ada pula kegiatan yang tampak ekstrem tetapi sesungguhnya terkendali karena persiapannya matang. Agar penilaiannya utuh, pembina bisa memeriksa sembilan sisi berikut. Kesembilannya saling bersinggungan — tidak ada satu sisi pun yang berdiri sendiri.

Empat Sisi Inti

• Kemungkinan terjadi. Seberapa besar peluang bahaya itu muncul dalam kondisi kegiatan yang direncanakan? Menyeberangi sungai saat musim hujan jelas berbeda peluangnya dengan menyeberangi sungai yang sama di musim kemarau.

• Dampak bila terjadi. Seberapa parah akibatnya bagi peserta bila bahaya itu benar-benar terjadi? Luka ringan dan tenggelam berada di ujung yang sangat berbeda, dan keduanya harus dibedakan sejak awal.

• Tingkat risiko. Gabungan dari dua sisi di atas menghasilkan kesimpulan: kegiatan ini berisiko rendah, sedang, atau tinggi. Tingkat inilah yang menjadi dasar keputusan berikutnya.

• Sikap terhadap risiko. Setelah tingkatnya diketahui, pembina menentukan sikap: apakah risiko itu diterima, dikurangi dengan mitigasi, dihindari dengan mengubah rencana, atau dialihkan — misalnya dengan memindahkan aktivitas ke lokasi yang lebih aman.

Lima Sisi Konteks

• Medan dan lokasi. Setiap tempat punya bahaya khasnya: sungai punya arus dan kedalaman, pantai punya ombak dan pasang, gunung punya tanjakan dan kabut, hutan punya kerapatan dan satwa, perkemahan punya api dan sanitasi. Penilaian harus spesifik pada tempatnya, bukan disamaratakan.

• Waktu dan musim. Musim hujan, musim pancaroba, siang yang terik, atau malam yang gelap — semuanya mengubah tingkat risiko kegiatan yang sama. Jadwal pelaksanaan adalah bagian dari penilaian, bukan sekadar urusan kalender.

• Jumlah peserta. Makin banyak peserta, makin berat beban pengawasan dan pengelolaan. Kegiatan untuk 20 peserta dan 100 peserta tidak bisa dinilai dengan ukuran yang sama, meski rutenya identik.

• Tingkat penyelenggaraan. Kegiatan tingkat gudep, ranting, cabang, daerah, hingga nasional memiliki kompleksitas koordinasi yang berbeda. Makin tinggi tingkatnya, makin banyak simpul koordinasi yang harus dijaga agar tidak menjadi sumber risiko baru.

• Komposisi peserta. Kegiatan yang diikuti peserta putra saja, putri saja, atau campuran memiliki kebutuhan perlindungan yang berbeda-beda — termasuk dalam merumuskan langkah perlindungannya, dari pembagian tenda sampai penempatan pendamping.

Cara Memakai Kesembilan Sisi Ini

Menerapkannya tidak serumit kelihatannya. Cukup tiga langkah sederhana:

• Petakan kondisi kegiatan berdasarkan kesembilan sisi di atas.

• Beri tanda pada sisi yang membuat risiko membesar.

• Sesuaikan keputusan dan langkah mitigasi sebelum kegiatan dimulai.

Kaidah Keputusan

Hasil pemetaan itu kemudian menjadi dasar keputusan:

• Bila terlalu banyak sisi berada pada kategori tinggi, kegiatannya layak ditinjau ulang. Memaksakannya justru menambah masalah.

• Bila sisi-sisinya berada pada kategori rendah dan sedang, kegiatan dapat dilaksanakan dengan dilengkapi panduan manajemen risiko.

• Bila kategorinya campuran, porsi aktivitas yang berisiko tinggi jangan terlalu banyak dan harus mendapat perhatian khusus. Kaidahnya: makin tinggi risiko sebuah aktivitas, makin sedikit porsinya dalam keseluruhan kegiatan.

Contoh Penerapan: Susur Sungai

Sebuah gudep merencanakan susur sungai untuk 40 Penggalang putra dan putri, Sabtu pagi pukul 09.00–12.00, dengan tujuan mengenal vegetasi dan bentang alam sungai. Medannya sungai dengan variasi kedalaman, dan cuaca sedang tidak menentu karena masa pancaroba. Dengan sembilan sisi, pembina bisa menalar begini: kemungkinan kejadian sedang-tinggi karena arus dan cuaca; dampaknya sedang-tinggi karena kedalaman bervariasi dan peserta masih Penggalang; sikap yang diambil adalah mengurangi — memilih segmen sungai yang dangkal, menambah pendamping di titik dalam, menyiapkan titik evakuasi, dan menetapkan batas waktu yang tegas. Sisi konteksnya: jumlah peserta 40 menuntut rasio pendamping yang cukup; komposisi campuran menuntut penempatan pendamping putra dan putri; waktu pagi di musim pancaroba menuntut pemantauan cuaca sampai menit terakhir. Dari pemetaan itu, keputusan "lanjut dengan mitigasi" menjadi keputusan yang beralasan, bukan sekadar nekat.

Penutup Seri

Dengan artikel ini, seri Manajemen Risiko Kegiatan Alam Terbuka lengkap: dari alasan mengapa risiko harus dikelola, lima sumbernya, enam tahap penerapannya, sampai sembilan sisi penilaiannya. Kerangka ini bisa dipakai untuk kegiatan apa pun — dan akan semakin tajam bila setiap kegiatan yang sudah berjalan dievaluasi dengan jujur, lalu catatannya dipakai merancang kegiatan berikutnya.`,
      category: categories[2],
      tags: [{ id: "manajemen-risiko", name: "manajemen risiko" }, { id: "penilaian-risiko", name: "penilaian risiko" }, { id: "kegiatan-alam-terbuka", name: "kegiatan alam terbuka" }, { id: "pembina-pramuka", name: "pembina pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-0204a877-1a62-4cc6-b851-4b4cfd2c12ef",
      slug: "kontribusi-teks-sumpah-pemuda-1928-naskah-asli-dan-ejaan-se-0204a877-1a62-4cc6-b851-4b4cfd2c12ef",
      permalinkSlug: "teks-sumpah-pemuda-1928",
      title: "Teks Sumpah Pemuda 1928: Naskah Asli dan Ejaan Sekarang",
      kind: "artikel",
      excerpt: "Teks Sumpah Pemuda 1928 lengkap: naskah asli ejaan Van Ophuijsen dan versi ejaan sekarang, plus sejarah Kongres Pemuda II dan cara memakainya di latihan Pramuka.",
      content: `Setiap menjelang akhir Oktober, satu teks selalu dicari pembina dan anggota Pramuka: teks Sumpah Pemuda 1928. Naskah ini hampir selalu dibacakan dalam upacara peringatan Hari Sumpah Pemuda dan dipakai sebagai bahan renungan di latihan. Masalahnya, teks yang beredar di internet tidak selalu sama: ada yang memakai ejaan lama, ada yang memakai ejaan baru, dan ada pula yang tercampur. Artikel ini menyajikan keduanya secara berdampingan, supaya pembina bisa menyalin dengan tenang dan anggota bisa memahami isinya.

Naskah asli Sumpah Pemuda 1928 dalam ejaan Van Ophuijsen, ejaan yang berlaku pada masa itu, berbunyi sebagai berikut.

Pertama: Kami poetra dan poetri Indonesia, mengakoe bertoempah darah jang satoe, tanah air Indonesia.

Kedoea: Kami poetra dan poetri Indonesia, mengakoe berbangsa jang satoe, bangsa Indonesia.

Ketiga: Kami poetra dan poetri Indonesia, mendjoendjoeng bahasa persatoean, bahasa Indonesia.

Naskah yang sama dalam ejaan sekarang, yaitu ejaan yang dipakai dalam upacara dan buku pelajaran masa kini, berbunyi sebagai berikut.

Pertama: Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah air Indonesia.

Kedua: Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia.

Ketiga: Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia.

Untuk upacara dan pembacaan di depan umum, pakailah versi ejaan sekarang. Versi ejaan asli cukup ditampilkan sebagai bahan belajar, misalnya ditempel berdampingan dengan versi sekarang di papan pengumuman sanggar, supaya anggota melihat sendiri bagaimana bahasa Indonesia berubah dari masa ke masa.

Perbedaan ejaan lama dan ejaan sekarang mudah dikenali bila tahu polanya. Perhatikan perubahan-perubahan berikut ini.

• oe dibaca u: poetra menjadi putra, bertoempah menjadi bertumpah.
• dj dibaca j: mendjoendjoeng menjadi menjunjung, jang menjadi yang.
• Kedoea ditulis Kedua, dan persatoean ditulis persatuan.

Satu hal yang perlu dicatat dengan jujur: pada prasasti di dinding Museum Sumpah Pemuda, butir pertama tertulis "tanah Indonesia" tanpa kata "air", sedangkan banyak sumber lain, termasuk kutipan dari lembaga negara, menulis "tanah air Indonesia". Perbedaan satu kata ini sudah lama beredar dan keduanya sama-sama dapat ditemukan di sumber yang dapat dipercaya. Untuk keperluan upacara, versi "tanah air Indonesia" adalah yang paling umum dibacakan. Pembina tidak perlu memperdebatkannya di depan anggota; cukup sampaikan bahwa naskah aslinya memakai ejaan lama dan ada sedikit perbedaan penulisan antar sumber.

Sejarah singkat di balik naskah ini juga layak diceritakan kepada anggota. Sumpah Pemuda adalah hasil Kongres Pemuda II yang berlangsung pada 27 sampai 28 Oktober 1928 di Batavia, yang kini bernama Jakarta. Sidang terakhir digelar pada 28 Oktober 1928 di Gedung Indonesische Clubgebouw, Jalan Kramat Raya nomor 106, yang kini menjadi Museum Sumpah Pemuda. Rumusan ikrar ini ditulis oleh Mohammad Yamin, sekretaris kongres, lalu dibacakan oleh ketua kongres, Soegondo Djojopuspito. Nama resmi dokumennya adalah Poetoesan Congres Pemoeda-Pemoeda Indonesia, atau Putusan Kongres Pemuda-Pemuda Indonesia dalam ejaan sekarang. Istilah "Sumpah Pemuda" sendiri tidak tertulis dalam putusan kongres itu; sebutan itu diberikan kemudian oleh masyarakat. Pada malam yang sama, lagu Indonesia Raya karya W. R. Supratman pertama kali diperdengarkan di hadapan peserta kongres, hanya dalam bentuk instrumental tanpa lirik.

Makna tiga butir Sumpah Pemuda dapat dijelaskan dengan bahasa sederhana kepada anggota dari golongan mana pun. Butir pertama tentang satu tanah air menegaskan bahwa dari Sabang sampai Merauke, tempat berpijak kita adalah Indonesia yang sama. Butir kedua tentang satu bangsa menegaskan bahwa apa pun suku dan daerah asalnya, para pemuda itu mengaku sebagai satu bangsa Indonesia. Butir ketiga tentang satu bahasa menegaskan bahwa bahasa Indonesia dijunjung sebagai bahasa persatuan. Tiga butir ini saling menguatkan: tanah air tanpa bangsa yang bersatu akan rapuh, dan bangsa tanpa bahasa persatuan akan sulit bergerak bersama.

Di lingkungan Pramuka, Sumpah Pemuda bukan sekadar hafalan untuk upacara. Nilai-nilainya sejalan dengan janji dan kode kehormatan yang sudah dihayati anggota setiap hari. Pembina dapat mengaitkannya dengan Tri Satya dan Dwi Satya (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) serta Dasa Darma (https://www.pramuka.net/bacaan/dasa-darma-pramuka), misalnya Dharma tentang cinta tanah air dan bangsa, supaya anggota melihat bahwa ikrar tahun 1928 itu masih hidup dalam latihan mereka. Latar sejarah gerakan kepanduan dan kebangsaan juga dapat dibaca lebih lanjut dalam artikel Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia).

Agar naskah ini benar-benar bermanfaat, ada beberapa cara praktis memakainya di gugus depan. Pertama, jadikan pembacaan Sumpah Pemuda sebagai bagian tetap upacara peringatan setiap akhir Oktober, dengan petugas pembaca yang sudah berlatih terlebih dahulu. Kedua, adakan kuis singkat seusai pembacaan: siapa perumus naskahnya, di mana kongres digelar, dan apa arti tiap butir menurut anggota sendiri. Ketiga, untuk regu Penggalang, tugaskan mereka menyalin kedua versi ejaan ke dalam buku saku regu, seperti yang dibahas dalam artikel Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu), supaya naskah ini selalu tersedia saat dibutuhkan.

Beberapa kesalahan yang paling sering muncul dalam penyalinan naskah ini patut diwaspadai. Kata "poetra" kadang ditulis "poetera" dengan tambahan huruf e, dan keduanya beredar di berbagai sumber; untuk konsistensi, artikel ini memakai "poetra" sesuai prasasti museum. Kata "Kedoea" sering salah ditulis "Kedua" dalam versi ejaan lama, padahal keduanya adalah dua ejaan yang berbeda dan tidak boleh dicampur dalam satu naskah. Kesalahan lain adalah menambahkan kata-kata yang tidak ada dalam naskah, misalnya sisipan pembuka atau penutup karangan sendiri. Bila pembina ingin menambahkan kata pembuka, sampaikan sebagai pengantar lisan yang terpisah, dan bacakan naskahnya persis seperti tertulis.

Sumpah Pemuda 1928 adalah ikrar yang singkat, hanya tiga kalimat, tetapi telah menyatukan pemuda dari berbagai daerah jauh sebelum Indonesia merdeka. Tugas kita hari ini bukan sekadar membacakannya setahun sekali, melainkan menjaga isinya tetap hidup: satu tanah air yang dirawat, satu bangsa yang rukun, dan satu bahasa yang dipakai dengan bangga.`,
      category: categories[0],
      tags: [{ id: "sumpah-pemuda", name: "Sumpah Pemuda" }, { id: "teks-sumpah-pemuda-1928", name: "teks Sumpah Pemuda 1928" }, { id: "kongres-pemuda-ii", name: "Kongres Pemuda II" }, { id: "hari-sumpah-pemuda", name: "Hari Sumpah Pemuda" }, { id: "sejarah-indonesia", name: "sejarah Indonesia" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-1b8e789c-f48d-4d5c-8849-1740e07c7d68",
      slug: "kontribusi-pionering-pramuka-panduan-praktis-untuk-pemula-1b8e789c-f48d-4d5c-8849-1740e07c7d68",
      permalinkSlug: "pionering-pramuka",
      title: "Pionering Pramuka: Panduan Praktis untuk Pemula",
      kind: "artikel",
      excerpt: "Panduan pionering pramuka untuk pemula: pengertian, simpul dan ikatan dasar, alat, contoh proyek menara dan jembatan, serta keselamatan berlatih.",
      content: `Pionering pramuka adalah salah satu keterampilan paling khas dalam kepramukaan: membangun sesuatu yang berguna hanya dari tongkat kayu dan tali. Menara pandang, jembatan tali, tandu darurat, gapura perkemahan, sampai tiang bendera, semuanya berawal dari dua bahan sederhana itu, dirangkai dengan simpul dan ikatan.

Kata pionering berasal dari kata pioneer, yang berarti pelopor atau perintis jalan. Dulu, keterampilan ini dipakai pasukan perintis untuk membuka jalan bagi rombongan di belakangnya, membangun jembatan dan menyiapkan perkemahan dari bahan sekitar. Semangat yang sama hidup sampai sekarang: anggota Pramuka belajar mandiri dan kreatif dengan bahan seadanya.

Apa itu pionering, dan mengapa ia dilatih

Secara sederhana, pionering adalah seni merangkai tongkat dan tali menjadi struktur yang berdiri kokoh dan bisa dipakai. Ia bukan sekadar membuat bangunan untuk lomba: pionering melatih perencanaan, ketelitian, kesabaran, dan kerja sama regu, karena satu ikatan longgar bisa membuat seluruh bangunan goyah.

Manfaatnya juga terasa di luar perkemahan: tandu darurat saat menolong korban, tiang jemuran, sampai tiang bendera. Itulah sebabnya pionering dikenalkan sejak Siaga dan terus diasah sampai Penegak dan Pandega.

Tali, simpul, dan ikatan: tiga hal yang berbeda

Sebelum memegang tongkat, pahami dulu tiga istilah yang sering tertukar. Tali adalah bendanya, yaitu bahan penghubungnya. Simpul adalah hubungan antara tali dengan tali, misalnya untuk menyambung dua utas tali. Ikatan adalah hubungan antara tali dengan benda lain, misalnya tongkat kayu atau bambu.

Simpul yang umum dipakai antara lain simpul mati untuk menyambung dua tali sama besar dan kering, simpul hidup yang kuat tetapi mudah dilepas, simpul anyam untuk menyambung dua tali yang tidak sama besar, serta simpul pangkal untuk memulai ikatan pada tongkat. Ikatan yang paling sering dipakai adalah ikatan palang untuk dua tongkat tegak lurus, ikatan silang untuk dua tongkat bersilangan, ikatan canggah untuk menyambung dua tongkat secara lurus, dan ikatan kaki tiga untuk menggabungkan tiga tongkat menjadi tripod.

Cara membuat setiap simpul dan ikatan itu dibahas tuntas dalam artikel lain, Tali-Temali Pramuka: Simpul dan Ikatan Lengkap dengan Fungsinya. Di sini cukup pegang prinsipnya: kenali nama dan fungsi masing-masing, lalu latih sampai tangan hafal sebelum membangun struktur besar.

Alat dan bahan yang perlu disiapkan

Proyek pionering tidak membutuhkan alat yang rumit; siapkan bahan berikut sebelum latihan dimulai.

• Tongkat atau bambu yang lurus, kering, dan tidak retak, umumnya 2 sampai 4 meter untuk proyek pemula.
• Tali pramuka secukupnya, dalam beberapa potong sepanjang 3 sampai 5 meter.
• Pisau kecil untuk memotong ujung tali, dipakai dengan pengawasan pembina.
• Sarung tangan kerja untuk melindungi tangan saat menarik tali.
• Meteran sederhana, serta kertas dan pensil untuk sketsa rencana.

Periksa semua bahan sebelum mulai: tongkat retak atau tali yang sudah lapuk dan berjumbai sebaiknya tidak dipakai untuk struktur penahan beban. Selesai latihan, simpan tali kering dan tergulung rapi Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).

Contoh proyek pertama: menara kaki tiga dan jembatan sederhana

Untuk proyek pertama, pilih yang kecil dan aman. Menara kaki tiga adalah pilihan yang baik karena hanya memakai satu jenis ikatan utama.

Untuk menara kaki tiga, rebahkan tiga tongkat sejajar, ikat ketiganya dengan ikatan kaki tiga sekitar satu meter dari ujung atas, lalu dirikan perlahan dan buka kakinya membentuk segitiga. Pasang tongkat penguat mendatar di antara ketiga kaki dengan ikatan palang, lalu uji dengan goyangan pelan sebelum dipakai.

Proyek kedua adalah jembatan tali sederhana. Buat dua tripod di kedua sisi parit atau area yang ditandai, bentangkan tali pegangan setinggi pinggang dan tali pijakan di bawahnya, lalu pasang papan atau tongkat pendek sebagai pijakan dengan jarak teratur. Lakukan latihan ini di atas tanah datar atau parit dangkal, bukan di atas sungai berarus deras atau jurang yang sebenarnya.

Dua proyek ini sudah cukup untuk melatih hampir semua dasar: mengikat, mengencangkan, menguji, dan bekerja sebagai regu. Kalau keduanya sudah kokoh, regu bisa naik tingkat ke gapura perkemahan atau tiang bendera.

Keselamatan dalam berlatih pionering

Keselamatan selalu nomor satu dalam pionering: tidak ada proyek yang layak jika membahayakan pembuatnya. Pegang beberapa aturan dasar berikut ini.

• Latihan selalu di bawah pengawasan pembina, terutama saat mendirikan struktur yang tinggi.
• Uji setiap struktur dengan beban bertahap dan goyangan pelan sebelum dipakai.
• Jangan memanjat atau berdiri di atas struktur yang belum diuji, dan jangan menambah beban melebihi rencana.
• Jauhkan area kerja dari jalan lalu-lalang, dan jangan ada anggota yang berdiri di bawah tongkat yang sedang diangkat.
• Siapkan kotak P3K di dekat lokasi latihan, dan pastikan ada anggota yang memahami pertolongan pertama Pertolongan Pertama: Skill Pramuka yang Wajib Dikuasai (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka).

Prinsip ini sejalan dengan manajemen risiko kegiatan alam terbuka Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka): kenali bahayanya, siapkan pencegahannya, dan jangan memaksakan proyek yang melebihi kemampuan regu.

Cara memulai latihan di regu

Mulailah dari yang paling kecil. Pada pertemuan pertama, cukup latih dua atau tiga simpul dan satu ikatan sampai semua anggota bisa membuatnya tanpa contoh. Pada pertemuan berikutnya, buat satu proyek kecil bersama, misalnya rak peralatan kemah, sebelum mencoba menara atau jembatan.

Bagi peran dengan jelas: ada yang membaca sketsa, mengikat, menahan tongkat, dan memeriksa kekencangan setiap ikatan. Pembagian peran membuat pekerjaan lebih cepat dan lebih aman Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu). Masukkan pionering ke jadwal latihan rutin regu agar keterampilan ini tidak hanya muncul menjelang lomba Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Pionering pramuka pada akhirnya bukan tentang bangunan yang paling tinggi atau paling rumit, melainkan tentang regu yang bisa merencanakan, bekerja sama, dan membangun sesuatu yang berguna dari bahan sederhana dengan aman. Mulailah dari satu simpul, satu ikatan, dan satu proyek kecil.`,
      category: categories[2],
      tags: [{ id: "pionering-pramuka", name: "pionering pramuka" }, { id: "tali-temali", name: "tali temali" }, { id: "simpul-pramuka", name: "simpul pramuka" }, { id: "ikatan-pramuka", name: "ikatan pramuka" }, { id: "kemah-pramuka", name: "kemah pramuka" }, { id: "keterampilan-pramuka", name: "keterampilan pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-4f59418f-8108-457c-b537-74e5afe4fd2b",
      slug: "kontribusi-penegak-bantara-pengertian-syarat-dan-tugasnya-4f59418f-8108-457c-b537-74e5afe4fd2b",
      permalinkSlug: "penegak-bantara-pramuka",
      title: "Penegak Bantara: Pengertian, Syarat, dan Tugasnya",
      kind: "artikel",
      excerpt: "Penegak Bantara adalah tingkatan SKU pertama bagi Pramuka Penegak. Simak pengertian, 23 syarat SKU Bantara, dan tugasnya setelah dilantik di sini.",
      content: `Penegak Bantara adalah tingkatan pertama Syarat-syarat Kecakapan Umum (SKU) dalam golongan Pramuka Penegak, sebelum Penegak Laksana. Anggota yang belum menyelesaikan SKU Penegak Bantara belum dianggap sebagai Pramuka Penegak, melainkan masih disebut Tamu Ambalan atau Tamu Penegak. Jadi, Bantara adalah jenjang awal yang membuktikan seorang Penegak sudah menguasai bekal dasar kepramukaan, sikap, dan keterampilan yang dituntut dari golongannya.

Golongan Penegak adalah golongan Pramuka untuk peserta didik berusia 16 sampai 20 tahun, umumnya siswa SMA, SMK, MA, atau mahasiswa awal. Satuannya disebut Ambalan Penegak, kelompok kerjanya disebut Sangga. Bantara bukan sekadar lencana di pundak, melainkan penanda bahwa anggota sudah siap berlatih lebih mandiri, dari, oleh, dan untuk Penegak, dengan bimbingan pembina.

Kata Bantara berasal dari bahasa Sanskerta yang berarti pengawal atau ajudan. Makna kiasannya, Penegak Bantara mengawal tegaknya Pancasila, Tri Satya, dan Dasa Darma, serta mengawal pembangunan di lingkungannya. Perlu diluruskan, Bantara bukan singkatan dari Bantuan Tenaga Rakyat, meski ungkapan itu sering beredar.

Sebelum menjadi Bantara, seorang anggota melewati dua tahap. Pertama, Tamu Ambalan, yaitu anggota Penggalang yang pindah ke Ambalan karena usianya, atau pemuda berusia 16 sampai 20 tahun yang baru bergabung. Kedua, Calon Penegak, yaitu Tamu Ambalan yang dengan sukarela menyatakan sanggup menaati peraturan dan adat Ambalan, lalu diterima seluruh anggota Ambalan. Calon Penegak wajib mengikuti kegiatan Ambalannya dan menyelesaikan SKU tingkat Bantara, dengan didampingi dua orang Penegak Bantara atau Penegak Laksana.

Setelah seluruh SKU Bantara terpenuhi dan adat Ambalan ditaati, Calon Penegak dilantik menjadi Penegak Bantara dalam upacara pelantikan. Di sana ia mengucapkan Tri Satya dengan sukarela dan berhak memakai TKU Bantara di pundak. Lebih lanjut tentang jenjang kecakapan ini, baca artikel SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka), dan tentang janji yang diucapkan, baca artikel Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Syarat menjadi Penegak Bantara adalah menyelesaikan seluruh SKU Penegak Bantara menurut ketentuan yang berlaku, yaitu SK Kwarnas Nomor 198 Tahun 2011 tentang Syarat Kecakapan Umum Pramuka Penegak, dengan panduan penyelesaiannya dalam SK Kwarnas Nomor 199 Tahun 2011. SKU Bantara terdiri atas 23 butir, yang dikelompokkan dalam lima ranah: spiritual, emosional, sosial, intelektual, dan fisik. Berikut garis besarnya.

Pada ranah spiritual, syaratnya disesuaikan dengan agama masing-masing. Bagi yang beragama Islam, antara lain dapat menjelaskan makna Rukun Iman dan Rukun Islam, makna salat berjamaah dan dapat mendirikan salat sunah secara individu, makna berpuasa beserta macam-macam puasa, tata cara merawat jenazah, membaca doa ijab kabul zakat, serta menghafal minimal sebuah hadis dan menjelaskannya.

Pada ranah emosional, calon Bantara harus berani menyampaikan kritik dan saran yang membangun dengan sopan dan santun, dapat mengikuti jalannya diskusi dengan baik, serta dapat hidup bersama antarumat beragama dengan saling menghormati dan toleransi dalam bakti.

Pada ranah sosial, ada beberapa syarat yang mudah diukur. Calon Bantara mengikuti pertemuan Ambalan sekurang-kurangnya 2 kali setiap bulan, setia membayar iuran kepada Gugus Depan dengan uang dari usaha sendiri, dapat berbahasa Indonesia dengan baik dan benar, telah membantu mengelola kegiatan di Ambalan, telah ikut aktif kerja bakti di masyarakat minimal 2 kali, serta dapat menampilkan kesenian daerah di depan umum minimal satu kali.

Pada ranah intelektual, calon Bantara harus mengenal, mengerti, dan memahami isi AD dan ART Gerakan Pramuka, dapat menjelaskan sejarah Kepramukaan Indonesia dan dunia, dapat menggunakan jam, kompas, tanda jejak, dan tanda-tanda alam dalam pengembaraan, dapat menjelaskan pengamalan Pancasila sehari-hari, dapat menjelaskan tentang ASEAN dan PBB, dapat menjelaskan kewirausahaan, dapat mendaur ulang barang bekas menjadi barang bermanfaat, serta dapat menerapkan tali temali dan pionering dalam kehidupan sehari-hari. Latihan simpul dan ikatan bisa dipelajari lewat artikel Pionering Pramuka (https://www.pramuka.net/bacaan/pionering-pramuka).

Pada ranah fisik, calon Bantara harus selalu berolahraga, mampu melakukan renang gaya bebas dan menguasai satu cabang olahraga tim, dapat menjelaskan perkembangan fisik laki-laki dan perempuan, dapat memimpin baris-berbaris dan menjelaskan peraturannya kepada anggota sangganya, dapat menyebutkan beberapa penyakit infeksi, degeneratif, dan penyakit akibat perilaku tidak sehat, serta ikut serta dalam perkemahan selama 3 hari berturut-turut.

Daftar di atas adalah ringkasan; setiap butir SKU memiliki indikator pencapaian, dan pembina mengujinya satu per satu sebelum memberi paraf pada buku SKU. Kerjakan butir demi butir dalam latihan rutin, catat buktinya, dan mintalah pembina menguji saat sudah siap.

Lalu apa tugas seorang Penegak Bantara setelah dilantik? Pertama, tetap melanjutkan latihan dan kegiatan Ambalan untuk membentuk kepribadian yang kuat dan membaktikan diri kepada masyarakat. Kedua, menyelesaikan SKU Penegak Laksana agar dapat dilantik sebagai Penegak Laksana. Ketiga, menempuh Syarat Kecakapan Khusus (SKK) sesuai minat dan bakatnya sehingga memperoleh Tanda Kecakapan Khusus (TKK).

Di luar tiga hal itu, seorang Bantara diharapkan menjaga nama baik pribadi dan Ambalannya, percaya diri, menghargai orang lain, mengembangkan kreasi positif, berani berpendapat dan tahan menerima kritik, bertanggung jawab atas tugas yang dipercayakan, berbakti kepada masyarakat, bangsa, dan negara, serta mengembangkan takwa dan kepemimpinannya. Singkatnya, Bantara adalah Penegak yang sudah terbukti bisa diandalkan, dan karena itu mulai diberi kepercayaan lebih besar, termasuk mendampingi Calon Penegak yang baru masuk Ambalan.

Bagi pembina, Bantara adalah patokan awal yang jelas: anggota yang sudah Bantara terbukti memahami AD dan ART, terbiasa berdiskusi dan bekerja dalam Sangga, sudah pernah berkemah tiga hari, dan sudah membuktikan kepeduliannya lewat kerja bakti. Bagi anggota sendiri, Bantara adalah bukti pertama bahwa ia sungguh-sungguh menegakkan Tri Satya dan Dasa Darma, bukan hanya menghafalnya. Penjelasan lengkap tentang isi Dasa Darma dapat dibaca di artikel Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Jadi, Penegak Bantara bukan garis finis, melainkan pintu masuk: berakhirnya masa Tamu dan Calon Penegak, dan dimulainya tanggung jawab yang lebih nyata sebagai anggota Ambalan. Mulailah dari yang paling dekat: hadir di pertemuan Ambalan, bayar iuran dari usaha sendiri, dan selesaikan satu butir SKU setiap pekan.`,
      category: categories[1],
      tags: [{ id: "penegak-bantara", name: "penegak bantara" }, { id: "sku-penegak", name: "SKU Penegak" }, { id: "pramuka-penegak", name: "pramuka penegak" }, { id: "tku-bantara", name: "TKU Bantara" }, { id: "ambalan-penegak", name: "ambalan penegak" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-fdc0848f-d20b-45c6-bda2-ae586b2e6a7b",
      slug: "kontribusi-tri-satya-dan-dwi-satya-pramuka-bunyi-makna-dan-fdc0848f-d20b-45c6-bda2-ae586b2e6a7b",
      permalinkSlug: "tri-satya-dan-dwi-satya-pramuka",
      title: "Tri Satya dan Dwi Satya Pramuka: Bunyi, Makna, dan Cara Mengamalkan",
      kind: "artikel",
      excerpt: "Bunyi resmi Tri Satya dan Dwi Satya Pramuka, makna tiap butirnya, dan cara mengamalkannya dalam latihan serta kehidupan sehari-hari, dari Siaga sampai Pandega.",
      content: `Tri satya dan dwi satya adalah janji yang diucapkan setiap anggota Gerakan Pramuka saat dilantik. Keduanya bukan sekadar hafalan untuk upacara, melainkan kode kehormatan yang menjadi patokan sikap anggota Pramuka di latihan, di sekolah, di rumah, dan di masyarakat. Artikel ini memuat bunyi resminya, makna tiap butir, dan cara mengamalkannya secara praktis.

Satya berarti janji, sedangkan darma berarti ketentuan moral. Keduanya menyatu sebagai Kode Kehormatan Pramuka, satu unsur Metode Kepramukaan dan alat pelaksanaan Prinsip Dasar Kepramukaan. Isi janji disesuaikan dengan golongan usia dan perkembangan anggota: Siaga mengucapkan Dwi Satya, sedangkan Penggalang, Penegak, Pandega, dan anggota dewasa mengucapkan Tri Satya. Pasangan moralnya pun berbeda: Siaga memegang Dwi Darma, sedangkan golongan lain memegang Dasa Darma. Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia) menjelaskan latar organisasi tempat janji ini hidup.

Bunyi Dwi Satya untuk Pramuka Siaga adalah sebagai berikut.

Demi kehormatanku aku berjanji akan bersungguh-sungguh:

• Menjalankan kewajibanku terhadap Tuhan, Negara Kesatuan Republik Indonesia dan mengikuti tatakrama keluarga.
• Setiap hari berbuat kebajikan.

Dwi Satya hanya punya dua butir karena disesuaikan dengan anak usia Siaga, yaitu 7 sampai 10 tahun. Butir pertama merangkum tiga kewajiban sekaligus: beribadah dan bertakwa kepada Tuhan sesuai agama masing-masing, mencintai tanah air dan menaati aturan sebagai warga negara, serta bersikap sopan dan patuh di dalam keluarga. Butir kedua melatih kebiasaan baik yang kecil tetapi setiap hari, misalnya membantu orang tua, berbagi dengan teman, dan berkata jujur. Dalam beberapa edisi AD/ART lama, butir ini tertulis "menurut aturan keluarga" dan "setiap hari berbuat kebaikan", yang maknanya sama dengan rumusan di atas.

Pasangan Dwi Satya adalah Dwi Darma, yang bunyinya: Siaga berbakti kepada ayah bundanya. Siaga berani dan tidak putus asa. Dua kalimat pendek ini menjadi ukuran sikap Siaga sehari-hari: hormat dan membantu orang tua, serta berani mencoba dan tidak mudah menyerah ketika gagal.

Bunyi Tri Satya untuk Pramuka Penggalang adalah sebagai berikut.

Demi kehormatanku aku berjanji akan bersungguh-sungguh:

• Menjalankan kewajibanku terhadap Tuhan, Negara Kesatuan Republik Indonesia dan mengamalkan Pancasila.
• Menolong sesama hidup dan mempersiapkan diri membangun masyarakat.
• Menepati Dasadarma.

Untuk Pramuka Penegak, Pramuka Pandega, dan anggota dewasa, bunyi Tri Satya sama, kecuali butir kedua yang berbunyi: Menolong sesama hidup dan ikut serta membangun masyarakat. Perbedaannya disengaja: Penggalang masih tahap mempersiapkan diri, sedangkan Penegak dan Pandega sudah diharapkan terjun langsung membangun masyarakat.

Makna tiap butir Tri Satya dapat diuraikan sebagai berikut.

Butir pertama menegaskan tiga kewajiban yang tidak bisa dipisah: bertakwa kepada Tuhan Yang Maha Esa, setia kepada Negara Kesatuan Republik Indonesia, dan mengamalkan Pancasila dalam perbuatan nyata, bukan hanya dihafal. Bagi Penggalang, mengamalkan Pancasila antara lain berarti menghormati teman yang berbeda agama dan suku, bermusyawarah sebelum memutuskan, serta bersikap adil dalam regu. Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu) memberi contoh konkret bagaimana sikap ini dipraktikkan di dalam regu.

Butir kedua menegaskan bahwa Pramuka tidak hidup untuk dirinya sendiri. Menolong sesama hidup mencakup manusia, hewan, dan tumbuhan, sehingga menjaga lingkungan termasuk bagian dari janji ini. Bakti sosial yang tepat sasaran (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima) dan aksi lingkungan Pramuka (https://www.pramuka.net/bacaan/aksi-lingkungan-pramuka) adalah dua wujud nyata butir kedua di luar latihan rutin.

Butir ketiga, menepati Dasadarma, berarti memegang sepuluh ketentuan moral Pramuka sebagai pedoman perilaku. Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka) membahas kesepuluhnya secara lengkap, dan bunyinya adalah sebagai berikut.

• Takwa kepada Tuhan Yang Maha Esa
• Cinta alam dan kasih sayang sesama manusia
• Patriot yang sopan dan kesatria
• Patuh dan suka bermusyawarah
• Rela menolong dan tabah
• Rajin, terampil dan gembira
• Hemat, cermat dan bersahaja
• Disiplin, berani dan setia
• Bertanggung jawab dan dapat dipercaya
• Suci dalam pikiran, perkataan dan perbuatan

Cara mengamalkan Tri Satya dan Dwi Satya dalam latihan dan kehidupan sehari-hari bisa dimulai dari hal-hal kecil yang terukur.

• Di upacara dan latihan rutin, ucapkan janji dengan sikap hormat dan pahami artinya, jangan hanya mengikuti suara teman. Pembina dapat menanyakan satu butir setiap minggu dan meminta anggota memberi contohnya.
• Di dalam regu, jadikan janji sebagai kesepakatan kerja: pembagian tugas yang adil, menolong anggota yang kesulitan, dan bermusyawarah sebelum memutuskan. Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) membantu pembina menyisipkan pengamalan janji ke dalam setiap pertemuan.
• Di rumah, wujudkan Dwi Satya dan Tri Satya dengan membantu orang tua tanpa disuruh, menjaga sopan santun kepada keluarga, dan beribadah dengan tertib.
• Di sekolah dan masyarakat, terapkan butir kedua dengan menolong teman, menjaga kebersihan lingkungan, dan mengikuti kegiatan bakti masyarakat. SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka) memuat syarat kecakapan yang berkaitan langsung dengan pengamalan janji ini, termasuk bagi Penegak Bantara (https://www.pramuka.net/bacaan/penegak-bantara-pramuka).
• Catat satu kebaikan setiap hari selama seminggu, lalu ceritakan di depan regu. Cara sederhana ini membuat janji yang abstrak menjadi kebiasaan yang terlihat.

Tri Satya dan Dwi Satya tidak selesai diucapkan saat pelantikan. Janji itu diuji setiap hari: ketika anggota memilih jujur padahal bisa berbohong, menolong padahal sedang sibuk, dan disiplin padahal tidak ada yang mengawasi. Pembina yang ingin anggotanya hafal janji ini tidak cukup menyuruh menghafal, tetapi memberi kesempatan mengamalkannya, satu butir dalam satu kegiatan, sampai janji itu menjadi watak.`,
      category: categories[1],
      tags: [{ id: "tri-satya", name: "Tri Satya" }, { id: "dwi-satya", name: "Dwi Satya" }, { id: "kode-kehormatan-pramuka", name: "kode kehormatan pramuka" }, { id: "dasa-darma", name: "Dasa Darma" }, { id: "dwi-darma", name: "Dwi Darma" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "pramuka-penggalang", name: "Pramuka Penggalang" }, { id: "pramuka-penegak", name: "Pramuka Penegak" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-07644a82-7ea8-4c41-97c0-73580a30e803",
      slug: "kontribusi-makna-lambang-tunas-kelapa-pramuka-07644a82-7ea8-4c41-97c0-73580a30e803",
      permalinkSlug: "makna-lambang-tunas-kelapa",
      title: "Makna Lambang Tunas Kelapa Pramuka",
      kind: "artikel",
      excerpt: "Makna lambang tunas kelapa Pramuka unsur demi unsur sesuai SK Kwarnas No. 06/KN/72: cikal bakal, ketahanan, adaptasi, cita-cita, landasan, dan kebermanfaatan.",
      content: `Lambang Gerakan Pramuka adalah siluet tunas kelapa: bayangan tunas kelapa yang sedang tumbuh. Bentuknya sederhana, mudah dikenali, mudah digambar, dan mudah diingat anggota dari Siaga sampai Pandega.

Banyak anggota hafal bentuknya, tetapi belum tentu hafal maknanya. Padahal lambang ini bukan sekadar hiasan seragam, melainkan ringkasan cita-cita Gerakan Pramuka tentang manusia seperti apa yang hendak dibentuk lewat latihan. Pembina perlu bisa menjelaskannya dengan benar, bukan sekadar kira-kira.

Penjabaran resmi lambang ini ditetapkan dalam Keputusan Kwartir Nasional (SK Kwarnas) No. 06/KN/72 tentang Lambang Gerakan Pramuka. Lampirannya menguraikan enam arti kiasan tunas kelapa, dan keenam kiasan inilah patokan artikel ini.

Sejarah singkat lambang tunas kelapa

Lambang tunas kelapa diciptakan oleh Soenardjo Atmodipoerwo, seorang pegawai tinggi Departemen Pertanian yang juga tokoh Pramuka. Lambang ini pertama kali dipergunakan pada 14 Agustus 1961, ketika Presiden Soekarno menganugerahkan Panji Gerakan Pendidikan Kepanduan Nasional Indonesia kepada Gerakan Pramuka melalui Keputusan Presiden Republik Indonesia Nomor 448 Tahun 1961. Tanggal itu kemudian diperingati setiap tahun sebagai Hari Pramuka. Sejarah lengkap berdirinya Gerakan Pramuka bisa dibaca di Sejarah Gerakan Pramuka Indonesia (https://www.pramuka.net/artikel/sejarah-gerakan-pramuka-indonesia).

Enam arti kiasan tunas kelapa menurut SK Kwarnas No. 06/KN/72

Pertama, buah nyiur dalam keadaan tumbuh dinamakan cikal. Istilah cikal bakal di Indonesia berarti penduduk asli yang pertama, yang menurunkan generasi baru. Kiasan ini menegaskan bahwa tiap Pramuka merupakan inti bagi kelangsungan hidup bangsa Indonesia, yaitu tunas penerus bangsa.

Kedua, buah nyiur dapat bertahan lama dalam keadaan yang bagaimanapun juga. Kiasan ini menggambarkan setiap Pramuka sebagai orang yang rohani dan jasmaninya sehat, kuat dan ulet, serta besar tekadnya dalam menghadapi segala tantangan hidup dan dalam menempuh segala ujian dan kesukaran untuk mengabdi kepada tanah air dan bangsa Indonesia. Ketahanan di sini bukan sekadar kuat fisik, melainkan juga kuat mental.

Ketiga, nyiur dapat tumbuh di mana saja, yang membuktikan besarnya daya upaya dalam menyesuaikan diri dengan keadaan sekelilingnya. Kiasan ini berarti tiap Pramuka dapat menyesuaikan diri dalam masyarakat di mana ia berada dan dalam keadaan yang bagaimanapun juga.

Keempat, nyiur bertumbuh menjulang lurus ke atas dan merupakan salah satu pohon yang tertinggi di Indonesia. Kiasan ini berarti tiap Pramuka mempunyai cita-cita yang tinggi dan lurus, yakni yang mulia dan jujur, dan ia tetap tegak tidak mudah diombang-ambingkan oleh sesuatu.

Kelima, akar nyiur bertumbuh kuat dan erat di dalam tanah. Kiasan ini melambangkan bahwa tekad dan keyakinan tiap Pramuka mempunyai dan berpegang kepada dasar-dasar dan landasan-landasan yang baik, benar, kuat dan nyata, yakni tekad dan keyakinan yang dipakai olehnya untuk memperkuat diri guna mencapai cita-citanya.

Keenam, nyiur adalah pohon yang serbaguna, dari ujung hingga akarnya. Kiasan ini berarti tiap Pramuka adalah manusia yang berguna dan membaktikan diri dan kegunaannya kepada kepentingan tanah air, bangsa dan Negara Kesatuan Republik Indonesia serta kepada umat manusia. Hampir semua bagian kelapa bisa dimanfaatkan, dan begitulah seharusnya anggota Pramuka: memberi manfaat, bukan hanya menerima.

Cara mengingat enam kiasan ini

Enam kiasan di atas mudah dihafal kalau diringkas menjadi kata kunci berikut. Pembina bisa memakainya sebagai bahan tanya jawab singkat di awal latihan.

• Cikal bakal: Pramuka adalah tunas penerus bangsa.
• Tahan lama: Pramuka sehat jasmani dan rohani, kuat, ulet, dan bertekad besar.
• Tumbuh di mana saja: Pramuka mampu menyesuaikan diri di masyarakat mana pun.
• Menjulang lurus: Pramuka bercita-cita tinggi, mulia, dan jujur, serta tidak mudah goyah.
• Akar kuat: Pramuka berpegang pada dasar dan landasan yang baik, benar, kuat, dan nyata.
• Serbaguna: Pramuka berguna dan membaktikan diri bagi tanah air, bangsa, negara, dan umat manusia.

Cara memakai lambang sebagai alat pendidikan

Lambang tunas kelapa ditetapkan sebagai alat pendidikan: sifat-sifat yang terkandung dalam arti kiasannya diharapkan tumbuh pada setiap anggota. Karena itu, jangan berhenti pada hafalan. Kaitkan setiap kiasan dengan perilaku yang bisa diamati di latihan. Kiasan cikal bakal bisa dikaitkan dengan tanggung jawab anggota regu terhadap regunya sendiri, seperti dijelaskan dalam Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu). Kiasan tahan lama dan akar kuat bisa dilatih lewat kegiatan yang menuntut ketekunan, misalnya menyusun Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) dan menjalankannya secara konsisten. Kiasan tumbuh di mana saja teruji saat anggota harus bekerja sama dengan orang baru, misalnya dalam kegiatan perkemahan seperti yang direncanakan dalam Rundown Persami Pramuka (https://www.pramuka.net/bacaan/rundown-persami-pramuka). Kiasan serbaguna paling nyata ketika anggota memberi manfaat langsung bagi lingkungan, misalnya lewat kegiatan bakti sosial yang direncanakan dengan tepat sasaran, seperti dibahas dalam Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Landasan nilai yang menjadi akar itu sendiri dirumuskan dalam kode kehormatan Gerakan Pramuka: baca Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) dan Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka). Struktur tempat nilai-nilai itu dilatih, dari gugus depan sampai kwartir, dijelaskan dalam Gugus Depan dan Kwartir (https://www.pramuka.net/bacaan/gugus-depan-dan-kwartir).

Hal yang sering disalahpahami tentang lambang tunas kelapa

Ada tiga kesalahpahaman yang sering muncul dan perlu diluruskan oleh pembina. Pertama, lambang ini bukan gambar pohon kelapa utuh, melainkan siluet tunas kelapa yang sedang tumbuh. Kedua, makna lambang tidak ditentukan oleh jumlah daun atau lekukan pada gambar; yang resmi adalah enam arti kiasan dari SK Kwarnas No. 06/KN/72. Ketiga, lambang ini bukan sekadar identitas organisasi, melainkan alat pendidikan. Memakai lambang tanpa memahami maknanya sama dengan memakai seragam tanpa memahami janji yang menyertainya.

Penutup

Makna lambang tunas kelapa Pramuka bisa diringkas dalam satu kalimat: Pramuka adalah tunas penerus bangsa yang kuat, ulet, mudah menyesuaikan diri, bercita-cita tinggi dan lurus, berpegang pada landasan yang benar, dan berguna bagi sesama. Kalau anggota sudah bisa menjelaskan keenamnya dan menunjuk contoh nyata dari perilakunya sendiri, lambang itu sudah menjalankan fungsinya.`,
      category: categories[1],
      tags: [{ id: "lambang-pramuka", name: "lambang pramuka" }, { id: "tunas-kelapa", name: "tunas kelapa" }, { id: "makna-lambang-pramuka", name: "makna lambang pramuka" }, { id: "sk-kwarnas-06-kn-72", name: "SK Kwarnas 06/KN/72" }, { id: "cikal-bakal", name: "cikal bakal" }, { id: "kode-kehormatan-pramuka", name: "kode kehormatan pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-d177f30d-df91-4915-ba68-09c15a3e9ded",
      slug: "kontribusi-sku-dan-tku-pramuka-syarat-kecakapan-umum-dan-ti-d177f30d-df91-4915-ba68-09c15a3e9ded",
      permalinkSlug: "sku-dan-tku-pramuka",
      title: "SKU dan TKU Pramuka: Syarat Kecakapan Umum dan Tingkatan",
      kind: "artikel",
      excerpt: "SKU dan TKU Pramuka adalah syarat dan tanda kecakapan umum tiap golongan. Kenali tingkatan Siaga, Penggalang, Penegak, dan Pandega serta cara menempuhnya.",
      content: `Dua singkatan ini hampir selalu muncul bersamaan: SKU dan TKU. Keduanya memang satu paket. SKU adalah syaratnya, TKU adalah tandanya. Artikel ini menjelaskan keduanya dalam satu tempat, supaya kakak tidak perlu membuka dua artikel yang isinya tumpang tindih.

Apa itu SKU dan apa itu TKU

SKU adalah singkatan dari Syarat Kecakapan Umum, yaitu kurikulum pendidikan kepramukaan yang wajib dipenuhi setiap peserta didik untuk memperoleh Tanda Kecakapan Umum (TKU). SKU adalah daftar kecakapan yang harus dikuasai, sedangkan TKU adalah tanda yang menunjukkan bahwa kecakapan itu sudah dikuasai sesuai golongan usianya.

SKU berfungsi sebagai alat pendidikan: dorongan bagi anggota Pramuka untuk memperoleh kecakapan yang berguna dan memenuhi persyaratan sebagai anggota Gerakan Pramuka. Karena itu SKU bukan sekadar daftar hafalan; setiap butirnya diuji lewat kegiatan nyata, yaitu berlatih, mempraktikkan, dan menunjukkan sikap sehari-hari.

TKU adalah singkatan dari Tanda Kecakapan Umum. TKU diperoleh setelah anggota lulus ujian SKU pada tingkat tertentu, dan ujian itu dilakukan secara perorangan. Jadi satu TKU selalu mewakili satu tingkat yang sudah benar-benar ditempuh, bukan diberikan berkelompok.

Ketentuan tentang SKU diatur dalam Keputusan Kwarnas No. 198 Tahun 2011 tentang Petunjuk Penyelenggaraan Syarat Kecakapan Umum, beserta Panduan Penyelesaian SKU dalam Keputusan Kwarnas No. 199 Tahun 2011. Bentuk, tingkatan, dan pemakaian TKU diatur dalam Keputusan Kwarnas No. 058 Tahun 1982. Pembina yang ingin memeriksa butir demi butir sebaiknya merujuk langsung pada dokumen itu dan buku panduan yang berlaku di gudepnya.

Tingkatan SKU dan TKU di setiap golongan

SKU dan TKU disusun menurut pembagian golongan usia peserta didik. Rentang usianya mengikuti UU No. 12 Tahun 2010: Siaga 7 sampai 10 tahun, Penggalang 11 sampai 15 tahun, Penegak 16 sampai 20 tahun, dan Pandega 21 sampai 25 tahun. Setiap golongan punya nama tingkatan sendiri, dan tingkatan itu ditempuh berurutan dari yang paling awal.

Siaga: tiga tingkatan, yaitu Siaga Mula, Siaga Bantu, dan Siaga Tata. Materinya sangat dasar dan dijalani dengan bimbingan penuh dari pembina. TKU Siaga berbentuk jajar genjang miring berwarna dasar hijau dengan gambar bunga kelapa berwarna putih, dikenakan di lengan baju sebelah kiri: satu susun untuk Mula, dua susun untuk Bantu, dan tiga susun untuk Tata.

Penggalang: tiga tingkatan, yaitu Penggalang Ramu, Penggalang Rakit, dan Penggalang Terap. Di golongan ini latihan mulai banyak dilakukan dalam sistem regu. TKU Penggalang berwarna dasar merah dengan gambar bunga kelapa bertangkai tiga berwarna putih, juga dikenakan di lengan baju sebelah kiri: satu susun untuk Ramu, dua susun untuk Rakit, dan tiga susun untuk Terap. Supaya butir SKU bisa dicicil dari minggu ke minggu, kakak bisa membaca artikel tentang Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang) dan Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Penegak: dua tingkatan, yaitu Penegak Bantara dan Penegak Laksana. Tekanannya pada kemandirian, kepemimpinan, dan pengabdian kepada masyarakat. TKU Penegak berbentuk trapesium dengan gambar bintang dan sepasang tunas kelapa, dikenakan di pundak kiri dan kanan, dengan tulisan BANTARA atau LAKSANA di bawah gambar sesuai tingkatnya. Pembahasan khusus tentang tingkat pertama Penegak ada di artikel Penegak Bantara (https://www.pramuka.net/bacaan/penegak-bantara-pramuka).

Pandega: hanya satu tingkatan, yaitu Pandega, dengan penekanan pada karya, keahlian, dan pengabdian masyarakat. Bentuk TKU Pandega sama dengan TKU Penegak, yaitu trapesium yang dikenakan di pundak, dengan tulisan PANDEGA di bawah lambang.

Cara menempuh SKU sampai memakai TKU

Alurnya sama di semua golongan, hanya isi dan bobot materinya yang berbeda. Pertama, anggota mengetahui tingkat yang sedang ditempuhnya dan butir-butir SKU pada tingkat itu, lalu pembina membantu memetakan butir mana yang sudah dikuasai dan mana yang masih perlu dilatih. Buku saku regu bisa membantu anggota mencatat kemajuan ini, seperti dijelaskan dalam artikel Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu).

Kedua, anggota berlatih dan mempraktikkan setiap butir dalam kegiatan nyata, bukan hanya menghafal. Sebagian butir berkaitan dengan pengamalan Tri Satya dan Dasa Darma, sebagian berkaitan dengan keterampilan lapangan seperti pionering dan pertolongan pertama. Penjelasan tentang janji dan kode kehormatan itu ada di artikel Tri Satya dan Dwi Satya (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka) serta Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Ketiga, setelah siap, anggota mengikuti ujian SKU secara perorangan di hadapan pembina atau penguji yang ditunjuk. Ujian bisa berbentuk tanya jawab, peragaan, maupun penugasan praktik, tergantung butirnya. Keempat, bila dinyatakan lulus, anggota dilantik dan berhak memakai TKU sesuai tingkatannya pada seragam. TKU yang sudah diperoleh tetap dipakai sambil menempuh tingkat berikutnya, sehingga kemajuan anggota langsung terlihat dari seragamnya.

Beberapa hal praktis yang perlu dijaga pembina selama proses ini.

• Jangan melompati tingkat. Tingkatan disusun berjenjang supaya kecakapan dasar benar-benar dikuasai sebelum masuk ke materi yang lebih berat.
• Jangan menilai dari hafalan saja. Butir yang sudah dihafal tetapi belum pernah dipraktikkan sebaiknya belum dinyatakan lulus.
• Catat kemajuan tiap anggota dan selaraskan dengan program latihan gudep. Butir SKU yang dikerjakan lewat kegiatan regu dan latihan mingguan akan selesai lebih cepat daripada yang hanya dikejar menjelang ujian.

SKU, TKU, dan langkah berikutnya

SKU dan TKU adalah kecakapan umum, artinya berlaku untuk semua anggota pada golongannya. Di samping itu ada kecakapan khusus, yaitu SKK (Syarat Kecakapan Khusus) dan TKK (Tanda Kecakapan Khusus), yang dipilih anggota sesuai bakat dan minatnya di bidang tertentu. SKU dan TKU adalah fondasinya; SKK dan TKK adalah pengembangannya.

Setelah mencapai tingkat tertinggi di golongannya, anggota dapat melanjutkan ke Pramuka Garuda, tanda kecakapan tertinggi bagi peserta didik. Salah satu syaratnya adalah telah menyelesaikan SKU pada tingkat tertinggi, ditambah sejumlah TKK dan persyaratan lain yang diatur dalam petunjuk penyelenggaraan Pramuka Garuda.

Bagi pembina, SKU dan TKU adalah alat ukur kemajuan anggota yang jujur. Bila banyak anggota tertahan di satu tingkat, biasanya bukan kemampuan anggotanya yang kurang, melainkan program latihan yang belum memberi cukup kesempatan mempraktikkan butir-butirnya. Perbaiki programnya, dan TKU akan mengikuti dengan sendirinya.`,
      category: categories[1],
      tags: [{ id: "sku-pramuka", name: "sku pramuka" }, { id: "tku-pramuka", name: "tku pramuka" }, { id: "syarat-kecakapan-umum", name: "syarat kecakapan umum" }, { id: "tanda-kecakapan-umum", name: "tanda kecakapan umum" }, { id: "tingkatan-pramuka", name: "tingkatan pramuka" }, { id: "siaga", name: "siaga" }, { id: "penggalang", name: "penggalang" }, { id: "penegak", name: "penegak" }, { id: "pandega", name: "pandega" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-d830af7a-c95d-4da2-afff-9fe64c4bf723",
      slug: "kontribusi-administrasi-regu-penggalang-buku-dan-dokumen-wa-d830af7a-c95d-4da2-afff-9fe64c4bf723",
      permalinkSlug: "administrasi-regu-penggalang",
      title: "Administrasi Regu Penggalang: Buku dan Dokumen Wajib",
      kind: "artikel",
      excerpt: "Administrasi regu Penggalang tidak harus rumit. Kenali buku regu, daftar hadir, buku log, buku kas, dan inventaris yang wajib dimiliki setiap regu.",
      content: `Regu yang rapi administrasinya biasanya juga rapi latihannya, karena semua hal penting tercatat: siapa saja anggotanya, siapa yang hadir, apa yang sudah dilakukan, berapa uang kas yang tersisa, dan di mana perlengkapan regu disimpan. Administrasi regu Penggalang adalah kumpulan catatan sederhana itu, dan ia menjadi bukti nyata bahwa regu bekerja dengan tertib.

Banyak regu gagal di titik ini bukan karena malas, melainkan karena administrasinya dibuat terlalu rumit sejak awal. Formulir berlapis-lapis dan buku yang tebal membuat administrasi cepat ditinggalkan. Padahal prinsipnya sederhana: catat yang perlu, dengan format yang mudah diisi siapa saja, dan simpan di tempat yang mudah ditemukan.

Apa saja isi administrasi regu Penggalang

Secara umum, administrasi regu mencakup lima kelompok catatan: buku regu, daftar hadir, buku log atau jurnal latihan, buku kas, dan inventaris. Kelimanya saling melengkapi. Buku regu menjawab siapa saja anggota regu, daftar hadir menjawab siapa yang datang, buku log menjawab apa yang sudah dilakukan, buku kas menjawab ke mana uang regu pergi, dan inventaris menjawab barang apa saja yang dimiliki regu.

Sebagai acuan umum, administrasi satuan Pramuka diatur dalam Petunjuk Pelaksanaan Administrasi Satuan Pramuka, SK Kwarnas Nomor 041 Tahun 1995. Bentuk buku dan format di tingkat regu boleh disesuaikan dengan kebutuhan masing-masing gugus depan. Jadi jangan terpaku pada satu format baku: yang penting catatannya lengkap, konsisten, dan bisa dibaca siapa pun yang meneruskan tugas.

Buku regu, identitas dan daftar anggota

Buku regu adalah buku induk regu. Isinya antara lain nama regu, pangkalan dan gugus depan, pasukan, periode kegiatan, nama pemimpin regu dan wakilnya, serta daftar anggota lengkap dengan peran masing-masing. Buku ini dibuat di awal periode kepengurusan, lalu diperbarui setiap kali ada anggota baru, anggota pindah, atau ada pergantian peran.

Agar buku regu benar-benar dipakai, isilah dengan data yang memang dibutuhkan: nama, kelas atau tingkatan, dan kontak yang bisa dihubungi pembina. Pembagian peran di dalam regu juga layak dicatat di sini, supaya setiap anggota tahu tugasnya. Penjelasan tentang peran-peran di dalam regu bisa dibaca di artikel Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Daftar hadir, catatan kehadiran setiap latihan

Daftar hadir adalah dokumen yang paling sering dipakai, karena diisi di setiap latihan. Formatnya sederhana: tanggal latihan, nama anggota, dan kolom hadir, izin, atau alpa, plus kolom tanda tangan atau paraf. Dari daftar hadir inilah pembina bisa melihat pola kehadiran: siapa yang rajin dan siapa yang mulai jarang datang.

Kunci daftar hadir adalah konsistensi. Isi di awal latihan, bukan di akhir ketika semua sudah pulang dan ingatan mulai kabur.

Buku log, jurnal latihan dan kegiatan regu

Buku log atau jurnal latihan mencatat apa yang terjadi di setiap pertemuan: tanggal, materi atau kegiatan yang dilakukan, siapa yang bertugas, dan hasil atau evaluasi singkatnya. Buku inilah yang membuat regu punya ingatan.

Cara mengisinya tidak perlu panjang. Tiga sampai lima baris per latihan sudah cukup: apa kegiatannya, bagaimana jalannya, dan apa yang perlu diperbaiki minggu depan. Yang menulis bisa bergiliran di antara anggota, supaya semua belajar mencatat dan semua merasa memiliki buku itu. Buku log juga berguna saat menyusun program latihan berikutnya, karena pembina dan pemimpin regu bisa melihat apa yang sudah tercapai. Panduan menyusun program latihan bisa dibaca di artikel Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Buku kas, uang regu tercatat rapi

Buku kas mencatat semua uang yang masuk dan keluar dari regu: iuran anggota, sumbangan, pemasukan dari kegiatan, serta pengeluaran untuk bahan latihan atau perlengkapan. Setiap baris sebaiknya memuat tanggal, uraian, pemasukan, pengeluaran, dan saldo.

Aturan praktisnya: uang regu tidak boleh dicampur dengan uang pribadi siapa pun, dan saldo dihitung ulang setiap kali ada transaksi, bukan di akhir bulan. Bendahara regu memegang buku kas, tetapi pemimpin regu dan pembina berhak memeriksanya kapan saja. Keterbukaan seperti ini mencegah salah paham dan melatih anggota bertanggung jawab atas uang bersama.

Inventaris, daftar perlengkapan regu

Inventaris adalah daftar barang milik regu: tenda, tongkat, tali, kompas, peralatan masak, kotak P3K, dan perlengkapan lain yang dipakai bersama. Setiap barang dicatat dengan jumlah, kondisi, dan penanggung jawabnya.

Inventaris sebaiknya diperiksa secara berkala, misalnya setiap awal semester atau sebelum perkemahan. Pemeriksaan rutin membuat regu tahu perlengkapan apa yang masih layak pakai, apa yang perlu diperbaiki, dan apa yang perlu dibeli. Kebiasaan sederhana ini juga mengajarkan anggota merawat barang bersama. Tips merawat perlengkapan setelah kegiatan bisa dibaca di artikel Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).

Bila ingin mulai dari format yang sudah jadi

Menyusun kelima buku di atas dari nol memang bisa dilakukan, tetapi membutuhkan waktu dan sering kali hasilnya tidak konsisten antar regu. Bagi regu atau pembina yang ingin langsung memakai format yang sudah jadi, tersedia paket Administrasi Regu Penggalang (https://shop.pramuka.net/products/administrasi-regu-penggalang) di toko pramuka.net. Paket ini berisi 12 template siap edit dalam format PDF dan DOCX, mencakup buku kas, inventaris, daftar hadir, jurnal latihan, program kerja tahunan, dan kalender latihan, lengkap dengan contoh terisi dan panduan penggunaan.

Tips agar administrasi regu tetap berjalan

Administrasi yang baik bukan yang paling tebal, melainkan yang paling sering dipakai. Mulailah dari lima buku di atas, isi secara rutin, dan tugaskan satu orang sebagai penanggung jawab tiap buku. Bila ada anggota yang berganti tugas, serah terima dilakukan dengan buku-bukunya, bukan hanya dengan ucapan.

Satu hal lagi yang sering dilupakan: simpan salinan digital. Foto atau pindai halaman-halaman penting dan simpan di folder bersama yang bisa diakses pembina. Administrasi yang tertib memang tidak membuat regu langsung hebat, tetapi regu yang hebat hampir selalu punya administrasi yang tertib.`,
      category: categories[1],
      tags: [{ id: "administrasi-regu", name: "administrasi regu" }, { id: "penggalang", name: "penggalang" }, { id: "buku-regu", name: "buku regu" }, { id: "daftar-hadir", name: "daftar hadir" }, { id: "buku-log", name: "buku log" }, { id: "buku-kas", name: "buku kas" }, { id: "inventaris-regu", name: "inventaris regu" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-2f01f9b5-3cab-43f4-ab1f-afb2649a6dd8",
      slug: "kontribusi-dasa-darma-pramuka-10-butir-makna-dan-contoh-dal-2f01f9b5-3cab-43f4-ab1f-afb2649a6dd8",
      permalinkSlug: "dasa-darma-pramuka",
      title: "Dasa Darma Pramuka: 10 Butir, Makna, dan Contoh dalam Kehidupan Sehari-hari",
      kind: "artikel",
      excerpt: "Dasa Darma Pramuka: 10 butir lengkap, makna tiap butir, dan contoh praktis pengamalannya di sekolah, di rumah, dan di kegiatan Pramuka sehari-hari.",
      content: `Dasa darma pramuka adalah sepuluh ketentuan moral yang menjadi pedoman tingkah laku setiap anggota Gerakan Pramuka. Kata dasa berarti sepuluh, sedangkan darma berarti perbuatan baik. Jadi, dasa darma pramuka bisa dibaca sebagai sepuluh perbuatan baik yang wajib dihayati dan diamalkan, bukan sekadar dihafal untuk ujian.

Dasa darma pramuka termasuk dalam kode kehormatan Pramuka dan dimuat dalam Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka. Rumusan yang berlaku sampai sekarang adalah rumusan terakhir yang ditetapkan melalui Surat Keputusan Kwarnas Gerakan Pramuka No. 203 Tahun 2009. Dasa darma pramuka juga ditepati lewat Tri Satya. Lihat artikel Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Sepuluh butir dasa darma pramuka selengkapnya adalah sebagai berikut.

• 1. Takwa kepada Tuhan Yang Maha Esa.
• 2. Cinta alam dan kasih sayang sesama manusia.
• 3. Patriot yang sopan dan kesatria.
• 4. Patuh dan suka bermusyawarah.
• 5. Rela menolong dan tabah.
• 6. Rajin, terampil, dan gembira.
• 7. Hemat, cermat, dan bersahaja.
• 8. Disiplin, berani, dan setia.
• 9. Bertanggung jawab dan dapat dipercaya.
• 10. Suci dalam pikiran, perkataan, dan perbuatan.

Butir pertama, takwa kepada Tuhan Yang Maha Esa, adalah fondasi dari sembilan butir lainnya. Takwa berarti menjalankan perintah Tuhan sesuai agama yang dianut dan menjauhi larangan-Nya. Contohnya sederhana: beribadah tepat waktu, berdoa sebelum dan sesudah kegiatan, menghormati teman yang berbeda agama, serta menghormati orang tua dan guru.

Butir kedua, cinta alam dan kasih sayang sesama manusia, mengajarkan anggota Pramuka untuk peduli pada lingkungan dan pada orang lain. Contohnya membuang sampah pada tempatnya, tidak memetik tumbuhan sembarangan saat berkemah, menanam pohon di lingkungan gugus depan, serta membantu teman yang kesulitan tanpa diminta. Latihan paling nyata untuk butir ini adalah kegiatan bakti lingkungan, lihat artikel Aksi Lingkungan Pramuka (https://www.pramuka.net/bacaan/aksi-lingkungan-pramuka).

Butir ketiga, patriot yang sopan dan kesatria, berarti cinta tanah air yang diwujudkan dengan sikap sopan dan berani membela kebenaran. Seorang Pramuka menghormati bendera Merah Putih dan lagu Indonesia Raya, berbahasa santun kepada siapa pun, berani mengakui kesalahan, dan membela teman yang diperlakukan tidak adil.

Butir keempat, patuh dan suka bermusyawarah, mengajarkan anggota Pramuka untuk menaati aturan dan menyelesaikan perbedaan pendapat lewat musyawarah, bukan paksaan. Contohnya menaati tata tertib gugus depan, mendengarkan pendapat anggota regu sampai selesai, dan menerima hasil musyawarah. Pembina bisa melatihnya lewat musyawarah regu sebelum menentukan program, lihat artikel Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Butir kelima, rela menolong dan tabah, berarti siap membantu sesama tanpa pamrih dan tidak mudah menyerah saat menghadapi kesulitan. Contohnya menolong korban kecelakaan kecil dengan pertolongan pertama, membantu warga saat kerja bakti, atau tetap menyelesaikan pendakian meski hujan dan lelah. Wujud nyata butir ini adalah bakti sosial yang tepat sasaran, lihat artikel Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Butir keenam, rajin, terampil, dan gembira, mengingatkan bahwa belajar dan berkarya harus dilakukan dengan sungguh-sungguh sekaligus dengan hati senang. Rajin berarti tidak menunda tugas, terampil berarti terus mengasah kecakapan, dan gembira berarti menjalani prosesnya tanpa mengeluh. Contohnya berlatih simpul sampai bisa, menyelesaikan syarat kecakapan umum dengan tekun, dan tetap ceria saat latihan di bawah terik matahari. Kecakapan yang dilatih lewat SKU dan TKU adalah sarana utama untuk butir ini, lihat artikel SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka).

Butir ketujuh, hemat, cermat, dan bersahaja, mengajarkan anggota Pramuka untuk menggunakan uang, waktu, dan barang secara bijak. Hemat berarti tidak boros, cermat berarti teliti sebelum bertindak, dan bersahaja berarti hidup sederhana tanpa pamer. Contohnya membawa bekal sendiri saat kegiatan, merawat peralatan regu agar awet, mencatat pemasukan dan pengeluaran regu dengan rapi, serta tidak membeli barang yang tidak dibutuhkan. Administrasi regu yang tertib membantu melatih sikap ini, lihat artikel Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang).

Butir kedelapan, disiplin, berani, dan setia, berarti menaati waktu dan aturan, berani mengambil keputusan yang benar, dan setia pada janji serta regunya. Contohnya datang tepat waktu ke latihan, memakai seragam dengan benar, berani menyampaikan pendapat di depan regu, dan tidak meninggalkan regu saat menghadapi tugas sulit.

Butir kesembilan, bertanggung jawab dan dapat dipercaya, adalah ukuran apakah seorang Pramuka bisa diandalkan. Bertanggung jawab berarti berani menanggung akibat dari tugas dan pilihan sendiri, sedangkan dapat dipercaya berarti kata-katanya bisa dipegang. Contohnya menyelesaikan tugas yang sudah diterima tanpa perlu diingatkan, menjaga rahasia regu, dan mengembalikan barang pinjaman dalam keadaan baik.

Butir kesepuluh, suci dalam pikiran, perkataan, dan perbuatan, menjadi penutup sekaligus penjaga sembilan butir sebelumnya. Suci dalam pikiran berarti tidak berprasangka buruk dan tidak merencanakan hal yang merugikan orang lain. Suci dalam perkataan berarti tidak berkata kasar, tidak berbohong, dan tidak menyebarkan kabar yang belum jelas kebenarannya. Suci dalam perbuatan berarti berbuat baik secara nyata, bukan hanya diucapkan.

Cara paling efektif mengamalkan dasa darma pramuka adalah memasukkannya ke dalam kegiatan rutin, bukan hanya menghafalnya di upacara. Pembina bisa memilih satu butir sebagai tema tiap minggu latihan, lalu menutup latihan dengan refleksi singkat: butir apa yang hari ini berhasil diamalkan, dan apa yang masih perlu diperbaiki. Contoh penyusunan programnya ada di artikel Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang).

Dasa darma pramuka bukanlah hafalan untuk dilupakan setelah pelantikan, melainkan ukuran sehari-hari: cara beribadah, cara memperlakukan alam dan sesama, cara bersikap di regu, dan cara menjaga diri.`,
      category: categories[1],
      tags: [{ id: "dasa-darma-pramuka", name: "dasa darma pramuka" }, { id: "kode-kehormatan-pramuka", name: "kode kehormatan pramuka" }, { id: "tri-satya", name: "tri satya" }, { id: "penggalang", name: "penggalang" }, { id: "pembina-pramuka", name: "pembina pramuka" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-24e6ac36-8900-47fa-9ea2-7e916d549ebc",
      slug: "kontribusi-contoh-program-latihan-mingguan-pramuka-penggala-24e6ac36-8900-47fa-9ea2-7e916d549ebc",
      permalinkSlug: "program-latihan-mingguan-penggalang",
      title: "Contoh Program Latihan Mingguan Pramuka Penggalang",
      kind: "artikel",
      excerpt: "Contoh program latihan mingguan pramuka penggalang: struktur satu sesi 90 menit, rencana delapan minggu, dan tips praktis pembina agar latihan tetap variatif.",
      content: `Menyusun program latihan mingguan pramuka penggalang sering terasa berat karena pembina harus memikirkan materi baru setiap minggu. Padahal kuncinya bukan materi yang selalu baru, melainkan pola yang jelas dan bisa diulang.

Artikel ini menyajikan contoh program yang bisa dipakai ulang setiap semester: struktur satu sesi latihan, contoh rencana delapan minggu, dan tips praktis bagi pembina. Tidak ada tanggal yang mengikat, jadi contoh ini bisa dimulai kapan saja.

Prinsip dasar sebelum menyusun program latihan mingguan.

Latihan Penggalang berjalan dalam sistem regu. Setiap regu dipimpin oleh pimpinan regu, dan anggota belajar memimpin sekaligus dipimpin di dalam regunya. Program yang baik memberi ruang bagi regu untuk berdiskusi, membagi tugas, dan menyelesaikan tantangan bersama.

Satu sesi sebaiknya memadukan nilai dan sikap, pengetahuan kepramukaan, serta keterampilan lapangan. Misalnya, satu pertemuan bisa membahas Dasa Darma secara singkat lalu dilanjutkan praktik simpul.

Program juga perlu terkait dengan SKU. Syarat Kecakapan Umum atau SKU Penggalang disusun bertahap melalui jenjang Ramu, Rakit, dan Terap. Pembina tidak perlu mengejar semua butir sekaligus; cukup petakan butir mana yang sudah dilatih dan mana yang perlu penguatan, lalu masukkan ke rencana minggu berikutnya. Lihat SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka).

Struktur satu sesi latihan yang bisa dipakai setiap minggu.

Sesi latihan yang efektif umumnya berlangsung sekitar 90 sampai 105 menit. Pembina bisa memakai pembagian waktu berikut sebagai kerangka tetap.

• Apel pembukaan dan pengecekan kesiapan regu: 10 menit.
• Permainan pembuka atau yel-yel regu: 10 menit.
• Materi utama, disampaikan singkat dan interaktif: 20 menit.
• Praktik atau tantangan regu: 40 menit.
• Presentasi hasil dan evaluasi singkat: 15 menit.
• Refleksi, pesan pembina, dan apel penutup: 10 menit.

Bagian praktik mendapat porsi terbesar karena Penggalang belajar paling cepat dengan mencoba langsung. Bagian evaluasi tidak boleh dilewatkan.

Contoh rencana delapan minggu yang bervariasi.

Delapan minggu berikut adalah satu putaran contoh. Setelah putaran selesai, pembina bisa mengulang pola yang sama dengan materi lanjutan.

Minggu pertama berfokus pada orientasi regu. Kegiatan meliputi permainan perkenalan antaranggota regu, diskusi singkat tentang peran pimpinan regu dan anggota, serta pembuatan yel-yel regu. Lihat Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu).

Minggu kedua membahas Dasa Darma dalam kehidupan sehari-hari. Pembina mengajak anggota memberi contoh nyata dari tiap butir Dasa Darma, misalnya menolong teman dan menjaga kebersihan lingkungan. Bacaan pendukungnya adalah Dasa Darma Pramuka (https://www.pramuka.net/bacaan/dasa-darma-pramuka).

Minggu ketiga berfokus pada Tri Satya dan sandi Pramuka. Setelah pengantar singkat tentang Tri Satya, anggota berlatih membuat dan memecahkan pesan sandi sederhana dalam kelompok kecil, misalnya sandi angka atau sandi kotak. Lihat Tri Satya dan Dwi Satya Pramuka (https://www.pramuka.net/bacaan/tri-satya-dan-dwi-satya-pramuka).

Minggu keempat membahas simpul dasar dan tali-temali. Anggota berlatih membuat simpul mati, simpul hidup, simpul pangkal, dan simpul anyam, lalu menggunakannya dalam tantangan kecil, misalnya mengikat tongkat atau membuat tandu sederhana.

Minggu kelima berfokus pada pertolongan pertama dasar: penanganan luka ringan, cara memanggil bantuan, dan isi kotak P3K. Praktik dilakukan lewat simulasi, satu regu menjadi penolong dan regu lain menjadi korban serta pengamat. Lihat Pertolongan Pertama: Skill Pramuka (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka).

Minggu keenam membahas kompas dan penaksiran. Anggota belajar membaca arah mata angin dengan kompas, lalu berlatih menaksir tinggi pohon dan lebar lapangan dengan cara sederhana di halaman sekolah, melalui pos-pos kecil yang dilewati tiap regu.

Minggu ketujuh berfokus pada sandi isyarat dan komunikasi lapangan. Anggota berlatih morse dan semaphore secara bergantian: satu regu mengirim pesan, regu lain menerjemahkannya. Latihan ini melatih ketelitian sekaligus kesabaran. Lihat Morse Code Pramuka Pemula (https://www.pramuka.net/artikel/morse-code-pramuka-pemula).

Minggu kedelapan adalah pekan proyek dan evaluasi. Setiap regu memilih satu proyek kecil, misalnya merawat taman sekolah, membuat pioneering sederhana, atau merencanakan bakti sosial. Gagasan pioneering ada di Pionering Pramuka (https://www.pramuka.net/bacaan/pionering-pramuka), dan perencanaan kegiatan sosial di Bakti Sosial Tepat Sasaran: Menentukan Penerima (https://www.pramuka.net/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima).

Setelah delapan minggu ini, pembina bisa melanjutkan dengan mendirikan tenda dan persiapan perkemahan. Panduan tenda ada di Mendirikan Tenda Dome 10 Menit (https://www.pramuka.net/artikel/mendirikan-tenda-dome-10-menit), dan contoh susunan kegiatan kemah di Rundown Persami Pramuka (https://www.pramuka.net/bacaan/rundown-persami-pramuka).

Tips praktis bagi pembina agar program tetap berjalan.

Pertama, siapkan rencana tertulis sebelum latihan dimulai: satu halaman berisi tujuan, kegiatan tiap blok, alat yang dibutuhkan, dan nama penanggung jawab. Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu) dan Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang) membantu mencatat rencana serta kehadiran dengan rapi.

Kedua, libatkan pimpinan regu dalam persiapan. Minta pimpinan regu menyiapkan permainan pembuka atau memimpin satu pos latihan.

Ketiga, siapkan rencana cadangan. Bila hujan turun atau lapangan tidak bisa dipakai, alihkan kegiatan ke ruangan dengan permainan dalam ruang, kuis regu, atau diskusi kasus. Panduan menilai risiko ada di Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka).

Keempat, catat perkembangan tiap regu setiap minggu. Catatan singkat tentang regu yang sudah menguasai simpul atau anggota yang mulai berani memimpin akan sangat membantu saat pembina menyusun putaran berikutnya. Catatan tiga baris setelah latihan sering kali sudah cukup.

Kelima, jaga variasi tanpa mengganti pola. Pola sesi boleh tetap sama, tetapi isi kegiatan perlu berganti: minggu ini tantangan kompas, minggu depan simulasi P3K, minggu berikutnya proyek lingkungan.

Program latihan mingguan pramuka penggalang yang baik tidak harus rumit. Satu kerangka sesi yang jelas, rencana delapan minggu yang bervariasi, dan catatan perkembangan regu sudah cukup untuk membuat latihan berjalan konsisten. Mulailah dari pola di atas dan sesuaikan dengan kebutuhan regu.`,
      category: categories[1],
      tags: [{ id: "program-latihan-pramuka-penggalang", name: "program latihan pramuka penggalang" }, { id: "latihan-mingguan-penggalang", name: "latihan mingguan penggalang" }, { id: "program-latihan-pramuka", name: "program latihan pramuka" }, { id: "pembina-penggalang", name: "pembina penggalang" }, { id: "sku-penggalang", name: "SKU penggalang" }],
      isEditorPick: false,
    },
    {
      author: { id: "25bd39ec-4fde-4db9-9e0b-0232f797223c", name: "Ma'ruf Cahyadi", username: "kakmaruf" },
      status: "diterima",
      views: 0,
      createdAt: "2026-12-02",
      publishedAt: "2026-12-02",
      id: "kontribusi-c8ca4e24-727d-48c4-85e0-bb44a4f3f5de",
      slug: "kontribusi-contoh-rundown-persami-sabtu-minggu-untuk-pengga-c8ca4e24-727d-48c4-85e0-bb44a4f3f5de",
      permalinkSlug: "rundown-persami-pramuka",
      title: "Contoh Rundown Persami Sabtu–Minggu untuk Penggalang",
      kind: "artikel",
      excerpt: "Contoh rundown Persami Pramuka Sabtu–Minggu untuk Penggalang: susunan acara lengkap dari Sabtu sore sampai Minggu siang, siap dipakai dan mudah disesuaikan.",
      content: `Persami adalah singkatan dari Perkemahan Sabtu–Minggu. Kegiatan ini berlangsung dua hari satu malam, biasanya mulai Sabtu sore dan selesai Minggu siang. Bagi Penggalang, Persami sering menjadi perkemahan pertama yang benar-benar terasa seperti kemah: mendirikan tenda sendiri, memasak bersama regu, lalu berkumpul di api unggun pada malam hari.

Masalah yang paling sering dialami pembina bukan kurangnya kegiatan, melainkan jadwal yang terlalu padat atau justru longgar tanpa arah. Artikel ini menyusun satu contoh rundown persami pramuka yang bisa dipakai ulang untuk setiap Persami. Jamnya bisa digeser dan materinya bisa diganti, tetapi alurnya tetap sama: datang dan berkemas, membuka kegiatan, berlatih dan bermain, beristirahat, lalu menutup dengan tertib. Rundown ini bisa dipadukan dengan Program Latihan Mingguan Penggalang (https://www.pramuka.net/bacaan/program-latihan-mingguan-penggalang) supaya materi Persami nyambung dengan latihan rutin.

Rundown Sabtu sore: datang, mendirikan tenda, dan membuka kegiatan

Sabtu sore adalah fondasi seluruh Persami. Kalau kedatangan dan pendirian tenda berantakan, jadwal sesudahnya ikut mundur.

• 13.30–14.00 — Registrasi dan pemeriksaan perlengkapan: daftar hadir, surat izin orang tua, obat pribadi, dan perlengkapan wajib tiap peserta.
• 14.00–15.00 — Mendirikan tenda per regu di kapling masing-masing. Pembina hanya mengawasi, bukan mengambil alih. Panduannya ada di Mendirikan Tenda Dome 10 Menit (https://www.pramuka.net/artikel/mendirikan-tenda-dome-10-menit).
• 15.00–15.30 — Istirahat singkat dan persiapan upacara: merapikan barang, memakai seragam lengkap, dan menyiapkan petugas upacara.
• 15.30–16.00 — Upacara pembukaan Persami: tujuan kegiatan, tata tertib, dan pembagian area disampaikan dengan singkat dan jelas.
• 16.00–17.30 — Materi dan permainan regu. Pilih satu atau dua materi yang ringan dan banyak bergerak, misalnya tali-temali, sandi, atau permainan kerja sama.
• 17.30–19.00 — Istirahat, salat, dan makan malam. Regu yang bertugas memasak mulai lebih awal, regu lain membantu menyiapkan tempat makan.

Rundown Sabtu malam: api unggun dan istirahat

Malam hari adalah bagian yang paling diingat peserta, tetapi juga yang paling butuh pengawasan. Api unggun adalah upacara yang punya tata cara, petugas, dan aturan keselamatan. Siapkan kayu bakar, tempat api, dan ember air sebelum gelap.

• 19.00–19.30 — Persiapan api unggun: petugas berlatih singkat, regu menyiapkan penampilan, dan pembina memeriksa area api serta jalur evakuasi.
• 19.30–21.00 — Upacara api unggun dan pentas kreasi regu. Setiap regu tampil bergiliran lima sampai tujuh menit supaya acara tidak molor. Cara menyusun api yang aman ada di Teknik Membuat Api Unggun (https://www.pramuka.net/artikel/teknik-membuat-api-unggun).
• 21.00–21.30 — Renungan dan wejangan pembina: singkat, tenang, dan menutup hari dengan satu pesan yang jelas, misalnya tentang kerja sama regu.
• 21.30–22.00 — Persiapan tidur: berganti pakaian, menyimpan barang berharga, dan pembina memeriksa tenda satu per satu.
• 22.00–04.30 — Istirahat malam. Pembina berjaga bergiliran dan siap menangani peserta yang sakit atau terbangun di tengah malam.

Rundown Minggu pagi: bangun, bergerak, dan kegiatan lapangan

Minggu pagi jangan diisi materi berat. Peserta baru bangun dan butuh bergerak, makan, dan berkemas.

• 04.30–05.00 — Bangun pagi dan persiapan salat subuh.
• 05.00–05.30 — Salat subuh dan kultum singkat.
• 05.30–06.30 — Senam pagi dan olahraga ringan, dilanjutkan merapikan tenda dan perlengkapan.
• 06.30–07.30 — Sarapan pagi. Regu piket memasak dan membersihkan area makan.
• 07.30–09.30 — Kegiatan lapangan. Pilih satu kegiatan utama, misalnya wide game, penjelajahan singkat, halang rintang, atau pengisian SKU dan TKU Pramuka (https://www.pramuka.net/bacaan/sku-dan-tku-pramuka). Satu kegiatan yang tuntas lebih baik daripada tiga kegiatan yang setengah jalan.
• 09.30–10.00 — Istirahat dan minum, sambil memeriksa kondisi peserta yang kelelahan atau kurang tidur.

Rundown Minggu siang: evaluasi, penutupan, dan pulang dengan tertib

Bagian akhir Persami sering terburu-buru karena pembina ingin cepat pulang. Padahal evaluasi singkat dan pembongkaran tenda yang tertib sama pentingnya dengan acara pembukaan.

• 10.00–10.30 — Evaluasi per regu: satu hal yang berjalan baik dan satu hal yang perlu diperbaiki. Pembina mencatatnya untuk Persami berikutnya.
• 10.30–11.30 — Membongkar tenda dan membersihkan area. Tenda dilipat dengan benar, sampah dipilah, dan kapling dikembalikan seperti semula. Caranya ada di Merawat Tenda Sepulang Kemah (https://www.pramuka.net/bacaan/merawat-tenda-sepulang-kemah).
• 11.30–12.00 — Istirahat, salat, dan makan siang.
• 12.00–12.30 — Upacara penutupan Persami: apresiasi kepada regu, pengumuman regu terbaik bila ada, dan penutupan resmi.
• 12.30–13.00 — Foto bersama dan kepulangan peserta. Pastikan setiap peserta dijemput atau pulang sesuai kesepakatan dengan orang tua, dan tidak ada barang tertinggal.

Catatan praktis untuk pembina sebelum Persami dimulai

Rundown yang bagus tetap gagal kalau persiapannya kurang. Seminggu sebelum Persami, pastikan izin lokasi dan surat izin orang tua lengkap, periksa kondisi tenda dan peralatan masak, dan tetapkan pembagian tugas pembina secara tertulis.

Pembagian tugas yang sederhana biasanya cukup. Satu pembina memegang acara dan waktu, satu memegang logistik dan konsumsi, satu memegang kesehatan dan keselamatan, dan satu lagi memegang dokumentasi. Tugas di dalam regu diserahkan kepada pinru dan wakilnya. Pembagian peran yang jelas dijelaskan di Peran Anggota Regu (https://www.pramuka.net/bacaan/peran-anggota-regu) dan bisa dicatat dalam Administrasi Regu Penggalang (https://www.pramuka.net/bacaan/administrasi-regu-penggalang).

Soal keselamatan, lakukan penilaian risiko singkat sebelum kegiatan: periksa prakiraan cuaca, kondisi lapangan, sumber air bersih, akses kendaraan, dan kotak P3K. Langkah-langkahnya mengikuti Enam Langkah Penerapan Manajemen Risiko Alam Terbuka (https://www.pramuka.net/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka). Siapkan juga satu pembina yang tahu dasar Pertolongan Pertama Skill Pramuka (https://www.pramuka.net/artikel/pertolongan-pertama-skill-pramuka) dan nomor kontak darurat yang mudah dihubungi.

Untuk evaluasi setelah Persami, tanyakan tiga hal: apakah jadwal berjalan sesuai waktu, kegiatan mana yang paling disukai peserta, dan masalah apa yang muncul di lapangan. Catat jawabannya dalam satu halaman dan simpan bersama rundown. Persami berikutnya tinggal memperbaiki tiga hal itu, bukan menyusun jadwal dari nol lagi. Bawa juga Buku Saku Regu (https://www.pramuka.net/bacaan/buku-saku-regu) sebagai pegangan cepat di lapangan. Rundown yang baik bukan yang paling padat, melainkan yang selesai tepat waktu dan membuat peserta ingin ikut Persami lagi.`,
      category: categories[2],
      tags: [{ id: "rundown-persami", name: "rundown persami" }, { id: "persami-pramuka", name: "persami pramuka" }, { id: "perkemahan-sabtu-minggu", name: "perkemahan sabtu minggu" }, { id: "penggalang", name: "penggalang" }, { id: "susunan-acara-persami", name: "susunan acara persami" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-uu-gerakan-pramuka-ringkasan",
      slug: "uu-12-tahun-2010-gerakan-pramuka-ringkasan",
      permalinkSlug: "uu-gerakan-pramuka-ringkasan",
      title: "UU Gerakan Pramuka: Asas, Fungsi, dan Tujuan",
      kind: "artikel",
      excerpt: "Pelajari ringkasan UU No. 12 Tahun 2010 tentang Gerakan Pramuka: asas Pancasila, fungsi pendidikan, dan tujuan pembentukan karakter.",
      thumbnailUrl: "/images/bacaan/uu-gerakan-pramuka-ringkasan.jpg",
      thumbnailAlt: "Buku peraturan terbuka dan pena di depan jalur perbukitan hijau.",
      publishedAt: "2026-12-04",
      content: `<p>UU No. 12 Tahun 2010 tentang Gerakan Pramuka adalah landasan hukum yang menjelaskan apa itu Gerakan Pramuka, nilai yang mendasarinya, fungsi pendidikan kepramukaan, dan tujuan yang hendak dicapai. Bagi orang tua, anggota, pembina, maupun masyarakat yang ingin memahami Pramuka lebih dari sekadar seragam dan perkemahan, membaca pokok-pokok undang-undang ini memberi konteks yang berguna. Artikel ini merangkum asas, fungsi, dan tujuan berdasarkan bunyi undang-undang, bukan menggantikan naskah resminya.</p>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> UU No. 12 Tahun 2010 menempatkan Gerakan Pramuka sebagai organisasi yang menyelenggarakan pendidikan kepramukaan untuk membentuk watak, akhlak, dan budi pekerti luhur. Asasnya Pancasila; fungsinya sebagai wadah pendidikan nonformal; tujuannya mendukung pembentukan pribadi yang beriman, berakhlak, berjiwa patriotik, taat hukum, disiplin, dan menjunjung nilai luhur bangsa.</p></aside>
<h2 id="mengenal-uu">Mengenal UU No. 12 Tahun 2010</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 ditetapkan dan diundangkan pada 24 November 2010. JDIH Badan Pemeriksa Keuangan mencatatnya sebagai peraturan yang berstatus berlaku dan menyediakan dokumen undang-undang untuk dibaca. Secara garis besar, isinya tidak hanya membahas latihan peserta didik. Undang-undang mengatur pendidikan kepramukaan, kelembagaan Gerakan Pramuka, tugas dan wewenang pemerintah serta pemerintah daerah, hak dan kewajiban para pihak, dan aspek keuangan.</p>
<p>Karena cakupannya luas, ringkasan ini berfokus pada landasan nilai dan arah pendidikan yang paling sering ditanyakan: asas, fungsi, serta tujuan. Istilah “Gerakan Pramuka” merujuk pada organisasi pendidikan kepramukaan yang dibentuk oleh Pramuka untuk menyelenggarakan pendidikan kepramukaan. Sementara itu, “pendidikan kepramukaan” adalah proses pendidikan di dalam Gerakan Pramuka yang berlandaskan Satya dan Darma Pramuka. Pembedaan istilah itu membantu kita membaca peraturan: organisasi menjadi wadah, sedangkan pendidikan adalah proses yang diselenggarakan di dalamnya.</p>
<h2 id="asas-pancasila">Asas Gerakan Pramuka adalah Pancasila</h2>
<p>Pasal 2 menyatakan bahwa Gerakan Pramuka berasaskan Pancasila. Asas bukan sekadar kalimat pembuka atau slogan pada dokumen organisasi. Dalam konteks undang-undang, asas merupakan landasan yang perlu menjadi acuan ketika organisasi menjalankan pendidikan dan kegiatannya. Nilai Pancasila memberi orientasi kebangsaan dan kehidupan bersama bagi anggota yang datang dari latar belakang daerah, budaya, dan lingkungan yang beragam.</p>
<p>Asas ini berhubungan dengan Pasal 3, yang menyebut Gerakan Pramuka berfungsi sebagai wadah untuk mencapai tujuan Pramuka melalui pendidikan dan pelatihan Pramuka, pengembangan Pramuka, pengabdian masyarakat dan orang tua, serta permainan yang berorientasi pendidikan. Jadi, asas Pancasila dan fungsi organisasi saling melengkapi: nilai menjadi pijakan, sedangkan fungsi menjelaskan ruang kerja Gerakan Pramuka.</p>
<p>Contoh sederhana penerapannya dapat dilihat saat sebuah gugus depan menyusun kegiatan. Selain memastikan peserta memperoleh keterampilan, penyelenggara dapat memikirkan apakah kegiatan mendorong tanggung jawab, kebersamaan, penghormatan terhadap sesama, kepedulian lingkungan, dan cinta tanah air. Contoh tersebut merupakan cara memahami arah nilai, bukan daftar kewajiban kegiatan yang dirinci satu per satu dalam Pasal 2.</p>
<h2 id="fungsi-pendidikan">Fungsi: wadah pendidikan nonformal</h2>
<p>Pasal 3 menegaskan fungsi Gerakan Pramuka sebagai wadah untuk mencapai tujuan Pramuka melalui pendidikan dan pelatihan, pengembangan Pramuka, pengabdian masyarakat dan orang tua, serta permainan yang berorientasi pendidikan. Pasal 11 kemudian menyebut pendidikan kepramukaan dalam Sistem Pendidikan Nasional sebagai pendidikan nonformal yang diperkaya nilai-nilai Gerakan Pramuka. Kedua pasal ini perlu dibaca bersama: fungsi Gerakan Pramuka lebih luas daripada satu jenis kegiatan, sedangkan pendidikan kepramukaan mendapat tempat sebagai jalur pendidikan nonformal.</p>
<p>Istilah nonformal tidak berarti pendidikan itu tidak serius atau tidak memiliki tujuan. Undang-undang menyebutnya sebagai proses pendidikan di luar lingkungan sekolah dan keluarga, yang dilaksanakan dalam bentuk kegiatan yang menarik, menyenangkan, sehat, teratur, terarah, praktis, dan dilakukan di alam terbuka dengan Prinsip Dasar Kepramukaan dan Metode Kepramukaan. Rumusan lengkap definisi dapat diperiksa pada Pasal 1. Bentuk kegiatan bisa berbeda sesuai usia dan kondisi peserta, tetapi arahnya tetap pendidikan.</p>
<p>Pasal 3 juga menyebut pengembangan Pramuka serta pengabdian kepada masyarakat dan orang tua. Maka, kegiatan Pramuka tidak hanya berpusat pada penguasaan kecakapan untuk diri sendiri. Pengalaman belajar dapat mendorong anggota menerapkan kemampuan secara bertanggung jawab dan bermanfaat bagi lingkungan sosialnya. Permainan pun disebut secara eksplisit, tetapi orientasinya pendidikan: permainan menjadi cara belajar yang aktif, bukan semata-mata pengisi waktu.</p>
<h2 id="tujuan-gerakan">Tujuan Gerakan Pramuka</h2>
<p>Pasal 4 menyatakan Gerakan Pramuka bertujuan membentuk setiap Pramuka agar memiliki kepribadian yang beriman, bertakwa, berakhlak mulia, berjiwa patriotik, taat hukum, disiplin, menjunjung tinggi nilai-nilai luhur bangsa, berkecakapan hidup, sehat jasmani dan rohani. Tujuan itu juga mencakup pembentukan warga negara Republik Indonesia yang berjiwa Pancasila, setia dan patuh kepada Negara Kesatuan Republik Indonesia, serta menjadi anggota masyarakat yang baik dan berguna, yang dapat membangun dirinya sendiri secara mandiri dan bersama-sama bertanggung jawab atas pembangunan bangsa dan negara.</p>
<p>Rumusan panjang tersebut memperlihatkan bahwa tujuan pendidikan kepramukaan menyentuh beberapa dimensi. Ada dimensi spiritual dan moral, seperti iman, takwa, dan akhlak mulia; dimensi kebangsaan dan hukum; dimensi kecakapan serta kesehatan; dan dimensi sosial, yakni menjadi anggota masyarakat yang berguna. Kemandirian pribadi tidak dipertentangkan dengan tanggung jawab bersama. Keduanya hadir berdampingan dalam tujuan yang dirumuskan Pasal 4.</p>
<h3 id="tujuan-dalam-praktik">Membaca tujuan tanpa menyederhanakannya</h3>
<p>Tujuan tersebut tidak menyatakan bahwa satu kegiatan atau satu tanda kecakapan otomatis membuat seseorang memiliki semua karakter itu. Pendidikan adalah proses. Latihan berkala, refleksi pengalaman, teladan orang dewasa, dan kesempatan berkontribusi dapat menjadi bagian dari proses tersebut. Misalnya, ketika regu menyelesaikan proyek kebersihan lingkungan, anggota bisa berlatih bekerja sama dan menjalankan tugas, tetapi satu kegiatan saja tidak cukup untuk menyimpulkan watak seseorang sudah terbentuk.</p>
<p>Begitu pula, kata “patriotik” dalam pasal tujuan perlu dibaca bersama nilai cinta tanah air dan tanggung jawab kewargaan, bukan sebagai alasan untuk merendahkan kelompok lain. Undang-undang menempatkan peserta sebagai bagian masyarakat dan bangsa. Penghormatan kepada sesama, keteraturan, ketaatan hukum, serta kontribusi yang berguna merupakan cara yang lebih konkret untuk menghubungkan tujuan tersebut dengan kehidupan sehari-hari.</p>
<h2 id="hubungan-asas-fungsi-tujuan">Hubungan asas, fungsi, dan tujuan</h2>
<p>Ketiga pokok ini menjawab pertanyaan yang berbeda. Asas menjawab landasan nilai organisasi: Pancasila. Fungsi menjawab apa yang dilakukan Gerakan Pramuka sebagai wadah: menyelenggarakan pendidikan dan pelatihan, pengembangan, pengabdian, serta permainan berorientasi pendidikan. Tujuan menjawab perubahan atau hasil pendidikan yang hendak diupayakan pada diri Pramuka dan kontribusinya bagi masyarakat serta negara.</p>
<p>Dengan susunan itu, kita dapat menghindari dua kesalahpahaman. Pertama, Gerakan Pramuka bukan hanya aktivitas berkemah; undang-undang menyebut fungsi dan cakupan pendidikan yang lebih luas. Kedua, tujuan undang-undang bukan sekadar menghasilkan anggota yang mahir dalam teknik tertentu; tujuan Pasal 4 mencakup kepribadian, nilai, kesehatan, kecakapan hidup, dan tanggung jawab sosial. Baca juga <a href="/bacaan/uu-pendidikan-kepramukaan-kode-metode-jenjang">panduan pendidikan kepramukaan, kode kehormatan, metode, dan jenjang</a> untuk melihat bagaimana arah tersebut diterjemahkan dalam proses pendidikan.</p>
<h2 id="cara-membaca-uu">Cara membaca undang-undang secara bertanggung jawab</h2>
<p>Artikel ini merupakan pengantar edukatif, bukan kutipan lengkap dan bukan nasihat hukum. Bila sebuah pertanyaan menyangkut kewenangan, prosedur, hak, atau kewajiban tertentu, periksa bunyi pasal yang relevan dalam dokumen resmi dan konteksnya. Jangan menarik kesimpulan hukum hanya dari ringkasan daring, judul pasal, atau kebiasaan di satu gugus depan. UU No. 12 Tahun 2010 mengatur berbagai aspek organisasi yang tidak seluruhnya dibahas di sini.</p>
<p>Untuk memahami istilah dalam kegiatan sehari-hari, kamu dapat mulai dari <a href="/bacaan/gugus-depan-dan-kwartir">perbedaan gugus depan dan kwartir</a>. Setelah itu, baca teks utama dan catat nomor pasal yang ingin ditanyakan kepada pembina atau pengurus setempat. Kebiasaan merujuk pada sumber primer membuat diskusi lebih tepat dan membantu memisahkan apa yang benar-benar dinyatakan undang-undang dari penjelasan praktis.</p>
<p><strong>Sumber primer:</strong> <a href="https://peraturan.bpk.go.id/Details/38554/uu-no-12-tahun-2010">UU No. 12 Tahun 2010 tentang Gerakan Pramuka, JDIH BPK RI</a>, terutama Pasal 1–5 dan Pasal 11. Baca naskah resmi untuk bunyi lengkap dan konteks tiap pasal.</p>
<p>Jika ingin mendalami aturan Pramuka bersama, lanjutkan ke artikel tentang proses pendidikan dan kelembagaan, lalu gunakan naskah undang-undang resmi sebagai rujukan. Mulailah dari satu pasal yang paling dekat dengan kegiatan di gugus depanmu.</p>`,
      category: categories[1],
      tags: [{ id: "uu-gerakan-pramuka", name: "UU Gerakan Pramuka" }, { id: "uu-12-tahun-2010", name: "UU No. 12 Tahun 2010" }, { id: "hukum-pramuka", name: "hukum Pramuka" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-uu-pendidikan-kepramukaan",
      slug: "uu-pendidikan-kepramukaan-kode-metode-jenjang",
      permalinkSlug: "uu-pendidikan-kepramukaan-kode-metode-jenjang",
      title: "Pendidikan Kepramukaan: Kode, Metode, dan Jenjang",
      kind: "artikel",
      excerpt: "Panduan UU No. 12 Tahun 2010 tentang kode kehormatan, metode kepramukaan, Sistem Among, jenjang Siaga hingga Pandega, dan peserta didik.",
      thumbnailUrl: "/images/bacaan/uu-pendidikan-kepramukaan.jpg",
      thumbnailAlt: "Buku catatan dan kompas di samping empat pijakan pada jalur pembelajaran.",
      publishedAt: "2026-12-04",
      content: `<p>Apa yang membuat pendidikan kepramukaan berbeda dari sekadar kegiatan luar ruang? UU No. 12 Tahun 2010 menjawabnya melalui dasar nilai, metode pendidikan, Sistem Among, jenjang, peserta didik, dan tenaga pendidik. Memahami hubungan antarbagian ini membantu anggota, orang tua, serta pembina membaca kegiatan secara utuh. Perkemahan atau permainan dapat menjadi pengalaman belajar, tetapi pendidikan kepramukaan memiliki landasan dan arah yang disebut secara khusus dalam undang-undang.</p>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Ringkasan:</strong> pendidikan kepramukaan berlandaskan Satya dan Darma Pramuka. Metodenya interaktif dan progresif; Sistem Among mendukung peserta didik menjadi merdeka, disiplin, dan mandiri. Jenjangnya Siaga, Penggalang, Penegak, dan Pandega, sedangkan Pasal 13 menyebut warga negara Indonesia berusia 7–25 tahun berhak menjadi peserta didik.</p></aside>
<h2 id="kode-kehormatan">Kode kehormatan: Satya dan Darma Pramuka</h2>
<p>Pasal 6 menyatakan kode kehormatan Pramuka terdiri atas Satya Pramuka dan Darma Pramuka. Satya Pramuka merupakan janji yang diucapkan secara sukarela oleh calon anggota atau anggota Gerakan Pramuka setelah memenuhi persyaratan keanggotaan. Darma Pramuka adalah alat pendidikan mandiri yang progresif untuk membina dan mengembangkan akhlak mulia. Jadi, kode kehormatan bukan hanya materi hafalan: undang-undang menghubungkannya dengan proses pembinaan.</p>
<p>Pasal yang sama membedakan rumusan kode kehormatan menurut golongan usia. Kode kehormatan Siaga terdiri atas Dwisatya dan Dwidarma. Kode kehormatan Penggalang, Penegak, Pandega, dan anggota dewasa terdiri atas Trisatya dan Dasadarma. Teks janji dan darma yang berlaku perlu dibaca dengan sumber resmi organisasi yang berwenang; artikel ini tidak mengganti rumusan tersebut atau menetapkan tafsir baru. Kamu dapat membaca pengantar tentang <a href="/bacaan/tri-satya-dan-dwi-satya-pramuka">Tri Satya dan Dwi Satya</a> serta <a href="/bacaan/dasa-darma-pramuka">Dasa Darma Pramuka</a>.</p>
<p>Undang-undang juga menyatakan bahwa kode kehormatan ditetapkan dan diterapkan sesuai dengan golongan usia dan perkembangan rohani serta jasmani peserta didik. Artinya, proses pendidikan mempertimbangkan tahap perkembangan. Penyebutan kelompok usia bukan berarti semua peserta belajar dengan pendekatan yang sama persis; penyesuaian harus tetap menghormati dasar kode kehormatan yang ditetapkan.</p>
<h2 id="metode-kepramukaan">Metode Kepramukaan dalam undang-undang</h2>
<p>Pasal 7 menerangkan pendidikan kepramukaan dilaksanakan berdasarkan nilai dan kecakapan dalam upaya membentuk kepribadian serta kecakapan hidup. Pendidikan itu menggunakan metode belajar interaktif dan progresif. Undang-undang merinci unsur metode, sehingga pembina dapat melihat bahwa pengalaman langsung dan perkembangan bertahap merupakan bagian penting dari proses pendidikan.</p>
<h3 id="delapan-unsur-metode">Unsur metode yang disebut Pasal 7</h3>
<p>Unsur-unsur tersebut meliputi pengamalan kode kehormatan; belajar sambil melakukan; kegiatan berkelompok, bekerja sama, dan berkompetisi; kegiatan yang menarik dan menantang; kegiatan di alam terbuka; kehadiran orang dewasa yang memberikan bimbingan, dorongan, dan dukungan; penghargaan berupa tanda kecakapan; serta satuan terpisah antara putra dan putri. Susunan ini menunjukkan kombinasi nilai, praktik, relasi kelompok, tantangan, dukungan, dan pengakuan atas kecakapan.</p>
<p>“Belajar sambil melakukan” dapat dipahami sebagai kesempatan mencoba, mengalami, dan meninjau hasil, bukan semata menerima penjelasan. Sebagai contoh, anggota bisa merencanakan perjalanan pendek, membagi tanggung jawab, mencoba navigasi yang sesuai kemampuan, lalu merefleksikan hal yang berjalan baik. Contoh ini merupakan ilustrasi penerapan; pasal tidak menetapkan bahwa semua gugus depan harus mengadakan kegiatan yang sama.</p>
<p>Unsur kompetisi juga disebut bersama kegiatan kelompok dan kerja sama. Keduanya bukan hal yang harus saling meniadakan: kompetisi dapat memberi tantangan, sedangkan kerja sama membantu anggota mencapai tujuan regu. Agar pengalaman tetap mendidik, orang dewasa memberikan bimbingan, dorongan, dan dukungan sebagaimana dinyatakan dalam undang-undang. Tanda kecakapan merupakan bentuk penghargaan dalam metode, bukan pengganti seluruh proses belajar.</p>
<h2 id="sistem-among">Sistem Among: teladan, kemauan, dan kemandirian</h2>
<p>Pasal 10 menetapkan Sistem Among sebagai sistem pendidikan kepramukaan untuk membentuk peserta didik agar merdeka, disiplin, dan mandiri. Sistem ini dilaksanakan dengan menerapkan prinsip kepemimpinan: di depan menjadi teladan, di tengah membangun kemauan, dan di belakang mendorong kemandirian. Ketiga posisi itu menerangkan sikap pendidik dalam mendampingi, bukan sekadar posisi fisik saat barisan atau kegiatan.</p>
<p>Menjadi teladan berarti orang dewasa memperlihatkan perilaku yang selaras dengan nilai yang diajarkan. Membangun kemauan berarti memberi ruang dan dorongan agar peserta berinisiatif. Mendorong dari belakang berarti mendukung perkembangan tanpa mengambil alih setiap keputusan peserta. Rumusan itu dapat membantu pembina memeriksa keseimbangan antara memberi arahan dan memberi kesempatan mencoba. Namun, Sistem Among bukan berarti orang dewasa lepas tangan; Pasal 7 justru menyebut kehadiran orang dewasa yang membimbing, mendorong, dan mendukung.</p>
<p>Kemandirian juga tidak sama dengan membiarkan peserta menghadapi risiko sendirian. Dalam kegiatan nyata, arahan, pengawasan, dan dukungan perlu disesuaikan dengan usia, kemampuan, serta keselamatan peserta. Penjelasan tersebut merupakan pemahaman praktis dari tujuan sistem dan unsur kehadiran orang dewasa, bukan kutipan aturan teknis keselamatan dari pasal ini.</p>
<h2 id="jenjang-dan-peserta">Jenjang pendidikan dan siapa yang menjadi peserta</h2>
<p>Pasal 12 menyebut jenjang pendidikan kepramukaan terdiri atas Siaga, Penggalang, Penegak, dan Pandega. Pasal 13 menetapkan bahwa setiap warga negara Indonesia yang berusia 7 sampai dengan 25 tahun berhak menjadi peserta didik pendidikan kepramukaan. Peserta didik tersebut merupakan anggota muda Gerakan Pramuka dan terdiri atas Siaga, Penggalang, Penegak, dan Pandega. Rumusan ini menjelaskan hak untuk menjadi peserta didik serta golongannya; pelaksanaan keanggotaan tetap mengikuti persyaratan yang relevan.</p>
<p>Jenjang membantu pendidikan disusun bertahap. Pengalaman, tanggung jawab, dan bentuk kegiatan dapat berkembang seiring perkembangan peserta. Jangan menyimpulkan bahwa nama golongan itu hanya label seragam atau kompetisi. Undang-undang mengaitkan pendidikan dengan perkembangan rohani dan jasmani serta nilai dan kecakapan. Untuk memahami syarat tingkat kecakapan yang sering dibahas di pangkalan, baca juga <a href="/bacaan/sku-dan-tku-pramuka">panduan SKU dan TKU Pramuka</a>; rincian teknisnya tidak ditetapkan seluruhnya oleh pasal tentang jenjang.</p>
<h2 id="orang-dewasa-kurikulum">Tenaga pendidik dan kurikulum</h2>
<p>Pasal 14 menyebut tenaga pendidik dalam pendidikan kepramukaan terdiri atas pembina, pelatih, pamong, dan instruktur. Tenaga pendidik harus memenuhi persyaratan standar tenaga pendidik dalam Gerakan Pramuka dan disebut anggota dewasa. Peran-peran itu tidak boleh disamakan begitu saja; undang-undang menyebut kategori tenaga pendidik, sementara tugas yang lebih khusus dapat dijelaskan dalam aturan organisasi dan ketentuan yang berlaku.</p>
<p>Pasal 15 menyatakan kurikulum pendidikan kepramukaan mencakup nilai-nilai dan kecakapan umum. Kurikulum disusun sesuai jenjang pendidikan kepramukaan dan harus memenuhi standar kurikulum yang ditetapkan sesuai dengan peraturan perundang-undangan. Ini menghubungkan apa yang dipelajari dengan perkembangan jenjang, bukan hanya mengumpulkan aktivitas yang menarik. Artikel ini tidak merinci standar kurikulum karena rujukan dan ketentuan teknis perlu diperiksa langsung pada sumber resminya.</p>
<h2 id="menilai-kegiatan">Membaca sebuah kegiatan sebagai pengalaman belajar</h2>
<p>Saat melihat latihan, ajukan beberapa pertanyaan: nilai atau kecakapan apa yang sedang dilatih? Apakah peserta aktif mencoba? Apakah kegiatan memberi kesempatan bekerja sama? Apakah tantangan sesuai kemampuan? Bagaimana orang dewasa memberi dukungan? Apakah peserta sempat meninjau pengalaman setelahnya? Pertanyaan itu bukan daftar syarat hukum baru, melainkan cara menggunakan unsur Pasal 6–10 untuk memahami tujuan sebuah kegiatan.</p>
<p>Misalnya, kegiatan membuat peta sederhana dapat menggabungkan belajar sambil melakukan, kerja kelompok, serta tantangan yang menarik. Pembina dapat membimbing tanpa langsung mengerjakan tugas untuk peserta. Setelah selesai, kelompok membahas keputusan yang mereka ambil dan hal yang ingin diperbaiki. Bentuk kegiatannya dapat berbeda-beda, selama penyelenggara merujuk pada nilai, metode, jenjang, dan keselamatan yang relevan.</p>
<p><strong>Sumber primer:</strong> <a href="https://peraturan.bpk.go.id/Details/38554/uu-no-12-tahun-2010">UU No. 12 Tahun 2010 tentang Gerakan Pramuka, JDIH BPK RI</a>, khususnya Pasal 1 dan Pasal 6–15. Ringkasan ini bukan kutipan lengkap atau nasihat hukum. Untuk konteks organisasi dan peran pemerintah, lanjutkan dengan <a href="/bacaan/uu-kelembagaan-gerakan-pramuka-peran-pemerintah">artikel kelembagaan Gerakan Pramuka dan peran pemerintah</a>, lalu periksa bunyi undang-undang resminya.</p>
<p>Jika kamu sedang menyiapkan latihan, pilih satu unsur metode untuk diperhatikan bersama regu dan pembina. Satu pengalaman yang direfleksikan dengan baik dapat menjadi awal pembelajaran yang lebih terarah.</p>`,
      category: categories[1],
      tags: [{ id: "pendidikan-kepramukaan", name: "pendidikan kepramukaan" }, { id: "metode-kepramukaan", name: "metode kepramukaan" }, { id: "sistem-among", name: "Sistem Among" }, { id: "jenjang-pramuka", name: "jenjang Pramuka" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-uu-kelembagaan-pemerintah",
      slug: "uu-kelembagaan-gerakan-pramuka-peran-pemerintah",
      permalinkSlug: "uu-kelembagaan-gerakan-pramuka-peran-pemerintah",
      title: "Kelembagaan Gerakan Pramuka dan Peran Pemerintah",
      kind: "artikel",
      excerpt: "Kenali susunan Gerakan Pramuka menurut UU No. 12 Tahun 2010: kwartir, gugus depan, satuan, serta tugas dan wewenang pemerintah.",
      thumbnailUrl: "/images/bacaan/uu-kelembagaan-gerakan-pramuka.jpg",
      thumbnailAlt: "Pondok pertemuan dan bangunan publik tersambung jalur dari tingkat lokal ke wilayah.",
      publishedAt: "2026-12-04",
      content: `<p>Gerakan Pramuka memiliki satuan pendidikan yang dekat dengan kegiatan anggota dan perangkat organisasi yang mengelola gerakan pada tingkat wilayah. UU No. 12 Tahun 2010 juga menjelaskan bahwa pemerintah dan pemerintah daerah mempunyai tugas serta wewenang tertentu. Memahami pembagian ini membantu anggota, orang tua, dan masyarakat mengetahui perbedaan gugus depan, kwartir, satuan karya, serta dukungan pemerintah tanpa mencampuradukkan fungsi masing-masing.</p>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Garis besarnya:</strong> gugus depan merupakan satuan pendidikan dan organisasi terdepan penyelenggara pendidikan kepramukaan; kwartir mengelola Gerakan Pramuka pada tingkat wilayah. Undang-undang menetapkan dukungan, tugas, dan wewenang pemerintah serta pemerintah daerah, tetapi Gerakan Pramuka tetap merupakan organisasi yang diatur tersendiri dalam UU No. 12 Tahun 2010.</p></aside>
<h2 id="organisasi-dan-sifat">Gerakan Pramuka sebagai organisasi</h2>
<p>Pasal 1 mendefinisikan Gerakan Pramuka sebagai organisasi yang dibentuk oleh Pramuka untuk menyelenggarakan pendidikan kepramukaan. Pengertiannya penting: Gerakan Pramuka bukan hanya nama untuk setiap kegiatan berkemah, dan pendidikan kepramukaan bukan sekadar latihan keterampilan. Organisasi menyediakan wadah untuk proses pendidikan sesuai nilai dan ketentuan yang dijabarkan undang-undang.</p>
<p>Pasal 20 menyatakan Gerakan Pramuka bersifat mandiri, sukarela, dan nonpolitis. Organisasi ini juga menjunjung tinggi nilai dan prinsip dasar kepramukaan. Rumusan tersebut menggambarkan sifat Gerakan Pramuka menurut undang-undang; jangan menambah tafsir yang tidak tertulis atau menyimpulkan kewenangan organisasi lain dari sifat tersebut. Untuk landasan organisasi dan arah pendidikannya, baca juga <a href="/bacaan/uu-gerakan-pramuka-ringkasan">ringkasan asas, fungsi, dan tujuan UU Gerakan Pramuka</a>.</p>
<h2 id="gugus-depan">Gugus depan: penyelenggara pendidikan terdepan</h2>
<p>Pasal 21 menyebut gugus depan sebagai satuan pendidikan dan satuan organisasi terdepan penyelenggara pendidikan kepramukaan. Gugus depan dapat dibentuk di lingkungan pendidikan dan lingkungan masyarakat. Inilah sebabnya anggota yang mencari latihan rutin biasanya memulai dari pangkalan atau gugus depannya: di sana pendidikan kepramukaan diselenggarakan secara langsung.</p>
<p>Pasal 22 mengatur pembentukan gugus depan di lingkungan pendidikan dan masyarakat serta menyebut bahwa gugus depan dikelola secara kolektif oleh pengurus gugus depan yang terdiri atas unsur pembina gugus depan dan perwakilan Majelis Pembimbing Gugus Depan. Untuk memahami pembagian istilah lebih rinci, lihat artikel <a href="/bacaan/gugus-depan-dan-kwartir">apa bedanya gugus depan dan kwartir</a>. Ringkasan di sini tidak menggantikan ketentuan lengkap tentang tata cara pembentukan atau pengelolaan.</p>
<h2 id="kwartir">Kwartir pada tingkat wilayah</h2>
<p>Pasal 23 menjelaskan bahwa kwartir merupakan satuan organisasi pengelola Gerakan Pramuka yang dipimpin secara kolektif pada setiap tingkatan wilayah. Tingkatan kwartir meliputi ranting di tingkat kecamatan, cabang di tingkat kabupaten atau kota, daerah di tingkat provinsi, dan nasional. Dalam praktik, istilah Kwartir Ranting, Kwartir Cabang, Kwartir Daerah, dan Kwartir Nasional sering disingkat Kwarran, Kwarcab, Kwarda, dan Kwarnas.</p>
<p>Pasal 24 menyebut kwartir ranting, cabang, daerah, dan nasional dibentuk oleh musyawarah pada masing-masing tingkat serta dipimpin oleh pengurus kwartir. Prinsip kolektif berarti kwartir dikelola oleh kepengurusan, tidak tepat jika dipahami sebagai satu orang yang menjadi keseluruhan organisasi. Kwartir juga bukan jenjang pendidikan anggota: Siaga, Penggalang, Penegak, dan Pandega adalah jenjang pendidikan, sedangkan ranting sampai nasional adalah tingkatan organisasi wilayah.</p>
<h2 id="satuan-dan-majelis">Satuan karya, komunitas, dan majelis pembimbing</h2>
<p>Pasal 25 mengatur satuan karya Pramuka sebagai satuan pendidikan kepramukaan untuk meningkatkan pengetahuan, kemampuan, dan keterampilan peserta didik dalam bidang tertentu. Pasal tersebut juga menyebut satuan komunitas Pramuka sebagai satuan organisasi penyelenggara pendidikan kepramukaan bagi peserta didik dari komunitas tertentu. Keduanya memberi konteks bahwa pendidikan dapat diselenggarakan dalam satuan dengan ruang fokus atau keanggotaan tertentu sesuai ketentuan.</p>
<p>Pasal 26 menyebut gugus depan dan kwartir memiliki Majelis Pembimbing. Majelis Pembimbing memberikan bimbingan moral dan organisasional serta bantuan fasilitas pendidikan kepramukaan. Peran tersebut berbeda dari tugas pembina yang mendampingi proses pendidikan peserta didik. Ketika membaca struktur, perhatikan istilah dan fungsi yang memang disebut oleh pasal masing-masing, bukan sekadar kemiripan nama.</p>
<h2 id="hubungan-luar-negeri">Hubungan dengan organisasi kepanduan luar negeri</h2>
<p>Pasal 27 menyatakan Gerakan Pramuka dapat bekerja sama dengan organisasi kepramukaan di luar negeri melalui wadah kerja sama kepramukaan dan dapat menjadi anggota organisasi kepramukaan dunia. Rumusan “dapat” menunjukkan kemungkinan kerja sama dan keanggotaan, bukan pernyataan bahwa setiap gugus depan secara otomatis memiliki hubungan internasional. Urusan tersebut berada pada tingkat organisasi dan harus dibaca dalam konteks ketentuan yang berlaku.</p>
<h2 id="peran-pemerintah">Tugas dan wewenang pemerintah</h2>
<p>Bagian tentang tugas dan wewenang pemerintah dimulai pada Pasal 38. Undang-undang menyatakan pemerintah dan pemerintah daerah bertugas serta berwenang memberikan dukungan kebijakan dan fasilitas bagi kegiatan pendidikan kepramukaan. Pasal 38 juga menyebut pemerintah dan pemerintah daerah dapat melakukan pembinaan dan pengawasan terhadap organisasi penyelenggara pendidikan kepramukaan sesuai dengan ketentuan peraturan perundang-undangan.</p>
<p>Pasal 39 mengatur bahwa pemerintah dan pemerintah daerah dapat memberikan dukungan dana dari anggaran pendapatan dan belanja negara serta anggaran pendapatan dan belanja daerah. Kata “dapat” perlu dipertahankan ketika menjelaskan ketentuan ini: rumusan tersebut memberi dasar kemungkinan dukungan, bukan janji bahwa setiap kegiatan atau organisasi pasti menerima sejumlah dana. Tata cara dan keputusan anggaran harus dilihat menurut ketentuan yang relevan, dan artikel ini tidak membuat klaim tentang program atau alokasi tertentu.</p>
<p>Pasal 40 menyatakan pemerintah dan pemerintah daerah dapat memberikan penghargaan kepada warga masyarakat yang berjasa dalam pengembangan Gerakan Pramuka dan pendidikan kepramukaan. Pasal 41 mengatur ketentuan lebih lanjut mengenai tugas, wewenang, dan pemberian penghargaan diatur dengan peraturan pemerintah. Untuk menghindari klaim yang keliru tentang aturan turunan atau perubahan, rujuk langsung dokumen resmi dan cek status aturan terkait pada sumber pemerintah; artikel ini hanya merangkum ketentuan undang-undang yang disebut.</p>
<h2 id="memahami-batas-kewenangan">Membedakan dukungan dari pengelolaan organisasi</h2>
<p>Pasal 38 menyebut dukungan kebijakan dan fasilitas serta kemungkinan pembinaan dan pengawasan sesuai peraturan perundang-undangan. Itu tidak berarti pemerintah menjalankan setiap latihan atau menggantikan pengelolaan organisasi. Sebaliknya, keberadaan kwartir juga tidak menghapus peran pemerintah yang ditetapkan undang-undang. Cara aman memahaminya adalah membaca tugas pemerintah, susunan organisasi, dan fungsi penyelenggara pendidikan sebagai bagian yang berbeda dalam kerangka hukum yang sama.</p>
<p>Contoh praktisnya: jadwal latihan anggota biasanya merupakan urusan gugus depan; koordinasi wilayah berkaitan dengan kwartir; dukungan kebijakan atau fasilitas berada dalam kerangka tugas pemerintah dan pemerintah daerah. Contoh ini membantu orientasi awal, tetapi bukan penetapan kewenangan untuk setiap kasus. Untuk kegiatan tertentu, tanyakan kepada penyelenggara dan periksa aturan yang berlaku, terutama jika menyangkut penggunaan fasilitas, pendanaan, atau prosedur resmi.</p>
<h2 id="cara-membaca-struktur">Cara membaca struktur organisasi dengan tepat</h2>
<p>Mulailah dengan menentukan pertanyaan: apakah yang dicari tempat pendidikan berlangsung, pengelola wilayah, satuan pendidikan dengan bidang tertentu, atau dukungan pemerintah? Setelah itu, cocokkan istilahnya dengan pasal. Gugus depan dijelaskan dalam Pasal 21–22; kwartir dalam Pasal 23–24; satuan karya dan komunitas serta Majelis Pembimbing dalam Pasal 25–26; kerja sama kepramukaan dunia dalam Pasal 27; dan pemerintah serta pemerintah daerah dalam Pasal 38–41.</p>
<p>Pendekatan berbasis pasal mencegah beberapa kekeliruan umum. Kwartir bukan golongan anggota, dan gugus depan bukan tingkatan kwartir. Dukungan pemerintah tidak sama dengan kendali atas setiap proses pendidikan. Sementara itu, keberadaan satuan karya tidak berarti semua peserta wajib bergabung di dalamnya. Bila menemukan klaim lebih rinci dari ringkasan ini, minta nomor pasal atau sumber resmi sebelum menganggapnya sebagai bunyi undang-undang.</p>
<p><strong>Sumber primer:</strong> <a href="https://peraturan.bpk.go.id/Details/38554/uu-no-12-tahun-2010">UU No. 12 Tahun 2010 tentang Gerakan Pramuka, JDIH BPK RI</a>, khususnya Pasal 1, Pasal 20–27, dan Pasal 38–41. JDIH BPK mencatat status undang-undang tersebut sebagai berlaku. Ringkasan ini bukan kutipan lengkap atau nasihat hukum.</p>
<p>Untuk memahami organisasi di sekitar kegiatanmu, coba identifikasi gugus depan dan kwartir yang relevan, lalu baca pasal terkait di naskah resmi. Jika kamu baru mengenal landasan pendidikannya, lanjutkan ke artikel tentang <a href="/bacaan/uu-pendidikan-kepramukaan-kode-metode-jenjang">kode kehormatan, metode, Sistem Among, dan jenjang</a>.</p>`,
      category: categories[1],
      tags: [{ id: "kelembagaan-pramuka", name: "kelembagaan Gerakan Pramuka" }, { id: "pemerintah-pramuka", name: "peran pemerintah" }, { id: "kwartir-pramuka", name: "kwartir Pramuka" }, { id: "gugus-depan", name: "gugus depan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-healthallies-lifeleaders",
      slug: "healthallies-dan-lifeleaders-inisiatif-pendidikan-wosm",
      permalinkSlug: "healthallies-lifeleaders-wosm",
      title: "HealthAllies dan LifeLeaders: Dua Inisiatif Pendidikan WOSM untuk Remaja",
      kind: "artikel",
      excerpt: "WOSM meluncurkan HealthAllies (kesehatan dan kesejahteraan) dan LifeLeaders (kepemimpinan dan keterampilan masa depan). Pramuka Indonesia termasuk 12 negara pelaksana LifeLeaders.",
      thumbnailUrl: "/images/bacaan/healthallies-lifeleaders.jpg",
      thumbnailAlt: "Dua lencana segi enam: satu bergambar hati, satu bergambar bola lampu.",
      content: `<p>Pada Agustus 2024, Organisasi Kepanduan Sedunia (WOSM) mengumumkan dua inisiatif pendidikan baru untuk anak muda: HealthAllies dan LifeLeaders. Keduanya dirancang melengkapi Program Pendidikan Kepramukaan yang sudah dijalankan tiap organisasi kepanduan nasional, bukan menggantikannya. Artikel ini merangkum isinya untuk pelajar dan pembina Indonesia, dengan catatan jelas mana yang berasal dari WOSM dan mana saran redaksi.</p>
<figure><img src="/images/bacaan/healthallies-lifeleaders.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Dua lencana segi enam: satu bergambar hati, satu bergambar bola lampu."><figcaption>Dua inisiatif, dua keluarga lencana tantangan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> HealthAllies membahas kesehatan dan kesejahteraan, termasuk kesehatan mental dan keselamatan pribadi. LifeLeaders melatih kepemimpinan, inovasi, dan berpikir kritis. Setiap lencana tantangan mewajibkan proyek bakti masyarakat. Di Indonesia, Gerakan Pramuka menjalankan LifeLeaders sejak Januari 2025.</p></aside>
<h2 id="empat-inisiatif">Dari dua menjadi empat inisiatif</h2>
<p>Menurut WOSM, HealthAllies dan LifeLeaders bergabung dengan dua inisiatif yang sudah ada, Earth Tribe (lingkungan) dan Messengers of Peace (perdamaian). Hasilnya empat jalur pendidikan yang berbeda fokus: lingkungan, perdamaian, kesehatan, dan kepemimpinan. Semuanya mengajak anak muda belajar tentang isu yang memengaruhi generasi sekarang dan mendatang, lalu bertindak di lingkungannya. Untuk gambaran inisiatif perdamaian, baca <a href="/bacaan/messengers-of-peace-duta-perdamaian-pramuka-dunia">Messengers of Peace</a>.</p>
<h2 id="healthallies">HealthAllies: tahu cara menjaga diri dan komunitas</h2>
<p>HealthAllies membekali anak muda dengan pengetahuan untuk mengambil keputusan kesehatan yang tepat, mengelola kesejahteraan diri, dan ikut menjaga ketahanan komunitas. Topiknya mencakup gaya hidup sehat, kesehatan mental, kesehatan seksual dan reproduksi, serta keselamatan pribadi. WOSM mengembangkannya bersama Dana Kependudukan PBB (UNFPA) dan Organisasi Kesehatan Dunia (WHO).</p>
<p>Dua lencana tantangan pertama di jalur ini adalah:</p>
<ul>
<li><strong>Nutrition Challenge</strong>, tentang gizi, dirancang bersama YUNGA di bawah Organisasi Pangan dan Pertanian PBB (FAO).</li>
<li><strong>Mind Builders Challenge</strong>, juga dirancang bersama YUNGA dengan dukungan para ahli sukarela. WOSM sebelumnya menguji aktivitas kesehatan mental serupa di <a href="/bacaan/kesehatan-mental-remaja-lewat-kepramukaan">sebuah sekolah di India</a>.</li>
</ul>
<h2 id="lifeleaders">LifeLeaders: siap untuk dunia kerja dan kehidupan</h2>
<p>LifeLeaders berfokus pada kepemimpinan, inovasi, dan berpikir kritis agar anggota siap menghadapi dunia kerja dan kehidupan. Keterampilan antarpribadi, kewirausahaan, dan kreativitas ikut dilatih. Dua lencana tantangan pertamanya:</p>
<ul>
<li><strong>Impact Innovators Challenge</strong>, disusun bersama World’s Largest Lesson.</li>
<li><strong>EQ in Action Challenge</strong>, tentang kecerdasan emosional, didukung para ahli pendidikan sukarela.</li>
</ul>
<h2 id="cara-kerja">Cara kerjanya</h2>
<ul>
<li><strong>Aktivitas sesuai usia.</strong> Tiap tantangan punya kegiatan untuk berbagai kelompok usia di situs Scouts for SDGs. Pembina dan anggota memilih kegiatan, lalu mengumpulkan syarat untuk meraih lencana.</li>
<li><strong>Proyek bakti masyarakat wajib.</strong> Anggota harus merancang dan melaksanakan proyek untuk komunitas sebagai langkah wajib meraih lencana.</li>
<li><strong>Lencana digital.</strong> WOSM menyediakan ScoutPass, dompet digital untuk mengumpulkan dan membagikan lencana digital antaranggota di seluruh dunia. Tujuannya memberi bukti kompetensi yang dapat dikenali lembaga pendidikan dan pemberi kerja.</li>
<li><strong>Disusun bersama banyak pihak.</strong> Menurut WOSM, inisiatif ini dikembangkan dengan masukan anak muda, ahli pendidikan, relawan, dan lebih dari 90 organisasi kepanduan nasional, serta diuji pada Jambore Pramuka Dunia ke-25. Mitra pendukungnya antara lain Accenture, UNFPA, FAO, World’s Largest Lesson, dan WHO.</li>
</ul>
<h2 id="di-indonesia">Bagaimana di Indonesia?</h2>
<p>Laporan proyek yang dicatat di situs Scouts for SDGs menyebut Indonesia termasuk satu dari 12 negara pelaksana LifeLeaders dengan dukungan Accenture. Koordinator nasionalnya adalah seorang komisioner nasional, dan pendekatannya memakai design thinking: anggota mengenali masalah sosial atau lingkungan, membekali diri dengan keterampilan yang diperlukan, lalu membuat proyek untuk masyarakat.</p>
<ul>
<li>Periode proyek: 30 Januari 2025 sampai 15 Januari 2026.</li>
<li>Pelatihan pelatih nasional diikuti 28 peserta dari 13 provinsi; tim nasional kemudian bertambah menjadi 38 anggota Pramuka.</li>
<li>Angka yang dilaporkan: 25.460 jam layanan dan 24.039 penerima manfaat. Angka ini laporan pelaksana sendiri, belum audit independen.</li>
</ul>
<p>Koordinator proyek mencatat dua pelajaran: pencapaian target butuh pengelolaan tim dan komitmen, serta dukungan kepemimpinan dan administrasi dari organisasi nasional sangat menentukan.</p>
<h2 id="mulai">Saran redaksi: cara memulai di gugus depan</h2>
<p>Bagian ini pendapat redaksi, bukan keterangan WOSM.</p>
<ul>
<li>Tanyakan ke pembina atau kwartir setempat apakah gugus depan Anda dapat bergabung dalam program LifeLeaders atau HealthAllies, dan bahasa materi apa yang tersedia.</li>
<li>Mulai dari satu kegiatan kecil yang masuk akal untuk satu regu, lalu catat apa yang dipelajari anggotanya.</li>
<li>Pilih proyek bakti dari masalah nyata di sekitar sekolah atau kampung. <a href="/bacaan/aksi-lingkungan-pramuka">Merancang aksi lingkungan</a> dan <a href="/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima">bakti sosial yang tepat sasaran</a> dapat dipakai sebagai panduan awal.</li>
<li>Topik kesehatan dan keselamatan pribadi menyentuh hal sensitif. Libatkan orang tua, guru, atau tenaga kesehatan setempat bila perlu, dan jaga privasi anggota.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.scout.org/news/news/world-scoutings-new-educational-initiatives">World Scouting’s new educational initiatives: HealthAllies and LifeLeaders</a>, WOSM, 9 Agustus 2024.</li>
<li><a href="https://sdgs.scout.org/project/life-leaders-gerakan-pramuka-indonesia">Life Leaders Gerakan Pramuka Indonesia</a>, Scouts for SDGs, World Scouting.</li>
</ul>
<p><em>Ringkasan dan adaptasi berbahasa Indonesia oleh Redaksi Pramuka.net. Ini bukan terjemahan resmi WOSM; rujuk sumber asli untuk ketentuan terbaru.</em></p>`,
      category: categories[7],
      tags: [{ id: "wosm", name: "wosm" }, { id: "healthallies", name: "healthallies" }, { id: "lifeleaders", name: "lifeleaders" }, { id: "scouts-for-sdgs", name: "scouts for sdgs" }, { id: "pelajar", name: "pelajar" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-kesehatan-mental-kepramukaan",
      slug: "kesehatan-mental-remaja-lewat-kepramukaan-uji-coba-wosm",
      permalinkSlug: "kesehatan-mental-remaja-lewat-kepramukaan",
      title: "Kesehatan Mental Remaja Lewat Kepramukaan: Uji Coba WOSM di Sekolah India",
      kind: "artikel",
      excerpt: "WOSM menguji lima aktivitas Mental Health Challenge di sebuah sekolah di New Delhi: berbagi perasaan, mindfulness, rasa syukur, dan gerak. Apa yang bisa dipelajari regu Pramuka?",
      thumbnailUrl: "/images/bacaan/kesehatan-mental.jpg",
      thumbnailAlt: "Lukisan mandala berwarna di bawah untaian pita warna-warni.",
      content: `<p>Pada 20 November 2023, WOSM menguji aktivitas Mental Health Challenge, tantangan kesehatan mental yang disiapkan dalam inisiatif Health and Well-being, di Vrinda International School, New Delhi, India. Pengujian diadakan atas undangan Bharat Scouts and Guides dan melibatkan 60 siswa serta para gurunya. Hasilnya menarik bagi pembina dan pelajar karena aktivitasnya sederhana dan dapat ditiru dengan bahan yang murah.</p>
<figure><img src="/images/bacaan/kesehatan-mental.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lukisan mandala berwarna di bawah untaian pita warna-warni."><figcaption>Mewarnai mandala dan menggantung pita syukur adalah dua dari lima aktivitas yang diuji.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Lima aktivitas, 2,5 jam per kelompok usia: perkenalan, berbicara tentang perasaan, mindfulness, rasa syukur, dan gerak. Peserta dan guru melaporkan suasana yang lebih terbuka. Artikel ini bukan panduan klinis dan tidak menggantikan bantuan tenaga profesional.</p></aside>
<h2 id="latar">Mengapa topik ini dipilih</h2>
<p>WOSM menyebut di India lebih dari separuh penduduk berusia di bawah 25 tahun, dan satu dari tiga anak muda memiliki pemahaman terbatas serta pandangan negatif tentang masalah kesehatan mental, sementara satu dari lima menstigma orang yang mengalaminya. Angka ini dikutip dari WOSM tanpa rincian sumber penelitian, sehingga sebaiknya dibaca sebagai gambaran, bukan data Indonesia. WOSM menambahkan bahwa tekanan sekolah, penggunaan zat, dan penggunaan internet yang bermasalah memperburuk keadaan, dan bahwa kesulitan serupa dialami anak muda di banyak negara.</p>
<h2 id="uji-coba">Bagaimana uji coba berlangsung</h2>
<p>Hari itu dimulai dengan pelatihan singkat untuk sepuluh guru sekolah dasar: cara memandu aktivitas dan menciptakan ruang aman untuk bercerita. Setelah itu, tim menjalankan sesi 2,5 jam untuk 30 siswa berusia 8–10 tahun dan sesi 2,5 jam lagi untuk 30 siswa berusia 12–14 tahun. Isinya sama, dengan penyesuaian refleksi yang lebih kompleks bagi siswa yang lebih tua. Menguji di sekolah memungkinkan WOSM melibatkan anak laki-laki dan perempuan, baik anggota kepanduan maupun bukan, untuk mendapat masukan sebelum program diluncurkan.</p>
<h2 id="lima-aktivitas">Lima aktivitas yang diuji</h2>
<ol>
<li><strong>Perkenalan.</strong> Tiap siswa menyebutkan hal yang mewakili dirinya, perasaannya hari itu, dan hal yang ia syukuri.</li>
<li><strong>Perasaan.</strong> Siswa menirukan ekspresi emosi dari kartu bergambar, lalu membicarakannya.</li>
<li><strong>Mindfulness.</strong> Mengekspresikan diri sambil menenangkan pikiran dengan mewarnai mandala.</li>
<li><strong>Rasa syukur.</strong> Siswa menulis hal yang disyukuri pada pita, lalu mengikatnya di tali yang digantung di kelas.</li>
<li><strong>Gerak.</strong> Pose yoga dan meditasi.</li>
</ol>
<h2 id="temuan">Apa kata peserta</h2>
<p>Seorang siswi mengatakan ia baru sadar bahwa salah satu teman dekatnya sedang sedih, padahal dirinya sendiri sedang gembira. Ia merasa lega karena kini mereka bisa lebih terbuka dan saling mendukung. Siswa lain menyadari bahwa gerak badan bisa menyenangkan dan berhubungan dengan kesejahteraan mentalnya. Para guru juga ikut menceritakan perasaan mereka sendiri agar anak merasa aman, dan seorang guru berharap ia mendapat kesempatan serupa saat sekolah dulu.</p>
<h2 id="berikutnya">Langkah lanjutan WOSM</h2>
<p>Setelah uji coba di Delhi, delapan gugus depan di India akan mencoba tantangan ini. Uji coba lain dikonfirmasi di Honduras, Kolombia, Tanzania, dan Prancis. Pada Agustus 2024, WOSM mengumumkan <a href="/bacaan/healthallies-lifeleaders-wosm">HealthAllies</a>, inisiatif pendidikan kesehatan dan kesejahteraan, bersama LifeLeaders.</p>
<h2 id="adaptasi">Saran redaksi: menyesuaikan untuk regu Pramuka</h2>
<p>Bagian ini saran redaksi, bukan keterangan WOSM.</p>
<ul>
<li><strong>Mulai dengan check-in.</strong> Awali latihan dengan satu putaran: “Perasaanku minggu ini satu kata.” Siapa pun boleh melewatkan giliran.</li>
<li><strong>Jadikan sukarela.</strong> Jangan memaksa anggota bercerita. Aturan dasarnya: apa yang dibicarakan di lingkaran tidak diceritakan ke luar tanpa izin.</li>
<li><strong>Pita syukur di tenda atau sudut regu.</strong> Cocok untuk perkemahan dan mudah dibuat dari tali dan kain bekas.</li>
<li><strong>Gerak dan jeda.</strong> Peregangan atau latihan pernapasan di antara permainan membantu anggota yang mudah lelah. Lihat juga <a href="/bacaan/lima-cara-istirahat-dari-layar-pramuka">lima cara istirahat dari layar</a>.</li>
<li><strong>Kenali batasnya.</strong> Pembina bukan psikolog. Jika ada anggota yang tampak sangat tertekan, menyakiti diri, atau berbicara tentang mengakhiri hidup, tetap tenang, dampingi, beri tahu orang tua atau wali, dan hubungi guru BK, puskesmas, atau tenaga kesehatan jiwa setempat.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.scout.org/news/pioneering-mental-health-education-through-scouting">Pioneering Mental Health Education Through Scouting</a>, WOSM, 19 Januari 2024.</li>
<li><a href="https://www.scout.org/news/news/world-scoutings-new-educational-initiatives">World Scouting’s new educational initiatives: HealthAllies and LifeLeaders</a>, WOSM, 9 Agustus 2024.</li>
</ul>
<p><em>Ringkasan dan adaptasi berbahasa Indonesia oleh Redaksi Pramuka.net. Ini bukan terjemahan resmi WOSM.</em></p>`,
      category: categories[7],
      tags: [{ id: "kesehatan-mental", name: "kesehatan mental" }, { id: "wosm", name: "wosm" }, { id: "mental-health-challenge", name: "mental health challenge" }, { id: "pelajar", name: "pelajar" }, { id: "healthallies", name: "healthallies" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-internet-aman-smart",
      slug: "aman-di-dunia-maya-lima-aturan-smart-untuk-pramuka",
      permalinkSlug: "aturan-smart-keamanan-internet-pramuka",
      title: "Aman di Dunia Maya: Lima Aturan S.M.A.R.T. untuk Pramuka",
      kind: "artikel",
      excerpt: "Lima aturan keamanan internet dari WOSM, yaitu Safe, Meeting, Accepting, Reliable, dan Tell, plus tiga langkah melapor saat mengalami atau melihat masalah di acara daring.",
      thumbnailUrl: "/images/bacaan/internet-aman.jpg",
      thumbnailAlt: "Ponsel dengan lambang perisai dan gembok di sampingnya.",
      content: `<p>Pramuka kini sering bertemu secara daring: rapat regu lewat grup pesan, lomba virtual, sampai acara internasional seperti JOTA-JOTI (Jamboree on the Air dan Jamboree on the Internet) yang menghubungkan anggota dari banyak negara. WOSM menulis panduan keselamatan untuk acara daring pada 2022. Isinya masih relevan untuk pelajar Indonesia yang aktif di grup, permainan, dan media sosial.</p>
<figure><img src="/images/bacaan/internet-aman.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Ponsel dengan lambang perisai dan gembok di sampingnya."><figcaption>Aman di dunia maya dimulai dari kebiasaan kecil.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Jaga data pribadi, jangan bertemu kenalan daring tanpa pendampingan orang tua atau wali, hati-hati membuka tautan dan berkas, periksa kebenaran informasi sebelum membagikan, dan ceritakan kepada orang dewasa tepercaya bila ada yang membuat tidak nyaman.</p></aside>
<h2 id="aturan-smart">Lima aturan S.M.A.R.T.</h2>
<h3 id="safe">S: Safe (aman)</h3>
<p>Jangan membagikan informasi pribadi saat mengobrol atau memposting: alamat surel, nama lengkap, kata sandi, nomor telepon, nama sekolah, atau data lain yang bisa mengenali Anda. Jangan pernah mengirim foto atau video yang bersifat pribadi, bahkan kepada orang yang Anda anggap teman. Apa yang sudah masuk internet akan tetap ada, jadi bagikan hanya yang siap Anda lihat publik. Sebelum mengunggah foto kegiatan, lihat juga <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto</a>.</p>
<h3 id="meeting">M: Meeting (bertemu)</h3>
<p>Anak dan remaja sebaiknya tidak menemui teman baru dari internet tanpa pengawasan orang tua atau wali. Kita tidak pernah tahu siapa yang ada di balik layar. WOSM menyebut penipuan, catfishing (menyamar sebagai orang lain), dan perilaku predator meningkat. Teman daring tetap orang asing, meski sudah lama mengobrol.</p>
<h3 id="accepting">A: Accepting (menerima)</h3>
<p>Hati-hati membuka surel, pesan, berkas, tautan, atau gambar dari sumber tak dikenal. Bahkan pesan dari kenalan bisa berbahaya bila akunnya diretas. Tautan atau berkas mencurigakan dapat membuat data dicuri, akun disalahgunakan, pesan otomatis terkirim ke keluarga dan teman, atau akses ke perangkat dan akun penting hilang.</p>
<h3 id="reliable">R: Reliable (dapat diandalkan)</h3>
<p>Siapa pun bisa memposting di internet, sehingga tidak semua yang ditemukan benar. Misinformasi dapat dipakai untuk menyesatkan dan memanipulasi. Sebagai warga yang bertanggung jawab, jangan membagikan kabar sebelum memeriksa sumbernya atau membandingkannya dengan sumber lain.</p>
<h3 id="tell">T: Tell (ceritakan)</h3>
<p>Beri tahu orang tua, wali, atau orang dewasa tepercaya bila ada orang atau konten yang membuat Anda tidak nyaman, terancam, atau cemas, atau bila Anda merasa dalam masalah. Bagi Pramuka, berbicara kepada orang dewasa tepercaya adalah cara mendapat bantuan dan membantu orang lain.</p>
<h2 id="melapor">Tiga langkah saat ada masalah</h2>
<ol>
<li><strong>Ambil tangkapan layar.</strong> Simpan bukti, termasuk nama pengguna pelaku dan teks, gambar, atau video terkait. Ini penting bila pelaku menghapus pesannya.</li>
<li><strong>Bicara dengan orang dewasa tepercaya.</strong> Jangan menghadapinya sendirian. Cerita lebih awal membantu karena sebagian masalah bisa cepat memburuk.</li>
<li><strong>Laporkan ke pihak yang berwenang.</strong> Pada acara daring, lapor ke penyelenggara dengan rincian kejadian, nama pengguna, tanggal dan jam, serta tangkapan layar. Di media sosial, gunakan fitur lapor bawaan untuk pelecehan, penipuan, ujaran kebencian, spam, kekerasan, atau informasi palsu.</li>
</ol>
<p>Pada acara tingkat dunia, WOSM menyediakan bagian Safe From Harm dengan relawan terlatih bernama Listening Ears yang menerima laporan masalah keselamatan.</p>
<h2 id="penyelenggara">Tanggung jawab penyelenggara acara daring</h2>
<p>WOSM menegaskan bahwa orang dewasa yang terlibat bertanggung jawab atas keselamatan anak dan remaja selama acara. Tanggung jawab penyelenggara antara lain memastikan seluruh panitia dan relawan sudah mengikuti pelatihan Safe From Harm, menetapkan batas usia dan aturan pendampingan orang tua, menyediakan moderator di setiap ruang obrol, melarang berbagi data pribadi dan kontak antarpeserta yang belum saling kenal, menyediakan mekanisme laporan dan penyelidikan, serta menanggapi laporan secepat mungkin. Pembina yang mengadakan pertemuan daring untuk gugus depan dapat memakai daftar ini sebagai acuan.</p>
<h2 id="latihan">Saran redaksi: latihan untuk regu</h2>
<p>Bagian ini saran redaksi, bukan keterangan WOSM.</p>
<ul>
<li>Bagikan lima contoh pesan atau tautan (misalnya undangan hadiah dari akun tak dikenal) lalu minta regu memutuskan: buka, abaikan, atau tanyakan dulu. Diskusikan alasannya dengan huruf S, M, A, R, T.</li>
<li>Buat aturan grup pesan regu: siapa admin, apa yang boleh dibagikan, dan kepada siapa anggota melapor.</li>
<li>Pastikan pertemuan daring dihadiri pembina dan memakai tautan yang tidak dibagikan sembarangan.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.scout.org/news/news/be-safe-during-online-events">Be safe during online events</a>, WOSM, 21 September 2022.</li>
</ul>
<p><em>Ringkasan dan adaptasi berbahasa Indonesia oleh Redaksi Pramuka.net. Ini bukan terjemahan resmi WOSM.</em></p>`,
      category: categories[4],
      tags: [{ id: "keamanan-internet", name: "keamanan internet" }, { id: "safe-from-harm", name: "safe from harm" }, { id: "jota-joti", name: "jota-joti" }, { id: "wosm", name: "wosm" }, { id: "pelajar", name: "pelajar" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-istirahat-layar",
      slug: "lima-cara-istirahat-dari-layar-ala-kepanduan-dunia",
      permalinkSlug: "lima-cara-istirahat-dari-layar-pramuka",
      title: "Lima Cara Istirahat dari Layar ala Kepanduan Dunia",
      kind: "bacaan-ringan",
      excerpt: "Bergerak, latihan indra 4-3-2-1, kegiatan tanpa layar, akhir pekan tanpa gawai, dan memakai fitur kesejahteraan digital: lima cara dari WOSM untuk menyeimbangkan dunia daring dan dunia nyata.",
      thumbnailUrl: "/images/bacaan/istirahat-layar.jpg",
      thumbnailAlt: "Ponsel diletakkan di atas kayu di dekat tenda dan secangkir minuman di alam terbuka.",
      content: `<p>Belajar daring, bermain gim, menonton video, dan mengobrol di media sosial membuat layar terasa tak pernah lepas dari tangan. WOSM mengajak anggotanya, termasuk remaja, memberi jeda. WOSM mengutip studi di Amerika Serikat yang menyebut remaja di sana dapat menghabiskan hingga sekitar sembilan jam sehari di depan layar. Angka itu bukan data Indonesia, tetapi cukup untuk membuat kita bertanya pada diri sendiri.</p>
<figure><img src="/images/bacaan/istirahat-layar.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Ponsel diletakkan di atas kayu di dekat tenda dan secangkir minuman di alam terbuka."><figcaption>Meletakkan ponsel sejenak membuat ruang untuk alam dan teman.</figcaption></figure>
<h2 id="bergerak">1. Tetap bergerak</h2>
<p>Berjalan, meski hanya ke ruangan lain untuk mengambil air, meregangkan tangan dan kaki, dan mengalihkan mata dari layar dapat meredakan pegal dan lelah. Pasang pengingat untuk berdiri secara berkala, makan siang tanpa ponsel, atau mengobrol dengan seseorang.</p>
<h2 id="jeda-indra">2. Jeda indra 4-3-2-1</h2>
<p>Latihan lima menit ini melatih kesadaran pada saat ini:</p>
<ol>
<li>Letakkan ponsel atau laptop, tarik napas dalam tiga kali, dan hembuskan perlahan dari mulut.</li>
<li>Sebutkan dalam hati empat hal yang terlihat, tiga yang terdengar, dua yang tercium, dan satu yang dapat disentuh.</li>
</ol>
<p>Latihan ini mengalihkan pikiran dari urusan daring dan cocok dilakukan saat merasa kewalahan, sebanyak yang Anda perlukan.</p>
<h2 id="fisik">3. Pilih yang fisik, bukan digital</h2>
<p>Coba ganti sebagian kegiatan daring dengan kegiatan langsung: membaca buku cetak di bangku taman, jalan ke pasar, menulis jurnal, menggambar, bermain gitar, memasak, mendengarkan musik, menari, atau berenang. Saat harus memakai perangkat cukup lama, atur posisi layar setinggi mata agar mata, leher, punggung, dan tangan tidak tegang.</p>
<h2 id="akhir-pekan">4. Satu akhir pekan tanpa layar</h2>
<p>Rencanakan akhir pekan bersama teman atau keluarga di alam: mendaki, berkemah, atau bersantai di pantai. Kegiatan seperti berkayak, memanjat, atau berlayar melatih keterampilan baru dan menantang fisik serta pikiran. Memang terasa berat jauh dari pesan dan media sosial, tetapi WOSM menyebut manfaatnya nyata: kedekatan dengan orang di sekitar dan kelegaan mental dan fisik. Bagi Pramuka, ini mudah dilakukan lewat perkemahan Sabtu-Minggu. Lihat contoh <a href="/bacaan/rundown-persami-pramuka">rundown Persami</a>.</p>
<h2 id="alat-bantu">5. Pakai alat bantu</h2>
<p>Ponsel Android punya aplikasi Digital Wellbeing, sedangkan perangkat Apple punya Screen Time. Keduanya menunjukkan berapa jam Anda memakai ponsel dalam seminggu, termasuk rincian per aplikasi. Gunakan datanya untuk menurunkan waktu layar sesuai prioritas. Tanyakan pada diri sendiri: bagaimana saya ingin memakai waktu? Mungkin untuk olahraga, kursus, tidur lebih awal, melukis, atau bersama keluarga. Buat target SMART (spesifik, terukur, dapat dicapai, relevan, dan berbatas waktu), tantang diri menurunkan waktu layar dari minggu ke minggu, dan ajak teman agar saling mengingatkan. Fitur seperti “Take a Break” di Instagram dan Facebook juga dapat membantu.</p>
<aside class="article-note" aria-label="Catatan"><p><strong>Catatan:</strong> WOSM tetap menghargai manfaat internet untuk belajar, hiburan, dan bertemu teman, termasuk lewat JOTA-JOTI. Pesannya bukan menjauhi teknologi, melainkan menjaga keseimbangan agar tubuh, pikiran, dan hubungan tetap sehat. Bila jam layar sudah mengganggu tidur, belajar, atau suasana hati, bicarakan dengan orang tua, guru, atau tenaga kesehatan.</p></aside>
<h2 id="coba-regu">Saran redaksi: coba bersama regu</h2>
<p>Bagian ini saran redaksi, bukan keterangan WOSM.</p>
<ul>
<li>Buat tantangan satu minggu: tiap anggota mencatat waktu layarnya, lalu menetapkan satu target yang realistis.</li>
<li>Pada latihan mingguan, sepakati satu jam tanpa ponsel dan sediakan kotak penyimpanan. Pembina memberi contoh.</li>
<li>Akhiri latihan dengan latihan 4-3-2-1 di luar ruangan.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.scout.org/news/5-ways-take-screen-break">5 ways to take a screen break</a>, WOSM, 22 September 2022.</li>
</ul>
<p><em>Ringkasan dan adaptasi berbahasa Indonesia oleh Redaksi Pramuka.net. Ini bukan terjemahan resmi WOSM.</em></p>`,
      category: categories[6],
      tags: [{ id: "waktu-layar", name: "waktu layar" }, { id: "kesejahteraan-digital", name: "kesejahteraan digital" }, { id: "kesehatan-mental", name: "kesehatan mental" }, { id: "wosm", name: "wosm" }, { id: "pelajar", name: "pelajar" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-siap-menghadapi-apa-pun",
      slug: "siap-menghadapi-apa-pun-keterampilan-hidup-yang-dilatih-kepramukaan",
      permalinkSlug: "siap-menghadapi-apa-pun-keterampilan-hidup-pramuka",
      title: "Siap Menghadapi Apa Pun: Keterampilan Hidup yang Dilatih Kepramukaan",
      kind: "artikel",
      excerpt: "Bagaimana menyiapkan anak muda untuk masa depan yang sulit ditebak? Pandangan Chief Education & Development Officer WOSM: belajar sambil berbuat, bukti riset, dan tiga seruan untuk pendidikan nonformal.",
      thumbnailUrl: "/images/bacaan/siap-menghadapi.jpg",
      thumbnailAlt: "Papan penunjuk arah di persimpangan jalur di antara bukit dan pohon pinus.",
      content: `<p>Bagaimana menyiapkan anak muda untuk masa depan yang tidak bisa diprediksi? Pertanyaan itu diajukan João Armando P. Gonçalves, Chief Education &amp; Development Officer World Scouting, dalam tulisannya pada 19 September 2026. Ia mengutip pendidik A. J. Juliani: tugas pendidik bukan menyiapkan siswa untuk sesuatu tertentu, melainkan membantu siswa menyiapkan diri untuk apa saja. Artikel ini merangkum gagasannya dan kaitannya dengan latihan Pramuka sehari-hari.</p>
<figure><img src="/images/bacaan/siap-menghadapi.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan penunjuk arah di persimpangan jalur di antara bukit dan pohon pinus."><figcaption>Masa depan tidak bisa dipastikan, tetapi kemampuan memilih arah bisa dilatih.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Keterampilan seperti empati, rasa ingin tahu, ketangguhan, kreativitas, dan berpikir kritis tetap penting apa pun teknologinya. Kepanduan melatihnya lewat belajar sambil berbuat, dan WOSM mendorong pengakuan pendidikan nonformal serta ruang bagi anak muda mengambil keputusan.</p></aside>
<h2 id="dunia-berubah">Dunia yang berubah cepat</h2>
<p>Penulis menyebut kecerdasan buatan mengubah cara kita belajar dan bekerja, perubahan iklim membentuk ulang komunitas dan mata pencarian, dan konflik, ketimpangan, disinformasi, serta pasar kerja yang cepat berubah menimbulkan ketidakpastian. Karena itu persiapan tidak cukup berarti melatih anak untuk satu pekerjaan atau satu jalur. Pendidikan perlu menopang pribadi seutuhnya agar anak menjadi pembelajar yang lentur dan mampu membuat pilihan sendiri.</p>
<p>Apa pun teknologi barunya, orang tetap perlu bekerja sama, beradaptasi, berkomunikasi, dan menilai dampak tindakannya terhadap orang lain dan lingkungan. WOSM menyebut banyak kemampuan ini sebagai “keterampilan hidup” (skills for life).</p>
<h2 id="belajar-sambil-berbuat">Belajar sambil berbuat</h2>
<p>Kepanduan bertumpu pada gagasan sederhana: anak muda belajar dengan melakukan. Regu yang merencanakan ekspedisi mungkin tidak merasa sedang mengikuti pelajaran kepemimpinan, padahal mereka mengambil keputusan bersama, membagi tugas, mengelola bekal, dan merespons ketika rencana tidak berjalan. Memasak bersama di perkemahan, mengatur proyek masyarakat, atau membaca rute melatih komunikasi, kerja sama, dan keberanian mencoba lagi setelah gagal di lingkungan yang aman. Pola ini akrab di Pramuka: lihat bagaimana <a href="/bacaan/peran-anggota-regu">membagi peran agar semua anggota regu belajar</a>.</p>
<p>WOSM menekankan bahwa anak muda adalah pelaku, bukan penerima pasif. Mereka memilih, merencanakan petualangan, dan memikul tanggung jawab sesuai kemampuan dan minat, lalu merenungkan apa yang bisa diperbaiki. Orang dewasa mendukung, menantang, dan melindungi. Definisi yang dikutip: pendidikan kepanduan adalah proses yang disengaja untuk mendukung perkembangan pribadi, difasilitasi lingkungan kepanduan, tempat anak muda membentuk dan menjalani pengalaman pendidikan yang bermakna.</p>
<h2 id="bukti">Apa kata penelitian</h2>
<ul>
<li>Studi World Scouting bersama Maynooth University menelaah kontribusi organisasi pemuda pada perkembangan pribadi, seperti pemecahan masalah, kolaborasi, ketangguhan, ekspresi diri, dan rasa tujuan hidup.</li>
<li>Riset lain tentang Scouts for SDGs dan kepanduan di Singapura, Kenya, dan Inggris menunjukkan pendidikan nonformal menghubungkan belajar dengan aksi nyata: kemampuan beradaptasi, nilai bersama, dan kewargaan aktif.</li>
<li>Di Inggris, 94% anak muda yang disurvei pada 2024–25 mengatakan kepanduan membantu mengembangkan keterampilan siap masa depan dan 84% merasa lebih percaya diri.</li>
<li>Di Australia, riset menemukan anggota kepanduan lebih cenderung menghadapi masalah secara proaktif, menolong orang lain, dan bergaul dengan orang dari latar berbeda dibanding teman sebayanya.</li>
</ul>
<p>Catatan kritis: angka di atas berasal dari studi dan survei organisasi kepanduan di negara lain, bukan Indonesia, dan WOSM sendiri menyebut pendidikan jarang menghasilkan perubahan instan. Dampaknya tumbuh pelan lewat kondisi yang mendukung perkembangan.</p>
<h2 id="tiga-seruan">Tiga seruan untuk pendidikan masa depan</h2>
<p>Menjelang Sidang Umum PBB ke-81, penulis menyampaikan harapan di tiga bidang untuk pendidikan setelah 2030:</p>
<ol>
<li><strong>Akui pendidikan nonformal.</strong> Belajar tidak hanya di kelas. Pemerintah dan sistem pendidikan perlu mengakui dan berinvestasi pada kontribusi pendidikan nonformal, organisasi pemuda, dan pembelajaran komunitas.</li>
<li><strong>Beri anak muda peran pengambil keputusan.</strong> Bila kemandirian dan kepemimpinan ingin dilatih, anak muda harus punya kesempatan nyata mempraktikkannya.</li>
<li><strong>Akui peran anak muda dalam perdamaian.</strong> Lingkungan yang mempertemukan anak muda untuk belajar empati, dialog, inklusivitas, dan pengabdian akan menyiapkan mereka membangun komunitas yang lebih damai.</li>
</ol>
<h2 id="untuk-pelajar">Saran redaksi: untuk pelajar dan pembina</h2>
<p>Bagian ini saran redaksi, bukan keterangan WOSM.</p>
<ul>
<li>Setelah kegiatan, tanyakan tiga hal: apa yang kita putuskan, apa yang tidak berjalan sesuai rencana, dan apa yang akan kita ubah lain kali. Refleksi ini mengubah kegiatan menjadi latihan keterampilan hidup.</li>
<li>Beri anggota tugas yang benar-benar menentukan hasil, misalnya menyusun rute, anggaran bekal, atau urutan acara, bukan sekadar membawa perlengkapan.</li>
<li>Catat keterampilan yang dipakai dalam kegiatan di <a href="/bacaan/buku-saku-regu">buku saku regu</a> agar perkembangan setiap anggota terlihat.</li>
<li>Baca bagaimana jalur lencana WOSM membingkai hal serupa dalam <a href="/bacaan/healthallies-lifeleaders-wosm">HealthAllies dan LifeLeaders</a>.</li>
</ul>
<h2 id="enam-bidang">Enam bidang perkembangan</h2>
<p>Halaman Skills for Life WOSM menyebut perjalanan pendidikan anggota usia sekitar 5 sampai 26 tahun bertumpu pada enam bidang perkembangan pribadi: sosial, fisik, intelektual, karakter, emosional, dan spiritual. Keenamnya cocok dipakai sebagai daftar periksa saat pembina menyusun program latihan.</p>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.scout.org/news/news/prepared-anything-helping-young-people-thrive">Prepared for anything: Helping young people thrive in an uncertain world</a>, João Armando P. Gonçalves, World Scouting, 19 September 2026.</li>
<li><a href="https://www.scout.org/what-we-do/young-people-and-communities/life-skills">Skills for Life</a>, WOSM.</li>
</ul>
<p><em>Ringkasan dan adaptasi berbahasa Indonesia oleh Redaksi Pramuka.net. Ini bukan terjemahan resmi WOSM.</em></p>`,
      category: categories[7],
      tags: [{ id: "keterampilan-hidup", name: "keterampilan hidup" }, { id: "pendidikan-nonformal", name: "pendidikan nonformal" }, { id: "wosm", name: "wosm" }, { id: "pelajar", name: "pelajar" }, { id: "kepemimpinan-muda", name: "kepemimpinan muda" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-sku-siaga",
      slug: "sku-siaga-mula-bantu-tata-panduan-kwarnas",
      permalinkSlug: "sku-siaga-mula-bantu-tata",
      title: "SKU Siaga: Mula, Bantu, dan Tata menurut Panduan Kwarnas",
      kind: "artikel",
      excerpt: "Tiga tingkat SKU Pramuka Siaga, lima area pengembangannya, dan contoh butir SKU Siaga Mula, dirangkum dari Panduan Penyelesaian SKU Siaga Kwarnas (SK 199/2011).",
      thumbnailUrl: "/images/bacaan/sku-siaga.jpg",
      thumbnailAlt: "Tiga anak tangga berlambang segi enam bertanda satu, dua, dan tiga titik.",
      content: `<p>Pramuka Siaga, anak usia 7 sampai 10 tahun, naik tingkat lewat Syarat Kecakapan Umum (SKU): Siaga Mula, Siaga Bantu, lalu Siaga Tata. Orang tua dan pembina sering bertanya apa isi tiap tingkat. Artikel ini merangkum Panduan Penyelesaian SKU Siaga yang ditetapkan Kwartir Nasional lewat Keputusan Nomor 199 Tahun 2011, lampiran I. Dokumen itu dibuat tahun 2011, jadi periksa ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/sku-siaga.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga anak tangga berlambang segi enam bertanda satu, dua, dan tiga titik."><figcaption>Tiga tingkat: Mula, Bantu, Tata.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Tanda kecakapan bukan tujuan, melainkan alat pendidikan. Siaga memperolehnya setelah syarat diuji pembinanya. Butir SKU dikelompokkan ke lima area: spiritual, emosional, sosial, intelektual, dan fisik.</p></aside>
<h2 id="arti-tingkat">Arti nama tiga tingkat</h2>
<p>Panduan menjelaskan tiap nama sebagai kiasan:</p>
<ul>
<li><strong>Siaga Mula</strong> mengkiaskan kecakapan mula-mula atau awal.</li>
<li><strong>Siaga Bantu</strong> mengkiaskan Siaga yang sudah dapat membantu pekerjaan tertentu.</li>
<li><strong>Siaga Tata</strong> mengkiaskan Siaga yang sudah diikutsertakan untuk menata karya kesiagaan, yaitu menyusun dan mengatur pekerjaan dengan rapi dan bersih.</li>
</ul>
<p>Setiap tingkat punya SKU dan Tanda Kecakapan Umum (TKU) sendiri. Selain SKU yang wajib, ada Syarat Kecakapan Khusus (SKK) sesuai minat dan bakat. Untuk gambaran sistem tanda kecakapan secara keseluruhan, baca <a href="/bacaan/sistem-tanda-kecakapan-pramuka">Sistem Tanda Kecakapan Pramuka</a> dan <a href="/bacaan/sku-dan-tku-pramuka">SKU dan TKU Pramuka</a>.</p>
<h2 id="lima-area">Lima area, tiga langkah</h2>
<p>Panduan menetapkan kompetensi dasar tiap area yang meningkat dari Mula ke Tata:</p>
<div class="article-table" role="region" aria-labelledby="tabel-area" tabindex="0">
<table>
<caption id="tabel-area">Kompetensi dasar per area dan tingkat, ringkasan dari panduan.</caption>
<thead><tr><th scope="col">Area</th><th scope="col">Siaga Mula</th><th scope="col">Siaga Bantu</th><th scope="col">Siaga Tata</th></tr></thead>
<tbody>
<tr><th scope="row">Spiritual</th><td>Mengenal aturan agama yang dianut serta agama dan budaya lain</td><td>Memahami aturan agamanya dan toleran pada penganut agama dan budaya lain</td><td>Melaksanakan aturan agamanya dan menghormati penganut agama dan budaya lain</td></tr>
<tr><th scope="row">Emosional</th><td>Mengenal Dwisatya dan Dwidarma</td><td>Memahami Dwisatya dan Dwidarma</td><td>Mengamalkan Dwisatya dan Dwidarma</td></tr>
<tr><th scope="row">Sosial</th><td>Mengenal anggota keluarga, teman satu barung, dan teman satu perindukan</td><td>Mengenal lingkungan dan aturan sosialnya</td><td>Menaati aturan sosial, melaksanakan tugas dengan tanggung jawab, dan mengetahui wawasan kebangsaan</td></tr>
<tr><th scope="row">Intelektual</th><td>Mengenal pengetahuan, teknologi, dan keterampilan kepramukaan</td><td>Melaksanakannya dan memanfaatkannya</td><td>Menceritakan pengetahuan dan keterampilan yang dimiliki di barung dan perindukan</td></tr>
<tr><th scope="row">Fisik</th><td>Mengenal organ tubuh, gerakan dasar olahraga, kebersihan, dan kesehatan</td><td>Memahami fungsi organ tubuh, gerakan dasar olahraga, kebersihan, dan kesehatan</td><td>Membiasakan hidup bersih dan sehat, berolahraga teratur, minum cukup, dan makan bergizi seimbang</td></tr>
</tbody>
</table>
</div>
<h2 id="contoh-mula">Contoh butir SKU Siaga Mula</h2>
<p>Tabel materi SKU dalam panduan memuat butir seperti berikut untuk Siaga Mula:</p>
<ul>
<li>Menyebutkan nama dan alamat Ketua RT, Ketua RW, lurah, dan camat di sekitar tempat tinggal.</li>
<li>Menyebutkan sila-sila Pancasila dan menunjukkan empat arah mata angin.</li>
<li>Membaca jam digital dan jam analog.</li>
<li>Mengumpulkan keterangan untuk pertolongan pertama pada kecelakaan dan menginformasikannya kepada orang dewasa di sekitar. Lihat <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a>.</li>
<li>Membuat simpul mati, simpul hidup, simpul anyam, simpul pangkal, dan simpul jangkar.</li>
<li>Melipat selimut dan merapikan tempat tidur sendiri, serta berpakaian rapi dan menjaga kebersihan pribadi.</li>
<li>Melempar dan menerima bola dengan tangan kanan dan kiri sedikitnya lima kali tangkapan, serta menjalani latihan keseimbangan.</li>
<li>Memelihara sedikitnya satu tanaman berguna atau satu hewan ternak selama kira-kira satu bulan.</li>
<li>Menyebutkan lambang Gerakan Pramuka dan penciptanya, menyebutkan tiga peraturan di lingkungannya, dan menyisihkan uang saku untuk ditabung.</li>
</ul>
<p>Perhatikan bahwa butir-butir ini menuntut praktik di rumah, sekolah, dan lingkungan, bukan hafalan di kelas saja. Panduan juga menyebut pembina harus menjamin kecakapan yang diakui cukup dapat dipertanggungjawabkan lewat pengujian.</p>
<h2 id="saran">Saran redaksi untuk orang tua dan pembina</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li>Pilih satu atau dua butir per pertemuan dan kaitkan dengan permainan, cerita, atau nyanyian, karena panduan menyebut bermain sebagai alat utama pembinaan Siaga.</li>
<li>Libatkan orang tua pada butir yang dilakukan di rumah, misalnya merapikan tempat tidur atau memelihara tanaman. Beri tahu orang tua apa yang diuji.</li>
<li>Catat kemajuan tiap anak. Jangan mengejar tanda kecakapan sebelum anak mampu melakukannya sendiri.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "sku-siaga", name: "SKU Siaga" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "siaga-mula", name: "Siaga Mula" }, { id: "tanda-kecakapan", name: "tanda kecakapan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-barung-perindukan",
      slug: "barung-dan-perindukan-cara-siaga-berlatih-seperti-keluarga",
      permalinkSlug: "barung-perindukan-siaga",
      title: "Barung dan Perindukan: Cara Siaga Berlatih seperti Keluarga",
      kind: "artikel",
      excerpt: "Mengapa Siaga berlatih di barung dan perindukan, siapa Yanda, Bunda, Pakcik, Bucik, Sulung, dan apa itu Dewan Siaga? Rangkuman dari Panduan SKU Siaga Kwarnas.",
      thumbnailUrl: "/images/bacaan/barung-perindukan.jpg",
      thumbnailAlt: "Tiga tenda kecil di padang dengan bendera merah putih dan enam titik warna-warni di depannya.",
      content: `<p>Pramuka Siaga tidak berlatih dalam regu seperti Penggalang. Mereka berkumpul dalam barung, dan beberapa barung membentuk perindukan. Istilah-istilah ini berasal dari kiasan dasar yang dijelaskan dalam Panduan Penyelesaian SKU Siaga (Keputusan Kwartir Nasional Nomor 199 Tahun 2011). Artikel ini merangkum isi panduan itu agar orang tua dan pembina baru lebih mudah memahami cara kerja satuan Siaga.</p>
<figure><img src="/images/bacaan/barung-perindukan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga tenda kecil di padang dengan bendera merah putih dan enam titik warna-warni di depannya."><figcaption>Barung dan perindukan: kelompok kecil dalam satu keluarga besar.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Barung beranggotakan 6 sampai 8 anak. Perindukan terdiri dari 3 sampai 4 barung. Suasananya dikiaskan sebagai keluarga bahagia yang dipandu Yanda, Bunda, Pakcik, dan Bucik, dengan bermain sebagai alat utama pembinaan.</p></aside>
<h2 id="kiasan">Kiasan dasar: keluarga bahagia</h2>
<p>Menurut panduan, kegiatan anak usia 7 sampai 10 tahun masih berkisar di sekitar keluarga. Karena itu pembinaan Siaga dikiaskan sebagai kehidupan keluarga bahagia yang harmonis, rukun, dan saling menolong. Di tempat latihan ada &ldquo;ayah&rdquo; yang dipanggil Yanda, &ldquo;ibu&rdquo; yang dipanggil Bunda, &ldquo;bibi&rdquo; yang dipanggil Bucik, dan &ldquo;paman&rdquo; yang dipanggil Pakcik. Wadah pembinaannya disebut perindukan, sesuai kiasan bahwa Siaga masih &ldquo;menginduk&rdquo; pada keluarganya.</p>
<p>Panduan juga menjelaskan asal nama Siaga. Nama itu diambil dari kiasan dasar tentang masa &ldquo;mensiagakan&rdquo; rakyat dalam perjuangan meraih kemerdekaan, yang disebut dimulai pada 20 Mei 1908.</p>
<h2 id="barung">Barung dan perindukan</h2>
<ul>
<li><strong>Barung</strong> berarti tempat penjaga ramuan bangunan. Ini mengkiaskan kelompok kecil Siaga beranggotakan 6 sampai 8 anak.</li>
<li><strong>Perindukan</strong> berarti tempat anak cucu berkumpul. Ini mengkiaskan kelompok Siaga yang terdiri dari 3 sampai 4 barung.</li>
</ul>
<h2 id="kepemimpinan">Siapa memimpin siapa</h2>
<ul>
<li>Pemimpin barung dipilih oleh dan dari anggota barung dengan bantuan pembina dan pembantu pembina. Ia menunjuk wakil pemimpin barung, dan kepemimpinan barung dapat bergilir.</li>
<li>Para pemimpin barung memilih satu di antara mereka sebagai pemimpin barung utama di tingkat perindukan. Ia dipanggil Sulung.</li>
<li>Perindukan dipimpin oleh Bunda (pembina putri) atau Yanda (pembina putra), dibantu Bucik atau Pakcik. Panduan menyebut Siaga putri dibina oleh pembina putri, sedangkan Siaga putra dibina oleh pembina putra atau putri.</li>
</ul>
<h2 id="dewan-siaga">Dewan Siaga</h2>
<p>Untuk melatih kepemimpinan, dibentuk Dewan Siaga yang beranggotakan seluruh anggota perindukan dan diketuai Sulung. Panduan menyebut dewan bertemu sekurang-kurangnya tiga bulan sekali atau sesuai kebutuhan program. Acaranya memilih kegiatan yang diusulkan pembina, mengurus kegiatan perindukan, menjalankan keputusan dewan, dan memberi penghargaan. Pertemuannya bersifat formal.</p>
<h2 id="bermain">Bermain sebagai alat pendidikan</h2>
<p>Panduan menggambarkan Siaga sebagai anak yang senang bermain, bergerak, bernyanyi, mendengar cerita, bertanya, dan ingin mencoba. Di sisi lain, mereka mudah labil, manja, atau malu-malu. Karena itu pembina mengemas latihan dalam bentuk permainan penuh gerak, cerita, dongeng, nyanyian, dan tari. Pembinaan berlandaskan sistem among: <em>ing ngarsa sung tulada</em> (di depan memberi teladan), <em>ing madya mangun karsa</em> (di tengah membangun kemauan), dan <em>tut wuri handayani</em> (dari belakang memberi dorongan).</p>
<p>Perindukan juga memiliki bendera Merah Putih yang disebut Pusaka Perindukan dan dikibarkan saat latihan.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li>Orang tua dapat mengenalkan istilah barung, perindukan, dan Sulung di rumah agar anak merasa bangga dan paham perannya.</li>
<li>Pembina baru dapat mulai dari satu pertemuan dengan satu cerita, satu permainan, dan satu lagu, lalu meminta barung memilih pemimpin secara bergilir.</li>
<li>Pelajari juga <a href="/bacaan/pra-siaga-kelompok-usia-4-6-tahun">Pra Siaga</a> dan <a href="/bacaan/golongan-pramuka-siaga-penggalang-penegak-pandega">golongan Pramuka</a> untuk melihat urutan jenjangnya, serta <a href="/bacaan/sku-siaga-mula-bantu-tata">SKU Siaga</a> untuk isi syarat tiap tingkat.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011, Bab II dan III.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Dokumen berasal dari 2011; periksa ketentuan terbaru ke kwartir setempat.</em></p>`,
      category: categories[1],
      tags: [{ id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "barung", name: "barung" }, { id: "perindukan", name: "perindukan" }, { id: "dewan-siaga", name: "Dewan Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-siaga-kecelakaan",
      slug: "siaga-dan-kecelakaan-tenang-jangan-berkerumun-panggil-orang-dewasa",
      permalinkSlug: "siaga-menghadapi-kecelakaan",
      title: "Siaga dan Kecelakaan: Tenang, Jangan Berkerumun, Panggil Orang Dewasa",
      kind: "artikel",
      excerpt: "Apa peran Pramuka Siaga saat melihat kecelakaan? Panduan SKU Siaga Kwarnas menekankan tenang, tidak berkerumun, dan memberi tahu orang dewasa. Saran latihan untuk pembina.",
      thumbnailUrl: "/images/bacaan/siaga-kecelakaan.jpg",
      thumbnailAlt: "Kotak P3K berlambang palang dan ponsel dengan tombol panggilan.",
      content: `<p>Anak usia Siaga belum diminta merawat luka orang lain. Panduan Penyelesaian SKU Siaga yang ditetapkan Kwartir Nasional (Keputusan Nomor 199 Tahun 2011) justru menuntut hal yang lebih sederhana dan lebih penting: tetap tenang, memberi tahu orang dewasa, dan tidak menghalangi penolong. Artikel ini merangkum pesan itu untuk pembina dan orang tua.</p>
<figure><img src="/images/bacaan/siaga-kecelakaan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kotak P3K berlambang palang dan ponsel dengan tombol panggilan."><figcaption>Peran Siaga: mencari bantuan, bukan memberi perawatan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga dibiasakan tidak gugup saat melihat kecelakaan, tidak ikut berkerumun atau mendekati korban, memeriksa apakah sudah ada orang dewasa yang berwenang, dan bila belum, memberi tahu orang dewasa di sekitar.</p></aside>
<h2 id="butir-sku">Butir SKU yang terkait</h2>
<p>Salah satu butir SKU Siaga Mula berbunyi: dapat mengumpulkan keterangan untuk memperoleh pertolongan pertama pada kecelakaan dan dapat menginformasikannya kepada orang dewasa di sekitarnya. Perhatikan kata kerjanya: mengumpulkan keterangan dan menginformasikan, bukan mengobati.</p>
<h2 id="isi-panduan">Apa kata panduan</h2>
<ul>
<li>Siaga dibiasakan tidak gugup saat melihat kecelakaan. Ia bersikap tenang, tidak ikut berkerumun, dan tidak mendekati korban.</li>
<li>Ia melihat apakah di sekitar sudah ada orang dewasa yang berwenang mengurus korban. Jika belum, ia memberi tahu orang dewasa di sekitarnya agar menindaklanjuti.</li>
<li>Bila tidak ada petugas yang berwenang, ia dapat melaporkan kejadian itu kepada polisi atau petugas puskesmas atau rumah sakit di sekitar lokasi agar korban cepat mendapat bantuan.</li>
<li>Siaga juga boleh mendengarkan keterangan orang dewasa atau petugas, misalnya apakah korban luka parah atau pingsan, lalu menyampaikannya kepada dokter, rumah sakit, polisi, atau keluarga korban.</li>
</ul>
<p>Panduan menambahkan bahwa sikap peduli menolong orang lain menyenangkan penerimanya dan memberi kepuasan pada penolong. Pembina diminta menumbuhkannya terus-menerus sampai menjadi bagian dari kehidupan anak.</p>
<h2 id="saran">Saran redaksi: latihan di perindukan</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li><strong>Permainan peran.</strong> Satu anak berperan sebagai orang yang terjatuh, anak lain mencari orang dewasa. Ulang dengan peran bergantian. Tidak ada kontak fisik dan tidak ada praktik perawatan.</li>
<li><strong>Tiga kalimat laporan.</strong> Latih anak menyebut siapa yang butuh bantuan, di mana tempatnya, dan apa yang terjadi. Tempel kartu ejaan nama sekolah atau alamat gudep.</li>
<li><strong>Nomor darurat.</strong> Kenalkan nomor darurat nasional 112 dan nomor kontak orang tua. Pastikan dulu nomor yang berlaku di daerah Anda.</li>
<li><strong>Jangan berkerumun.</strong> Latih &ldquo;mundur dua langkah, cari orang dewasa&rdquo; sebagai kebiasaan.</li>
<li><strong>Untuk golongan di atasnya.</strong> Keterampilan merawat luka dilatih bertahap pada golongan yang lebih tinggi, misalnya <a href="/bacaan/contoh-latihan-p3k-pramuka-penegak-untuk-sku">latihan P3K Penegak</a> dan <a href="/bacaan/luka-bakar-p3k-pramuka">pertolongan pertama luka bakar</a>, yang sebaiknya dipandu pembina terlatih.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011, bagian materi SKU pengembangan intelektual dan tabel SKU Siaga Mula.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Artikel ini bukan pelatihan pertolongan pertama dan tidak menggantikan pembina atau tenaga kesehatan yang kompeten.</em></p>`,
      category: categories[5],
      tags: [{ id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "p3k", name: "P3K" }, { id: "keselamatan-anak", name: "keselamatan anak" }, { id: "sku-siaga", name: "SKU Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-luka-bakar-p3k",
      slug: "luka-bakar-di-kegiatan-pramuka-pertolongan-pertama-yang-benar",
      permalinkSlug: "luka-bakar-p3k-pramuka",
      title: "Luka Bakar di Kegiatan Pramuka: Pertolongan Pertama yang Benar",
      kind: "artikel",
      excerpt: "Dinginkan dengan air mengalir, jangan pakai es, pasta gigi, atau mentega, dan kenali kapan harus ke fasilitas kesehatan. Panduan pertolongan pertama luka bakar untuk pembina dan Penegak.",
      thumbnailUrl: "/images/bacaan/luka-bakar-p3k.jpg",
      thumbnailAlt: "Keran meneteskan air mengalir di samping gulungan kasa dan api kecil.",
      content: `<p>Api unggun, kompor lapangan, dan air panas adalah bagian dari kemah. Luka bakar juga bisa terjadi di dapur rumah. Artikel ini merangkum langkah pertolongan pertama dari lembar fakta Organisasi Kesehatan Dunia (WHO) tentang luka bakar dan ulasan RS Akademik Universitas Gadjah Mada yang merujuk panduan American Burn Association dan lembaga lain. Ini bukan pengganti pelatihan P3K atau penanganan tenaga medis.</p>
<figure><img src="/images/bacaan/luka-bakar-p3k.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Keran meneteskan air mengalir di samping gulungan kasa dan api kecil."><figcaption>Air mengalir yang sejuk adalah langkah awal yang paling penting.</figcaption></figure>
<aside class="article-note" aria-label="Peringatan"><p><strong>Segera cari bantuan medis</strong> untuk luka bakar yang dalam atau luas, luka akibat listrik atau bahan kimia, luka di wajah, tangan, kaki, atau kelamin, dan bila ada dugaan menghirup asap atau gas panas. Jangan menunda.</p></aside>
<h2 id="langkah">Langkah pertolongan pertama</h2>
<ol>
<li><strong>Utamakan keselamatan penolong, hentikan sumber panas.</strong> Jauhkan korban dari sumber panas bila aman. Jika pakaian terbakar, bantu korban berhenti, menjatuhkan tubuh, menutup wajah, dan berguling. Lepaskan cincin, jam tangan, dan benda ketat lain sebelum bengkak.</li>
<li><strong>Dinginkan dengan air mengalir yang sejuk.</strong> Untuk luka bakar termal, WHO menyebut sekitar 20 menit lazim dianjurkan untuk luka lebih kecil bila dapat dilakukan dengan aman. Jaga tubuh korban yang lain tetap hangat, terutama anak dan luka yang luas, agar tidak kedinginan.</li>
<li><strong>Tutup longgar.</strong> Setelah didinginkan, tutup luka dengan kain bersih atau kasa tidak lengket. Lepaskan pakaian yang tidak menempel pada luka.</li>
<li><strong>Biarkan tenaga kesehatan menilai lepuhan.</strong> Jangan memecahkan lepuhan.</li>
</ol>
<h2 id="jangan">Jangan lakukan</h2>
<ul>
<li>Jangan menempelkan es langsung pada luka. Pendinginan berlebihan dapat memperburuk cedera dan memicu hipotermia.</li>
<li>Jangan mengoleskan pasta gigi, minyak, mentega, ramuan tradisional, atau bahan rumah tangga lain. Bahan itu bukan pengganti air mengalir dan menyulitkan penilaian luka.</li>
<li>Jangan menarik pakaian yang menempel pada luka.</li>
<li>Jangan menilai berat ringannya luka dari rasa nyeri. Pada luka bakar sangat dalam, saraf ikut rusak sehingga nyeri justru berkurang.</li>
</ul>
<h2 id="rujuk">Kapan harus ke fasilitas kesehatan</h2>
<p>Rujukan sebaiknya dipertimbangkan, antara lain, untuk luka bakar yang tampak putih, pucat, cokelat, atau kehitaman dan kering (dugaan ketebalan penuh), luka yang luas, luka dalam di wajah, tangan, kaki, kelamin, atau di atas sendi, dugaan cedera menghirup asap, luka bakar kimia, cedera listrik, dan luka yang disertai cedera lain atau nyeri yang sulit dikendalikan. Pada luka bakar kimia, hindari kontak langsung dengan zat itu, lepaskan pakaian yang terkontaminasi dengan aman, dan bilas dengan air dalam jumlah banyak kecuali ada petunjuk keselamatan bahan yang berbeda. Kriteria ini panduan bagi tenaga kesehatan, bukan alat diagnosis mandiri.</p>
<h2 id="kegiatan">Saran redaksi untuk kegiatan Pramuka</h2>
<p>Bagian ini pendapat redaksi, bukan keterangan WHO atau RSA UGM.</p>
<ul>
<li>Pastikan ada akses air bersih dan kotak P3K dengan kasa tidak lengket sebelum kegiatan yang memakai api. Cek isi kotak sebelum berangkat.</li>
<li>Tetapkan jarak aman dari api unggun dan siapa yang memegang air panas. Anak-anak tidak membawa panci panas.</li>
<li>Masukkan risiko api dan air panas ke penilaian risiko kegiatan. Lihat <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko</a> dan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>.</li>
<li>Latih P3K bersama instruktur kompeten, misalnya dari PMI atau fasilitas kesehatan setempat. Untuk Siaga, cukup latih cara memanggil orang dewasa, lihat <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://www.who.int/news-room/fact-sheets/detail/burns">Burns</a>, lembar fakta WHO, 21 Oktober 2026, bagian First aid.</li>
<li><a href="https://rsa.ugm.ac.id/pertolongan-pertama-luka-bakar">Pertolongan Pertama Luka Bakar: Langkah yang Tepat</a>, RS Akademik UGM, 30 November 2026.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk sumber asli dan tenaga kesehatan untuk keputusan perawatan.</em></p>`,
      category: categories[5],
      tags: [{ id: "p3k", name: "P3K" }, { id: "luka-bakar", name: "luka bakar" }, { id: "keselamatan-kemah", name: "keselamatan kemah" }, { id: "who", name: "WHO" }, { id: "pembina", name: "pembina" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penghijauan",
      slug: "skk-penghijauan-pramuka-syarat-siaga-sampai-pandega",
      permalinkSlug: "skk-penghijauan-siaga-sampai-pandega",
      title: "SKK Penghijauan Pramuka: Syarat dari Siaga sampai Pandega",
      kind: "artikel",
      excerpt: "Isi SKK Penghijauan menurut SK Kwarnas 130/1980: tiga syarat Siaga, tiga tingkat Purwa, Madya, dan Utama untuk Penggalang sampai Pandega, serta tambahan melatih dan bakti nyata.",
      thumbnailUrl: "/images/bacaan/skk-penghijauan.jpg",
      thumbnailAlt: "Tiga pot dengan tanaman yang makin tinggi dari kiri ke kanan.",
      content: `<p>Syarat Kecakapan Khusus (SKK) memberi Pramuka jalan mendalami satu bidang sesuai minat. Salah satu yang paling mudah dimulai tanpa biaya besar adalah SKK Penghijauan: menanam, merawat, dan mengajak orang lain peduli lingkungan. Syaratnya ditetapkan dalam Keputusan Kwartir Nasional Nomor 130 Tahun 1980. Artikel ini merangkum isi dokumen itu. Karena terbit tahun 1980, tanyakan ke kwartir setempat apakah masih dipakai atau sudah ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-penghijauan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga pot dengan tanaman yang makin tinggi dari kiri ke kanan."><figcaption>Dari satu tanaman di pot sampai bibit untuk lingkungan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga cukup menanam satu tanaman dan merawatnya sebulan. Penggalang, Penegak, dan Pandega menempuh tiga tingkat: Purwa, Madya, Utama. Penegak dan Pandega juga wajib melatih Pramuka lain.</p></aside>
<h2 id="bidang">Bidang dan dasar keputusan</h2>
<p>Keputusan itu menyatakan SKK Penghijauan masuk bidang sosial, peri kemanusiaan, gotong royong, ketertiban masyarakat, perdamaian dunia, dan lingkungan hidup. Dasarnya antara lain Keputusan Kwarnas Nomor 134 Tahun 1976 tentang Petunjuk Penyelenggaraan Kecakapan Khusus. Untuk memahami hubungan SKK dengan Tanda Kecakapan Khusus, baca <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a> dan <a href="/bacaan/sistem-tanda-kecakapan-pramuka">Sistem Tanda Kecakapan Pramuka</a>.</p>
<h2 id="siaga">Untuk Siaga</h2>
<p>Seorang Pramuka Siaga harus:</p>
<ol>
<li>mengerti pentingnya penghijauan halaman rumah dan lingkungan bagi kehidupan manusia, dari segi kesehatan, keindahan, dan perlindungan;</li>
<li>menanam sedikitnya satu batang tanaman hias atau tanaman lain di pot atau halaman rumah atau sekolah, dan merawatnya sedikitnya satu bulan;</li>
<li>membantu membersihkan halaman rumah, sekolah, atau bangunan lain selama sedikitnya satu bulan.</li>
</ol>
<h2 id="tiga-tingkat">Untuk Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-skk" tabindex="0">
<table>
<caption id="tabel-skk">Ringkasan tiga tingkat SKK Penghijauan.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Mengerti pentingnya penghijauan (kesehatan, keindahan, pencegahan erosi, iklim, perlindungan, peneduh). Mengenal jenis tanaman penghijauan seperti penutup tanah, pagar, pelindung angin, peneduh, dan tanaman hias. Menanam sedikitnya lima batang pohon berguna di pot atau halaman selama sedikitnya dua bulan. Ikut memelihara halaman atau lingkungan RT/RW atau desa selama sedikitnya satu bulan.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi tingkat Purwa. Dapat membuat perencanaan tata halaman rumah, sekolah, atau tempat ibadah dengan mempertimbangkan keindahan dan kesehatan. Mencoba penghijauan di lingkungan, misalnya tepi jalan atau taman, dan merawatnya sampai tumbuh baik. Mengerti pentingnya penyiangan, penyiraman, pemangkasan, pemberantasan hama dan penyakit, serta pemupukan.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi tingkat Madya. Dapat menjelaskan pentingnya pemeliharaan lingkungan dan perlindungan alam kepada orang lain dengan alat bantu seperti foto, gambar, slide, poster, atau papan demonstrasi erosi tanah. Mengerti macam pupuk dan cara memakainya. Membuat bibit tanaman penghijauan sedikitnya 20 batang yang dipelihara sampai tumbuh baik.</td></tr>
</tbody>
</table>
</div>
<h3 id="tambahan">Tambahan untuk Penegak dan Pandega</h3>
<ul>
<li>Purwa: melatih sedikitnya seorang Pramuka Siaga sampai mencapai TKK Penghijauan.</li>
<li>Madya: melatih sedikitnya seorang Pramuka sampai mencapai TKK Penghijauan tingkat Purwa.</li>
<li>Utama: merencanakan dan menyelenggarakan kegiatan Bakti Nyata Pramuka dalam bentuk penghijauan, dan melatih sedikitnya seorang Pramuka sampai mencapai tingkat Madya.</li>
</ul>
<h2 id="saran">Saran redaksi: cara memulai</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Mulai dari pot dan lahan kecil. Panduan <a href="/bacaan/kebun-regu-pramuka-pot-lahan-kecil">kebun regu</a> cocok untuk syarat menanam dan merawat.</li>
<li>Catat tanggal tanam, foto kemajuan, dan siapa yang menyiram, karena syarat menyebut durasi pemeliharaan satu hingga dua bulan.</li>
<li>Gabungkan dengan proyek <a href="/bacaan/aksi-lingkungan-pramuka">aksi lingkungan</a> agar syarat Madya dan Utama punya dampak nyata di lingkungan.</li>
<li>Penegak dan Pandega dapat melatih adik Siaga di gudep sebagai bagian dari syarat. Lihat juga SKU Siaga di <a href="/bacaan/sku-siaga-mula-bantu-tata">artikel ini</a>.</li>
<li>Pilih tanaman yang cocok iklim dan lahan setempat, dan mintalah izin pemilik lahan atau pengelola sekolah sebelum menanam di ruang bersama.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-130-1980-SKK-dan-TKK-Penghijauan.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 130 Tahun 1980 tentang Syarat-syarat dan Gambar Tanda Kecakapan Khusus Penghijauan</a>, ditetapkan 20 Desember 1980.</li>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian SKU Siaga</a>, Kwarnas, 2011, bagian sistem tanda kecakapan.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[3],
      tags: [{ id: "skk", name: "SKK" }, { id: "tkk-penghijauan", name: "TKK Penghijauan" }, { id: "penghijauan", name: "penghijauan" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "lingkungan-hidup", name: "lingkungan hidup" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pembaca",
      slug: "skk-pembaca-pramuka-syarat-siaga-sampai-pandega",
      permalinkSlug: "skk-pembaca-pramuka",
      title: "SKK Pembaca: Syarat Membaca Buku dari Siaga sampai Pandega",
      kind: "artikel",
      excerpt: "Isi SKK Pembaca menurut SK Kwarnas 016/1980: Siaga membaca lima buku dalam 10 bulan, lalu tiga tingkat Purwa, Madya, dan Utama untuk Penggalang sampai Pandega.",
      thumbnailUrl: "/images/bacaan/skk-pembaca.jpg",
      thumbnailAlt: "Tumpukan buku dan buku terbuka dengan pensil di atas meja.",
      content: `<p>Syarat Kecakapan Khusus (SKK) Pembaca mengajak Pramuka membiasakan membaca buku, surat kabar, dan majalah, lalu membicarakan isinya dengan penguji. Syaratnya ditetapkan dalam Keputusan Kwartir Nasional Nomor 016 Tahun 1980 (24 Januari 1980), di bagian bidang Patriotisme dan Seni Budaya. Karena dokumen ini sudah lama, tanyakan ke kwartir setempat apakah masih dipakai dan bagaimana penguji menilai bacaan digital.</p>
<figure><img src="/images/bacaan/skk-pembaca.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tumpukan buku dan buku terbuka dengan pensil di atas meja."><figcaption>Membaca, mencatat, lalu membicarakan isinya dengan penguji.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga cukup membaca lima buku dalam 10 bulan dan membiasakan membaca surat kabar atau majalah. Mulai Purwa, Pramuka membuat catatan ringkasan; jumlah buku naik menjadi 10, 12, lalu 15.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<p>Seorang Pramuka Siaga harus:</p>
<ol>
<li>membaca sedikitnya lima buku bacaan selama 10 bulan dan membicarakan isinya dengan penguji;</li>
<li>tahu cara dan dapat memberi sampul buku tulis dan buku cetakan, serta tahu cara menyimpan buku dengan baik;</li>
<li>membiasakan membaca surat kabar atau majalah secara teratur selama sedikitnya tiga bulan berturut-turut;</li>
<li>tahu beberapa nama majalah atau surat kabar yang terbit atau beredar di daerah tempat tinggalnya.</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega: tiga tingkat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-pembaca" tabindex="0">
<table>
<caption id="tabel-pembaca">Ringkasan tiga tingkat SKK Pembaca.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Membaca sedikitnya 10 buku selama 10 bulan, dengan catatan ringkasan, dan membicarakannya dengan penguji. Memberi sampul, mengatur, dan memelihara buku. Membaca surat kabar atau majalah teratur selama minimal tiga bulan. Tahu tiga pengarang ternama Indonesia dan dapat menceritakan riwayat hidup atau karyanya. Tahu majalah atau surat kabar di daerahnya.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Membaca 12 buku tertentu dalam setahun (agama, sastra, pengetahuan umum, atau Pramuka), dengan catatan ringkasan dan alasan memilihnya. Tahu pengarang Indonesia dari masa Balai Pustaka, Pujangga Baru, Angkatan 45, dan angkatan setelah 1960. Tahu jenis dan sifat karangan. Dapat menjelaskan urutan kebaikan isi buku yang dibacanya dengan alasan.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Membaca 15 buku dalam setahun dengan catatan ringkasan. Dapat mengemukakan pendapat tentang sebuah buku yang diberikan penguji, atau menceritakan isi salah satu buku kepada teman. Tahu riwayat hidup, pandangan, dan ciri karangan pengarang ternama Indonesia, serta beberapa pengarang terkenal dunia. Tahu penanggung jawab dan ciri majalah atau surat kabar di Indonesia.</td></tr>
</tbody>
</table>
</div>
<p>Pramuka Penegak dan Pandega mendapat syarat tambahan: melatih sedikitnya seorang Pramuka sampai mencapai TKK Pembaca. Pada Purwa, yang dilatih adalah Pramuka Siaga; pada Madya, Pramuka yang mengejar tingkat Purwa.</p>
<h2 id="saran">Saran redaksi: cara memulai</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Buat daftar bacaan dengan tanggal mulai dan selesai, serta satu kalimat tentang isi tiap buku. Itu memudahkan percakapan dengan penguji.</li>
<li>Untuk Siaga, mulai dari buku cerita bergambar dan minta anak menceritakannya dengan kata sendiri. Cerita bukan hafalan.</li>
<li>Tanyakan ke penguji apakah media daring boleh menggantikan surat kabar atau majalah cetak, dan bagaimana pembuktiannya.</li>
<li>Ajak regu atau barung membahas satu buku bersama. Kanal <a href="/bacaan">Bacaan Pramuka.net</a> juga bisa jadi bahan diskusi.</li>
<li>Untuk sistem tanda kecakapan secara umum, baca <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a>, <a href="/bacaan/sistem-tanda-kecakapan-pramuka">Sistem Tanda Kecakapan</a>, dan <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK Penghijauan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/SK-016-1980-Tambahan%20Syarat-syarat-Dan-Gambar-Gambar-TKK.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 016 Tahun 1980 tentang Tambahan Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus</a>, Lampiran I bagian 1, ditetapkan 24 Januari 1980.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-pembaca", name: "SKK Pembaca" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "literasi", name: "literasi" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-berkemah",
      slug: "skk-berkemah-pramuka-dari-persari-sampai-tingkat-utama",
      permalinkSlug: "skk-berkemah-pramuka",
      title: "SKK Berkemah: Dari Persari Siaga sampai Tingkat Utama",
      kind: "artikel",
      excerpt: "Syarat SKK Berkemah menurut SK Kwarnas 016/1980: tiga Persari untuk Siaga, lalu Purwa, Madya, dan Utama, termasuk tenda, sanitasi, izin lokasi, dan menyusun acara.",
      thumbnailUrl: "/images/bacaan/skk-berkemah.jpg",
      thumbnailAlt: "Tenda merah dengan ransel dan bendera kecil di tepi hutan pinus.",
      content: `<p>Berkemah adalah inti kegiatan Pramuka, dan SKK Berkemah mengubahnya menjadi tangga kecakapan: dari ikut Perkemahan Sehari (Persari) untuk Siaga sampai merencanakan dan mengatur perkemahan untuk satu pasukan atau ambalan. Syaratnya ada di Keputusan Kwartir Nasional Nomor 016 Tahun 1980, bidang Keterampilan dan Teknik Pembangunan. Dokumen ini berusia 1980; periksa ke kwartir setempat apakah ada ketentuan yang lebih baru.</p>
<figure><img src="/images/bacaan/skk-berkemah.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tenda merah dengan ransel dan bendera kecil di tepi hutan pinus."><figcaption>Dari mengatur barang di tenda sampai memilih lokasi perkemahan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga: tiga kali Persari, mengatur barang di tenda, menjaga kebersihan perkemahan barung. Purwa: Persami dan mendirikan tenda regu. Madya: menata perkemahan regu. Utama: memilih lokasi, sanitasi, air minum, dan izin.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Sedikitnya tiga kali mengikuti Perkemahan Sehari (Persari, disebut juga Dagkamp).</li>
<li>Dapat mengatur barang di dalam tendanya.</li>
<li>Mengerti dan dapat menjaga kebersihan perkemahan barungnya.</li>
</ol>
<h2 id="tiga-tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-berkemah" tabindex="0">
<table>
<caption id="tabel-berkemah">Ringkasan tiga tingkat SKK Berkemah.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Tiga kali perkemahan sehari semalam (misalnya Persami) dan satu perkemahan lebih dari dua malam. Menyusun isi ransel dengan rapi. Mendirikan tenda regu untuk 6–10 orang, termasuk simpul dan parit. Mengatur dan menjaga kebersihan perkemahan regu, termasuk tempat sampah basah dan kering, dan membawa pulang alat dapur dalam keadaan bersih.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Tahu perlengkapan berkemah perorangan dan regu. Menempatkan tenda tidur, tenda dapur, jemuran, rak piring, rak sepatu, dan tempat sampah, serta mengatur aliran air hujan. Mendirikan berbagai tenda (tidur, dapur, makan, atap ganda), melipat dan memeliharanya. Membuat pagar, tiang jemuran, dan rak sederhana.</td></tr>
<tr><th scope="row">Utama</th><td>Telah mencapai Madya. Tahu perlengkapan untuk pasukan atau ambalan dan syarat perkemahan yang baik. Mengatur letak perkemahan regu dalam pasukan, termasuk lapangan upacara dan tempat berlatih. Tahu penentuan tempat mandi, cuci, dan kakus. Mendirikan tenda besar dari terpal atau tenda darurat dari bahan sekitar. Dapat mencari lokasi yang memenuhi syarat, mengusahakan air minum sehat, dan tahu cara mendapat izin orang tua, kwartir, pemerintah setempat, dan pemilik tanah.</td></tr>
</tbody>
</table>
</div>
<h3 id="tambahan">Tambahan untuk Penegak dan Pandega</h3>
<ul>
<li>Purwa: melatih sedikitnya seorang Pramuka Siaga sampai mencapai TKK Berkemah.</li>
<li>Madya: membuat pembagian tugas kerja (korve) bagi anggota regu atau sangga, dan melatih seorang Pramuka sampai tingkat Purwa.</li>
<li>Utama: menyusun acara perkemahan Penggalang, Penegak, atau Pandega untuk sedikitnya 24 jam, dan melatih seorang Pramuka sampai tingkat Madya.</li>
</ul>
<h2 id="saran">Saran redaksi untuk pembina dan regu</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Jadikan tiga Persari Siaga bagian dari rencana setahun, dan beri anak satu tugas kecil di tiap Persari, misalnya merapikan tas atau memeriksa kebersihan tempat barung.</li>
<li>Saat mengejar Purwa, latih regu dari satu tenda: siapa memegang tali, siapa membuat parit, siapa memeriksa simpul. Lihat <a href="/bacaan/peran-anggota-regu">membagi peran agar semua anggota belajar</a>.</li>
<li>Pakai <a href="/bacaan/rundown-persami-pramuka">rundown Persami</a> dan <a href="/bacaan/merawat-tenda-sepulang-kemah">cara merawat tenda</a> sebagai acuan latihan.</li>
<li>Untuk syarat Utama, belajar menilai risiko lokasi lebih dulu: <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko</a> dan <a href="/bacaan/bahaya-petir-saat-berkemah-prosedur">bahaya petir saat berkemah</a>.</li>
<li>Siapkan kotak P3K dan baca <a href="/bacaan/luka-bakar-p3k-pramuka">pertolongan pertama luka bakar</a> sebelum kegiatan yang memakai api.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/SK-016-1980-Tambahan%20Syarat-syarat-Dan-Gambar-Gambar-TKK.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 016 Tahun 1980 tentang Tambahan Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus</a>, Lampiran I bagian 3, ditetapkan 24 Januari 1980.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-berkemah", name: "SKK Berkemah" }, { id: "persari", name: "Persari" }, { id: "persami", name: "Persami" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penjelajah",
      slug: "skk-penjelajah-pencari-jejak-pramuka-syarat-siaga-sampai-utama",
      permalinkSlug: "skk-penjelajah-pencari-jejak",
      title: "SKK Penjelajah: Syarat Mengikuti Jejak dari Siaga sampai Utama",
      kind: "artikel",
      excerpt: "SKK Penjelajah (Pencari Jejak) menurut SK Kwarnas 016/1980: Siaga mengikuti jejak 1 km, lalu tanda jejak, sandi, jejak manusia, dan membuat jejak untuk adik. Siaga tidak mengikuti SKK Pengembara.",
      thumbnailUrl: "/images/bacaan/skk-penjelajah.jpg",
      thumbnailAlt: "Jalan setapak di antara pohon pinus dengan jejak kaki, papan tanda, dan kompas.",
      content: `<p>Menemukan jalan lewat tanda jejak adalah keterampilan Pramuka yang menyenangkan dan melatih ketelitian. SKK Penjelajah, juga disebut Pencari Jejak, mengaturnya dalam tiga tingkat, dimulai dari permainan sederhana untuk Siaga. Syaratnya ada di Keputusan Kwartir Nasional Nomor 016 Tahun 1980, bidang Keterampilan dan Teknik Pembangunan. Periksa ke kwartir setempat apakah masih dipakai.</p>
<figure><img src="/images/bacaan/skk-penjelajah.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Jalan setapak di antara pohon pinus dengan jejak kaki, papan tanda, dan kompas."><figcaption>Tanda jejak menuntun regu sampai ke tujuan tanpa tersesat.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga mengikuti jejak sejauh 1 km tanpa tersesat dua kali dan mengenal tempat penting di sekitar jalan. Tingkat berikutnya menambah jarak, jenis tanda, sandi, dan kemampuan membuat jejak untuk orang lain.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Mengikuti jejak dengan tanda jejak sederhana sejauh sedikitnya 1 km tanpa tersesat, dilakukan sedikitnya dua kali.</li>
<li>Menceritakan keadaan di sekitar jalan yang dilalui, termasuk tempat penting seperti puskesmas, dokter, kantor polisi, sekolah, bengkel, pasar, stasiun, kantor pos, dan kantor telepon.</li>
<li>Mengenal beberapa jejak binatang di sekitar tempat tinggalnya.</li>
</ol>
<h2 id="tiga-tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-penjelajah" tabindex="0">
<table>
<caption id="tabel-penjelajah">Ringkasan tiga tingkat SKK Penjelajah.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Tahu sedikitnya delapan tanda jejak dari berbagai bahan (kapur, batu, kayu, rumput). Mengikuti jejak buatan penguji sejauh minimal 3 km, dua kali, dengan catatan tanda 80% benar. Membaca surat sandi dengan kesalahan paling banyak 25%. Menceritakan keadaan sekitar jalan dan mengenal jejak binatang.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Mengikuti jejak minimal 5 km melalui berbagai medan, dua kali, dengan catatan 80% benar. Mengenal jejak manusia dalam berbagai keadaan (bersepatu, bertongkat, lari, pincang) atau jejak kuda.</td></tr>
<tr><th scope="row">Utama</th><td>Telah mencapai Madya. Membaca surat sandi dan bahasa sandi. Mengikuti jejak melalui rintangan yang perlu dipecahkan dengan akal (gladi tangguh), sedikitnya dua kali. Mengenal jejak kendaraan dan arah geraknya. Membuat cetakan jejak dengan gips sedikitnya dua buah. Membuat &ldquo;cerita pembungkus&rdquo; dan tanda jejak untuk Siaga sejauh 1 km atau Penggalang sekitar 3 km.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih seorang Pramuka: Siaga pada tingkat Purwa, lalu Pramuka pada tingkat Madya dan Utama.</p>
<h2 id="pengembara">Catatan: SKK Pengembara tidak untuk Siaga</h2>
<p>Dalam keputusan yang sama, SKK Pengembara untuk golongan Siaga ditiadakan. Untuk golongan di atasnya, Purwa mensyaratkan pengembaraan berkemah sehari semalam bersama seorang Pramuka sejenis, dengan perjalanan sekitar 10 km berjalan kaki atau 15 km bersepeda atau berperahu, dan laporan singkat tentang sejarah atau lingkungan daerahnya.</p>
<h2 id="saran">Saran redaksi untuk pembina</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, buat jejak di halaman gudep atau taman dekat, dengan dua pembina atau relawan dewasa di titik awal dan akhir. Anak tidak berjalan sendirian di luar pengawasan.</li>
<li>Gunakan bahan yang tidak merusak: kapur yang mudah hilang, tali, atau daun, dan bersihkan semua tanda setelah kegiatan.</li>
<li>Siapkan peta kecil lokasi, daftar peserta, dan titik kumpul sebelum jejak dimulai. Lihat <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko</a>.</li>
<li>Latihan sandi bisa memakai <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">permainan semaphore dan sandi</a>.</li>
<li>Ajarkan anak tahu tempat penting di lingkungannya. Itu sejalan dengan butir SKU Siaga di <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/SK-016-1980-Tambahan%20Syarat-syarat-Dan-Gambar-Gambar-TKK.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 016 Tahun 1980 tentang Tambahan Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus</a>, Lampiran I bagian 4 dan 5, ditetapkan 24 Januari 1980.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-penjelajah", name: "SKK Penjelajah" }, { id: "tanda-jejak", name: "tanda jejak" }, { id: "sandi", name: "sandi" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pencak-silat",
      slug: "skk-pencak-silat-pramuka-syarat-siaga-sampai-utama",
      permalinkSlug: "skk-pencak-silat-pramuka",
      title: "SKK Pencak Silat: Syarat Senam, Jurus, dan Ketangkasan dari Siaga",
      kind: "artikel",
      excerpt: "SKK Pencak Silat menurut SK Kwarnas 016/1980: Siaga melakukan senam pagi, senam dasar paket A, senam irama, dan permainan ketangkasan; tingkat Purwa, Madya, dan Utama menambah jurus dan pembelaan.",
      thumbnailUrl: "/images/bacaan/skk-pencak-silat.jpg",
      thumbnailAlt: "Dua tongkat bersilang di depan matahari di atas matras hijau.",
      content: `<p>SKK Pencak Silat berada di bidang Kesehatan dan Ketangkasan. Syaratnya melatih tubuh, keseimbangan, dan kesopanan lewat senam dan jurus, bukan sekadar bertanding. Aturannya ada di Keputusan Kwartir Nasional Nomor 016 Tahun 1980. Dokumen ini berusia 1980; periksa ke kwartir setempat dan pelatih perguruan apakah ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-pencak-silat.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Dua tongkat bersilang di depan matahari di atas matras hijau."><figcaption>Dimulai dari senam pagi, bukan dari pertarungan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Latih dengan pelatih yang kompeten.</strong> Jurus, kunci, dan pembelaan terhadap senjata (termasuk senjata tajam dan tongkat) berisiko cedera. Lakukan hanya dengan pelatih pencak silat atau perguruan yang berpengalaman, dengan pendampingan pembina, dan bukan dengan senjata sungguhan.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<p>Seorang Pramuka Siaga harus dapat melakukan:</p>
<ol>
<li>salah satu tipe Senam Pagi Indonesia;</li>
<li>latihan dasar Pencak Silat (Paket A);</li>
<li>senam irama Pencak Silat;</li>
<li>permainan ketangkasan.</li>
</ol>
<h2 id="tiga-tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-silat" tabindex="0">
<table>
<caption id="tabel-silat">Ringkasan tiga tingkat SKK Pencak Silat.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Senam Pagi Indonesia, Senam Dasar Pencak Silat (Paket A), Senam Irama Pencak Silat, dasar-dasar bela serang, dan latihan ketangkasan.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Beberapa tipe Senam Pagi Indonesia, Senam Dasar (Paket B), jurus dasar, permainan tunggal dan ganda, serta mengetahui dan dapat melakukan teknik pembelaan terhadap senjata tajam.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Jurus Dasar dan Senam Dasar (Paket C), permainan tunggal dan ganda, beberapa kunci pegangan, pernah mengikuti pertandingan olahraga pencak silat, serta teknik pembelaan dan permainan tongkat atau toya.</td></tr>
</tbody>
</table>
</div>
<h3 id="tambahan">Tambahan untuk Penegak dan Pandega</h3>
<ul>
<li>Purwa: mengetahui dasar-dasar melatih pencak silat dan melatih seorang Pramuka Siaga sampai mencapai TKK Pencak Silat.</li>
<li>Madya: mengetahui sejarah dan struktur organisasi pencak silat, dan melatih seorang Pramuka sampai tingkat Purwa.</li>
<li>Utama: mengetahui seluk-beluk organisasi, peraturan, dan kepemimpinan pencak silat, dan melatih seorang Pramuka sampai tingkat Madya.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Ajak perguruan pencak silat setempat menjadi mitra latihan dan penguji, dan minta pelatih menyesuaikan jenis senam dengan versi yang mereka ajarkan.</li>
<li>Mulailah latihan Siaga dengan pemanasan dan permainan ketangkasan di lapangan lunak. Kenalkan juga sikap hormat dan tertib yang menjadi dasar pencak silat.</li>
<li>Siapkan area bebas benda keras, periksa kondisi kesehatan anak, dan sediakan air minum serta kotak P3K.</li>
<li>Untuk bacaan sistem tanda kecakapan, lihat <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a> dan <a href="/bacaan/sku-siaga-mula-bantu-tata">SKU Siaga</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/SK-016-1980-Tambahan%20Syarat-syarat-Dan-Gambar-Gambar-TKK.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 016 Tahun 1980 tentang Tambahan Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus</a>, Lampiran I bagian 2, ditetapkan 24 Januari 1980.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "pencak-silat", name: "pencak silat" }, { id: "senam-pagi", name: "senam pagi" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-siaga-garuda",
      slug: "pramuka-siaga-garuda-syarat-penilaian-dan-arti-tanda",
      permalinkSlug: "pramuka-siaga-garuda",
      title: "Pramuka Siaga Garuda: Syarat, Penilaian, dan Arti Tandanya",
      kind: "artikel",
      excerpt: "Syarat Pramuka Siaga Garuda menurut Juknis Kwarnas 038/2017: SKU Siaga Tata, empat TKK per bidang, hasta karya, Persari, tim penilai, dan arti lambang Garuda.",
      thumbnailUrl: "/images/bacaan/siaga-garuda.jpg",
      thumbnailAlt: "Lencana segi lima berlambang burung Garuda dengan pita putih-merah-putih.",
      content: `<p>Pramuka Garuda adalah penghargaan tertinggi pada tiap golongan. Untuk Siaga, anak yang mencapainya disebut Pramuka Siaga Garuda. Syarat dan tata caranya diatur Keputusan Kwartir Nasional Nomor 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda. Artikel ini merangkum bagian yang berkaitan dengan Siaga; periksa ke kwartir cabang bila ada pembaruan.</p>
<figure><img src="/images/bacaan/siaga-garuda.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lencana segi lima berlambang burung Garuda dengan pita putih-merah-putih."><figcaption>Tanda Pramuka Garuda berbentuk segi lima dengan pita putih-merah-putih.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga Garuda menuntut SKU Siaga Tata, minimal empat TKK dari tiap bidang, tiga hasta karya, pernah ikut pertemuan Siaga di kwartir dan Persari, serta dapat memakai komputer. Penilai terdiri dari ketua gudep, pembina, orang tua, andalan ranting, dan tokoh masyarakat; penetapan oleh Ketua Kwarcab.</p></aside>
<h2 id="syarat">Syarat Pramuka Siaga Garuda</h2>
<ol>
<li>Telah menyelesaikan SKU tingkat Siaga Tata dan berlatih sedikitnya dua bulan setelah dilantik.</li>
<li>Memiliki TKK untuk Pramuka Siaga sedikitnya empat macam dari masing-masing bidang kecakapan khusus (rumusan juknis: &ldquo;sekurang-kurangnya 4 macam dari masing-masing bidang&rdquo;; tanyakan ke kwarcab cara menghitungnya).</li>
<li>Dapat menunjukkan hasil hasta karya sedikitnya tiga macam.</li>
<li>Pernah mengikuti pertemuan Pramuka Siaga di kwartirnya.</li>
<li>Pernah mengikuti Perkemahan Satu Hari (Persari).</li>
<li>Dapat menggunakan perangkat komputer.</li>
</ol>
<p>Beberapa SKK untuk Siaga dapat Anda baca di <a href="/bacaan/skk-pembaca-pramuka">SKK Pembaca</a>, <a href="/bacaan/skk-berkemah-pramuka">SKK Berkemah</a>, <a href="/bacaan/skk-penjelajah-pencari-jejak">SKK Penjelajah</a>, <a href="/bacaan/skk-pencak-silat-pramuka">SKK Pencak Silat</a>, dan <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK Penghijauan</a>. Syarat SKU tiap tingkat ada di <a href="/bacaan/sku-siaga-mula-bantu-tata">SKU Siaga</a>.</p>
<h2 id="penilaian">Siapa yang menilai dan bagaimana</h2>
<ul>
<li><strong>Tim penilai:</strong> ketua gugus depan, pembina satuan, orang tua atau wali, seorang andalan ranting, dan tokoh masyarakat. Tim disahkan dengan surat keputusan Ketua Kwartir Cabang.</li>
<li><strong>Cara menilai:</strong> pengamatan langsung, wawancara langsung, keterangan pihak ketiga (teman sebaya dan lingkungan terdekat), pengisian Formulir Penilaian Pramuka Garuda, dan sebagian lewat uji kecakapan. Penilaian pada dasarnya perseorangan.</li>
<li><strong>Yang diperhatikan:</strong> keadaan dan lingkungan setempat, serta bakat, kebiasaan, usaha, dan kemajuan anak.</li>
<li><strong>Penetapan:</strong> oleh Ketua Kwarcab berdasarkan rekomendasi tim penilai. Pemberian tanda dilakukan di Kwartir Cabang, dapat didahului doa, pengulangan janji, dan ucapan terima kasih kepada orang tua.</li>
</ul>
<h2 id="tanda">Tanda dan artinya</h2>
<ul>
<li>Tanda Pramuka Siaga Garuda berwarna dasar <strong>hijau</strong> (Penggalang merah, Penegak kuning, Pandega cokelat).</li>
<li>Bentuknya segi lima beraturan (sisi 2,5 cm) dengan gambar burung Garuda sayap terbuka berwarna kuning emas, lambang Gerakan Pramuka di dada, dan pita putih bertuliskan SETIA, SIAP, SEDIA.</li>
<li>Pitanya putih-merah-putih dengan lebar 2,5 cm.</li>
<li>Segi lima mencerminkan Pancasila. Sayap terbuka melambangkan kekuatan untuk mencapai cita-cita tinggi. Jumlah bulu (17 pada tiap sayap, 8 pada ekor, 45 pada pangkal sayap dan dada) mengkiaskan semangat 17 Agustus 1945.</li>
<li>Setia berarti setia kepada Tuhan Yang Maha Esa, bangsa dan negara, pemimpin, dan keluarga. Siap berarti siap berbuat kebajikan setiap saat. Sedia berarti bersedia berbakti dengan ikhlas.</li>
<li>Lencana dikenakan pada acara khusus seperti HUT RI, Hari Pramuka, dan upacara pelantikan. Tanda harian dari kain dipasang di dada kiri di atas tanda penghargaan lain.</li>
</ul>
<h2 id="saran">Saran redaksi untuk pembina dan orang tua</h2>
<p>Bagian ini pendapat redaksi, bukan isi juknis.</p>
<ul>
<li>Susun catatan kemajuan anak: tanggal SKU Siaga Tata, daftar TKK, foto hasta karya (dengan izin orang tua), dan tanggal Persari.</li>
<li>Garuda bukan lomba. Fokuskan pada kebiasaan baik anak di rumah dan sekolah, sesuai Dwisatya dan Dwidarma. Lihat <a href="/bacaan/latihan-pramuka-siaga-mengamalkan-dwi-satya-dwidarma">contoh latihan Dwi Satya dan Dwidarma</a>.</li>
<li>Hubungi kwartir cabang untuk jadwal penilaian dan formulir, karena penetapan dan pemberian tanda dilakukan di sana.</li>
<li>Pelajari struktur satuan di <a href="/bacaan/barung-perindukan-siaga">Barung dan Perindukan</a> dan sistem lainnya di <a href="/bacaan/sistem-tanda-kecakapan-pramuka">Sistem Tanda Kecakapan Pramuka</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-038-2017-Jukran-Pramuka-Garuda.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda</a>, Bab II, IV, V, VI, dan VII. Berkas resmi Kwarnas berupa pindaian gambar; teks dibaca dari salinan dokumen yang sama.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir cabang untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "pramuka-garuda", name: "Pramuka Garuda" }, { id: "siaga-garuda", name: "Siaga Garuda" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "tanda-kecakapan", name: "tanda kecakapan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-sku-siaga-bantu",
      slug: "sku-siaga-bantu-butir-syarat-lima-area-pengembangan",
      permalinkSlug: "sku-siaga-bantu",
      title: "SKU Siaga Bantu: Butir Syarat dari Lima Area Pengembangan",
      kind: "artikel",
      excerpt: "Butir SKU Siaga Bantu menurut Panduan Kwarnas (SK 199/2011): tabungan 8 minggu, 8 kali latihan, 8 arah mata angin, senam Pramuka, simpul, dan butir lain per area.",
      thumbnailUrl: "/images/bacaan/sku-siaga-bantu.jpg",
      thumbnailAlt: "Tiga anak tangga berlambang segi enam, anak tangga kedua bertanda dua titik dan paling terang.",
      content: `<p>Siaga Bantu adalah tingkat kedua Pramuka Siaga: anak yang sudah dapat membantu pekerjaan tertentu. Setelah Siaga Mula, SKU-nya menuntut kebiasaan yang lebih teratur, misalnya menabung dan berlatih rutin. Artikel ini merangkum butir SKU Siaga Bantu dari Panduan Penyelesaian SKU Siaga, lampiran Keputusan Kwartir Nasional Nomor 199 Tahun 2011. Panduan itu berumur 2011, jadi periksa ke kwartir setempat bila ada pembaruan. Untuk tingkat sebelumnya baca <a href="/bacaan/sku-siaga-mula-bantu-tata">SKU Siaga Mula</a>.</p>
<figure><img src="/images/bacaan/sku-siaga-bantu.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga anak tangga berlambang segi enam, anak tangga kedua bertanda dua titik dan paling terang."><figcaption>Siaga Bantu: tingkat kedua dari tiga.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Kompetensi dasar Siaga Bantu per area adalah memahami aturan agama dan Dwisatya-Dwidarma, mengenal lingkungan dan aturan sosialnya, melaksanakan pengetahuan dan keterampilan kepramukaan, serta memahami fungsi tubuh dan olahraga. Butirnya diuji satu per satu oleh pembina.</p></aside>
<h2 id="spiritual">Area spiritual</h2>
<p>Butir keagamaan disusun terpisah untuk tiap agama, dan panduan mengusulkan pengisiannya dilakukan oleh pemimpin umat agama masing-masing. Contohnya, untuk Islam antara lain tayamum, shalat wajib dan berjamaah, nama rasul, adzan dan iqamah, serta hafal sedikitnya enam doa harian. Untuk Hindu antara lain tempat suci, sembahyang dengan Gayatri Mantram, nama pura di sekitar, dan Tri Kaya Parisudha. Untuk Buddha antara lain mengucapkan Buddha, Dharma, Sangha dan melakukan sikap karuna (kasih sayang). Untuk agama lain, lihat panduan asli.</p>
<h2 id="emosional">Area emosional</h2>
<ul>
<li><strong>Melaksanakan Dwisatya dan Dwidarma:</strong> menyebutkan perbuatan yang sesuai, mencatat perbuatan yang tidak sesuai, dan melakukan perbuatan baik sesuai keduanya.</li>
<li><strong>Salam Pramuka dengan benar:</strong> mencatat jenis salam Pramuka, menguraikannya, dan mencontohkan penggunaannya.</li>
<li>Menabung teratur dalam buku tabungan sedikitnya 8 minggu sejak menjadi Siaga Mula, dengan uang yang diperoleh dari usaha sendiri.</li>
<li>Setia membayar iuran gugus depan, sebagian dari uang hasil usaha sendiri.</li>
<li>Menyebutkan arti lambang Gerakan Pramuka: menggambar dan menguraikan kiasannya, menguraikan manfaat pohon kelapa, dan mencatat nama pencipta lambang.</li>
<li>Menyebutkan sedikitnya lima macam seni budaya Indonesia, mencatat salah satu seni budaya daerahnya, dan melakukan salah satunya.</li>
</ul>
<p>Catatan: panduan memuat butir emosional lain pada tingkat ini yang teksnya tidak terbaca utuh pada berkas sumber, sehingga tidak diringkas di sini. Lihat panduan asli untuk daftar lengkap.</p>
<h2 id="sosial">Area sosial</h2>
<ul>
<li>Mengikuti latihan perindukan sebagai Siaga Mula sedikitnya delapan kali.</li>
<li>Memperlihatkan sikap saat lagu kebangsaan diperdengarkan atau dinyanyikan pada upacara.</li>
<li>Memperlihatkan cara mengibarkan dan menyimpan bendera Merah Putih pada upacara pembukaan dan penutupan latihan.</li>
<li>Menyebutkan sedikitnya enam hari besar nasional dan lima nama pahlawan nasional.</li>
<li>Mengikuti acara adat atau budaya di lingkungan tempat tinggal, dan menyebutkan tiga peraturan di lingkungannya.</li>
<li>Menjadi contoh yang baik bagi temannya.</li>
<li>Menyebutkan nama kota atau kabupaten, ibu kota provinsi dan kepala daerahnya, negara, ibu kota negara, serta kepala negara dan wakilnya.</li>
</ul>
<h2 id="intelektual">Area intelektual</h2>
<ul>
<li>Menyebutkan sila-sila Pancasila sesuai lambangnya.</li>
<li>Mengumpulkan keterangan untuk pertolongan pertama pada kecelakaan dan menyampaikannya kepada petugas puskesmas, rumah sakit, atau polisi. Lihat <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a>.</li>
<li>Menyebutkan perbedaan jam digital dan analog, dan memperkirakan waktu tanpa alat.</li>
<li>Menunjukkan delapan arah mata angin.</li>
<li>Menyampaikan berita secara lisan dengan bahasa Indonesia.</li>
<li>Menggunakan alat komunikasi tradisional dan modern.</li>
</ul>
<h2 id="fisik">Area fisik</h2>
<ul>
<li>Menyebutkan fungsi organ tubuh dan cara merawatnya.</li>
<li>Melakukan gerakan dasar olahraga (lima gerakan), juga sambil berlomba.</li>
<li>Mencuci, menjemur, melipat, dan menyimpan pakaiannya dengan rapi; memelihara kebersihan seragam Pramuka dan memasang atribut sesuai tempatnya.</li>
<li>Memelihara kebersihan salah satu ruangan di rumah, sekolah, atau tempat ibadah.</li>
<li>Melakukan senam Pramuka bersama teman sebarung.</li>
<li>Menunjukkan bahan makanan bergizi, termasuk sumber karbohidrat dan protein nabati.</li>
<li>Memelihara sedikitnya satu tanaman berguna atau satu jenis hewan ternak selama sekitar dua bulan.</li>
<li>Membuat satu hasta karya dari barang bekas (misalnya gelas plastik atau koran bekas).</li>
<li>Membuat dan menggunakan simpul mati, simpul hidup, simpul anyam, simpul pangkal, dan simpul jangkar, serta menyebutkan fungsinya sehari-hari.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li>Beri anak lembar kemajuan satu halaman dengan kotak centang untuk tiap butir, dan tempel di buku tabungan atau kartu iuran agar orang tua ikut memantau.</li>
<li>Ujikan satu atau dua butir per pertemuan, dengan permainan: mencari arah mata angin dengan kompas, lomba melipat pakaian, atau membuat hasta karya dari barang bekas.</li>
<li>Untuk butir menabung dan berusaha sendiri, pastikan ada pendampingan orang tua dan tidak ada tekanan menjual kepada orang yang tidak dikenal.</li>
<li>Setelah Bantu, lanjut ke <a href="/bacaan/sku-siaga-tata">SKU Siaga Tata</a>. Cara ujian dan pelantikan ada di <a href="/bacaan/ujian-sku-dan-pelantikan-siaga">Ujian SKU dan Pelantikan Siaga</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011, tabel Siaga Bantu.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "sku-siaga", name: "SKU Siaga" }, { id: "siaga-bantu", name: "Siaga Bantu" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "tanda-kecakapan", name: "tanda kecakapan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-sku-siaga-tata",
      slug: "sku-siaga-tata-butir-syarat-tingkat-tertinggi-siaga",
      permalinkSlug: "sku-siaga-tata",
      title: "SKU Siaga Tata: Butir Syarat Tingkat Tertinggi Siaga",
      kind: "artikel",
      excerpt: "Butir SKU Siaga Tata menurut Panduan Kwarnas (SK 199/2011): tabungan 12 minggu, lima TKK, 12 kali latihan, kepedulian sosial, sejarah lagu dan bendera, olahraga tim, dan penyakit menular.",
      thumbnailUrl: "/images/bacaan/sku-siaga-tata.jpg",
      thumbnailAlt: "Tiga anak tangga berlambang segi enam, anak tangga ketiga bertanda tiga titik dengan bendera di sampingnya.",
      content: `<p>Siaga Tata adalah tingkat tertinggi SKU Pramuka Siaga: anak yang sudah ikut menata karya kesiagaan, yaitu menyusun dan mengatur pekerjaan dengan rapi dan bersih. Menyelesaikannya juga menjadi syarat awal menjadi <a href="/bacaan/pramuka-siaga-garuda">Pramuka Siaga Garuda</a>. Artikel ini merangkum butir SKU Siaga Tata dari Panduan Penyelesaian SKU Siaga, lampiran Keputusan Kwartir Nasional Nomor 199 Tahun 2011. Panduan itu berumur 2011; periksa ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/sku-siaga-tata.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga anak tangga berlambang segi enam, anak tangga ketiga bertanda tiga titik dengan bendera di sampingnya."><figcaption>Siaga Tata: tingkat tertinggi dari tiga.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Kompetensi dasar Siaga Tata per area adalah melaksanakan aturan agama dan mengamalkan Dwisatya-Dwidarma, menaati aturan sosial dan bertanggung jawab, menceritakan pengetahuan dan keterampilan di barung, serta membiasakan hidup bersih dan sehat.</p></aside>
<h2 id="spiritual">Area spiritual</h2>
<p>Butir keagamaan tiap agama disusun terpisah dan diusulkan diisi oleh pemimpin umat agama masing-masing. Contoh untuk Islam: membaca Al-Qur&rsquo;an dan mengetahui tanda bacanya, menyebutkan Asmaul Husna dan artinya, menceritakan kisah seorang rasul, serta menyebutkan 10 nama malaikat dan tugasnya. Untuk Hindu antara lain menghafal bait Puja Tri Sandya dan menyebutkan hari suci. Untuk Buddha antara lain melafalkan Paritta. Untuk agama lain, lihat panduan asli.</p>
<h2 id="emosional">Area emosional</h2>
<ul>
<li><strong>Dwisatya dan Dwidarma:</strong> mengajak teman mengamalkannya, mencatat perbuatan yang sesuai, dan mencatat teman (minimal dua orang) yang akan diajak berbuat baik.</li>
<li><strong>Salam Pramuka:</strong> menjelaskannya kepada teman sebarung lewat gerakan, informasi tertulis, dan informasi lisan.</li>
<li>Menabung teratur sedikitnya 12 minggu sejak menjadi Siaga Bantu, seluruh atau sebagian dari usaha sendiri, dan setia membayar iuran gugus depan dari usaha sendiri.</li>
<li>Membuat lambang Gerakan Pramuka dari bahan yang ada (misalnya tempurung dan kayu) dan menguraikan kiasannya; panduan juga memuat hasta karya dari bagian pohon kelapa seperti janur.</li>
<li>Memperagakan satu kegiatan seni budaya asal daerahnya.</li>
<li>Memiliki sedikitnya lima Tanda Kecakapan Khusus. Siaga diminta mengenal jenis TKK menurut warna bidangnya. Lihat <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a>.</li>
<li>Mengkritisi suatu masalah dengan baik, misalnya mencatat informasi dari media tentang kekerasan pada anak dan pekerja anak serta mengemukakan pendapatnya.</li>
<li>Menolong seseorang dan peduli lingkungan: mencatat penderitaan di sekitarnya, mengumpulkan barang atau makanan untuk disumbangkan, dan menyalurkannya.</li>
</ul>
<h2 id="sosial">Area sosial</h2>
<ul>
<li>Mengikuti latihan perindukan sebagai Siaga Bantu sedikitnya 12 kali.</li>
<li>Menceritakan sejarah lagu kebangsaan Indonesia Raya dan sejarah bendera kebangsaan, mengetahui sikap saat bendera dikibarkan atau diturunkan, serta memelihara bendera.</li>
<li>Menyebutkan sedikitnya tujuh hari besar nasional, empat hari besar dunia, dan sepuluh nama pahlawan nasional.</li>
<li>Menyebutkan akibat melanggar peraturan di keluarga, barung, perindukan, dan sekolah, serta akibat melanggar adat atau budaya.</li>
<li>Mengajak temannya berbuat baik dan berkata benar.</li>
<li>Menyebutkan negara-negara ASEAN dan menunjukkan benderanya.</li>
</ul>
<h2 id="intelektual">Area intelektual</h2>
<ul>
<li>Menyebutkan perbuatan baik sesuai sila-sila Pancasila.</li>
<li>Mengumpulkan keterangan untuk pertolongan pertama pada kecelakaan dan menyampaikannya kepada dokter, rumah sakit, polisi, dan keluarga korban.</li>
<li>Menceritakan dasar perbedaan waktu di wilayah Indonesia.</li>
<li>Menunjukkan delapan arah mata angin dengan kompas.</li>
<li>Menulis surat kepada teman atau saudara dengan bahasa Indonesia.</li>
<li>Merawat peralatan elektronik, listrik, dan komunikasi di rumahnya.</li>
</ul>
<h2 id="fisik">Area fisik</h2>
<ul>
<li>Memelihara organ tubuh dan menyebutkan cara menjaganya.</li>
<li>Melakukan olahraga secara tim, yaitu bermain sepak bola dan kasti serta menyebutkan aturan mainnya.</li>
<li>Mencuci peralatan dapur, misalnya mencuci piring setelah makan, dan menyebutkan perlengkapan memasak.</li>
<li>Memelihara kebersihan halaman di rumah, sekolah, atau tempat ibadah.</li>
<li>Melakukan salah satu cabang atletik atau salah satu gaya renang.</li>
<li>Menyebutkan lima macam penyakit menular dan cara mencegah penularannya.</li>
<li>Memelihara sedikitnya dua macam tanaman berguna atau satu jenis hewan ternak selama sekitar empat bulan.</li>
<li>Membuat dua hasta karya dengan bahan berbeda.</li>
<li>Membuat sedikitnya dua macam ikatan dan menyebutkan fungsinya.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li>Butir tentang kekerasan pada anak dan pekerja anak sensitif. Bahas di dalam kelompok dengan bahasa sederhana, tanpa menggali pengalaman pribadi anak, dan arahkan anak yang bercerita tentang pengalaman buruk kepada orang dewasa tepercaya.</li>
<li>Butir olahraga renang perlu pengawasan dan penjaga keselamatan yang memadai. Pilih kolam yang aman dan pastikan ada orang dewasa yang bisa menolong.</li>
<li>Butir menyumbang bisa memakai kegiatan <a href="/bacaan/bakti-sosial-tepat-sasaran-menentukan-penerima">bakti sosial tepat sasaran</a> yang disesuaikan untuk anak usia Siaga.</li>
<li>Setelah Tata, anak dapat mengejar TKK dan Garuda: baca <a href="/bacaan/pramuka-siaga-garuda">Pramuka Siaga Garuda</a>, <a href="/bacaan/skk-berkemah-pramuka">SKK Berkemah</a>, dan <a href="/bacaan/skk-pembaca-pramuka">SKK Pembaca</a>. Tingkat sebelumnya ada di <a href="/bacaan/sku-siaga-bantu">SKU Siaga Bantu</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011, tabel Siaga Tata.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "sku-siaga", name: "SKU Siaga" }, { id: "siaga-tata", name: "Siaga Tata" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "tanda-kecakapan", name: "tanda kecakapan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-ujian-sku-pelantikan-siaga",
      slug: "ujian-sku-dan-pelantikan-siaga-kenaikan-tingkat-dan-pindah-golongan",
      permalinkSlug: "ujian-sku-dan-pelantikan-siaga",
      title: "Ujian SKU dan Pelantikan Siaga: Kenaikan Tingkat sampai Pindah ke Penggalang",
      kind: "artikel",
      excerpt: "Cara menguji SKU Siaga, siapa pengujinya, di mana TKU dipasang, urutan upacara pelantikan dan kenaikan tingkat, serta aturan pindah ke Penggalang pada usia 11 tahun, menurut Panduan Kwarnas 2011.",
      thumbnailUrl: "/images/bacaan/pelantikan-siaga.jpg",
      thumbnailAlt: "Bendera Merah Putih di tiang dan lencana segi enam di atas bantal merah.",
      content: `<p>Setelah anak menyelesaikan butir-butir SKU, ada dua hal yang sering membingungkan orang tua dan pembina baru: bagaimana ujiannya dan bagaimana pelantikannya. Panduan Penyelesaian SKU Siaga (lampiran Keputusan Kwartir Nasional Nomor 199 Tahun 2011) menjelaskan keduanya pada bab V dan VI. Artikel ini merangkumnya. Dokumen berumur 2011; periksa ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/pelantikan-siaga.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Bendera Merah Putih di tiang dan lencana segi enam di atas bantal merah."><figcaption>Tanda kecakapan diberikan dalam upacara, setelah ujian.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Ujian SKU bersifat informal, per butir, dan per anak, oleh pembina atau pembantu pembina. Tanda Kecakapan Umum disematkan di lengan kiri dalam upacara pelantikan. Siaga yang berusia 11 tahun dan ingin melanjutkan wajib pindah ke Penggalang.</p></aside>
<h2 id="ujian">Cara menguji SKU</h2>
<ul>
<li>Ujian bertujuan menilai kecakapan Siaga agar benar-benar dapat dipertanggungjawabkan, sekaligus membantu pembina memastikan hasil pendidikan dan usaha anak.</li>
<li>Ujian dilakukan secara <strong>informal</strong> oleh pembina atau pembantu pembina yang langsung membina anak. Pembina boleh meminta orang lain di luar anggota Gerakan Pramuka, misalnya orang tua atau wali.</li>
<li>Materi diujikan <strong>butir demi butir</strong> sesuai kesiapan anak, secara <strong>individual</strong>, pada waktu yang disepakati bersama anak. Ujian individual dimaksudkan agar pembina memperhatikan batas kemampuan mental, fisik, intelektual, emosional, dan sosial anak.</li>
<li>Penguji berusaha agar ujian terasa sebagai proses pendidikan yang menyenangkan, dan memperhatikan usaha, ketekunan, dan kesungguhan anak.</li>
<li>Butir yang berkaitan dengan mental, moral, dan kepribadian, termasuk Dwisatya dan Dwidarma, diuji oleh pembina atau pembantu pembina. Butir agama, teknologi, dan keterampilan boleh dibantu orang lain yang kompeten.</li>
<li>Penguji membubuhkan paraf pada kolom SKU milik anak setelah butir dinyatakan lulus.</li>
</ul>
<h2 id="tku">Tanda Kecakapan Umum</h2>
<p>TKU adalah tanda penghargaan setelah SKU diselesaikan lewat ujian. Pada Siaga, TKU disematkan di lengan baju sebelah kiri, di bawah tanda barung, dalam upacara pelantikan kenaikan tingkat. Panduan menekankan TKU sebagai alat pendidikan: tanda yang sudah dipasang dapat dilepas bila ternyata tidak dapat dipertanggungjawabkan karena tidak didukung kemampuan pemiliknya.</p>
<h2 id="upacara">Macam upacara pelantikan</h2>
<ul>
<li>Upacara Penerimaan Anggota;</li>
<li>Upacara Kenaikan Tingkat;</li>
<li>Upacara Pindah Golongan;</li>
<li>Upacara Penyematan TKK;</li>
<li>Upacara Pemberian Penghargaan.</li>
</ul>
<p>Pelantikan dapat dilakukan pada upacara pembukaan atau penutupan latihan. Kenaikan tingkat terjadi dari calon Siaga ke Siaga Mula, dari Mula ke Bantu, dan dari Bantu ke Tata. Persiapannya meliputi persiapan mental, yaitu menyiapkan anak agar sukarela mengucapkan Dwisatya, dan persiapan fisik, yaitu bendera Merah Putih, standar bendera, tanda pelantikan, dan alat pendukung.</p>
<h3 id="penerimaan">Urutan penerimaan anggota (calon sudah menyelesaikan SKU Siaga Mula)</h3>
<ol>
<li>Calon diantar pemimpin barungnya menghadap pembina.</li>
<li>Siaga yang sudah dilantik (Mula, Bantu, dan Tata) maju satu langkah.</li>
<li>Yanda atau Bunda menanyakan SKU yang telah diselesaikan calon.</li>
<li>Calon mengucapkan Dwisatya dituntun Yanda atau Bunda, dengan tangan di dada kiri.</li>
<li>Pembina menyematkan TKU Siaga Mula sambil memberi nasihat seperlunya.</li>
<li>Sulung memberi ucapan selamat, diikuti anggota perindukan, lalu pembina memimpin doa.</li>
<li>Pemimpin barung membawa anak yang baru dilantik bergabung ke barungnya.</li>
</ol>
<p>Pada kenaikan tingkat, prosesnya pada dasarnya sama; bedanya, tanda lama dilepas dulu oleh Yanda atau Bunda sebelum tanda baru disematkan, dan anak mengulang janji Dwisatya.</p>
<h2 id="pindah-golongan">Pindah ke Penggalang</h2>
<p>Menurut panduan, Pramuka Siaga yang telah berusia 11 tahun dan ingin melanjutkan kegiatan sebagai Penggalang diwajibkan pindah golongan. Prosesnya dua bagian, di perindukan Siaga dan di pasukan Penggalang: anak berpamitan dengan saudara di perindukan, pembina menjelaskan bahwa kepindahan semata-mata karena usia, Yanda atau Bunda memberi pesan dan mengantar anak ke pasukan Penggalang. Di pasukan, upacara pembukaan latihan memuat penyerahan dari Yanda atau Bunda ke pembina Penggalang, penerimaan oleh pembina Penggalang, perkenalan kepada anggota pasukan, penyerahan ke regu, dan ucapan selamat.</p>
<h2 id="saran">Saran redaksi untuk orang tua dan pembina</h2>
<p>Bagian ini pendapat redaksi, bukan isi panduan.</p>
<ul>
<li>Orang tua yang menjadi penguji perlu tahu tujuan butirnya. Minta pembina menjelaskan butir yang akan diuji dan apa yang dianggap lulus.</li>
<li>Jangan menjadikan ujian ajang membandingkan anak. Panduan sendiri menekankan penilaian per anak dan usaha anak.</li>
<li>Dokumentasikan upacara dengan izin orang tua dan perhatikan <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto</a>.</li>
<li>Butir tiap tingkat: <a href="/bacaan/sku-siaga-mula-bantu-tata">Mula</a>, <a href="/bacaan/sku-siaga-bantu">Bantu</a>, dan <a href="/bacaan/sku-siaga-tata">Tata</a>. Tentang struktur satuan, lihat <a href="/bacaan/barung-perindukan-siaga">Barung dan Perindukan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-119-2011-Panduan%20Penyelesaian-SKU-Siaga.pdf">Panduan Penyelesaian Syarat Kecakapan Umum Pramuka Golongan Siaga</a>, Lampiran I Keputusan Kwartir Nasional Gerakan Pramuka Nomor 199 Tahun 2011, Bab V (Proses Penyelesaian SKU) dan Bab VI (Pelantikan).</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "ujian-sku", name: "ujian SKU" }, { id: "pelantikan", name: "pelantikan" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kenaikan-tingkat", name: "kenaikan tingkat" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-juknis-kecakapan-khusus",
      slug: "juknis-kecakapan-khusus-bidang-tingkat-warna-dan-ujian-tkk",
      permalinkSlug: "juknis-kecakapan-khusus-tkk",
      title: "Petunjuk Penyelenggaraan Kecakapan Khusus: Bidang, Tingkat, Warna, dan Ujian TKK",
      kind: "artikel",
      excerpt: "Aturan dasar SKK dan TKK menurut SK Kwarnas 134/1976: lima bidang dan warnanya, tingkat Purwa, Madya, Utama, bentuk tanda, penguji dua orang, dan cara menguji.",
      thumbnailUrl: "/images/bacaan/juknis-kecakapan-khusus.jpg",
      thumbnailAlt: "Lima bentuk dan warna tanda kecakapan khusus dalam satu baris.",
      content: `<p>Sebelum mengejar satu TKK, ada baiknya memahami aturan mainnya. Keputusan Kwartir Nasional Nomor 134/KN/76 Tahun 1976 (31 Desember 1976) mengatur Petunjuk Penyelenggaraan Kecakapan Khusus, dan Keputusan Nomor 132 Tahun 1979 memuat daftar syarat dan gambar TKK-nya. Artikel ini merangkum aturan dasarnya dari terbitan resmi Kwarnas yang memuat kedua keputusan itu. Dokumen berumur 1976 dan 1979, jadi tanyakan ke kwartir setempat apakah ada ketentuan yang lebih baru, terutama soal pemasangan tanda.</p>
<figure><img src="/images/bacaan/juknis-kecakapan-khusus.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lima bentuk dan warna tanda kecakapan khusus dalam satu baris."><figcaption>Satu tanda, satu bidang, satu warna.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> TKK hanya mencakup satu bidang dan jenisnya tidak dibatasi. Siaga satu tingkat, golongan di atasnya tiga tingkat (Purwa, Madya, Utama). Ujian dilakukan perorangan oleh tim dua penguji, dan tidak boleh ada yang dinyatakan lulus tanpa ujian atau dipersulit sampai putus asa.</p></aside>
<h2 id="pengertian">SKU dan SKK</h2>
<p>Syarat Kecakapan Umum (SKU) mencakup berbagai bidang dan semua Pramuka pada waktunya harus mencapainya. Syarat Kecakapan Khusus (SKK) hanya satu bidang, disajikan dalam banyak macam agar Pramuka dapat memilih sesuai bakat, minat, kemampuan, dan kemungkinan setempat. Sistem ini dimaksudkan menjadi alat pendidikan, bukan perhiasan. Inisiatif harus datang dari anak, dan pembina mendorong serta memberi semangat.</p>
<h2 id="bidang-warna">Lima bidang dan warnanya</h2>
<div class="article-table" role="region" aria-labelledby="tabel-bidang" tabindex="0">
<table>
<caption id="tabel-bidang">Bidang TKK dan warna dasar tandanya.</caption>
<thead><tr><th scope="col">Bidang</th><th scope="col">Warna dasar</th></tr></thead>
<tbody>
<tr><th scope="row">Agama, mental, moral, spiritual, pembentukan pribadi dan watak</th><td>Kuning</td></tr>
<tr><th scope="row">Patriotisme dan seni budaya</th><td>Merah</td></tr>
<tr><th scope="row">Kesehatan dan ketangkasan</th><td>Putih</td></tr>
<tr><th scope="row">Keterampilan dan teknik pembangunan</th><td>Hijau</td></tr>
<tr><th scope="row">Sosial, perikemanusiaan, gotong royong, ketertiban masyarakat, perdamaian dunia, dan lingkungan hidup</th><td>Biru</td></tr>
</tbody>
</table>
</div>
<h2 id="tingkat">Tingkat dan bentuk tanda</h2>
<ul>
<li><strong>Siaga:</strong> satu tingkat saja, karena fungsinya merangsang minat. Bentuknya segitiga (panjang 3 cm, tinggi 2 cm, puncak di bawah) dan tidak berbingkai.</li>
<li><strong>Penggalang, Penegak, Pandega:</strong> tiga tingkat. <em>Purwa</em> (tahu dan berminat) berbentuk lingkaran, <em>Madya</em> (memperlihatkan perhatian dan kecakapan) berbentuk bujur sangkar, dan <em>Utama</em> (menunjukkan kemahiran dan hasil dari kecakapannya) berbentuk segi lima. Bingkai Penggalang merah, bingkai Penegak dan Pandega kuning.</li>
<li>Untuk Penegak dan Pandega, tiap tingkat juga mensyaratkan menolong sedikitnya seorang Pramuka sampai memenuhi syarat tingkat di bawahnya. Contohnya ada pada <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK Penghijauan</a>.</li>
</ul>
<h2 id="hak-kewajiban">Hak, kewajiban, dan pencabutan</h2>
<ul>
<li>Yang memenuhi SKK berhak memiliki TKK yang sah. Kewajibannya: menggunakan kemampuan itu saat diperlukan, membina kecakapannya, dan meningkatkannya ke SKK golongan berikutnya.</li>
<li>Pemegang TKK bidang sosial (misalnya PPPK, pemadam kebakaran, pengaman lalu lintas) harus siap berbakti kepada masyarakat dengan bantuan pengujinya.</li>
<li>Penegak yang ingin memakai SKK yang sama dengan yang pernah diterima sebagai Penggalang harus mengulang ujiannya.</li>
<li>Yang berhak memberi dan mencabut TKK adalah pembina yang langsung membina anak itu. Orang lain hanya boleh memberi saran. Pencabutan hanya dibenarkan bila anak sudah memiliki TKK sejenis yang lebih tinggi atau pindah golongan.</li>
<li>TKK tidak bernilai sebagai tanda jabatan, pekerjaan, atau keahlian.</li>
</ul>
<h2 id="pemakaian">Pemakaian pada seragam</h2>
<ul>
<li>TKK dikenakan di lengan baju kanan, paling banyak lima buah; selebihnya ditempatkan pada tetampan yang diselempangkan dan hanya dipakai pada upacara kepramukaan. Lebar tetampan 8 cm untuk Siaga dan 10 cm untuk golongan lain, berwarna cokelat tua dengan hiasan tepi hijau (Siaga), merah (Penggalang), atau kuning (Penegak dan Pandega).</li>
<li>Anak baru boleh mengenakan TKK setelah memenuhi SKK tertentu dan mencapai tingkat Siaga Bantu (Siaga), Penggalang Rakit, Penegak Bantara, atau dilantik sebagai Pandega.</li>
<li>Penggalang tidak mengenakan TKK Siaga, dan Penegak atau Pandega tidak mengenakan TKK Penggalang; Pandega boleh mengenakan TKK Penegak.</li>
</ul>
<p>Catatan: bagian pemakaian ini berasal dari 1976 dan mungkin berbeda dengan aturan seragam yang berlaku sekarang. Cek ke kwartir.</p>
<h2 id="ujian">Penguji dan cara menguji</h2>
<ul>
<li><strong>Tim penguji</strong> terdiri dari dua orang dari: pembina yang langsung membina anak, pembantu pembina, atau orang yang dianggap ahli di bidangnya, baik anggota maupun bukan anggota Gerakan Pramuka.</li>
<li>Penguji memperhatikan lingkungan setempat (adat, kebiasaan, keadaan, keperluan) dan keadaan pribadi anak (kecerdasan, jasmani, usia, putri atau putra, sifat, bakat, minat, keuletan, usaha).</li>
<li>Ujian pada pokoknya perorangan. Pada mata ujian yang harus berkelompok, penilaian tetap per orang.</li>
<li>Mata ujian sesuai keinginan anak, pada waktu yang disepakati, dan sedapat mungkin berupa praktik.</li>
<li>Setelah lulus diberikan surat pernyataan lulus yang memberi hak memperoleh dan mengenakan TKK itu.</li>
<li>Tidak boleh seorang anak dinyatakan lulus tanpa ujian, dan tidak boleh penguji mempersulit ujian sampai anak bosan atau putus asa.</li>
<li>Penguji menjaga segi keamanan, keselamatan, dan batas kemampuan jasmani anak. SKK adalah syarat minimum yang boleh dikembangkan penguji agar tidak menghambat atau mematahkan semangat.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Pakai daftar bidang dan warna sebagai peta: ajak anak memilih satu bidang yang paling ia sukai, bukan mengejar tanda terbanyak.</li>
<li>Cari ahli setempat (guru, tukang, perawat, pelatih olahraga) sebagai penguji kedua. Itu sesuai aturan dan memperkaya pengalaman anak.</li>
<li>Bacaan terkait: <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a>, <a href="/bacaan/sistem-tanda-kecakapan-pramuka">Sistem Tanda Kecakapan</a>, serta contoh SKK: <a href="/bacaan/skk-pembaca-pramuka">Pembaca</a>, <a href="/bacaan/skk-berkemah-pramuka">Berkemah</a>, <a href="/bacaan/skk-penabung-pramuka">Penabung</a>, <a href="/bacaan/skk-juru-masak-pramuka">Juru Masak</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Petunjuk Penyelenggaraan Kecakapan Khusus (Keputusan Kwartir Nasional Gerakan Pramuka Nomor 134/KN/76 Tahun 1976) dan Syarat-syarat dan Gambar-gambar TKK (Nomor 132 Tahun 1979)</a>, terbitan Kwartir Nasional Gerakan Pramuka, Lampiran I Keputusan 134/KN/76, bab II sampai VII.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "tkk", name: "TKK" }, { id: "tanda-kecakapan", name: "tanda kecakapan" }, { id: "kecakapan-khusus", name: "kecakapan khusus" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penabung",
      slug: "skk-penabung-pramuka-syarat-siaga-sampai-utama",
      permalinkSlug: "skk-penabung-pramuka",
      title: "SKK Penabung: Syarat Menabung dari Siaga sampai Tingkat Utama",
      kind: "artikel",
      excerpt: "SKK Penabung menurut SK Kwarnas 132/1979: Siaga menabung teratur enam bulan, lalu Purwa, Madya, dan Utama tentang uang hasil usaha sendiri, tabungan bank, dan istilah perbankan.",
      thumbnailUrl: "/images/bacaan/skk-penabung.jpg",
      thumbnailAlt: "Tumpukan koin dan buku tabungan di atas meja.",
      content: `<p>Menabung adalah kebiasaan yang dibawa Pramuka sejak Siaga: butir menabung muncul di SKU Siaga, dan ada pula SKK khusus untuk itu. SKK Penabung termasuk bidang agama, mental, moral, spiritual, pembentukan pribadi, dan watak (tanda berwarna kuning). Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen ini berumur 1979, termasuk istilah produk tabungannya; tanyakan ke kwartir setempat dan bank atau koperasi sekolah soal produk yang berlaku sekarang.</p>
<figure><img src="/images/bacaan/skk-penabung.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tumpukan koin dan buku tabungan di atas meja."><figcaption>Menabung teratur, dari celengan sampai tabungan bank.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga memiliki buku tabungan, menabung teratur sedikitnya enam bulan, dan hafal lagu &ldquo;Mari Menabung&rdquo;. Tingkat lanjutan menambah uang hasil usaha sendiri, penjelasan tentang tabungan bank, sampai istilah perbankan.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Memiliki buku Tabanas, buku Tabungan Pramuka, atau buku Tabungan Pelajar.</li>
<li>Menabung uang secara teratur dalam buku itu sedikitnya enam bulan.</li>
<li>Hafal menyanyikan lagu &ldquo;Mari Menabung&rdquo; ciptaan Imam Soetiono.</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-penabung" tabindex="0">
<table>
<caption id="tabel-penabung">Ringkasan tiga tingkat SKK Penabung.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Telah memenuhi SKK Penabung Siaga. Seluruh atau sebagian uang yang ditabung berasal dari usaha sendiri. Dapat membantu mengurus administrasi buku Tabungan Pramuka di perindukan Siaga atau pasukan Penggalang.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Dapat menjelaskan kepada Pramuka lain cara menabung di bank lewat Tabanas, Tabungan Pramuka, atau Tabungan Pelajar, dan perbedaan menabung di celengan dengan menabung di bank.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Merencanakan, mempersiapkan, dan melaksanakan sandiwara kecil atau ceramah tentang menabung untuk Pramuka atau orang lain. Mengerti istilah perbankan seperti rekening giro, deposito, sertifikat BI, cek, dan traveller cheque.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih seorang Pramuka: Siaga pada Purwa, lalu Pramuka pada Madya dan Utama.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Buku tabungan anak sebaiknya atas nama dan dalam pengawasan orang tua atau wali. Jelaskan pada anak bahwa uang yang ditabung adalah miliknya, dan jangan meminta anak menyimpan uang kas gugus depan di tabungan pribadinya.</li>
<li>Untuk uang hasil usaha sendiri, pilih kegiatan aman dan sesuai usia, misalnya menjual hasta karya kepada keluarga atau di bazar sekolah dengan pendampingan, dan jangan menyuruh anak berjualan kepada orang tak dikenal.</li>
<li>Istilah perbankan di Utama bisa berubah. Pakai contoh produk dan istilah yang berlaku sekarang bersama petugas bank atau guru ekonomi sebagai penguji ahli.</li>
<li>Kaitannya dengan SKU: butir menabung ada di <a href="/bacaan/sku-siaga-bantu">SKU Siaga Bantu</a> dan <a href="/bacaan/sku-siaga-tata">SKU Siaga Tata</a>. Aturan dasar SKK ada di <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang I butir 5.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-penabung", name: "SKK Penabung" }, { id: "menabung", name: "menabung" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pengatur-ruangan",
      slug: "skk-pengatur-ruangan-rumah-dan-meja-makan-untuk-siaga",
      permalinkSlug: "skk-pengatur-ruangan-rumah-meja-makan",
      title: "SKK Pengatur Ruangan, Pengatur Rumah, dan Pengatur Meja Makan",
      kind: "artikel",
      excerpt: "Tiga SKK rumah tangga menurut SK Kwarnas 132/1979: Siaga mengatur ruangan dan menyiapkan meja makan, lalu Pengatur Rumah dan Pengatur Meja Makan untuk Penggalang sampai Pandega.",
      thumbnailUrl: "/images/bacaan/skk-pengatur-ruangan.jpg",
      thumbnailAlt: "Meja makan dengan dua piring dan pot tanaman di ruangan yang rapi.",
      content: `<p>Mengatur ruangan dan menyiapkan meja makan terdengar sederhana, tetapi melatih ketelitian, rasa seni, dan sopan santun. Ketiganya ada di bidang patriotisme dan seni budaya (tanda merah) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen ini berumur 1979, jadi sesuaikan contoh dengan kebiasaan keluarga sekarang dan tanyakan ke kwartir bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-pengatur-ruangan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja makan dengan dua piring dan pot tanaman di ruangan yang rapi."><figcaption>Meja yang rapi dan ruangan yang tertata.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga mengambil SKK Pengatur Ruangan dan SKK Pengatur Meja Makan. Golongan di atasnya mengambil Pengatur Rumah dan Pengatur Meja Makan dengan tiga tingkat.</p></aside>
<h2 id="ruangan">SKK Pengatur Ruangan (Siaga)</h2>
<ol>
<li>Mengatur dan menempatkan alat rumah tangga seperti meja, kursi, rak majalah, dan lemari di salah satu ruangan, misalnya ruang tamu, kamar tidur, atau ruang kerja.</li>
<li>Menyusun gambar, bunga, tanaman, tirai, dan sejenisnya sebagai hiasan ruangan.</li>
<li>Mengatur dan menyiapkan meja makan.</li>
</ol>
<h2 id="meja-makan">SKK Pengatur Meja Makan</h2>
<p><strong>Siaga:</strong></p>
<ol>
<li>Menyiapkan dan menghidangkan minuman teh atau kopi panas untuk keluarga atau tamu.</li>
<li>Menyiapkan meja makan sederhana untuk makan siang atau malam keluarga.</li>
<li>Tahu dan dapat makan dengan atau tanpa sendok garpu, dan tahu sedikitnya sopan santun makan.</li>
</ol>
<div class="article-table" role="region" aria-labelledby="tabel-meja" tabindex="0">
<table>
<caption id="tabel-meja">Tiga tingkat SKK Pengatur Meja Makan untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Menyiapkan jamuan teh panas dengan kue ala kadarnya. Menyiapkan meja makan pagi dan tahu memakai sendok, garpu, dan pisau. Melipat serbet dengan beberapa cara. Tahu sopan santun makan dan menyajikan makanan.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Menyiapkan minuman dingin. Menyiapkan meja jamuan makan siang atau malam sesuai tempat dan jumlah anggota keluarga. Tahu guna dan mengatur berbagai alat makan. Menyiapkan makan untuk orang sakit di meja atau nampan.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Menyiapkan minuman khas Indonesia (misalnya bajigur, sekoteng, ronde, jahe). Menyiapkan meja makan siang atau malam gaya Amerika, atau meja pesta prasmanan atau pesta kebun.</td></tr>
</tbody>
</table>
</div>
<h2 id="rumah">SKK Pengatur Rumah (Penggalang, Penegak, Pandega)</h2>
<ul>
<li><strong>Purwa:</strong> mengatur dan menghias ruangan secara sederhana tetapi berseni dengan memperhatikan komposisi, bentuk, dan warna; membuat sedikitnya dua hiasan dari bahan sekitar (bunga kebun, kertas, batu, buah, dahan); mengerti pengaturan lampu dan ventilasi.</li>
<li><strong>Madya:</strong> mengatur dan menghias ruangan untuk rapat, perayaan sekolah atau kampung, dan ruang istirahat; merangkai bunga, atau membuat sedikitnya tiga benda hias dari bambu, tempurung, sabut, kayu, dan sejenisnya.</li>
<li><strong>Utama:</strong> mengatur dan menghias ruang tamu dan panggung pada perhelatan keluarga; memelihara dan membersihkan perabot rumah tangga; mengatur ruang pameran sesuai peringatan seperti 17 Agustus atau hari raya.</li>
<li>Penegak dan Pandega juga melatih Pramuka lain sampai tingkat di bawahnya: Purwa melatih Siaga sampai TKK Pengatur Ruangan.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Butir menghidangkan teh atau kopi panas untuk Siaga perlu pendampingan orang dewasa: air panas dituang oleh orang dewasa atau anak hanya membawa gelas yang sudah aman. Lihat <a href="/bacaan/luka-bakar-p3k-pramuka">pertolongan pertama luka bakar</a>.</li>
<li>Ganti contoh yang tidak lazim (misalnya sarapan gaya Eropa) dengan kebiasaan makan keluarga setempat, selama tujuan melatih ketelitian dan sopan santun tetap sama.</li>
<li>Kegiatan ini cocok dilakukan di rumah bersama orang tua, lalu dilaporkan dengan foto meja atau ruangan, tanpa memperlihatkan wajah anak. Lihat <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto</a>.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang II butir 1 sampai 3.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-pengatur-ruangan", name: "SKK Pengatur Ruangan" }, { id: "meja-makan", name: "meja makan" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pppk",
      slug: "skk-pertolongan-pertama-pada-kecelakaan-pppk-syarat-siaga-sampai-utama",
      permalinkSlug: "skk-pppk-pertolongan-pertama-kecelakaan",
      title: "SKK Pertolongan Pertama pada Kecelakaan (PPPK): Syarat Siaga sampai Utama",
      kind: "artikel",
      excerpt: "Daftar syarat SKK PPPK menurut SK Kwarnas 132/1979, dari luka ringan untuk Siaga sampai regu penolong dan kasus berat untuk Utama, dengan catatan bahwa teknik P3K sudah berkembang.",
      thumbnailUrl: "/images/bacaan/skk-pppk.jpg",
      thumbnailAlt: "Pembalut segitiga bergambar palang dan kotak P3K berwarna merah.",
      content: `<p>SKK Pertolongan Pertama pada Kecelakaan (PPPK) mengajak Pramuka belajar menolong dengan tenang dan terstruktur. Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979, bidang sosial, perikemanusiaan, gotong royong, ketertiban masyarakat, perdamaian dunia, dan lingkungan hidup (tanda biru). Artikel ini hanya merangkum daftar syarat. Ini bukan panduan tindakan.</p>
<figure><img src="/images/bacaan/skk-pppk.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Pembalut segitiga bergambar palang dan kotak P3K berwarna merah."><figcaption>Siap menolong dimulai dari pengetahuan dan latihan yang benar.</figcaption></figure>
<aside class="article-note" aria-label="Peringatan"><p><strong>Dokumen ini berumur 1979.</strong> Beberapa istilah dan cara di dalamnya, misalnya pernapasan tiruan dan penggunaan ramuan, sudah berkembang. Pelajari teknik P3K terkini dari pelatihan resmi (misalnya Palang Merah Indonesia atau fasilitas kesehatan) dan jangan menjadikan artikel ini rujukan tindakan. Untuk luka bakar, lihat <a href="/bacaan/luka-bakar-p3k-pramuka">pertolongan pertama luka bakar</a>.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Mengetahui cara dan dapat menolong kecelakaan ringan: luka iris, luka garuk, luka bakar atau kena benda panas, dan benjut atau memar.</li>
<li>Menggunakan dengan benar dan rapi pembalut segitiga untuk luka di kepala, tangan, dan kaki, serta pembalut panjang untuk jari dan lengan atau paha.</li>
<li>Mengetahui cara menghentikan perdarahan hidung dan menolong sengatan serangga atau debu di mata.</li>
<li>Mengetahui penggunaan obat atau ramuan untuk luka.</li>
<li>Tahu nama dan alamat poliklinik atau puskesmas, dokter, atau rumah sakit terdekat.</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-pppk" tabindex="0">
<table>
<caption id="tabel-pppk">Ringkasan tiga tingkat SKK PPPK.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Cakupan syarat</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Menolong luka ringan, terkilir, hidung berdarah, gigitan atau sengatan binatang, dan debu di mata. Mencegah dan menolong orang yang lemas, pingsan, atau tersengat matahari. Membalut luka dengan berbagai pembalut. Mengenal letak urat nadi dan cara menghentikan perdarahan urat nadi. Membuat tandu darurat dan mengangkut penderita. Pernapasan tiruan. Mengetahui nama, alamat, dan nomor telepon puskesmas, rumah sakit, dan dokter setempat.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Menjadi anggota regu penolong (4 atau 5 orang) pada kecelakaan tiruan yang dibuat penguji, dengan memperhatikan ketepatan, kecepatan, dan kerja sama. Menyampaikan kejadian secara lisan, tertulis, atau lewat telepon kepada dokter, rumah sakit, polisi, atau keluarga. Mengangkut penderita melewati rintangan.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Menolong berbagai patah tulang, perdarahan dalam, dugaan keracunan dan gegar otak, serta orang tenggelam, tertimbun, tersengat listrik, dan syok. Pernah memimpin regu penolong pada kecelakaan sungguhan atau tiruan.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain. Dokumen juga mencatat bahwa pemegang ijazah PPPK (Penolong dan Pengangkut) dari PMI berhak mendapat TKK PPPK tingkat Madya, dan tingkat Utama bagi yang aktif bertugas menolong kecelakaan sungguhan sedikitnya 10 kali sebagai relawan PMI.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, fokuskan pada hal yang aman: tahu siapa dan ke mana meminta tolong, mengenal isi kotak P3K, dan membersihkan luka kecil bersama orang dewasa. Jangan menyuruh anak mencoba tindakan pada teman sungguhan.</li>
<li>Undang instruktur PMI atau tenaga kesehatan setempat sebagai penguji ahli (aturan dasar SKK membolehkannya) dan ikuti kurikulum terkini mereka.</li>
<li>Butir tentang ramuan dan obat sebaiknya diajarkan bersama tenaga kesehatan agar anak tidak memakai bahan yang justru berbahaya.</li>
<li>Hubungkan dengan <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a>, <a href="/bacaan/contoh-latihan-p3k-pramuka-penegak-untuk-sku">latihan P3K Penegak</a>, dan <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang V butir 12.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Bukan pelatihan P3K. Rujuk dokumen asli, kwartir setempat, dan pelatih yang kompeten.</em></p>`,
      category: categories[5],
      tags: [{ id: "skk", name: "SKK" }, { id: "pppk", name: "PPPK" }, { id: "p3k", name: "P3K" }, { id: "pertolongan-pertama", name: "pertolongan pertama" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-sepeda-lalu-lintas",
      slug: "skk-pengendara-sepeda-dan-pengaman-lalu-lintas-syarat-siaga-sampai-utama",
      permalinkSlug: "skk-pengendara-sepeda-pengaman-lalu-lintas",
      title: "SKK Pengendara Sepeda dan Pengaman Lalu Lintas: Syarat dan Catatan Keselamatan",
      kind: "artikel",
      excerpt: "Dua SKK jalan raya menurut SK Kwarnas 132/1979: merawat sepeda dan bersepeda jarak tertentu, serta memahami rambu dan menolong sesama di lalu lintas, dengan catatan keselamatan masa kini.",
      thumbnailUrl: "/images/bacaan/skk-pengendara-sepeda.jpg",
      thumbnailAlt: "Sepeda merah di jalan setapak di antara pohon pinus.",
      content: `<p>Bersepeda adalah kegiatan murah dan sehat, dan lalu lintas adalah tempat yang paling sering mempertemukan anak dengan bahaya. Dua SKK mengaturnya: SKK Pengendara Sepeda (bidang keterampilan dan teknik pembangunan, tanda hijau) dan SKK Pengaman Lalu Lintas (bidang sosial, tanda biru). Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979 dan beberapa butirnya perlu disesuaikan dengan kondisi jalan dan aturan keselamatan sekarang.</p>
<figure><img src="/images/bacaan/skk-pengendara-sepeda.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Sepeda merah di jalan setapak di antara pohon pinus."><figcaption>Merawat sepeda dan memahami aturan jalan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Utamakan keselamatan.</strong> Beberapa butir dalam dokumen lama, misalnya menyeberangkan orang dengan menghentikan kendaraan, membawa benda sambil bersepeda satu tangan, atau dua sepeda membawa tangga atau tandu, berisiko. Lakukan hanya di area latihan yang tertutup dari kendaraan, dengan helm, pendampingan orang dewasa, dan izin orang tua.</p></aside>
<h2 id="sepeda-siaga">SKK Pengendara Sepeda untuk Siaga</h2>
<ol>
<li>Memiliki dan memelihara sepeda dengan baik hingga dapat dipakai kapan saja selama sedikitnya tiga bulan.</li>
<li>Mengerti nama, guna, dan pentingnya bagian pokok sepeda.</li>
<li>Pernah bersepeda sedikitnya 12 km untuk putra dan 10 km untuk putri (menurut teks asli, jarak dibedakan menurut putra dan putri).</li>
<li>Mengerti peraturan dan tanda lalu lintas yang banyak dipakai di daerahnya.</li>
</ol>
<div class="article-table" role="region" aria-labelledby="tabel-sepeda" tabindex="0">
<table>
<caption id="tabel-sepeda">Ringkasan tiga tingkat SKK Pengendara Sepeda untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama (ringkas)</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Merawat sepeda enam bulan, memahami aturan dan tanda lalu lintas, bersepeda minimal 20 km (putra) atau 15 km (putri), naik dan turun dari sisi kanan atau kiri, memperbaiki kerusakan ringan seperti ban bocor.</td></tr>
<tr><th scope="row">Madya</th><td>Memahami semua tanda dan kode tangan lalu lintas, bersepeda minimal 30 km (putra) atau 25 km (putri), mengganti ban, memperbaiki pedal, bel, lampu, atau rantai.</td></tr>
<tr><th scope="row">Utama</th><td>Merawat sepeda satu tahun, bersepeda minimal 60 km (putra) atau 35 km (putri) dua kali, serta membongkar, memasang, dan melumasi bagian sepeda.</td></tr>
</tbody>
</table>
</div>
<h2 id="lalu-lintas">SKK Pengaman Lalu Lintas</h2>
<ul>
<li><strong>Siaga:</strong> membantu orang menyeberang dan menjelaskan kepada orang lain tentang rambu, tanda, isyarat lalu lintas, serta seragam petugas polisi lalu lintas.</li>
<li><strong>Purwa:</strong> menjelaskan peraturan lalu lintas bagi pengemudi kendaraan bermotor dan tak bermotor, asas disiplin dan kesopanan lalu lintas, dan kegunaan SIM.</li>
<li><strong>Madya:</strong> memberi pertolongan pertama pada kecelakaan lalu lintas, menyeberangkan kelompok anak, tahu kepada siapa melapor, dan membantu petugas saat macet.</li>
<li><strong>Utama:</strong> mengerti pokok lalu lintas dan angkutan jalan raya, pernah membantu polisi lalu lintas di tempat kecelakaan, mampu memakai walkie talkie, dan memiliki SIM.</li>
<li>Penegak dan Pandega juga melatih Pramuka lain pada tingkat di bawahnya.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Pakai helm yang sesuai ukuran, periksa rem, lampu, dan bel sebelum berangkat, dan bersepeda berkelompok dengan pendamping di jalur aman.</li>
<li>Untuk Siaga, latih tanda lalu lintas di lapangan dengan rambu buatan, lalu ajak anak mengamati rambu sungguhan di jalan lingkungan sambil digandeng orang dewasa.</li>
<li>Butir menyeberangkan sebaiknya diganti dengan latihan menyeberang yang aman: berhenti, menoleh, menunggu, dan menyeberang di tempat yang sesuai.</li>
<li>Untuk butir kecelakaan, ikuti <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga dan Kecelakaan</a> dan <a href="/bacaan/skk-pppk-pertolongan-pertama-kecelakaan">SKK PPPK</a>. Aturan dasar SKK ada di <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 29 dan bidang V butir 2.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli, kwartir setempat, dan aturan lalu lintas yang berlaku.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "bersepeda", name: "bersepeda" }, { id: "lalu-lintas", name: "lalu lintas" }, { id: "keselamatan", name: "keselamatan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-masak",
      slug: "skk-juru-masak-pramuka-syarat-siaga-sampai-tingkat-utama",
      permalinkSlug: "skk-juru-masak-pramuka",
      title: "SKK Juru Masak: Dari Hidangan Sederhana Siaga sampai Menu Perkemahan",
      kind: "artikel",
      excerpt: "SKK Juru Masak menurut SK Kwarnas 132/1979: Siaga membuat lauk sederhana dan air minum, lalu dapur, api terbuka, menu regu 3 hari, dan pengawetan makanan sampai tingkat Utama.",
      thumbnailUrl: "/images/bacaan/skk-juru-masak.jpg",
      thumbnailAlt: "Panci di atas api kecil dengan uap mengepul di tepi hutan.",
      content: `<p>Makan bersama adalah bagian penting perkemahan, dan SKK Juru Masak melatih Pramuka menyiapkannya dari dapur rumah sampai dapur perkemahan. SKK ini termasuk bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; periksa ke kwartir setempat dan sesuaikan dengan keamanan pangan sekarang.</p>
<figure><img src="/images/bacaan/skk-juru-masak.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Panci di atas api kecil dengan uap mengepul di tepi hutan."><figcaption>Memasak aman dan bergizi untuk satu regu.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Api, air panas, dan pisau butuh pengawasan.</strong> Semua latihan memasak dilakukan bersama pembina atau orang dewasa yang bertanggung jawab, dengan air bersih, area aman dari api, dan kotak P3K yang siap. Lihat <a href="/bacaan/luka-bakar-p3k-pramuka">pertolongan pertama luka bakar</a>.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Dapat memasak dan menyiapkan air minum.</li>
<li>Bersama seorang teman membuat makanan cuci mulut dari bahan yang mudah didapat di daerahnya, misalnya singkong, ubi, pisang, sagu, atau terigu.</li>
<li>Membuat satu jenis lauk sederhana yang digoreng, direbus, atau dibakar.</li>
<li>Mengetahui yang dimaksud hidangan &ldquo;4 sehat 5 sempurna&rdquo; (istilah dalam dokumen; banyak pedoman gizi sekarang memakai istilah gizi seimbang).</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega</h2>
<div class="article-table" role="region" aria-labelledby="tabel-masak" tabindex="0">
<table>
<caption id="tabel-masak">Ringkasan tiga tingkat SKK Juru Masak.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Membuat dapur dan tahu syaratnya. Membuat api terbuka dari kayu tanpa minyak. Menghidangkan masakan untuk 5 orang (nasi, satu lauk kering, satu pencuci mulut, teh atau kopi panas). Tahu cara menyimpan makanan menurut aturan kesehatan. Pernah membantu juru masak di perkemahan 24 jam.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Menyusun menu dan kebutuhan bahan untuk satu regu berkemah paling lama 3 x 24 jam. Mengawetkan satu jenis makanan. Menghidangkan masakan satu regu (nasi, lauk kering, lauk berkuah atau sayur, pencuci mulut, minuman).</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Menyusun menu perkemahan satu regu 6 x 24 jam lengkap dengan peralatan dan bahan. Mengetahui nilai gizi beberapa bahan makanan. Mengawetkan sedikitnya dua jenis makanan agar tahan satu minggu.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain: Siaga pada Purwa, lalu Pramuka pada Madya dan Utama.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, mulai dari hidangan tanpa api, seperti buah potong, atau kegiatan di dapur rumah dengan orang tua, sebelum memasak di luar.</li>
<li>Saat menyusun menu regu, catat alergi dan pantangan anggota, jumlah porsi, sumber air bersih, dan tempat penyimpanan bahan agar tidak basi.</li>
<li>Latih cuci tangan dan kebersihan alat sebelum dan sesudah memasak. Untuk gambaran syarat berkemah lain, lihat <a href="/bacaan/skk-berkemah-pramuka">SKK Berkemah</a>.</li>
<li>Pakai <a href="/bacaan/rundown-persami-pramuka">rundown Persami</a> untuk menyisipkan jam memasak, dan baca <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko</a> untuk dapur lapangan.</li>
<li>Aturan dasar SKK ada di <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 30.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-juru-masak", name: "SKK Juru Masak" }, { id: "memasak", name: "memasak" }, { id: "perkemahan", name: "perkemahan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-menyanyi",
      slug: "skk-pemimpin-menyanyi-dan-penyanyi-untuk-siaga",
      permalinkSlug: "skk-menyanyi-pramuka",
      title: "SKK Pemimpin Menyanyi dan Penyanyi: Syarat Siaga sampai Tingkat Utama",
      kind: "artikel",
      excerpt: "Dua SKK musik menurut SK Kwarnas 132/1979: Siaga menyanyikan lagu nasional, daerah, dan Pramuka serta memimpin barungnya, lalu membaca not angka dan not balok di tingkat lanjut.",
      thumbnailUrl: "/images/bacaan/skk-menyanyi.jpg",
      thumbnailAlt: "Garis paranada dengan not berwarna di atas latar hijau tua.",
      content: `<p>Bernyanyi bersama adalah napas kegiatan Pramuka, dari upacara sampai api unggun. Dua SKK mengaturnya: SKK Pemimpin Menyanyi (dirigen) dan SKK Penyanyi, keduanya di bidang patriotisme dan seni budaya (tanda merah) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Daftar lagu di dokumen berumur 1979, jadi tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-menyanyi.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Garis paranada dengan not berwarna di atas latar hijau tua."><figcaption>Lagu kebangsaan, lagu daerah, dan lagu Pramuka.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga menyanyikan beberapa lagu dengan nada dan irama tepat, dan Pemimpin Menyanyi memimpin barungnya. Penggalang sampai Pandega naik ke not angka, suara dua, dan di Utama not balok dan paduan suara.</p></aside>
<h2 id="pemimpin">SKK Pemimpin Menyanyi</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menyanyikan dua lagu nasional atau daerah dan dua lagu Pramuka, baik kata maupun notasinya, dengan nada dan irama tepat.</li>
<li>Memimpin barungnya menyanyikan Indonesia Raya (bait I), sebuah lagu nasional atau daerah, dan sebuah lagu Pramuka.</li>
</ol>
<div class="article-table" role="region" aria-labelledby="tabel-dirigen" tabindex="0">
<table>
<caption id="tabel-dirigen">Tiga tingkat SKK Pemimpin Menyanyi untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Membaca not angka dan tahu tanda serta istilahnya. Menyanyikan dua lagu nasional atau daerah dan dua lagu Pramuka. Memimpin regu menyanyikan Indonesia Raya, dua lagu nasional atau daerah, dan dua lagu Pramuka. Memberi aba atau tanda birama dengan tangan untuk lagu sederhana.</td></tr>
<tr><th scope="row">Madya</th><td>Memimpin pasukan atau ambalan menyanyikan lagu dengan suara pertama dan kedua. Memberi tanda birama, keras-lemah, dan tempo dengan tangan. Mencari nada dasar dengan garpu tala atau peluit nada.</td></tr>
<tr><th scope="row">Utama</th><td>Memimpin paduan suara sedikitnya 40 penyanyi empat jenis suara (sopran, alto, tenor, bas). Mencari nada dengan berbagai alat musik dan menguasai tangga nada. Membaca not balok.</td></tr>
</tbody>
</table>
</div>
<h2 id="penyanyi">SKK Penyanyi</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menyanyikan lagu kebangsaan Indonesia Raya (bait I) dan salah satu dari &ldquo;Ibu Kita Kartini&rdquo;, &ldquo;Bagimu Negeri&rdquo;, atau &ldquo;Satu Nusa Satu Bangsa&rdquo;.</li>
<li>Menyanyikan 5 lagu Pramuka dan 3 lagu daerahnya sendiri.</li>
<li>Menyanyikan notasi lagu-lagu pada butir 2.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> membaca not angka; menyanyikan Indonesia Raya (3 bait), 3 lagu Indonesia, dan 3 lagu Pramuka; menyanyikan satu lagu dengan suara pertama dan kedua.</li>
<li><strong>Madya:</strong> membaca dan menulis not angka; menyanyikan 3 lagu Indonesia (lama atau populer, solo atau koor), 3 lagu Pramuka, dan 3 lagu daerah; memakai garpu tala atau peluit nada.</li>
<li><strong>Utama:</strong> menyanyikan lagu mayor dan minor, 3 lagu Pramuka (satu lagu asing), dan 3 lagu daerah; membaca not balok; membuat aransemen suara kedua sebuah lagu Indonesia.</li>
<li>Penegak dan Pandega ditambah syarat melatih Pramuka lain, dan mengenal komponis (Indonesia pada Madya, internasional pada Utama).</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Jadwalkan 10 menit menyanyi di tiap latihan barung. Pemimpin menyanyi dipilih bergilir, sehingga anak yang pemalu pun dapat mencoba.</li>
<li>Siapkan buku lagu barung (kata dan notasi) agar syarat Siaga mudah dicek. Catat daftar lagu daerah dari tiap anak, lalu belajar bersama.</li>
<li>Jaga suara anak: hindari bernyanyi keras berlebihan atau di tengah debu dan asap, dan sediakan air minum.</li>
<li>Aturan dasar SKK ada di <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>. Ide permainan nada dan sandi: <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">latihan semaphore dan sandi</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang II butir 4 dan 5.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[0],
      tags: [{ id: "skk", name: "SKK" }, { id: "menyanyi", name: "menyanyi" }, { id: "lagu-pramuka", name: "lagu Pramuka" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pelukis-mengarang",
      slug: "skk-pelukis-dan-mengarang-untuk-siaga",
      permalinkSlug: "skk-pelukis-mengarang-pramuka",
      title: "SKK Pelukis dan Mengarang: Syarat untuk Siaga sampai Tingkat Utama",
      kind: "artikel",
      excerpt: "SKK Pelukis dan Mengarang menurut SK Kwarnas 132/1979: Siaga melukis dua karya, mengenal pelukis dan pengarang Indonesia, menyusun sajak, serta menceritakan legenda daerah.",
      thumbnailUrl: "/images/bacaan/skk-lukis-karang.jpg",
      thumbnailAlt: "Kanvas pemandangan di atas kuda-kuda lukis dan buku terbuka.",
      content: `<p>Melukis dan mengarang memberi ruang bagi anak untuk mengungkapkan diri. Kedua SKK ini ada di bidang patriotisme dan seni budaya (tanda merah) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir bila ada pembaruan. SKK Juru Gambar di bidang yang sama tidak diadakan untuk Siaga.</p>
<figure><img src="/images/bacaan/skk-lukis-karang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kanvas pemandangan di atas kuda-kuda lukis dan buku terbuka."><figcaption>Melukis dan mengarang.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga melukis dua karya bebas dan mengenal karya seniman Indonesia; Siaga juga menyusun sajak atau karangan singkat dan menceritakan legenda daerah. Tiap tingkat naik dengan karya yang lebih banyak dan dipamerkan atau dibacakan.</p></aside>
<h2 id="pelukis">SKK Pelukis</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Mengenal gambar seorang tokoh nasional atau tokoh pelukis Indonesia, atau karya seorang pelukis Indonesia yang terkenal.</li>
<li>Membedakan lukisan karya orang lain yang dibuat dengan pensil, kapur, cat air, cat minyak, atau bahan lain.</li>
<li>Melukis dua lukisan yang dipilih bebas dari tiga macam: pemandangan, benda mati, serta tanaman, manusia, atau hewan, dengan mengkhayal, menyalin, atau membuat sketsa.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengenal sedikitnya seorang pelukis Indonesia terkenal; melukis dua karya; memakai sedikitnya satu macam bahan atau alat melukis.</li>
<li><strong>Madya:</strong> mengenal sedikitnya seorang pelukis terkenal dunia; melukis di kertas sekitar 20 x 30 cm dengan sedikitnya dua bahan; menjelaskan perbedaan gambar datar, tiga dimensi, dan aliran seperti naturalis dan abstrak.</li>
<li><strong>Utama:</strong> membuat lukisan ornamen atau abstrak, lukisan untuk kartu ucapan atau ilustrasi, teknik khusus seperti sisir dan sikat atau kertas marmer, dan menyelenggarakan pameran sedikitnya dua kali.</li>
</ul>
<h2 id="mengarang">SKK Mengarang</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menyebut nama dan karya sedikitnya seorang pengarang Indonesia yang terkenal.</li>
<li>Menyusun sebuah sajak atau karangan singkat.</li>
<li>Mengetahui dua cerita daerah (legenda) dan menceritakannya.</li>
<li>Menceritakan kembali cerita anak yang telah dibaca, didengar, atau dilihat dengan kalimat sendiri.</li>
</ol>
<div class="article-table" role="region" aria-labelledby="tabel-mengarang" tabindex="0">
<table>
<caption id="tabel-mengarang">Tiga tingkat SKK Mengarang untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Mengenal pengarang dari dua dari tiga kelompok (Pujangga Baru, Angkatan 45, Angkatan Mutakhir). Menyusun karangan prosa 200 sampai 300 patah kata. Menyusun pantun atau soneta.</td></tr>
<tr><th scope="row">Madya</th><td>Menyusun cerita pendek atau laporan. Mengenal ciri dan membuat prosa liris, pantun, atau syair atau sajak.</td></tr>
<tr><th scope="row">Utama</th><td>Menyusun sajak dan dua karangan dari jenis novel, cerita pendek, esai, kritik, laporan kerja, atau pengetahuan populer. Menyusun sinopsis sandiwara sederhana.</td></tr>
</tbody>
</table>
</div>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Buat pameran mini di ruang latihan: tiap anak memajang dua karya dan menjelaskan satu kalimat. Anak lain memberi satu pujian spesifik, bukan peringkat.</li>
<li>Untuk legenda daerah, minta anak mewawancarai kakek atau nenek lalu menceritakannya dengan kata sendiri. Ini juga melestarikan cerita lokal.</li>
<li>Pakai bahan aman: cat air atau pensil warna non-toksik untuk Siaga, dan alas untuk meja. Hindari cat minyak dan pelarut tanpa pengawasan.</li>
<li>Bila karya anak akan dipajang daring, ikuti <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto</a> dan izin orang tua.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>. Kegiatan menulis lain: <a href="/bacaan/skk-pembaca-pramuka">SKK Pembaca</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang II butir 6 dan 8.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[0],
      tags: [{ id: "skk", name: "SKK" }, { id: "melukis", name: "melukis" }, { id: "mengarang", name: "mengarang" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-gerak-jalan-pengamat",
      slug: "skk-gerak-jalan-dan-pengamat-untuk-siaga",
      permalinkSlug: "skk-gerak-jalan-pengamat-pramuka",
      title: "SKK Gerak Jalan dan Pengamat: Syarat Siaga dan Catatan Keselamatan",
      kind: "artikel",
      excerpt: "SKK Gerak Jalan dan Pengamat menurut SK Kwarnas 132/1979: Siaga berjalan, merawat lepuh kaki, mengingat benda, dan mengikuti jejak 1 km, dengan catatan keselamatan untuk anak.",
      thumbnailUrl: "/images/bacaan/skk-gerak-jalan.jpg",
      thumbnailAlt: "Jejak kaki di jalan setapak yang menuju papan petunjuk di hutan pinus.",
      content: `<p>Dua SKK bidang kesehatan dan ketangkasan (tanda putih) ini melatih tubuh dan indra: berjalan dengan benar dan mengamati dengan teliti. Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979, dokumen berumur 1979. Tanyakan ke kwartir setempat bila ada pembaruan, dan selalu sesuaikan dengan kondisi anak.</p>
<figure><img src="/images/bacaan/skk-gerak-jalan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Jejak kaki di jalan setapak yang menuju papan petunjuk di hutan pinus."><figcaption>Berjalan dan mengamati.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Jarak tidak boleh memaksa.</strong> Teks asli menyebut gerak jalan Siaga 5 km untuk putra dan 3 km untuk putri, sedikitnya dua kali. Untuk anak usia Siaga, mulai dari jarak yang nyaman, jalan bersama pendamping, bawa air, dan hentikan bila anak lelah, pusing, atau kepanasan.</p></aside>
<h2 id="gerak-jalan">SKK Gerak Jalan</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Mengerti cara dan telah melakukan dengan baik sikap berdiri dan berjalan (cepat dan lambat).</li>
<li>Mengerti cara mencegah dan merawat lepuh kaki.</li>
<li>Pernah mengikuti gerak jalan dalam satuan barung atau perindukannya sejauh 5 km untuk putra dan 3 km untuk putri, sedikitnya dua kali.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> sikap berjalan dan start lomba, mencegah lepuh dan cara beristirahat, gerak jalan 10 km (putra) atau 8 km (putri) dua kali.</li>
<li><strong>Madya:</strong> mengatur napas dan langkah serta aturan lomba, gerak jalan 15 km (putra) atau 12 km (putri), mencegah dan merawat peserta yang lemas, kejang, dan tersengat matahari.</li>
<li><strong>Utama:</strong> berjalan kaki sedikitnya 2 km setiap hari, &ldquo;langkah Pramuka&rdquo; 2 km dalam 14,5 sampai 15,5 menit tanpa terengah-engah, gerak jalan 25 km (putra) atau 15 km (putri) dua kali.</li>
</ul>
<h2 id="pengamat">SKK Pengamat</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Memakai pancaindra untuk mengenal dan mengingat sedikitnya 7 dari 10 macam benda yang dilihat selama 1 menit, diraba, atau suara yang didengar.</li>
<li>Mengikuti jejak sejauh 1 km dengan tanda jejak sederhana (secara Siaga).</li>
<li>Mengetahui dan mencatat cara dan kebiasaan hidup satu jenis binatang di sekitarnya, atau</li>
<li>mengetahui nama dan mengenal tumbuhan, buah, dan sayuran yang biasa dipakai manusia dan tumbuh di daerahnya.</li>
</ol>
<div class="article-table" role="region" aria-labelledby="tabel-pengamat" tabindex="0">
<table>
<caption id="tabel-pengamat">Tiga tingkat SKK Pengamat untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Mengingat 10 dari 15 benda dalam 1 menit; mengenal 7 dari 10 benda dengan raba, cium, kecap, dan dengar; mengikuti jejak 3 km; mencatat kebiasaan hewan, atau mengenal 10 tanaman, atau jamur yang dapat dimakan dan beracun.</td></tr>
<tr><th scope="row">Madya</th><td>Mengingat 12 dari 18 benda; mengenal 9 dari 12 benda lewat indra; mengikuti jejak 5 km dengan tanda dan surat penunjuk jalan; membuat laporan tertulis suatu kejadian.</td></tr>
<tr><th scope="row">Utama</th><td>Mengingat 15 dari 20 benda; mengikuti jejak 5 km dengan peta dan kompas; mengamati ruang lalu melaporkan dugaan peristiwa bersama dua teman.</td></tr>
</tbody>
</table>
</div>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Jalan sehat: pilih jalur datar dan teduh, pakai sepatu yang sudah dipakai sebelumnya, topi, dan bekal air, hindari jam terik, dan siapkan pendamping di depan dan belakang barisan. Cara merawat lepuh dan lecet sebaiknya ditunjukkan petugas kesehatan atau pembina terlatih.</li>
<li>Permainan Kim (mengingat benda di nampan) cocok untuk butir pertama Pengamat, dengan benda aman. Jangan meminta anak mengecap atau mencium benda tak dikenal; fokus pada benda yang aman.</li>
<li>Butir mengenal tumbuhan dan jamur beracun sebaiknya hanya dengan gambar atau bersama ahli, jangan mencicip.</li>
<li>Lanjutkan ke <a href="/bacaan/skk-penjelajah-pencari-jejak">SKK Penjelajah dan Pencari Jejak</a> serta <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang III butir 1 dan 2.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "gerak-jalan", name: "gerak jalan" }, { id: "pengamat", name: "pengamat" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-kebun-pengumpul",
      slug: "skk-juru-kebun-dan-pengumpul-untuk-siaga",
      permalinkSlug: "skk-juru-kebun-pengumpul-siaga",
      title: "SKK Juru Kebun dan Pengumpul: Syarat Siaga dan Tingkat Lanjutan",
      kind: "artikel",
      excerpt: "SKK Juru Kebun dan Pengumpul menurut SK Kwarnas 132/1979: Siaga menanam tiga jenis tanaman dan menyusun koleksi benda selama tiga bulan, dengan catatan keselamatan dan lingkungan.",
      thumbnailUrl: "/images/bacaan/skk-juru-kebun.jpg",
      thumbnailAlt: "Tiga pot tanaman dengan ukuran berbeda dan penyiram tanaman.",
      content: `<p>Menanam dan mengoleksi sama-sama menuntut kesabaran. Keduanya SKK bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979, jadi sesuaikan dengan kondisi sekarang dan tanyakan ke kwartir setempat.</p>
<figure><img src="/images/bacaan/skk-juru-kebun.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga pot tanaman dengan ukuran berbeda dan penyiram tanaman."><figcaption>Menanam dan merawat sampai tumbuh.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga menanam dan memelihara tiga jenis tanaman sedikitnya tiga bulan, dan membuat koleksi satu jenis benda selama tiga bulan. Untuk Penggalang ke atas, Pengumpul dipisah menurut jenis benda.</p></aside>
<h2 id="juru-kebun">SKK Juru Kebun</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Mengenal sedikitnya 2 jenis tanaman buah dan 2 jenis tanaman sayuran.</li>
<li>Dapat menggunakan pupuk kompos.</li>
<li>Menanam dan memelihara sedikitnya satu tanaman hias, satu tanaman buah, dan satu tanaman sayur sampai berbunga, berbuah, dipanen, atau sedikitnya tiga bulan.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengenal 5 tanaman hias, 5 tanaman buah, dan 5 sayuran; membuat dan memakai kompos; mengenal 3 hama atau penyakit dan cara pencegahannya; memelihara satu jenis tanaman sedikitnya tiga bulan.</li>
<li><strong>Madya:</strong> mengenal dan memakai berbagai obat hama dan pupuk; menyemai, mencangkok, dan mengokulasi; memangkas tanaman.</li>
<li><strong>Utama:</strong> memahami bibit unggul, cara memperoleh kredit pertanian, dan menyelenggarakan usaha perkebunan kecil dengan pembukuan seperlunya.</li>
</ul>
<h2 id="pengumpul">SKK Pengumpul</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Sedikitnya tiga bulan membuat kumpulan salah satu benda, misalnya perangko, kartu pos bergambar, etiket, kotak korek api, daun-daunan, atau biji-bijian.</li>
<li>Menyusun kumpulan dengan rapi, menuliskan nama benda dan keterangan singkat.</li>
<li>Memiliki pengetahuan sekadarnya tentang benda yang dikumpulkan.</li>
</ol>
<p>Untuk Penggalang, Penegak, dan Pandega disediakan TKK Pengumpul tersendiri menurut jenis benda, misalnya Pengumpul Perangko, Lencana, Mata Uang, Tanaman Kering, Tanaman Hidup, Benda, dan Hewan.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Mulai dari pot atau polybag di halaman rumah. Panduannya ada di <a href="/bacaan/kebun-regu-pramuka-pot-lahan-kecil">kebun regu: pot dan lahan kecil</a>. Catat tanggal tanam dan tinggi tanaman tiap minggu sebagai bukti tiga bulan.</li>
<li>Kompos dan pupuk: pakai sarung tangan, cuci tangan sesudahnya, dan jangan biarkan anak menghirup debu atau memakai pestisida kimia. Obat hama untuk tingkat Madya sebaiknya dengan pengawasan guru atau penyuluh.</li>
<li>Pilih tanaman yang aman: hindari tanaman beracun atau berduri bila ada anak kecil.</li>
<li>Untuk koleksi daun dan biji, ambil hanya yang sudah jatuh. Jangan mencabut atau mengoleksi tumbuhan dan hewan yang dilindungi, dan jangan memetik di kawasan konservasi.</li>
<li>Rapikan koleksi di album atau kotak dengan label, dan tinjau bersama di akhir bulan. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>; SKK terkait lingkungan: <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK Penghijauan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 4 dan 19 sampai 26.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[3],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-kebun", name: "juru kebun" }, { id: "pengumpul", name: "pengumpul" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pembantu-ibu-penerima-tamu",
      slug: "skk-pembantu-ibu-dan-penerima-tamu-untuk-siaga",
      permalinkSlug: "skk-pembantu-ibu-penerima-tamu-siaga",
      title: "SKK Pembantu Ibu dan Penerima Tamu: Membantu di Rumah dan Bersopan Santun",
      kind: "artikel",
      excerpt: "SKK Pembantu Ibu dan Penerima Tamu menurut SK Kwarnas 132/1979: Siaga membantu pekerjaan rumah ringan dan menerima tamu dengan sopan, dengan catatan keselamatan untuk anak.",
      thumbnailUrl: "/images/bacaan/skk-pembantu-ibu.jpg",
      thumbnailAlt: "Meja dengan tumpukan piring dan cangkir serta sapu di dalam ruangan.",
      content: `<p>Dua SKK bidang sosial (tanda biru) ini mengajak anak membantu keluarga dan belajar sopan santun menerima orang. Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Nama &ldquo;Pembantu Ibu&rdquo; tidak berarti hanya untuk anak perempuan: dokumen menyatakan SKK berlaku bagi putri dan putra kecuali dikatakan khusus, dan butir ini tidak dikhususkan. Dokumen berumur 1979, jadi tanyakan ke kwartir bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-pembantu-ibu.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja dengan tumpukan piring dan cangkir serta sapu di dalam ruangan."><figcaption>Membantu pekerjaan ringan di rumah.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Anak tidak boleh sendirian menjaga bayi atau tamu asing.</strong> Butir mengurus adik (menyuapi, mengganti pakaian, memandikan) harus dilatih dengan orang dewasa hadir. Untuk menerima tamu, tamu yang dikenal dan dewasa di rumah harus ada. Jangan membukakan pintu bagi orang asing.</p></aside>
<h2 id="pembantu-ibu">SKK Pembantu Ibu (Siaga)</h2>
<ol>
<li>Bersikap ramah dan bergaul dengan seluruh anggota keluarga.</li>
<li>Mengurus adik bila ibu tidak di rumah, misalnya menyuapi makan, mengganti pakaian, memandikan, menghibur atau bermain, dan menidurkannya.</li>
<li>Menolong pekerjaan ringan rumah tangga: mencuci piring atau alat lain, menolong di dapur, menyediakan minum untuk tamu atau adik, dan membersihkan kamar atau ruang.</li>
</ol>
<p>Penggalang, Penegak, dan Pandega mengambil TKK lain: Perawat Anak, Perawatan Keluarga, dan Penerima Tamu bertingkat.</p>
<h2 id="penerima-tamu">SKK Penerima Tamu</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Tahu cara yang sopan mengetuk pintu, menanyakan teman yang dicari, duduk bertamu, dan bercakap dengan teman sebaya atau orang tua.</li>
<li>Dapat menjawab pertanyaan tamu yang mencari ayah, ibu, atau saudara, mempersilakan duduk, dan membuatkan acara bagi tamu yang menunggu.</li>
<li>Dapat menerima kunjungan teman atau saudara, membuatkan acara yang menarik, dan mengajaknya bermain, berlatih, atau bercakap dengan baik dan sopan.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> menulis surat undangan, jawaban, dan terima kasih; menerima, memperkenalkan, dan mengantar tamu; mengatur tempat dan hidangan, serta jamuan minum teh.</li>
<li><strong>Madya:</strong> menyiapkan dan menerima tamu yang bermalam; bertindak sebagai tamu yang baik; tahu waktu berkunjung dan mengakhiri kunjungan; menyusun meja makan dan menu.</li>
<li><strong>Utama:</strong> mengatur acara keluarga seperti kelahiran bayi, ulang tahun, perkawinan, dan kematian sesuai adat setempat.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Buat daftar tugas rumah dengan orang tua: apa yang boleh dikerjakan anak sendiri (merapikan kamar, mencuci piring plastik), dan apa yang butuh pendamping (kompor, air panas, pisau, bayi).</li>
<li>Latih peran menerima tamu dengan bermain peran di pertemuan barung: mengetuk pintu, menyapa, mempersilakan, memanggil orang tua.</li>
<li>Sampaikan pada anak aturan keselamatan: bila ada orang asing di pintu, panggil orang dewasa.</li>
<li>Untuk hidangan dan meja, lihat <a href="/bacaan/skk-pengatur-ruangan-rumah-meja-makan">SKK Pengatur Ruangan, Rumah, dan Meja Makan</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang V butir 6 sampai 9.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "pembantu-ibu", name: "pembantu ibu" }, { id: "penerima-tamu", name: "penerima tamu" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penunjuk-jalan-pengaman-kampung",
      slug: "skk-penunjuk-jalan-dan-pengaman-kampung-untuk-siaga",
      permalinkSlug: "skk-penunjuk-jalan-pengaman-kampung-siaga",
      title: "SKK Penunjuk Jalan dan Pengaman Kampung: Syarat Siaga dan Catatan Keselamatan",
      kind: "artikel",
      excerpt: "SKK Penunjuk Jalan dan Pengaman Kampung menurut SK Kwarnas 132/1979: Siaga mengenal tempat penting di sekitar rumah, menunjukkan jalan dengan sopan, dan membunyikan kentongan.",
      thumbnailUrl: "/images/bacaan/skk-penunjuk-jalan.jpg",
      thumbnailAlt: "Papan petunjuk arah bercabang tiga dan kentongan bambu di tepi hutan.",
      content: `<p>Anak yang tahu jalan di lingkungannya dan tahu ke mana meminta tolong lebih siap menghadapi keadaan darurat. Dua SKK bidang sosial (tanda biru) di Keputusan Kwartir Nasional Nomor 132 Tahun 1979, yaitu Penunjuk Jalan dan Pengaman Kampung atau Desa, melatih hal itu. Dokumen berumur 1979; sesuaikan dengan kondisi sekarang dan tanyakan ke kwartir setempat.</p>
<figure><img src="/images/bacaan/skk-penunjuk-jalan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan petunjuk arah bercabang tiga dan kentongan bambu di tepi hutan."><figcaption>Mengenal jalan dan tempat penting di lingkungan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Jangan menghadapi bahaya sendiri.</strong> Butir melaporkan kejahatan hanya berarti memberi tahu orang dewasa atau pos keamanan, dan bukan mengejar atau menghadapi pelaku. Jangan mengantar orang asing ke tempat sepi: tunjukkan jalan dari tempat ramai dan terang.</p></aside>
<h2 id="penunjuk-jalan">SKK Penunjuk Jalan</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Tahu dan dapat menjelaskan jalan ke desa atau kota lain yang berdekatan dengan tempat tinggalnya, dan tahu jaraknya.</li>
<li>Dapat berbicara dan menunjukkan jalan kepada orang lain dengan tertib, sopan, dan jelas.</li>
<li>Tahu letak rumah sakit, dokter, apotek, kantor polisi, RT atau RW, sekolah, bengkel, terminal, stasiun, kantor pos, dan tempat penting lain dekat tempat tinggalnya.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> menggambar sketsa kecamatan atau kabupaten; menjelaskan jalan ke RT atau RW, pos polisi, pemadam kebakaran, PPPK, rumah sakit, tempat ibadah, pasar, terminal, dan penginapan; mengantar orang ke tujuan sampai 5 km di daerah padat atau 10 km di daerah jarang.</li>
<li><strong>Madya:</strong> sketsa provinsi, jalan ke kantor pemerintah dan tempat bersejarah, catatan alamat dan nomor telepon penting, serta sejarah daerah.</li>
<li><strong>Utama:</strong> mengetahui gedung dan tempat rekreasi penting, membuat catatan keadaan daerah, dan mengantar sampai 30 km dari tempat tinggal.</li>
</ul>
<h2 id="pengaman-kampung">SKK Pengaman Kampung atau Desa</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Membunyikan tanda bahaya dari kentongan dan mengerti arti bunyi kentongan titir, pincang, dan uluk-uluk.</li>
<li>Menolong sedikitnya sekali dengan melaporkan kepada pos keamanan terdekat tentang pencurian atau tindakan jahat lain di kampung atau desanya.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> membuat kentongan dan menjelaskan pentingnya kepada masyarakat; membantu sedikitnya tiga kali ronda malam.</li>
<li><strong>Madya:</strong> melaporkan tindak pidana kepada yang berwajib; membantu petugas keamanan pada keramaian; mengamankan lokasi kejadian sebagai barang bukti.</li>
<li><strong>Utama:</strong> pernah berlatih bela diri, mengenal pokok penyelidikan dengan sidik jari, tahu tugas polisi, jaksa, dan hakim, serta membuat sketsa kejadian.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Pilih kegiatan: ajak Siaga berjalan keliling lingkungan bersama pembina sambil menandai di peta sederhana rumah sakit, puskesmas, kantor polisi, pemadam kebakaran, dan sekolah. Latih juga menghafal nomor darurat yang berlaku.</li>
<li>Butir mengantar orang sampai 5 km atau lebih (tingkat Purwa ke atas) sebaiknya dilakukan dengan pendamping dan tidak sendirian.</li>
<li>Butir ronda malam dan bela diri untuk Penggalang ke atas perlu izin orang tua dan pendampingan orang dewasa. Untuk bela diri, lihat <a href="/bacaan/skk-pencak-silat-pramuka">SKK Pencak Silat</a>.</li>
<li>Kentongan: setiap daerah punya aturan nada sendiri. Tanyakan arti sebenarnya kepada pengurus RT atau tokoh setempat dan jangan dibunyikan tanpa keperluan.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>; keselamatan di jalan: <a href="/bacaan/skk-pengendara-sepeda-pengaman-lalu-lintas">SKK Pengendara Sepeda dan Pengaman Lalu Lintas</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang V butir 3 dan 4.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "penunjuk-jalan", name: "penunjuk jalan" }, { id: "pengaman-kampung", name: "pengaman kampung" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-pengumpul-penggalang",
      slug: "skk-pengumpul-perangko-lencana-mata-uang-tanaman-dan-benda-untuk-penggalang",
      permalinkSlug: "skk-pengumpul-penggalang",
      title: "SKK Pengumpul untuk Penggalang: Perangko, Lencana, Mata Uang, Tanaman, dan Benda",
      kind: "artikel",
      excerpt: "Enam SKK Pengumpul menurut SK Kwarnas 132/1979: jumlah dan lama koleksi perangko, lencana, mata uang, tanaman kering, tanaman hidup, dan benda untuk tingkat Purwa, Madya, dan Utama.",
      thumbnailUrl: "/images/bacaan/skk-pengumpul.jpg",
      thumbnailAlt: "Album berisi perangko, tiga koin, dan selembar daun di atas meja.",
      content: `<p>Siaga memiliki satu SKK Pengumpul umum (lihat <a href="/bacaan/skk-juru-kebun-pengumpul-siaga">SKK Juru Kebun dan Pengumpul</a>). Mulai Penggalang, SKK Pengumpul dipisah menurut jenis benda dan bertingkat Purwa, Madya, dan Utama. Syaratnya ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979 (bidang keterampilan dan teknik pembangunan, tanda hijau). Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-pengumpul.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Album berisi perangko, tiga koin, dan selembar daun di atas meja."><figcaption>Koleksi yang dirawat, dicatat, dan dijelaskan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Syarat utamanya jumlah koleksi dan lama mengumpulkan (3 bulan, 6 bulan, 1 tahun), ditambah catatan dan penjelasan tentang isi koleksi. Pengumpul Hewan juga ada di dokumen, tetapi tidak dirangkum di sini.</p></aside>
<h2 id="tabel">Jumlah dan lama koleksi</h2>
<div class="article-table" role="region" aria-labelledby="tabel-pengumpul" tabindex="0">
<table>
<caption id="tabel-pengumpul">Syarat jumlah dan lama koleksi tiap tingkat, menurut SK 132/1979.</caption>
<thead><tr><th scope="col">SKK</th><th scope="col">Purwa</th><th scope="col">Madya</th><th scope="col">Utama</th></tr></thead>
<tbody>
<tr><th scope="row">Perangko</th><td>200 lembar atau lebih, 3 bulan</td><td>300 lembar atau lebih, 6 bulan</td><td>500 lembar atau lebih, 1 tahun</td></tr>
<tr><th scope="row">Lencana</th><td>15 buah atau lebih, 3 bulan</td><td>30 buah atau lebih, 6 bulan (sebagian dari daerah lain)</td><td>50 buah atau lebih, 1 tahun (sebagian dari luar negeri)</td></tr>
<tr><th scope="row">Mata uang</th><td>20 keping atau lembar, 3 bulan</td><td>40 keping atau lembar, 6 bulan</td><td>75 keping atau lembar, 1 tahun</td></tr>
<tr><th scope="row">Tanaman kering</th><td>25 buah atau lebih, 3 bulan</td><td>50 buah atau lebih, 6 bulan</td><td>100 buah atau lebih, 1 tahun</td></tr>
<tr><th scope="row">Tanaman hidup</th><td>10 batang dari 4 macam, 3 bulan</td><td>10 batang dari 7 macam, 6 bulan</td><td>20 tanaman dari berbagai jenis atau suku, 1 tahun</td></tr>
<tr><th scope="row">Benda</th><td>25 macam satu jenis benda, 3 bulan</td><td>35 macam, 6 bulan</td><td>50 macam, 1 tahun</td></tr>
</tbody>
</table>
</div>
<h2 id="syarat-lain">Syarat selain jumlah</h2>
<ul>
<li><strong>Perangko:</strong> menyusun rapi dan sistematis dengan keterangan (misalnya tanggal terbit dan masa berlaku); mengenal istilah filateli seperti sampul hari pertama dan perforasi; di Madya mengenali jenis, cap air, dan cara cetak; di Utama memakai kaca pembesar, pinset, dan katalog.</li>
<li><strong>Lencana:</strong> mengerti gambar, warna, dan kegunaan lencana; mengerti arti warna dalam lambang; di Utama membuat desain lencana untuk sebuah lembaga atau panitia.</li>
<li><strong>Mata uang:</strong> mengetahui tanggal terbit, masa berlaku, kode, dan membuat catatan ukuran, berat, warna; di Madya menggambar sketsa dua sisi uang; di Utama mengetahui sejarah uang dan istilah keuangan seperti inflasi.</li>
<li><strong>Tanaman kering:</strong> mencatat tempat dan tanggal ditemukan, lama pengeringan, nama, dan sifat; di Madya menjelaskan cara mengeringkan secara sederhana; di Utama memperagakan pengambilan, pengeringan, dan pemeliharaan, serta membuat alat pengering.</li>
<li><strong>Tanaman hidup:</strong> tahu kebutuhan air, sinar matahari, suhu, hama, dan pupuk; tahu cara mengembangbiakkan (tunas, setek, biji); di Utama mempelajari tanamannya lewat buku dan penyelidikan.</li>
<li><strong>Benda:</strong> menyusun rapi dengan catatan tanggal, nama, pemberi, dan asal; menjelaskan segala hal tentang koleksi.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Dokumen menyebut contoh benda seperti bungkus rokok. Redaksi menyarankan etiket makanan, kartu pos, foto, batu, atau motif batik sebagai gantinya untuk anak.</li>
<li>Uang koleksi bukan uang jajan: simpan di album, jangan dibawa ke kegiatan, dan catat nilainya bersama orang tua.</li>
<li>Ambil tanaman kering hanya dari bagian yang sudah gugur atau dari kebun sendiri. Jangan mengambil tumbuhan dilindungi atau dari kawasan konservasi.</li>
<li>Tanaman hidup perlu perawatan rutin; bagi tugas dengan keluarga dan pilih tanaman yang tidak beracun.</li>
<li>Buat pameran koleksi di barung atau pasukan agar penguji dan teman ikut melihat. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 19 sampai 25.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-pengumpul", name: "SKK Pengumpul" }, { id: "koleksi", name: "koleksi" }, { id: "pramuka-penggalang", name: "Pramuka Penggalang" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-kerajinan",
      slug: "skk-menjahit-juru-anyam-dan-penjilid-buku-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-menjahit-anyam-penjilid-buku",
      title: "SKK Menjahit, Juru Anyam, dan Penjilid Buku: Syarat Siaga dan Penggalang",
      kind: "artikel",
      excerpt: "Tiga SKK kerajinan tangan menurut SK Kwarnas 132/1979: Siaga membuat saputangan, anyaman sederhana, dan buku kecil, lalu tingkat Purwa sampai Utama untuk Penggalang.",
      thumbnailUrl: "/images/bacaan/skk-kerajinan.jpg",
      thumbnailAlt: "Kancing berbenang, anyaman, dan buku catatan kecil.",
      content: `<p>Menjahit, menganyam, dan menjilid buku melatih ketelitian dan kesabaran. Ketiganya SKK bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-kerajinan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kancing berbenang, anyaman, dan buku catatan kecil."><figcaption>Jahit, anyam, jilid.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Jarum, gunting, mesin jahit, dan cutter butuh pengawasan.</strong> Siaga memakai jarum tumpul atau jarum jahit dengan pengawasan dan menyimpan alat tajam di kotak tertutup. Mesin jahit dan alat potong dipakai bersama orang dewasa.</p></aside>
<h2 id="menjahit">SKK Menjahit</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Membuat saputangan atau taplak meja dengan tangan atau mesin jahit.</li>
<li>Memasang kancing dan membuat lubang kancing.</li>
<li>Membuat tanda barung dari kain dan menjahitnya di baju.</li>
<li>Salah satu: membuat pakaian boneka, atau mainan dari kain, atau pakaian dalam untuk diri sendiri, atau pakaian bayi.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> menisik kain robek atau berlubang dan menambal; menjahit pakaian anak atau bayi, atau pakaian dalam atau olahraga sendiri; mengenal bagian mesin jahit atau mengambil ukuran badan; membuat sum biasa dan sum pinggiran.</li>
<li><strong>Madya:</strong> menjahit kemeja atau bawahan seragam sendiri; memperbaiki kerusakan ringan mesin jahit atau membuat pola dasar; jahitan sarung dan setik balik.</li>
<li><strong>Utama:</strong> menjahit celana panjang sendiri; membuat hiasan kain seperti aplikasi atau lipatan hias; memotong dan menjahit pakaian untuk wanita, pria, atau anak.</li>
</ul>
<h2 id="anyam">SKK Juru Anyam</h2>
<p><strong>Siaga</strong> harus membuat sedikitnya tiga macam barang anyaman sederhana (misalnya selongsong ketupat, keranjang kecil, mainan anak) dari bahan seperti janur, jerami, kertas, rumput, atau pandan, serta tahu di mana bahan didapat dan cara menyiapkannya.</p>
<ul>
<li><strong>Purwa:</strong> menyiapkan bahan, membuat sedikitnya lima macam barang anyaman sederhana (selongsong ketupat, keranjang, tikar, kipas, dan sejenisnya), dan memperlihatkan hasilnya.</li>
<li><strong>Madya:</strong> membuat sedikitnya tujuh macam barang, sederhana maupun sulit (tikar tenun atau lampit, besek, tas), dari bahan alam atau plastik dan rafia, dengan hiasan yang layak jual.</li>
<li><strong>Utama:</strong> membuat anyaman halus seperti kap lampu atau tudung saji dari bambu, rotan, plastik, atau rami, dan menunjukkan karya yang dapat dijual.</li>
</ul>
<h2 id="jilid">SKK Penjilid Buku</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menyusun kertas menjadi bloknote atau menjahitnya menjadi buku kecil.</li>
<li>Menyusun kertas tebal dan tipis, membuat kulit luar, dan menjilidnya menjadi album foto sederhana.</li>
<li>Tahu nama dan mengenal berbagai jenis kertas.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengenal kertas dan bahan jilid (HVS, karton manila, linen, lem); membuat album foto, album perangko, atau notes; menyusun lembar menjadi bendel dengan kulit karton manila.</li>
<li><strong>Madya:</strong> menjilid beberapa buku tulis atau majalah dengan kulit karton dan kertas marmer, pita jahitan, dan sudut linen; menyimpan buku agar tidak rusak oleh cuaca atau binatang.</li>
<li><strong>Utama:</strong> menjilid buku tebal seperti kamus, membuat tulisan timbul di kulit buku, dan memperbaiki buku yang rusak jahitan atau jilidnya.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Pakai satu proyek untuk tiga SKK: tanda barung dijahit sendiri, tempat pensil dianyam dari kertas, dan buku catatan barung dijilid sendiri.</li>
<li>Bahan anyaman seperti janur dan pandan dipotong oleh orang dewasa. Rotan, bambu, dan lem panas hanya untuk tingkat lanjut dengan pengawasan.</li>
<li>Butir barang yang dijual (Madya dan Utama) sebaiknya berupa bazar sekolah atau kegiatan keluarga dengan pendampingan, dan jangan menyuruh anak berjualan kepada orang tak dikenal.</li>
<li>Hasil jilidan cocok dipakai untuk <a href="/bacaan/buku-saku-regu">buku saku regu</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 7, 12, dan 28.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "menjahit", name: "menjahit" }, { id: "menganyam", name: "menganyam" }, { id: "kerajinan", name: "kerajinan" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-peta-pengenal-cuaca",
      slug: "skk-juru-peta-dan-pengenal-cuaca-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-juru-peta-pengenal-cuaca",
      title: "SKK Juru Peta dan Pengenal Cuaca: Syarat Siaga dan Penggalang",
      kind: "artikel",
      excerpt: "SKK Juru Peta dan Pengenal Cuaca menurut SK Kwarnas 132/1979: Siaga memakai kompas dan mencatat cuaca, Penggalang membuat denah, sketsa peta, dan memperkirakan hujan.",
      thumbnailUrl: "/images/bacaan/skk-peta-cuaca.jpg",
      thumbnailAlt: "Peta bergambar jalur dan kompas di bawah langit berawan.",
      content: `<p>Membaca peta dan membaca langit adalah dua keterampilan luar ruang yang saling melengkapi. SKK Juru Peta dan SKK Pengenal Cuaca ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-peta-cuaca.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Peta bergambar jalur dan kompas di bawah langit berawan."><figcaption>Peta, kompas, dan catatan cuaca.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siaga memakai kompas untuk empat arah, menunjukkan tempat penting di sekitar rumah, dan mencatat cuaca harian. Penggalang membuat denah dan sketsa peta, memperkirakan hujan, dan mengenal awan.</p></aside>
<h2 id="peta">SKK Juru Peta</h2>
<p><strong>Siaga</strong> harus dapat:</p>
<ol>
<li>Memakai kompas atau alat lain untuk mencari empat arah (utara, selatan, barat, timur). Dokumen menyebutnya &ldquo;arah kiblat&rdquo;.</li>
<li>Menunjukkan beberapa tempat penting di sekitar tempat tinggal: pasar, bengkel sepeda, rumah dokter, rumah sakit atau puskesmas, dan rumah ketua RT, RW, atau lurah.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> membuat denah rumah atau bangunan lain satu tingkat beserta halaman dengan skala tertentu; mengerti tanda peta (gunung, sungai, kota, batas wilayah); membuat sketsa peta sekitar rumah radius sedikitnya 1 km dengan tempat penting.</li>
<li><strong>Madya:</strong> memakai kompas bidik; membuat peta lapangan berskala; membuat peta pita perjalanan 3 km; menaksir jarak dengan beberapa cara.</li>
<li><strong>Utama:</strong> membuat peta secara triangulasi; mengubah peta pita menjadi peta daerah berskala; memakai peta topografi menuju koordinat yang ditentukan penguji; membuat dan membaca peta pemandangan.</li>
</ul>
<h2 id="cuaca">SKK Pengenal Cuaca</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Memiliki catatan harian tentang suhu, hujan, angin, dan keadaan atau macam awan yang penting.</li>
<li>Mengenal dan dapat menunjukkan atau menggambar sedikitnya dua macam awan.</li>
<li>Dapat membaca barometer dan tahu tanda hari cerah dan tanda hari akan hujan.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> membuat catatan cuaca; tahu nama empat macam awan dan ketinggiannya; memperkirakan hujan; menjelaskan terjadinya hujan; mengunjungi stasiun cuaca; tahu arti titik embun, titik beku, dan suhu.</li>
<li><strong>Madya dan Utama:</strong> materi mengarah ke cuaca penerbangan, misalnya atmosfer, hubungan ketinggian dan suhu, 10 bentuk awan, kode laporan cuaca, dan pengaruh cuaca terhadap pesawat. Rinciannya ada di dokumen asli.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Mulai dari denah ruang latihan, lalu halaman sekolah, lalu sketsa sekitar rumah. Tandai puskesmas dan tempat meminta tolong di peta Siaga.</li>
<li>Catatan cuaca harian cocok dibuat di tabel satu halaman: tanggal, suhu, ada hujan atau tidak, jenis awan. Barometer dan termometer bisa diganti alat sederhana atau data BMKG (periksa sumber data resmi daerah Anda).</li>
<li>Pengamatan cuaca tidak boleh dilakukan di lapangan terbuka saat petir. Lihat <a href="/bacaan/bahaya-petir-saat-berkemah-prosedur">bahaya petir saat berkemah</a>.</li>
<li>Lanjutkan ke <a href="/bacaan/skk-penjelajah-pencari-jejak">SKK Penjelajah dan Pencari Jejak</a> dan <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 33 dan 41.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-peta", name: "juru peta" }, { id: "pengenal-cuaca", name: "pengenal cuaca" }, { id: "peta-dan-kompas", name: "peta dan kompas" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penerang-korespondensi-potret",
      slug: "skk-juru-penerang-korespondensi-dan-juru-potret-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-juru-penerang-korespondensi-juru-potret",
      title: "SKK Juru Penerang, Korespondensi, dan Juru Potret: Syarat dan Catatan Keamanan Daring",
      kind: "artikel",
      excerpt: "Tiga SKK komunikasi menurut SK Kwarnas 132/1979: Siaga bercerita tentang barungnya, menulis surat, dan memotret, dengan catatan keamanan daring untuk sahabat pena dan foto anak.",
      thumbnailUrl: "/images/bacaan/skk-penerang.jpg",
      thumbnailAlt: "Amplop, kamera, dan megafon di atas latar hijau tua.",
      content: `<p>Menyampaikan kabar, menulis surat, dan memotret adalah cara Pramuka membagikan kegiatannya. Tiga SKK ini ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979: Juru Penerang dan Korespondensi (bidang sosial, tanda biru) dan Juru Potret (bidang keterampilan, tanda hijau). Dokumen berumur 1979, ketika surat, telegram, dan film masih umum. Tanyakan ke kwartir setempat dan sesuaikan dengan keadaan sekarang.</p>
<figure><img src="/images/bacaan/skk-penerang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Amplop, kamera, dan megafon di atas latar hijau tua."><figcaption>Surat, foto, dan suara.</figcaption></figure>
<aside class="article-note" aria-label="Keamanan"><p><strong>Sahabat pena dan foto anak perlu dilindungi.</strong> Butir sahabat pena Siaga dijalankan lewat orang tua atau pembina, dengan lembaga resmi (kwartir), tanpa menyebar alamat rumah dan data pribadi. Lihat <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a> dan <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto</a>.</p></aside>
<h2 id="penerang">SKK Juru Penerang</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menceritakan kepada barung lain tentang keadaan barung atau perindukannya.</li>
<li>Membuat laporan singkat tentang jalannya latihan Siaga.</li>
<li>Dapat memakai pengeras suara (megafon atau mikrofon).</li>
<li>Mengetahui nama surat kabar atau majalah di daerah terdekat.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengetahui media massa; menyusun cerita tentang peristiwa menarik; membuat laporan kegiatan Pramuka; menerangkan keadaan pasukan atau rencana kegiatan.</li>
<li><strong>Madya:</strong> membuat berita pers; memakai alat penerangan masyarakat; menghadiri rapat dan membuat laporan tertulis.</li>
<li><strong>Utama:</strong> merencanakan jumpa pers; memperbaiki kerusakan ringan megafon; menghibur tamu 15 menit; mengikuti tim penerangan; mengetahui kantor berita.</li>
</ul>
<h2 id="korespondensi">SKK Korespondensi</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Memiliki sahabat pena sedikitnya tiga orang dari kwartir cabang berbeda di kwartir daerahnya.</li>
<li>Menyampaikan surat undangan, ucapan terima kasih atau belasungkawa, dan pemberitahuan atau izin tidak masuk sekolah atau latihan.</li>
<li>Tahu dan dapat mengirim surat lewat pos (biasa, kilat, kilat khusus, tercatat).</li>
<li>Membuat cerita tentang latihan Siaga yang pernah diikuti.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> sahabat pena dari kwartir daerah berbeda; mesin ketik atau pencatatan surat (agenda dan ekspedisi); surat undangan, ucapan, izin, pengumuman, dan telegram; mengirim poswesel dan telegram.</li>
<li><strong>Madya:</strong> mengetik sepuluh jari atau mengarsip surat; mengirim barang lewat pos; memo, surat edaran, surat resmi; berita pers.</li>
<li><strong>Utama:</strong> sahabat pena dari negara lain; mengirim berita lewat radio; mengirim barang dan surat ke luar negeri.</li>
</ul>
<h2 id="potret">SKK Juru Potret</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Tahu merek kamera, istilah DIN atau ASA, jumlah eksemplar, dan batas laku beberapa jenis film, dan dapat memasang film.</li>
<li>Mengatur foto dalam album dan menjelaskan alasan pengaturannya.</li>
<li>Memotret keadaan perkemahan atau bangunan dengan kamera film.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> merawat kamera, memakai diafragma dan pengatur jarak, memotret benda diam (pemandangan, perkemahan, monumen) masing-masing tiga foto.</li>
<li><strong>Madya:</strong> memakai lampu kilat, memotret dalam dan luar ruangan siang dan malam serta foto kelompok, menyusun foto dan negatif.</li>
<li><strong>Utama:</strong> lensa tele, film slide, memotret objek bergerak dan pemandangan, menjelaskan kelebihan dan kekurangan hasil karya.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Sahabat pena kini dapat berupa surat kertas yang dikirim lewat gugus depan atau kwartir, bukan percakapan daring dengan orang tak dikenal.</li>
<li>Untuk Juru Potret, kamera ponsel atau digital dapat menggantikan kamera film. Fokuskan pada komposisi, cahaya, dan menjelaskan alasan memotret.</li>
<li>Jangan mengunggah foto anak tanpa izin orang tua dan pembina. Jangan menyertakan lokasi rumah dan nama lengkap.</li>
<li>Surat tulis tangan ucapan terima kasih setelah kegiatan melatih kebiasaan baik. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 13 dan bidang V butir 10 dan 11.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "korespondensi", name: "korespondensi" }, { id: "juru-potret", name: "juru potret" }, { id: "keamanan-daring", name: "keamanan daring" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-semboyan",
      slug: "skk-juru-semboyan-untuk-penggalang-morse-dan-semaphore",
      permalinkSlug: "skk-juru-semboyan-penggalang",
      title: "SKK Juru Semboyan untuk Penggalang: Peluit, Morse, dan Semaphore",
      kind: "artikel",
      excerpt: "SKK Juru Semboyan menurut SK Kwarnas 132/1979: Penggalang menghafal abjad Morse dan Semaphore, lalu mengirim dan menerima berita dengan peluit dan bendera pada tingkat Purwa sampai Utama.",
      thumbnailUrl: "/images/bacaan/skk-semboyan.jpg",
      thumbnailAlt: "Seorang Pramuka memegang dua bendera semaphore di tepi hutan pinus.",
      content: `<p>Semboyan adalah cara mengirim berita tanpa suara atau kabel: dengan tangan, peluit, bendera, atau cahaya. SKK Juru Semboyan (bidang keterampilan, tanda hijau) ada di Keputusan Kwartir Nasional Nomor 132 Tahun 1979, dan dokumen menyatakan SKK ini tidak diadakan untuk golongan Siaga. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-semboyan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Seorang Pramuka memegang dua bendera semaphore di tepi hutan pinus."><figcaption>Berita yang dikirim dengan bendera dan peluit.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Purwa menghafal abjad Morse dan Semaphore dan mengirim sedikitnya 50 huruf. Madya menambah kecepatan dan ketepatan, dan Utama masuk ke telegraf dan heliograf.</p></aside>
<h2 id="tingkat">Syarat tiap tingkat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-semboyan" tabindex="0">
<table>
<caption id="tabel-semboyan">Tiga tingkat SKK Juru Semboyan untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Mengerti dan mengirim tanda dengan semboyan tangan dan peluit. Hafal abjad Morse dan Semaphore. Mengetahui ukuran, warna, sikap, dan cara memakai bendera Semaphore dan Morse beserta tongkatnya. Mengirim dan menerima berita dengan peluit dan abjad Morse, dan dengan bendera Semaphore, sedikitnya 50 huruf dengan kesalahan maksimal 20 persen.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Mengirim dan menerima berita sedikitnya 75 huruf dengan bendera Semaphore dan peluit Morse, kecepatan 20 huruf per menit, kesalahan maksimal 15 persen. Tahu tanda-tanda internasional.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Mengirim berita 100 huruf dengan telegraf (kunci Morse) 30 huruf per menit, dan dengan lampu sinar matahari (heliograf) 20 huruf per menit dengan kesalahan maksimal 15 persen. Membuat salah satu alat Morse, misalnya kunci Morse listrik atau heliograf.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain: pada Purwa melatih seorang Pramuka hafal abjad Morse atau Semaphore, dan pada tingkat berikutnya melatih sampai tingkat di bawahnya.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Latih lewat permainan regu: <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">latihan semaphore dan sandi 90 menit</a>. Berikan kartu abjad yang bisa dibawa dan ulangi sedikit-sedikit tiap latihan.</li>
<li>Peluit hanya dibunyikan pendek dan terkontrol, jauh dari telinga teman. Hindari meniup peluit di dalam ruangan kecil.</li>
<li>Heliograf atau cermin tidak boleh diarahkan ke mata orang, kendaraan, atau pesawat. Lakukan hanya di lapangan terbuka yang aman dan dengan pengawasan.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 27.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-semboyan", name: "juru semboyan" }, { id: "semaphore", name: "semaphore" }, { id: "morse", name: "Morse" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-hewan-peliharaan",
      slug: "skk-peternak-kelinci-ayam-itik-merpati-dan-pemelihara-ternak-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-hewan-peliharaan-siaga-penggalang",
      title: "SKK Memelihara Hewan: Kelinci, Ayam, Itik, Merpati, dan Ternak untuk Siaga dan Penggalang",
      kind: "artikel",
      excerpt: "Lima SKK peternakan menurut SK Kwarnas 132/1979: syarat Siaga dan Purwa untuk kelinci, ayam, itik, merpati, dan ternak, dengan catatan kesejahteraan hewan dan kebersihan.",
      thumbnailUrl: "/images/bacaan/skk-hewan-kecil.jpg",
      thumbnailAlt: "Kandang kelinci dengan kelinci di dalamnya serta ayam dan merpati di halaman.",
      content: `<p>Merawat hewan mengajarkan tanggung jawab: memberi makan tepat waktu, menjaga kebersihan, dan mengamati kesehatan. Lima SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Artikel ini hanya merangkum tingkat Siaga dan Purwa. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-hewan-kecil.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kandang kelinci dengan kelinci di dalamnya serta ayam dan merpati di halaman."><figcaption>Merawat hewan dengan tanggung jawab.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Hewan adalah tanggung jawab jangka panjang dan sumber penyakit bila tidak dijaga.</strong> Siaga hanya boleh memelihara hewan dengan persetujuan dan pendampingan orang tua. Cuci tangan dengan sabun setelah menyentuh hewan atau kandang, dan jangan mencium atau memeluk unggas. Tingkat Madya dan Utama memuat menyembelih, penyuntikan, dan pengobatan hewan; itu hanya boleh dikerjakan atau diajarkan ahli dan tidak dirangkum di sini.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<div class="article-table" role="region" aria-labelledby="tabel-hewan-siaga" tabindex="0">
<table>
<caption id="tabel-hewan-siaga">Syarat SKK pemeliharaan hewan untuk Siaga.</caption>
<thead><tr><th scope="col">SKK</th><th scope="col">Syarat</th></tr></thead>
<tbody>
<tr><th scope="row">Peternak Kelinci</th><td>Membuat kandang kelinci sederhana dan memelihara sedikitnya seekor kelinci betina.</td></tr>
<tr><th scope="row">Peternak Ayam</th><td>Memelihara 5 ekor ayam atau lebih selama sedikitnya 2 bulan, dan menunjukkan usaha pemeliharaan (pemberian makan dan kebersihan kandang).</td></tr>
<tr><th scope="row">Peternak Itik, Mentok, atau Angsa</th><td>Memelihara 10 ekor atau lebih selama sedikitnya 2 bulan, dan menunjukkan usaha pemeliharaan.</td></tr>
<tr><th scope="row">Pemelihara Merpati</th><td>Memelihara 4 ekor atau lebih selama sedikitnya 2 bulan, tahu cara mengatur dan memberi makan, serta menangkap, memegang, dan mengibaskan sayap merpati.</td></tr>
<tr><th scope="row">Pemelihara Ternak</th><td>Memelihara 2 ekor ternak (sapi, kerbau, domba, dan sebagainya) atau lebih selama sedikitnya 2 bulan, menggembala dan memandikannya, serta menunjukkan usaha pemeliharaan.</td></tr>
</tbody>
</table>
</div>
<h2 id="purwa">Gambaran tingkat Purwa (Penggalang)</h2>
<ul>
<li><strong>Kelinci:</strong> membuat kandang sederhana yang kuat; memelihara sedikitnya empat kelinci betina; memelihara seekor betina sampai melahirkan dan anaknya berumur 2 bulan.</li>
<li><strong>Ayam:</strong> memelihara lebih dari 10 ekor selama 3 bulan; membuat ramuan pakan dan mengatur waktu makan dan minum; memelihara kandang dan mencegah penyakit; menjelaskan manfaat daging dan telur serta memilih dan menyimpan telur.</li>
<li><strong>Itik:</strong> memelihara lebih dari 10 ekor selama 3 bulan; memelihara kandang; membuat ramuan pakan; menggembalakan itik dan tahu waktu dan tempat bertelur.</li>
<li><strong>Merpati:</strong> memelihara tiga pasang atau lebih selama 3 bulan; memberi makan dan membersihkan kandang (terlebih pada musim hujan); mencegah penyakit dan mencegah gangguan merpati terhadap keluarga atau tetangga.</li>
<li><strong>Ternak:</strong> memelihara empat ekor kambing atau domba (atau babi), dua ekor kerbau atau sapi, atau seekor kuda selama 3 bulan; menjaga kebersihan kandang; memberi makan dan minum; mengenal bahan pakan ternak.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Jumlah hewan di dokumen mungkin sulit dipenuhi di rumah di kota. Diskusikan dengan pembina agar dapat diganti dengan kegiatan di kebun hewan, peternakan sekolah, atau peternakan tetangga dengan pendampingan.</li>
<li>Hewan sebaiknya tidak dibeli hanya demi SKK. Pastikan ada yang merawatnya setelah tiga bulan, dan jangan membiarkan atau melepas hewan peliharaan ke alam.</li>
<li>Kandang yang bersih dan kering mencegah bau dan penyakit. Sediakan tempat minum bersih, dan konsultasikan hewan yang tampak sakit ke dokter hewan atau petugas peternakan.</li>
<li>Kaitan dengan lingkungan: <a href="/bacaan/aksi-lingkungan-pramuka">aksi lingkungan Pramuka</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 2, 15, 16, 17, dan 18.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[3],
      tags: [{ id: "skk", name: "SKK" }, { id: "peternak", name: "peternak" }, { id: "memelihara-hewan", name: "memelihara hewan" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-dirgantara",
      slug: "skk-pencinta-dirgantara-pembuat-pesawat-model-dan-pengenal-pesawat-terbang",
      permalinkSlug: "skk-dirgantara-siaga-penggalang",
      title: "SKK Dirgantara: Pencinta Dirgantara, Pembuat Pesawat Model, dan Pengenal Pesawat Terbang",
      kind: "artikel",
      excerpt: "Tiga SKK dirgantara menurut SK Kwarnas 132/1979: Siaga membuat pesawat kertas dan glider lempar, mengenal bagian pesawat, lalu syarat Purwa untuk Penggalang, dengan catatan keselamatan.",
      thumbnailUrl: "/images/bacaan/skk-dirgantara.jpg",
      thumbnailAlt: "Pesawat terbang besar, pesawat kertas, dan glider kecil di atas perbukitan.",
      content: `<p>Pesawat terbang selalu menarik bagi anak. Tiga SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979: Pencinta Dirgantara, Pembuat Pesawat Model, dan Pengenal Pesawat Terbang. Dokumen berumur 1979, termasuk nama pejabat dan perusahaan penerbangan yang dirujuk. Tanyakan ke kwartir setempat bila ada pembaruan. Artikel ini merangkum tingkat Siaga dan Purwa.</p>
<figure><img src="/images/bacaan/skk-dirgantara.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Pesawat terbang besar, pesawat kertas, dan glider kecil di atas perbukitan."><figcaption>Dari pesawat kertas sampai pengenalan pesawat sungguhan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Terbangkan model di tempat yang aman.</strong> Jauhi bandara, jalan raya, kabel listrik, pohon tinggi, dan kerumunan. Motor pesawat model dan bahan bakarnya hanya boleh dipegang orang dewasa atau ahli. Kunjungan ke lapangan terbang harus dengan izin dan pendamping, dan peraturan keamanan setempat diikuti.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<div class="article-table" role="region" aria-labelledby="tabel-dirgantara" tabindex="0">
<table>
<caption id="tabel-dirgantara">Syarat tiga SKK dirgantara untuk Siaga.</caption>
<thead><tr><th scope="col">SKK</th><th scope="col">Syarat Siaga</th></tr></thead>
<tbody>
<tr><th scope="row">Pencinta Dirgantara</th><td>Tahu nama bagian pokok pesawat. Mengenal tipe sedikitnya 3 pesawat. Pernah mengunjungi lapangan terbang di Indonesia dan membuat catatan. Membuat sedikitnya 2 model pesawat kertas yang terbang baik.</td></tr>
<tr><th scope="row">Pembuat Pesawat Model</th><td>Membuat sedikitnya 5 macam pesawat kertas yang terbang baik. Menyebut bagian pokok pesawat. Membuat pesawat luncur lempar (chuck glider) yang terbang sedikitnya 10 detik. Menyebut bidang kemudi pesawat model.</td></tr>
<tr><th scope="row">Pengenal Pesawat Terbang</th><td>Menyebut jumlah motor pesawat dari gambar atau pesawatnya. Menyebut bagian pokok pesawat. Membedakan motor piston dan motor jet. Menjelaskan huruf pengenal pesawat dari sedikitnya 5 negara.</td></tr>
</tbody>
</table>
</div>
<h2 id="purwa">Gambaran tingkat Purwa (Penggalang)</h2>
<ul>
<li><strong>Pencinta Dirgantara:</strong> mengetahui nama perusahaan penerbangan dalam dan luar negeri (masing-masing sedikitnya 5), tokoh pimpinan kedirgantaraan, 5 pahlawan perintis dirgantara Indonesia, 5 lapangan terbang, bagian pokok pesawat beserta kegunaannya, dan macam motor pesawat model.</li>
<li><strong>Pembuat Pesawat Model:</strong> membuat pesawat berskala, pesawat luncur yang terbang sedikitnya 30 detik (dan pernah ikut lomba), serta glider model yang terbang sedikitnya 60 detik; menyebut jenis pengendalian dan bahan pesawat model; menjelaskan prinsip kerjanya.</li>
<li><strong>Pengenal Pesawat Terbang:</strong> membuat catatan lima pesawat yang pernah dilihat, menyebut lima perusahaan penerbangan, lima pesawat transportasi komersial, dan 10 pesawat bersayap sweep back.</li>
<li>Tingkat Madya dan Utama masuk ke teknik penerbangan (atmosfer, instrumen, jenis mesin, aerodinamika). Rinciannya ada di dokumen asli.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Kompetisi pesawat kertas di lapangan sekolah cocok untuk Siaga. Ukur waktu terbang dengan jam tangan, catat hasil, dan ubah lipatan untuk memperpanjang waktu.</li>
<li>Bila kunjungan ke lapangan terbang sulit, minta penjelasan dari museum dirgantara, klub model, atau pangkalan yang terbuka untuk umum, dengan surat resmi dari gugus depan.</li>
<li>Perbarui contoh nama perusahaan dan pejabat dengan sumber resmi terkini.</li>
<li>Lihat juga <a href="/bacaan/skk-juru-peta-pengenal-cuaca">SKK Juru Peta dan Pengenal Cuaca</a> dan <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 31, 32, dan 39.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "dirgantara", name: "dirgantara" }, { id: "pesawat-model", name: "pesawat model" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-komunikasi",
      slug: "skk-komunikasi-untuk-penggalang-fonetik-telepon-dan-morse",
      permalinkSlug: "skk-komunikasi-penggalang",
      title: "SKK Komunikasi untuk Penggalang: Alfabet Fonetik, Telepon, dan Morse",
      kind: "artikel",
      excerpt: "SKK Komunikasi menurut SK Kwarnas 132/1979: Penggalang hafal alfabet fonetik, tahu alat telekomunikasi, menyampaikan berita lewat telepon, lalu Morse dan memanggil dokter pada tingkat lanjut.",
      thumbnailUrl: "/images/bacaan/skk-komunikasi.jpg",
      thumbnailAlt: "Gagang telepon, titik dan garis Morse, serta menara antena.",
      content: `<p>SKK Komunikasi mengajarkan cara menyampaikan berita dengan jelas dan cepat, dari alfabet fonetik sampai kode Morse. SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979, dan dokumen menyatakan SKK ini tidak ada untuk golongan Siaga. Dokumen berumur 1979, ketika telegraf dan teleks masih umum. Tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-komunikasi.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Gagang telepon, titik dan garis Morse, serta menara antena."><figcaption>Berita yang disampaikan jelas dan tepat.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Purwa menghafal alfabet fonetik dan Morse serta mengirim berita lewat lisan dan telepon. Madya menambah pemahaman elektromagnetik dan memanggil dokter lewat telepon. Utama mengirim telegram Morse.</p></aside>
<h2 id="tingkat">Syarat tiap tingkat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-komunikasi" tabindex="0">
<table>
<caption id="tabel-komunikasi">Tiga tingkat SKK Komunikasi untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Hafal alfabet fonetik (A = alpha, B = bravo, C = charlie, dan seterusnya) dan menjelaskan mengapa dipakai. Tahu arti telegraf, telepon, teleks, faksimile, dan televisi. Tahu abjad Morse dan penciptanya, Samuel Finley Morse. Menyampaikan berita lisan cepat dan tepat. Mengirim berita lewat telepon.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Tahu kegunaan elektromagnetik pada radio, telepon, dan bel listrik. Tahu istilah komunikasi penerbangan dan kode laporan cuaca. Mengirim dan menerima semboyan Morse dengan peluit. Memberi keterangan dan memanggil dokter dengan jelas lewat telepon.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Mengirim dan menerima telegram dengan kode Morse. Mengirim dan menerima berita Morse sedikitnya 5 kata per menit selama 5 menit, tiap kata sedikitnya 5 huruf. Membuat atau mengetik surat telegram atau teleks.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain, dan di tingkat Purwa membuat surat undangan dan melaksanakan pengangkutan, di Madya mengetahui syarat operator radio yang baik, dan di Utama menjadi anggota radio amatir atau membuat alat telekomunikasi sederhana.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Latihan memanggil dokter lewat telepon bisa dibuat sebagai simulasi: sebut nama, alamat, apa yang terjadi, dan nomor yang dapat dihubungi. Ajarkan juga nomor darurat yang berlaku di daerah Anda, dan tegaskan bahwa latihan ini tidak dilakukan dengan menelepon nomor darurat sungguhan.</li>
<li>Alfabet fonetik berguna untuk mengeja nama dan kode lewat radio, telepon, atau pesan suara. Latih lewat kuis ejaan nama regu.</li>
<li>Sambungkan dengan <a href="/bacaan/skk-juru-semboyan-penggalang">SKK Juru Semboyan</a> dan <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">latihan semaphore dan sandi</a>.</li>
<li>Aturan dasar SKK ada di <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 34.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "komunikasi", name: "komunikasi" }, { id: "morse", name: "Morse" }, { id: "alfabet-fonetik", name: "alfabet fonetik" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penyelidik",
      slug: "skk-penyelidik-untuk-siaga-dan-penggalang-menyamar-dan-mengamati",
      permalinkSlug: "skk-penyelidik-siaga-penggalang",
      title: "SKK Penyelidik: Menyamar, Merunduk, dan Mengamati dengan Aman",
      kind: "artikel",
      excerpt: "SKK Penyelidik menurut SK Kwarnas 132/1979: Siaga menyamar sederhana, mengenal tanaman, dan mendekati pembina diam-diam, dengan catatan keselamatan agar tidak membuntuti orang asing.",
      thumbnailUrl: "/images/bacaan/skk-penyelidik.jpg",
      thumbnailAlt: "Semak dengan dua mata mengintip dan kaca pembesar di tepi hutan.",
      content: `<p>SKK Penyelidik melatih Pramuka bersembunyi, menyamar, dan mengamati tanpa diketahui. Ini adalah permainan kesiagaan, dan bukan kegiatan mengikuti orang tak dikenal. SKK ini ada di bidang ketangkasan dan kesehatan (tanda putih) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-penyelidik.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Semak dengan dua mata mengintip dan kaca pembesar di tepi hutan."><figcaption>Bersembunyi dan mengamati sebagai permainan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Hanya dengan teman atau pembina yang tahu.</strong> Butir menyamar di tempat ramai dan membayangi seseorang hanya dilakukan terhadap teman atau pembina yang sudah diberi tahu, bukan orang asing. Pilih area aman dan siang hari, jauh dari jalan raya, sungai, dan jurang. Jamur liar tidak boleh dimakan.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Dapat menyembunyikan diri atau menyamar secara sederhana agar tidak mudah dikenal.</li>
<li>Memiliki catatan atau bukti bahwa ia mengenal sedikitnya dua macam tumbuhan (nama, cara tumbuh), baik yang berguna maupun yang merusak atau beracun.</li>
<li>Salah satu: (a) mengenali dua teman atau pembina yang menyamar di tengah orang banyak, atau (b) berjalan, menunduk, atau merayap mendekati teman atau pembina dari jarak sekitar 50 meter tanpa terlihat atau terdengar.</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega</h2>
<ul>
<li><strong>Purwa:</strong> menyamar sederhana (kamuflase); membuat catatan satu hewan, atau dua tumbuhan, atau dua jamur yang dapat dimakan atau beracun (termasuk bahaya, pencegahan, dan pengobatan keracunan); mengenali dua teman yang menyamar dan melaporkan kegiatan mereka selama sekitar 10 menit; mendekati penguji secara diam-diam sejauh sekitar 300 meter.</li>
<li><strong>Madya:</strong> menyamar sesuai tempat; mendekati atau membayangi penguji dari sekitar 500 meter pada siang hari dengan berbagai cara; membuat catatan empat tanaman (termasuk herbarium, sketsa, atau foto) atau empat hewan.</li>
<li><strong>Utama:</strong> menyamar dengan memperhatikan angin, air, cahaya, dan bayangan; membekukan diri 2 menit; mengulang pendekatan Madya pada malam hari; membuat catatan dua tanaman atau hewan liar. Untuk keselamatan, butir malam hari memerlukan pendamping dan keadaan tempat yang terkendali.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Jadikan permainan kelompok: satu anak bersembunyi dan yang lain mencari, dengan batas area dan peluit tanda selesai.</li>
<li>Periksa area sebelum merunduk atau merayap: duri, pecahan kaca, sarang serangga, semut, dan ular. Anak memakai baju lengan panjang dan sepatu tertutup.</li>
<li>Butir menyamar di pasar atau tempat ramai sebaiknya diganti dengan kegiatan di halaman sekolah atau lapangan latihan. Siaga tidak perlu berada di tempat umum dalam keadaan menyamar.</li>
<li>Mengenal tanaman dan jamur beracun cukup dari gambar atau kebun yang dipandu ahli. Lihat <a href="/bacaan/skk-gerak-jalan-pengamat-pramuka">SKK Gerak Jalan dan Pengamat</a> dan <a href="/bacaan/skk-penjelajah-pencari-jejak">SKK Penjelajah dan Pencari Jejak</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang III butir 3.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[2],
      tags: [{ id: "skk", name: "SKK" }, { id: "penyelidik", name: "penyelidik" }, { id: "kamuflase", name: "kamuflase" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-penenun-ulat-sutera",
      slug: "skk-penenun-dan-peternak-ulat-sutera-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-penenun-ulat-sutera",
      title: "SKK Penenun dan Peternak Ulat Sutera: Dari Daun Murbei sampai Kain",
      kind: "artikel",
      excerpt: "Dua SKK tekstil menurut SK Kwarnas 132/1979: Siaga menanam murbei dan memberi makan 100 ulat sutera, menenun kain dua meter dengan ATBM, dan tingkat lanjut Penggalang.",
      thumbnailUrl: "/images/bacaan/skk-tenun-sutera.jpg",
      thumbnailAlt: "Alat tenun kayu dengan benang berwarna, kokon ulat sutera, dan daun murbei.",
      content: `<p>Dari daun murbei sampai kain tenun, dua SKK ini mengikuti perjalanan serat. SKK Peternak Ulat Sutera dan SKK Penenun ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Keduanya butuh sarana yang tidak selalu ada, jadi tanyakan ke kwartir setempat dan sesuaikan dengan kondisi daerah. Dokumen berumur 1979.</p>
<figure><img src="/images/bacaan/skk-tenun-sutera.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Alat tenun kayu dengan benang berwarna, kokon ulat sutera, dan daun murbei."><figcaption>Dari daun murbei sampai kain.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Pewarna kimia, air panas, dan alat tenun butuh pendamping.</strong> Pencelupan benang (tingkat Madya) memakai pewarna dan air panas yang hanya boleh ditangani orang dewasa. Ulat sutera perlu diberi makan teratur tiap hari; pastikan ada orang dewasa yang menjaga bila anak berhalangan.</p></aside>
<h2 id="ulat-sutera">SKK Peternak Ulat Sutera</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menanam sedikitnya 5 batang pohon murbei dari stek sampai umur 2 bulan.</li>
<li>Memberi makan sedikitnya 100 ulat sutera sejak menetas sampai membuat kokon.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> membuat dan menanam 10 stek sampai pohon berumur 3 bulan; memelihara sedikitnya 200 ulat sampai membuat kokon dan menjadi kepompong; menyeleksi dan mengawetkan kokon agar tahan disimpan lama.</li>
<li><strong>Madya:</strong> memangkas pohon murbei; menjaga kebersihan dan kesehatan peternakan; memintal kokon dengan alat pintal tangan menjadi streng benang sutera.</li>
<li><strong>Utama:</strong> memelihara kepompong sampai kupu-kupu, kawin, bertelur, dan menetas lagi; membuat alat pemeliharaan; menyelenggarakan usaha peternakan dengan pembukuan.</li>
</ul>
<h2 id="penenun">SKK Penenun</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Pernah melihat beberapa alat tenun dan tahu kegunaannya.</li>
<li>Dapat menjalankan ATBM (alat tenun bukan mesin) dan menghasilkan sedikitnya 2 meter kain blaco.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengkelos dan mempalet; menenun dengan ATBM benang berwarna-warni.</li>
<li><strong>Madya:</strong> mencucuk; mencelup benang dengan berbagai warna; menenun kain bercorak sedikitnya 6 meter.</li>
<li><strong>Utama:</strong> memetani dan mem-boom; menenun kain dengan dobi (kruisweiving) 6 meter; mencelup kain blaco; memiliki ATBM dan memperbaikinya; menyelenggarakan usaha tenun tangan dengan pembukuan.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Kunjungi sentra tenun atau sutera terdekat bersama pembina. Anak-anak dapat belajar dari pengrajin langsung, dan pengrajin dapat menjadi penguji ahli (sesuai aturan dasar SKK).</li>
<li>Bila ATBM atau ulat sutera tidak tersedia, bicarakan dengan pembina agar anak mulai dari anyaman kertas atau tenun sederhana (kain tenun bingkai) untuk berlatih konsep silang benang.</li>
<li>Pohon murbei membutuhkan tempat dan air. Tanam di pot besar atau kebun sekolah, dan tanyakan jenis yang cocok ke penyuluh pertanian.</li>
<li>Lihat juga <a href="/bacaan/skk-menjahit-anyam-penjilid-buku">SKK Menjahit, Juru Anyam, dan Penjilid Buku</a> dan <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 1 dan 5.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "penenun", name: "penenun" }, { id: "ulat-sutera", name: "ulat sutera" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-petani-padi",
      slug: "skk-petani-padi-untuk-siaga-dan-penggalang-syarat-dan-keselamatan",
      permalinkSlug: "skk-petani-padi-siaga-penggalang",
      title: "SKK Petani Padi: Syarat Siaga dan Purwa, dan Catatan Keselamatan di Sawah",
      kind: "artikel",
      excerpt: "SKK Petani Padi menurut SK Kwarnas 132/1979: Siaga mengenal jenis padi, pupuk, hama, dan alat, serta membantu bercocok tanam dua kali; Purwa menanam dan menyiangi, dengan catatan keselamatan pestisida.",
      thumbnailUrl: "/images/bacaan/skk-padi.jpg",
      thumbnailAlt: "Hamparan sawah berundak dengan tangkai padi menguning di depannya.",
      content: `<p>Padi adalah makanan pokok banyak keluarga Indonesia, dan SKK Petani Padi mengajak Pramuka mengenal prosesnya. SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-padi.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Hamparan sawah berundak dengan tangkai padi menguning di depannya."><figcaption>Mengenal padi dari pesemaian sampai panen.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Sawah punya risiko tersendiri.</strong> Pematang licin, lumpur dalam, air irigasi, lintah, ular, dan matahari terik. Anak hanya turun ke sawah bersama pemilik sawah atau petani dan orang dewasa, dengan sepatu bot dan topi. Pestisida dan obat pemberantas hama tidak boleh dicampur atau disemprot oleh anak.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Tahu dan mengerti cara bercocok tanam padi secara sederhana.</li>
<li>Mengenal sedikitnya dua jenis padi (lokal atau unggul), dua macam pupuk (buatan atau alam), dua jenis hama atau penyakit padi, dan dua jenis alat pengolah tanah.</li>
<li>Pernah (sedikitnya dua kali) membantu bercocok tanam padi.</li>
</ol>
<h2 id="purwa">Tingkat Purwa (Penggalang)</h2>
<ul>
<li>Telah memenuhi SKK Petani Padi untuk Siaga.</li>
<li>Memilih dan memisahkan benih padi yang baik; memilih bibit sehat di pesemaian; menanam teratur (tandur jajar); menyiangi dengan tangan atau alat; melakukan penanaman dengan baik.</li>
<li>Dokumen menyebut juga mencampur dosis dan memakai sedikitnya satu macam obat atau alat pemberantas hama. Lihat catatan keselamatan di atas dan bagian saran.</li>
</ul>
<p>Tingkat Madya dan Utama di dokumen tertulis untuk Pramuka Penegak dan Pandega (fase pertumbuhan, pengaturan air, panen, pengolahan tanah, dan pemasaran).</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk butir pestisida, minta penyuluh pertanian atau petani memperagakan dan menjelaskan, dan anak cukup mengamati serta mencatat. Pelajari juga pengendalian hama alami dan alat pelindung.</li>
<li>Jadwalkan kunjungan pada musim tanam atau panen, dan bawa air minum, tabir surya, serta kotak P3K.</li>
<li>Bila tidak ada sawah dekat, lakukan kegiatan dengan media tanam pot untuk melihat benih dan tunas, lalu kunjungi sawah sekali bersama petani.</li>
<li>Hubungkan dengan <a href="/bacaan/skk-juru-kebun-pengumpul-siaga">SKK Juru Kebun</a> dan <a href="/bacaan/kebun-regu-pramuka-pot-lahan-kecil">kebun regu</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 40.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[3],
      tags: [{ id: "skk", name: "SKK" }, { id: "petani-padi", name: "petani padi" }, { id: "pertanian", name: "pertanian" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-gambar",
      slug: "skk-juru-gambar-untuk-penggalang-alat-proyeksi-dan-gambar-teknik",
      permalinkSlug: "skk-juru-gambar-penggalang",
      title: "SKK Juru Gambar untuk Penggalang: Alat, Proyeksi, dan Gambar Teknik",
      kind: "artikel",
      excerpt: "SKK Juru Gambar menurut SK Kwarnas 132/1979: Penggalang memakai alat gambar, pensil dan kuas, lalu proyeksi ortogonal dan penampang pada tingkat Madya dan Utama.",
      thumbnailUrl: "/images/bacaan/skk-juru-gambar.jpg",
      thumbnailAlt: "Kertas milimeter berisi gambar kotak tiga dimensi dengan penggaris dan pensil.",
      content: `<p>Juru Gambar adalah gambar teknik: garis yang bersih dan ukuran yang tepat, berbeda dengan SKK Pelukis yang bebas. SKK ini ada di bidang patriotisme dan seni budaya (tanda merah) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979, dan dokumen menyatakan SKK ini tidak diadakan untuk golongan Siaga. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-juru-gambar.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kertas milimeter berisi gambar kotak tiga dimensi dengan penggaris dan pensil."><figcaption>Gambar teknik yang rapi dan terukur.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Purwa memakai alat gambar dasar dan membuat dua gambar benda. Madya masuk ke proyeksi tegak lurus dan penampang. Utama memakai mal gambar dan proyeksi simetris.</p></aside>
<h2 id="tingkat">Syarat tiap tingkat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-gambar" tabindex="0">
<table>
<caption id="tabel-gambar">Tiga tingkat SKK Juru Gambar untuk Penggalang, Penegak, dan Pandega.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Syarat utama</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Menggunakan dengan baik alat gambar seperti pensil, penghapus, mistar, jangka, dan busur derajat. Menggambar benda dua atau tiga dimensi, sedikitnya dua gambar, diwarnai cat air atau diarsir dengan garis sejajar. Mengerti tanda dan memilih pensil (H, 2H, HB, 2B) dan kuas.</td></tr>
<tr><th scope="row">Madya</th><td>Telah memenuhi Purwa. Menggunakan pena gambar (rapido atau trekpen), papan gambar, mistar panjang, dan mistar segitiga. Menggambar benda dengan proyeksi ortogonal (tegak lurus). Menggambar rebahan dan penampang datar atau tegak pada irisan tertentu.</td></tr>
<tr><th scope="row">Utama</th><td>Telah memenuhi Madya. Memakai mal gambar untuk elips, oval, atau garis lengkung. Menggambar benda dengan proyeksi simetris dan perbandingan ukuran tertentu. Menggambar proyeksi irisan bidang miring dan luas sebenarnya, atau cara membuka kulit benda.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain, mengerti kode ukuran kertas (A0, A1, dan seterusnya), menggambar perspektif dengan titik mata dan garis cakrawala, serta mengerti proses gambar cetak biru.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Mulai dari benda sehari-hari di meja: kotak, gelas, buku. Gambar dari tiga arah (depan, samping, atas) sebelum memadukannya menjadi gambar tiga dimensi.</li>
<li>Jangka dan penggaris logam bisa melukai. Ajarkan menyimpan jangka di kotak dengan ujung tertutup dan membawa dengan ujung ke bawah.</li>
<li>Kertas milimeter dan penggaris segitiga cukup untuk Purwa dan Madya. Perangkat lunak gambar digital dapat menjadi pelengkap bila ada.</li>
<li>Hubungkan dengan <a href="/bacaan/skk-pelukis-mengarang-pramuka">SKK Pelukis dan Mengarang</a> serta <a href="/bacaan/juknis-kecakapan-khusus-tkk">aturan dasar SKK</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang II butir 7.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[0],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-gambar", name: "juru gambar" }, { id: "gambar-teknik", name: "gambar teknik" }, { id: "pramuka-penggalang", name: "Pramuka Penggalang" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-agama",
      slug: "skk-bidang-agama-sholat-khotib-qori-dan-muadzin",
      permalinkSlug: "skk-agama-sholat-khotib-qori-muadzin",
      title: "SKK Bidang Agama: Sholat, Khotib, Qori, dan Muadzin",
      kind: "artikel",
      excerpt: "Empat SKK bidang agama yang berkaitan dengan ibadah Islam menurut SK Kwarnas 132/1979: syarat Siaga dan gambaran tingkat Purwa, Madya, dan Utama, serta catatan penguji dan kebebasan beragama.",
      thumbnailUrl: "/images/bacaan/skk-agama.jpg",
      thumbnailAlt: "Masjid berkubah dengan bulan sabit dan buku terbuka di atas rehal.",
      content: `<p>Bidang agama, mental, moral, spiritual, pembentukan pribadi, dan watak (tanda kuning) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979 memuat lima SKK. Empat di antaranya berkaitan dengan ibadah umat Islam: Sholat, Khotib, Qori, dan Muadzin. Yang kelima, <a href="/bacaan/skk-penabung-pramuka">SKK Penabung</a>, sudah dibahas sendiri. Artikel ini merangkum syaratnya secara ringkas dan hormat. Dokumen berumur 1979, dan kompilasi Kwarnas ini tidak memuat SKK serupa untuk agama lain. Untuk Pramuka beragama lain, tanyakan ke kwartir setempat.</p>
<figure><img src="/images/bacaan/skk-agama.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Masjid berkubah dengan bulan sabit dan buku terbuka di atas rehal."><figcaption>Belajar ibadah dengan tertib dan sopan.</figcaption></figure>
<aside class="article-note" aria-label="Catatan"><p><strong>Pilihan, bukan kewajiban.</strong> SKK adalah kecakapan yang dipilih anak sendiri sesuai minat. Anak tidak boleh ditekan untuk mengambilnya, dan Pramuka yang menganut agama lain tidak boleh dikurangi haknya. Penguji sebaiknya guru agama atau tokoh agama setempat yang dipercaya.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<div class="article-table" role="region" aria-labelledby="tabel-agama" tabindex="0">
<table>
<caption id="tabel-agama">Syarat empat SKK bidang agama untuk Siaga.</caption>
<thead><tr><th scope="col">SKK</th><th scope="col">Syarat Siaga</th></tr></thead>
<tbody>
<tr><th scope="row">Sholat</th><td>Mengetahui cara dan dapat berwudhu. Dapat membaca dua kalimat syahadat. Dapat beristinjak dan membersihkan najis. Melaksanakan sholat dengan tertib dan cukup rukunnya selama dua bulan terus-menerus.</td></tr>
<tr><th scope="row">Khotib</th><td>Mengetahui syarat dan rukun khotib. Dapat membaca Al-Fatihah dan beberapa ayat Al-Qur&rsquo;an dengan makhraj dan tajwid yang baik.</td></tr>
<tr><th scope="row">Qori</th><td>Menjalankan adab membaca Al-Qur&rsquo;an (pakaian, sikap, kebersihan). Dapat membaca muqaddam Al-Qur&rsquo;an dan menghafal dua surat dari juz &lsquo;Amma. Dapat membaca Al-Fatihah dengan baik.</td></tr>
<tr><th scope="row">Muadzin</th><td>Menjalankan adab menyerukan adzan (pakaian, sikap, kebersihan). Dapat menyerukan adzan dengan suara keras dan merdu.</td></tr>
</tbody>
</table>
</div>
<h2 id="tingkat">Gambaran tingkat lanjutan (Penggalang, Penegak, Pandega)</h2>
<ul>
<li><strong>Sholat:</strong> Purwa menambah tayamum dan mandi serta syarat, rukun, dan pembatal sholat. Madya memahami surat dan bacaan sunnah dalam sholat. Utama mengerjakan sholat Jumat, sholat dalam perjalanan, sholat jenazah, sholat sunnah, Idul Fitri dan Idul Adha, serta menyelenggarakan zikir dan doa.</li>
<li><strong>Khotib:</strong> Purwa melaksanakan syarat dan rukun khotib dan berkhotbah dengan sopan dan bahasa mudah dimengerti. Madya pernah menjadi khotib sedikitnya 4 kali. Utama berkhotbah di hadapan sedikitnya 40 orang sedikitnya 4 kali dan memahami sunnah dan sejarah khotbah.</li>
<li><strong>Qori:</strong> Purwa membaca Al-Qur&rsquo;an juz 1 sampai 10 dan memahami tajwid dan makhraj. Madya sampai juz 20 dan memahami bacaan dengan tafsir bahasa Indonesia. Utama tamat 30 juz dan memahami sejarah Al-Qur&rsquo;an.</li>
<li><strong>Muadzin:</strong> Purwa memahami arti lafal adzan. Madya menyerukan adzan dengan dua macam lagu dan menjadi muadzin di tempat tinggalnya sedikitnya satu bulan. Utama memahami keutamaan dan hukum adzan dan menjadi muadzin sedikitnya tiga bulan.</li>
<li>Penegak dan Pandega ditambah syarat melatih Pramuka lain.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Libatkan orang tua dan guru agama dalam penilaian. Butir yang berlangsung berbulan-bulan (misalnya sholat dua bulan) paling mudah dicatat oleh keluarga.</li>
<li>Butir menjadi muadzin atau khotib di tempat umum memerlukan izin pengurus masjid dan persetujuan orang tua. Latihan dapat dimulai dalam kelompok kecil.</li>
<li>Beri apresiasi pada kemajuan, bukan perbandingan antaranak. Prinsip dasar SKK: tidak boleh dipersulit hingga anak putus asa. Lihat <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
<li>Kaitannya dengan kesehatan mental: <a href="/bacaan/kesehatan-mental-remaja-lewat-kepramukaan">kesehatan mental remaja lewat kepramukaan</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang I butir 1 sampai 4.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[6],
      tags: [{ id: "skk", name: "SKK" }, { id: "skk-agama", name: "SKK agama" }, { id: "ibadah", name: "ibadah" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-isyarat",
      slug: "skk-juru-isyarat-bendera-optik-dan-listrik",
      permalinkSlug: "skk-juru-isyarat-bendera-optik-listrik",
      title: "SKK Juru Isyarat: Bendera, Optik, dan Listrik",
      kind: "artikel",
      excerpt: "Tiga SKK isyarat menurut SK Kwarnas 132/1979: Siaga mengirim 10 huruf Morse atau Semaphore dengan bendera, lalu isyarat optik dan listrik untuk Penggalang dengan catatan keselamatan.",
      thumbnailUrl: "/images/bacaan/skk-isyarat.jpg",
      thumbnailAlt: "Bendera isyarat di tiang dan lampu isyarat dengan berkas cahaya di tepi hutan.",
      content: `<p>Isyarat adalah cara menyampaikan berita di jarak jauh tanpa suara: dengan bendera, cahaya, atau listrik. Tiga SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Siaga hanya memiliki Juru Isyarat Bendera; Isyarat Optik dan Listrik tidak diadakan untuk Siaga. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-isyarat.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Bendera isyarat di tiang dan lampu isyarat dengan berkas cahaya di tepi hutan."><figcaption>Isyarat dengan bendera dan cahaya.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Cahaya dan listrik perlu hati-hati.</strong> Lampu atau senter isyarat tidak boleh diarahkan ke mata orang atau kendaraan. Latihan membuat pemancar atau penerima (tingkat Madya listrik) hanya dengan tegangan rendah dan pendampingan orang dewasa yang paham kelistrikan.</p></aside>
<h2 id="bendera">SKK Juru Isyarat Bendera</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Mengenal benar isyarat Morse dan Semaphore.</li>
<li>Mengirim sedikitnya 10 huruf isyarat Morse atau Semaphore.</li>
<li>Menerima isyarat dengan bendera untuk huruf yang telah diketahui.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> memahami abjad Semaphore dan Morse; membuat menara isyarat sederhana; memahami isyarat peluit laut; menerima isyarat bendera.</li>
<li><strong>Madya:</strong> mengirim dan menerima isyarat bendera; membuat peralatan isyarat bendera.</li>
<li><strong>Utama:</strong> mengetahui hubungan komunikasi nasional dan internasional; memahami isyarat bendera internasional.</li>
</ul>
<h2 id="optik-listrik">SKK Juru Isyarat Optik dan Listrik (Penggalang ke atas)</h2>
<div class="article-table" role="region" aria-labelledby="tabel-isyarat" tabindex="0">
<table>
<caption id="tabel-isyarat">Ringkasan SKK Juru Isyarat Optik dan Listrik.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Isyarat optik</th><th scope="col">Isyarat listrik</th></tr></thead>
<tbody>
<tr><th scope="row">Purwa</th><td>Memahami abjad Morse dan isyarat peluit pelaut; menerima isyarat optik.</td><td>Memahami abjad Morse, etiket penyiaran radio komunikasi, dan isyarat peluit laut; menerima isyarat listrik.</td></tr>
<tr><th scope="row">Madya</th><td>Mengirim dan menerima isyarat optik; membuat alat optik sederhana.</td><td>Mengirim dan menerima isyarat listrik; memahami perbaikan pemancar dan penerima; membuat alat pemancar atau penerima sederhana.</td></tr>
<tr><th scope="row">Utama</th><td>Memahami jalur hubungan komunikasi, peralatan komunikasi dan cara memakainya, serta isyarat internasional.</td><td>Mengetahui perawatan pemancar dan penerima; memahami rencana komunikasi; memahami isyarat internasional.</td></tr>
</tbody>
</table>
</div>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Siaga cukup berlatih 10 huruf lewat permainan: kartu huruf, saling kirim pesan satu kata antar barung. Gunakan <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">latihan semaphore dan sandi</a>.</li>
<li>Isyarat optik dapat dilatih dengan senter di ruangan gelap atau malam hari di lapangan tertutup, dengan jarak aman dan tanpa menyorot wajah.</li>
<li>Untuk isyarat listrik, mulai dari rangkaian baterai kecil dengan lampu dan saklar. Tidak memakai listrik rumah.</li>
<li>Sambungkan dengan <a href="/bacaan/skk-juru-semboyan-penggalang">SKK Juru Semboyan</a> dan <a href="/bacaan/skk-komunikasi-penggalang">SKK Komunikasi</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 43, 45, dan 46.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-isyarat", name: "juru isyarat" }, { id: "semaphore", name: "semaphore" }, { id: "morse", name: "Morse" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-juru-kayu-bambu",
      slug: "skk-juru-kayu-dan-juru-bambu-untuk-siaga-dan-penggalang",
      permalinkSlug: "skk-juru-kayu-juru-bambu",
      title: "SKK Juru Kayu dan Juru Bambu: Syarat dan Catatan Keselamatan Alat",
      kind: "artikel",
      excerpt: "SKK Juru Kayu dan Juru Bambu menurut SK Kwarnas 132/1979: Siaga membuat barang sederhana dari kayu bekas dan bambu, lalu sambungan dan alat perkemahan untuk Penggalang, dengan catatan keselamatan alat.",
      thumbnailUrl: "/images/bacaan/skk-kayu-bambu.jpg",
      thumbnailAlt: "Ikatan bambu, kotak kayu sederhana, dan palu di atas meja kerja.",
      content: `<p>Membuat barang dari kayu dan bambu melatih ketelitian, ukuran, dan ketekunan. Dua SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-kayu-bambu.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Ikatan bambu, kotak kayu sederhana, dan palu di atas meja kerja."><figcaption>Kayu dan bambu untuk barang sederhana.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Gergaji, pahat, palu, paku, dan golok butuh pengawasan satu lawan satu.</strong> Syarat Siaga menyebut menggunakan gergaji, palu, dan pahat. Latih hanya dengan alat berukuran sesuai anak, kayu bekas tanpa paku berkarat, meja kerja yang stabil, kacamata pelindung, dan sarung tangan. Bambu mudah menyerpih tajam. Penebangan dan pemotongan dilakukan orang dewasa terampil. Pelitur dan vernis memakai pelarut sehingga hanya dikerjakan orang dewasa di tempat berventilasi.</p></aside>
<h2 id="kayu">SKK Juru Kayu</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Tahu dan dapat menggunakan gergaji, palu, dan pahat.</li>
<li>Membuat barang dari kayu (bekas peti, dan sebagainya), misalnya kotak kapur, tempat sikat gigi, tempat surat kabar, atau kandang merpati.</li>
<li>Mengenal berbagai jenis kayu di sekitarnya.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> memakai alat tukang kayu (gergaji, palu, catut, paku, sekrup, bor, pahat, ketam); membuat alat rumah tangga sederhana dari kayu lunak seperti rak handuk, dingklik, bingkai gambar, atau kotak surat; memasang paku atau sekrup tanpa merusak kayu; mengenal macam dan sifat kayu di daerahnya.</li>
<li><strong>Madya:</strong> memelihara dan mengasah alat; membuat sambungan papan dan sambungan kayu; memakai dempul, cat, dan lem kayu; membaca gambar rencana kerja.</li>
<li><strong>Utama:</strong> membuat lekuk pemasangan panel atau kaca; membuat sketsa rencana kerja; membuat barang atau bagian bangunan dengan sambungan kayu; memakai vernis dan pelitur.</li>
</ul>
<h2 id="bambu">SKK Juru Bambu</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Membuat sedikitnya dua hasta karya sederhana, misalnya tabung pensil atau vas bunga.</li>
<li>Mengenal macam bambu di sekitarnya dan gunanya (misalnya bambu betung, apus, gendani untuk pagar hidup).</li>
<li>Dapat mengikat dengan tali tutus dari bambu.</li>
</ol>
<ul>
<li><strong>Purwa:</strong> mengenal tiga macam bambu, sifat, dan pemakaiannya; mengasah, memelihara, dan memakai alat untuk menebang, membersihkan, dan mengerjakan bambu; membuat pelupuh, saluran air, tali bambu, dan hasta karya sederhana.</li>
<li><strong>Madya:</strong> mengenal lima macam bambu; membuat sambungan memanjang, bersilang, dan huruf T dengan pasak; membuat dinding, pintu, timba sumur, pagar, serta alat perkemahan seperti rak, dapur, dan menara semboyan.</li>
<li><strong>Utama:</strong> membuat sambungan sudut miring, tiga batang, dan kait; tahu cara memasang bambu agar tidak patah; membuat bilik, kursi bambu, hiasan, gapura, meja perkemahan, dan gubuk jaga.</li>
</ul>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, mulai dari pekerjaan yang tidak butuh alat tajam: mengamplas, mengecat dengan cat air, dan merakit dari potongan yang sudah dibuat orang dewasa. Tambahkan alat ketika anak sudah matang dan pengawas siap.</li>
<li>Bambu pengikat tali tutus dan menara dapat dilatih bersama <a href="/bacaan/skk-berkemah-pramuka">SKK Berkemah</a>. Untuk konstruksi perkemahan, ikuti <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko</a>.</li>
<li>Siapkan kotak P3K dan pelajari penanganan luka: <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 6 dan 8.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-kayu", name: "juru kayu" }, { id: "juru-bambu", name: "juru bambu" }, { id: "keselamatan-alat", name: "keselamatan alat" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-logam-kulit-batu",
      slug: "skk-juru-logam-juru-kulit-dan-juru-batu-syarat-siaga-dan-purwa",
      permalinkSlug: "skk-juru-logam-juru-kulit-juru-batu",
      title: "SKK Juru Logam, Juru Kulit, dan Juru Batu: Syarat Siaga dan Purwa",
      kind: "artikel",
      excerpt: "Tiga SKK keterampilan bahan menurut SK Kwarnas 132/1979: Siaga merawat logam dan kulit serta memakai kaleng bekas, dan Penggalang menyusun bata dan membuat adukan, dengan catatan keselamatan.",
      thumbnailUrl: "/images/bacaan/skk-logam-kulit-batu.jpg",
      thumbnailAlt: "Ember kaleng, tas kulit, dan tumpukan bata merah.",
      content: `<p>Logam, kulit, dan batu adalah bahan tradisional yang masih dipakai sehari-hari. Tiga SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen menyatakan SKK Juru Batu tidak diadakan untuk Siaga. Artikel ini merangkum tingkat Siaga dan Purwa. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-logam-kulit-batu.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Ember kaleng, tas kulit, dan tumpukan bata merah."><figcaption>Logam, kulit, dan bata.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Tepi kaleng, solder, semen, dan alat tajam butuh pengawasan.</strong> Tepi kaleng bekas sangat tajam: dilipat atau diamplas orang dewasa. Solder dan alat panas hanya dipegang orang dewasa. Semen dan mortel bersifat basa dan menyakiti kulit dan mata, sehingga pakai sarung tangan, sepatu, dan kacamata. Tingkat Madya dan Utama memuat pekerjaan berisiko (menempa, mencairkan logam, menguliti dan menyamak kulit, dan sebagainya) yang tidak dirangkum di sini dan hanya layak diajarkan ahli.</p></aside>
<h2 id="logam">SKK Juru Logam</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Memelihara alat dari logam agar tidak mudah berkarat atau bocor.</li>
<li>Membersihkan perlengkapan logam seperti kuningan, aluminium, dan tembaga.</li>
<li>Memanfaatkan barang bekas kaleng untuk mainan atau keperluan rumah tangga, misalnya ember kecil atau gayung dari kaleng susu atau mentega.</li>
</ol>
<p><strong>Purwa:</strong> membersihkan dan memelihara barang logam; memperbaiki kerusakan kecil pada barang kaleng; memelihara dan memakai alat ringan (gunting seng, palu, tang, solder); membuat mainan atau peralatan rumah tangga dari logam bekas, misalnya lampu minyak, pigura, atau cermin.</p>
<h2 id="kulit">SKK Juru Kulit</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Memelihara barang dari kulit (tas, sepatu) dengan bahan pemeliharaan yang tepat.</li>
<li>Mengenal jenis, tanda, mutu, dan penggunaan berbagai macam kulit.</li>
<li>Melakukan pekerjaan ringan tukang kulit, misalnya menggambar pola di kulit, merekat, dan membuat lubang tali (mata itik).</li>
</ol>
<p><strong>Purwa:</strong> mengenal kulit dan memelihara barangnya; pekerjaan ringan seperti menggunting kulit menurut pola, membuat lubang, tali, dan merekat; atau membuat barang sederhana (pici, dompet, tas) dari kulit; memelihara dan memakai beberapa alat tukang kulit.</p>
<h2 id="batu">SKK Juru Batu (Penggalang ke atas)</h2>
<ul>
<li><strong>Purwa:</strong> menyusun lapisan bata merah untuk tembok setengah dan satu bata di ujung, sudut siku, pertemuan T, dan silang; mengetahui perbandingan bahan dan membuat adukan mortel; memakai alat tukang batu (mistar, penyiku, unting-unting, waterpas, sendok tukang); membaca gambar rencana bangunan.</li>
<li><strong>Madya:</strong> menyusun bata untuk tembok melengkung; memasang pondasi rumah dan kusen; membuat lantai plester semen.</li>
<li><strong>Utama:</strong> menyusun tembok satu setengah bata atau lebih, membuat sketsa pondasi, dan memasang tegel atau batu hias.</li>
</ul>
<p>Penegak dan Pandega ditambah syarat melatih Pramuka lain.</p>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, perawatan alat logam cukup membersihkan sendok, gayung, atau ember dengan bahan yang aman dan tidak memakai bahan kimia keras.</li>
<li>Kulit hewan: gunakan kulit sintetis atau sisa kulit dari pengrajin untuk berlatih, dan ajak pengrajin menjadi penguji ahli.</li>
<li>Batu bata untuk Penggalang cukup disusun tanpa mortel pada percobaan awal. Pembuatan adukan dilakukan bersama tukang berpengalaman.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>. Kerajinan lain: <a href="/bacaan/skk-menjahit-anyam-penjilid-buku">SKK Menjahit, Juru Anyam, dan Penjilid Buku</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 9, 10, dan 11.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[1],
      tags: [{ id: "skk", name: "SKK" }, { id: "juru-logam", name: "juru logam" }, { id: "juru-kulit", name: "juru kulit" }, { id: "juru-batu", name: "juru batu" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-dirgantara-lanjut",
      slug: "skk-dirgantara-lanjutan-konstruksi-pesawat-juru-motor-dan-navigasi-udara",
      permalinkSlug: "skk-dirgantara-lanjutan-konstruksi-motor-navigasi",
      title: "SKK Dirgantara Lanjutan: Konstruksi Pesawat, Juru Motor, dan Navigasi Udara",
      kind: "artikel",
      excerpt: "Tiga SKK dirgantara lanjutan menurut SK Kwarnas 132/1979: Siaga mengenal bagian, kemudi, dan mesin pesawat, dan Penggalang mempelajari gambar tiga pandangan, prinsip mesin, dan dasar navigasi.",
      thumbnailUrl: "/images/bacaan/skk-dirgantara-lanjut.jpg",
      thumbnailAlt: "Gambar teknik pesawat dari tiga pandangan di atas kertas kisi biru.",
      content: `<p>Setelah mengenal pesawat lewat <a href="/bacaan/skk-dirgantara-siaga-penggalang">tiga SKK dirgantara pertama</a>, ada tiga SKK lanjutan: Konstruksi Pesawat Udara, Juru Motor Pesawat Terbang, dan Navigasi Udara. Ketiganya di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979, dan bersifat pengetahuan, bukan praktik penerbangan. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan. Artikel ini merangkum tingkat Siaga dan Purwa.</p>
<figure><img src="/images/bacaan/skk-dirgantara-lanjut.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Gambar teknik pesawat dari tiga pandangan di atas kertas kisi biru."><figcaption>Pesawat dalam tiga pandangan.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Teori dan simulasi saja.</strong> Tidak ada bagian syarat Siaga atau Purwa yang meminta anak mengoperasikan mesin atau pesawat. Mesin model dan bahan bakarnya hanya dipegang orang dewasa. Kunjungan ke bengkel atau bandara hanya dengan izin dan pendamping.</p></aside>
<h2 id="konstruksi">SKK Konstruksi Pesawat Udara</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Menyebut bagian pokok pesawat terbang dan kegunaannya.</li>
<li>Menyebut bidang kemudi pesawat dan kegunaannya.</li>
<li>Menggambar pesawat terbang secara sederhana.</li>
</ol>
<p><strong>Purwa:</strong> menggambar pesawat dari tiga pandangan; mengetahui bahan rangka pesawat; memahami prinsip membuat pesawat; menerangkan bentuk badan pesawat monokok dan rangka (frame work). Madya menambah buku catatan, membuat model pesawat padat, dan mengetahui alat reparasi pesawat. Utama menjelaskan bagian pesawat secara keseluruhan, lampu pesawat, dan alat penggerak kemudi.</p>
<h2 id="motor">SKK Juru Motor Pesawat Terbang</h2>
<p><strong>Siaga</strong> harus:</p>
<ol>
<li>Membedakan pesawat bermesin jet dan mesin piston.</li>
<li>Menghitung jumlah mesin pada satu pesawat dari gambar atau pesawatnya.</li>
<li>Menyebut tipe pesawat yang mesinnya dipasang di badan dan di sayap (sedikitnya dua pesawat).</li>
<li>Menyebut sedikitnya 5 pesawat bermesin jet dan piston.</li>
</ol>
<p><strong>Purwa:</strong> mengetahui prinsip mesin dua langkah dan empat langkah; mengerti cara kerja mesin pesawat model; mengerti kegunaan mesin pada pesawat; menjelaskan instrumen mesin dan sistem mesin mobil maupun pesawat. Madya dan Utama masuk ke mesin piston, jet, roket, pendingin, penyalaan, dan bahan bakar. Rinciannya ada di dokumen asli.</p>
<h2 id="navigasi">SKK Navigasi Udara (Penggalang ke atas)</h2>
<p>Dokumen menyatakan SKK ini tidak ada untuk Siaga.</p>
<ul>
<li><strong>Purwa:</strong> tahu tiga cara bernavigasi; tahu true north dan compass north; mengerti arah angin di tanah dari tanda yang ditunjukkan; membaca peta jalan; tahu alat penunjuk arah angin di tanah.</li>
<li><strong>Madya:</strong> tahu 16 arah mata angin dan menunjukkan arah dengan derajat; memakai kompas; tahu istilah dasar navigasi udara seperti true course dan ground speed; tahu tanda peta udara; pernah cross country dengan kompas.</li>
<li><strong>Utama:</strong> mengerti istilah navigasi lanjutan; membaca peta topografi dan peta air; membuat peta pangkalan atau lapangan sebagai landasan darurat; memberi lima macam tanda di tanah untuk menunjukkan arah angin kepada pilot.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, buat kartu gambar pesawat jet dan baling-baling dan latih membedakannya lewat permainan tebak. Ajak menggambar pesawat dari depan, samping, dan atas dengan penggaris.</li>
<li>Untuk Navigasi Udara, latih kompas dan arah angin dengan jalur di lapangan sekolah. Sambungkan dengan <a href="/bacaan/skk-juru-peta-pengenal-cuaca">SKK Juru Peta dan Pengenal Cuaca</a>.</li>
<li>Istilah asing di dokumen asli (true course, ground speed, dan seterusnya) cukup diajarkan sebagai kosakata dasar, dengan contoh bergambar.</li>
<li>Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 35, 36, dan 37.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[4],
      tags: [{ id: "skk", name: "SKK" }, { id: "dirgantara", name: "dirgantara" }, { id: "navigasi-udara", name: "navigasi udara" }, { id: "konstruksi-pesawat", name: "konstruksi pesawat" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-07",
      publishedAt: "2026-12-07",
      id: "redaksi-skk-peternak-lebah",
      slug: "skk-peternak-lebah-mengenal-lebah-madu-dengan-aman",
      permalinkSlug: "skk-peternak-lebah",
      title: "SKK Peternak Lebah: Mengenal Lebah Madu dengan Aman",
      kind: "artikel",
      excerpt: "SKK Peternak Lebah menurut SK Kwarnas 132/1979: Siaga mengenal keluarga lebah madu, tanaman pakan, dan manfaatnya; Purwa membuat kotak lebah, dengan catatan alergi sengatan dan pendampingan peternak.",
      thumbnailUrl: "/images/bacaan/skk-lebah.jpg",
      thumbnailAlt: "Kotak sarang lebah dengan beberapa lebah terbang di dekat bunga.",
      content: `<p>Lebah madu menyerbuki tanaman dan menghasilkan madu, jadi SKK Peternak Lebah mengajarkan anak untuk menghargai serangga. SKK ini ada di bidang keterampilan dan teknik pembangunan (tanda hijau) dalam Keputusan Kwartir Nasional Nomor 132 Tahun 1979. Dokumen berumur 1979; tanyakan ke kwartir setempat bila ada pembaruan.</p>
<figure><img src="/images/bacaan/skk-lebah.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kotak sarang lebah dengan beberapa lebah terbang di dekat bunga."><figcaption>Mengenal lebah madu.</figcaption></figure>
<aside class="article-note" aria-label="Keselamatan"><p><strong>Tanyakan alergi sengatan lebih dulu.</strong> Anak yang pernah bengkak berat, sesak, atau pingsan setelah sengatan serangga tidak boleh ikut. Kegiatan hanya bersama peternak berpengalaman dengan pakaian pelindung, dan tidak menyentuh atau mengusik sarang liar. Jika ada tanda reaksi berat (sesak, bengkak di wajah, pusing), segera cari bantuan medis. Lihat <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>.</p></aside>
<h2 id="siaga">Syarat untuk Siaga</h2>
<ol>
<li>Mengenal tiga anggota keluarga lebah madu.</li>
<li>Mengenal tanaman pangan lebah madu.</li>
<li>Mengenal manfaat hasil lebah madu.</li>
<li>Membantu memelihara satu keluarga lebah madu sedikitnya dua bulan.</li>
</ol>
<h2 id="tingkat">Penggalang, Penegak, dan Pandega</h2>
<ul>
<li><strong>Purwa:</strong> mengenal isi sarang dan tata cara kehidupan lebah madu; membuat kotak lebah madu; memindahkan keluarga lebah dari tempat lain ke kotak (hanya oleh peternak berpengalaman); mengenal manfaat lebah bagi pertanian.</li>
<li><strong>Madya:</strong> membersihkan kotak lebah; memakai alat peternakan lebah; mengambil madu dari sarang; memelihara satu keluarga lebah sedikitnya 6 bulan; menjelaskan faktor yang memengaruhi hasil madu.</li>
<li><strong>Utama:</strong> mengirim paket lebah dan ratu lebah; menternakkan ratu lebah; menyelenggarakan usaha peternakan dengan pembukuan.</li>
<li>Penegak dan Pandega ditambah syarat melatih Pramuka lain.</li>
</ul>
<h2 id="saran">Saran redaksi</h2>
<p>Bagian ini pendapat redaksi, bukan isi keputusan.</p>
<ul>
<li>Untuk Siaga, kunjungi peternakan lebah bersama pembina dan peternak, mengamati dari jarak aman. Anak dapat membantu menanam bunga pakan lebah di kebun sekolah.</li>
<li>Butir Siaga &ldquo;membantu memelihara&rdquo; sebaiknya dibatasi pada mencatat, menyiapkan air gula, atau menyiapkan tanaman pakan, dan bukan membuka kotak lebah. Pembukaan, pemindahan, dan pemanenan dilakukan orang dewasa.</li>
<li>Pastikan akses cepat ke fasilitas kesehatan dan kotak P3K selama kegiatan.</li>
<li>Hubungkan dengan <a href="/bacaan/skk-juru-kebun-pengumpul-siaga">SKK Juru Kebun</a> dan <a href="/bacaan/aksi-lingkungan-pramuka">aksi lingkungan Pramuka</a>. Aturan dasar SKK: <a href="/bacaan/juknis-kecakapan-khusus-tkk">Petunjuk Penyelenggaraan Kecakapan Khusus</a>.</li>
</ul>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Kecapakan-Khusus-TKK-SKK-1976-dan-1979.pdf">Syarat-syarat dan Gambar-gambar Tanda Kecakapan Khusus, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132 Tahun 1979</a>, terbitan Kwarnas, Lampiran II bidang IV butir 3.</li>
</ul>
<p><em>Ringkasan dan adaptasi oleh Redaksi Pramuka.net. Rujuk dokumen asli dan kwartir setempat untuk ketentuan terbaru.</em></p>`,
      category: categories[3],
      tags: [{ id: "skk", name: "SKK" }, { id: "peternak-lebah", name: "peternak lebah" }, { id: "lebah-madu", name: "lebah madu" }, { id: "pramuka-siaga", name: "Pramuka Siaga" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-lomba-tingkat-regu-penggalang",
      slug: "lomba-tingkat-regu-penggalang-cara-menyiapkan-regu-berprestasi",
      permalinkSlug: "lomba-tingkat-regu-penggalang",
      title: "Lomba Tingkat Regu Penggalang: Cara Menyiapkan Regu agar Berprestasi",
      kind: "artikel",
      excerpt: "Panduan menyiapkan regu Penggalang untuk Lomba Tingkat (LT): tiga kelompok penilaian, makna istilah berprestasi, regu utuh, rencana persiapan delapan minggu, dan kesalahan umum pembina.",
      thumbnailUrl: "/images/bacaan/lomba-tingkat-regu-penggalang.jpg",
      thumbnailAlt: "Enam tenda regu dengan panji berwarna dan menara pionering di padang rumput pagi hari.",
      content: `<p>Setiap tahun, ribuan regu Pramuka Penggalang berangkat ke Lomba Tingkat (LT) dengan satu pertanyaan di kepala pembinanya: <em>apa yang sebenarnya dinilai?</em> Banyak regu menghabiskan minggu-minggu terakhir untuk melatih satu-dua mata lomba yang dianggap menentukan, lalu terkejut ketika hasilnya ditentukan oleh hal lain. Artikel ini membahas cara menyiapkan regu untuk Lomba Tingkat Regu Penggalang berdasarkan dua dokumen resmi Kwartir Nasional, yaitu petunjuk penyelenggaraan tahun 1978 dan petunjuk pelaksanaan LT-V 2023, lalu menerjemahkannya menjadi rencana latihan yang bisa dijalankan satu gugus depan. Selalu rujuk juklak LT dari kwartir penyelenggara tahun ini, karena angka dan syarat bisa berubah.</p>
<figure><img src="/images/bacaan/lomba-tingkat-regu-penggalang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Enam tenda regu dengan panji berwarna dan menara pionering di padang rumput pagi hari."><figcaption>Regu yang siap adalah regu yang terbiasa, bukan regu yang baru berlatih seminggu.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> LT menilai kebiasaan regu sehari-hari. Nilai kelompok mental, agama, patriotisme, dan sikap bermasyarakat diprioritaskan di atas keterampilan dan pengetahuan. Mulailah dari buku regu dan kebiasaan, bukan dari trik lomba.</p></aside>
<h2 id="apa-itu-lt">Apa itu LT, dan mengapa bukan sekadar lomba</h2>
<p>Keputusan Kwartir Nasional Nomor 033/KN/78 (15 April 1978) mendefinisikan LT sebagai pertemuan regu-regu Penggalang dengan acara kreatif, rekreatif, dan edukatif dalam bentuk perlombaan. Kegiatan itu dipakai untuk mengevaluasi dan meningkatkan kecakapan Penggalang. Tujuannya dirumuskan sebagai pembinaan penghayatan kode kehormatan serta persaudaraan dan persatuan di kalangan Penggalang. Perhatikan urutannya: tujuan pertama bukan juara, melainkan penghayatan nilai.</p>
<p>Keputusan yang sama memilih istilah <em>berprestasi</em> sebagai pengganti <em>menang</em> dan <em>juara</em>, dengan alasan agar peserta tidak semata-mata mengejar kemenangan, melainkan meningkatkan prestasi serta kesehatan mental dan fisik. Petunjuk pelaksanaan LT-V 2023 masih memakai bahasa yang sama: regu yang lolos disebut Regu Berprestasi, dan tingkat tertingginya Regu Berprestasi Tinggi. Pesannya konsisten: lomba adalah alat pendidikan.</p>
<h2 id="jenjang">Lima jenjang LT</h2>
<p>LT berjenjang dari gugus depan sampai nasional. Tabel berikut merangkum ketentuan dasar dalam keputusan 1978. Frekuensi di kolom terakhir adalah batas minimal pada dokumen itu; kalender sekarang ditetapkan oleh kwartir masing-masing.</p>
<div class="article-table" role="region" aria-labelledby="tabel-jenjang-lt" tabindex="0">
<table>
<caption id="tabel-jenjang-lt">Jenjang Lomba Tingkat Regu Penggalang menurut SK Kwarnas 033/KN/78.</caption>
<thead><tr><th scope="col">Jenjang</th><th scope="col">Tingkat</th><th scope="col">Diikuti oleh</th><th scope="col">Frekuensi minimal (1978)</th></tr></thead>
<tbody>
<tr><th scope="row">LT-I</th><td>Pasukan atau gugus depan</td><td>Semua regu Penggalang di pasukan itu</td><td>Sedikitnya sekali dalam 4 bulan</td></tr>
<tr><th scope="row">LT-II</th><td>Kecamatan (kini kwartir ranting)</td><td>Regu berprestasi dari LT-I</td><td>Sedikitnya sekali setahun</td></tr>
<tr><th scope="row">LT-III</th><td>Kabupaten atau kota (kwartir cabang)</td><td>Regu berprestasi dari LT-II</td><td>Sedikitnya sekali setahun</td></tr>
<tr><th scope="row">LT-IV</th><td>Provinsi (kwartir daerah)</td><td>Regu berprestasi dari jenjang di bawahnya</td><td>Sedikitnya sekali dalam 2 tahun</td></tr>
<tr><th scope="row">LT-V</th><td>Nasional</td><td>Regu berprestasi dari LT-IV</td><td>Sedikitnya sekali dalam 2 tahun</td></tr>
</tbody>
</table>
</div>
<p>Fakta penting yang sering terlewat: LT-I diselenggarakan oleh pembina gugus depan sendiri. Jadi seluruh kebiasaan menyiapkan LT bisa dilatih di rumah sendiri, tanpa menunggu undangan dari kwartir.</p>
<h2 id="penilaian">Tiga kelompok penilaian dan urutan prioritasnya</h2>
<p>Seluruh kegiatan LT dinilai dalam tiga kelompok. Kelompok Satu memuat mental, agama, patriotisme, dan sikap bermasyarakat. Kelompok Dua memuat keterampilan dan kecakapan, ketangkasan, karya dan usaha, serta praktik ketatalaksanaan regu. Kelompok Tiga memuat pengetahuan, kesehatan, kebersihan, dan kerapian. Materinya bersumber dari syarat kecakapan umum (SKU) dan kegiatan rutin latihan di satuan masing-masing, termasuk data tata laksana regu.</p>
<p>Aturan yang paling berpengaruh ada di cara menentukan hasil. Nilai tiap kelompok dijumlahkan menjadi nilai akhir, lalu penekanan diberikan pertama pada Kelompok Satu, kedua pada Kelompok Dua, dan terakhir Kelompok Tiga. Contoh dalam dokumen: tiga regu sama-sama mengumpulkan 150 poin, tetapi regu dengan nilai Kelompok Satu tertinggi (60) yang ditetapkan sebagai Regu Berprestasi Tinggi, mengalahkan regu dengan nilai Kelompok Dua atau Tiga yang lebih tinggi. Artinya, regu yang cekatan tetapi saling menjatuhkan, curang, atau tidak peduli sesama bisa kalah dari regu yang lebih lambat tetapi kompak dan jujur.</p>
<p>Konsekuensi praktisnya: bagi waktu latihan menurut bobot nilai, bukan menurut kesenangan. Jika semua latihan habis untuk tali-temali dan pionering (Kelompok Dua), siapkan juga waktu untuk kerja sama regu, kejujuran, ibadah, dan kepedulian sosial.</p>
<h2 id="persyaratan">Persyaratan regu: contoh dari dua dokumen</h2>
<p>Syarat peserta berubah mengikuti keputusan penyelenggara. Perbandingan berikut menunjukkan bahwa ada hal yang tetap dan ada yang berganti.</p>
<div class="article-table" role="region" aria-labelledby="tabel-syarat-lt" tabindex="0">
<table>
<caption id="tabel-syarat-lt">Contoh syarat regu peserta.</caption>
<thead><tr><th scope="col">Hal</th><th scope="col">SK 033/KN/78</th><th scope="col">Juklak LT-V 2023</th></tr></thead>
<tbody>
<tr><th scope="row">Jumlah anggota</th><td>8 sampai 10 orang</td><td>6 sampai 8 orang</td></tr>
<tr><th scope="row">Usia</th><td>11 tahun dan belum 16 tahun</td><td>11 sampai 15 tahun, belum 16 tahun pada tanggal yang ditentukan</td></tr>
<tr><th scope="row">Keanggotaan regu</th><td>Anggota tetap</td><td>Regu utuh sejak LT-I; pergantian hanya karena meninggal dunia atau pindah domisili dan dicatat di buku registrasi atau logbook regu</td></tr>
<tr><th scope="row">Bukti pencapaian</th><td>Tanda kecakapan disertai keterangan resmi dari pembina</td><td>SK, piagam, dan foto kegiatan dari LT-I sampai LT-IV</td></tr>
<tr><th scope="row">Pembina pendamping</th><td>Dari pembina gugus depan</td><td>Satu orang, pembina satuan yang mendampingi sejak LT-I, dengan surat tugas</td></tr>
</tbody>
</table>
</div>
<p>Dua pelajaran di sini. Pertama, konsep <em>regu utuh</em> membuat susunan regu tidak bisa diganti seenaknya menjelang lomba, jadi bina regu sejak awal. Kedua, bukti dokumen (SK, piagam, foto, logbook) dipersyaratkan sejak jenjang paling bawah, sehingga kebiasaan mencatat harus dimulai di LT-I.</p>
<h2 id="delapan-minggu">Rencana persiapan delapan minggu</h2>
<p>Berikut kerangka yang bisa disesuaikan. Ini rancangan redaksi, bukan ketentuan resmi.</p>
<div class="article-table" role="region" aria-labelledby="tabel-rencana-lt" tabindex="0">
<table>
<caption id="tabel-rencana-lt">Rencana persiapan regu selama delapan minggu.</caption>
<thead><tr><th scope="col">Minggu</th><th scope="col">Fokus</th><th scope="col">Bukti yang dicatat</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Audit regu: siapa bisa apa; bagi peran tetap</td><td>Tabel peran di buku regu</td></tr>
<tr><th scope="row">2</th><td>Kelompok Satu: Satya, Darma, piket ibadah, kerja sama</td><td>Catatan kebiasaan harian regu</td></tr>
<tr><th scope="row">3</th><td>Tata laksana regu: administrasi, uang kas, program</td><td>Buku regu terisi rapi</td></tr>
<tr><th scope="row">4</th><td>Kemah ringan semalam: tenda, dapur, kebersihan</td><td>Foto dan evaluasi regu</td></tr>
<tr><th scope="row">5</th><td>Keterampilan: tali-temali, pionering, kompas, sandi</td><td>Daftar keterampilan per anggota</td></tr>
<tr><th scope="row">6</th><td>Ketangkasan dan kesehatan: jalan jauh, P3K dasar</td><td>Catatan latihan dan kondisi fisik</td></tr>
<tr><th scope="row">7</th><td>Gladi bersih mini-LT antarregu di gugus depan</td><td>Nilai dan umpan balik tertulis</td></tr>
<tr><th scope="row">8</th><td>Perbaikan, istirahat cukup, cek perlengkapan</td><td>Daftar periksa dokumen dan peralatan</td></tr>
</tbody>
</table>
</div>
<p>Untuk Kelompok Satu, ide latihan ada di <a href="/bacaan/latihan-pramuka-siaga-mengamalkan-dwi-satya-dwidarma">latihan mengamalkan Satya dan Darma</a> dan <a href="/bacaan/peran-anggota-regu">membagi peran agar semua anggota regu belajar</a>. Untuk administrasi, lihat <a href="/bacaan/administrasi-regu-penggalang">administrasi regu Penggalang</a> dan <a href="/bacaan/buku-saku-regu">buku saku regu</a>. Contoh program mingguannya ada di <a href="/bacaan/program-latihan-mingguan-penggalang">program latihan mingguan Penggalang</a>.</p>
<h2 id="keselamatan">Kondisi fisik dan keselamatan</h2>
<p>LT berbentuk perkemahan dan menuntut stamina. Petunjuk pelaksanaan LT-V 2023 menegaskan tujuan agar kegiatan berlangsung baik, aman, nyaman, dan selamat, dan mensyaratkan pembina pendamping memiliki sertifikat Safe From Harm. Dalam persiapan, biasakan regu membawa peralatan sendiri dalam satu kali angkut, karena juklak itu menyebut seluruh perlengkapan pribadi dan regu harus dapat diangkut peserta sekaligus. Latih jalan jauh bertahap, cek kondisi kesehatan setiap anggota, dan ikuti <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a>.</p>
<h2 id="kesalahan">Lima kesalahan umum pembina</h2>
<ol>
<li><strong>Melatih trik, bukan kebiasaan.</strong> Skor Kelompok Satu lahir dari perilaku sehari-hari, yang tidak bisa dilatih dalam seminggu.</li>
<li><strong>Pembina yang mengerjakan.</strong> Lomba menilai regu, bukan pembinanya. Biarkan Pemimpin Regu memimpin, sesuai sistem beregu yang menjadi dasar LT.</li>
<li><strong>Menukar anggota menjelang lomba.</strong> Itu bertentangan dengan semangat regu utuh dan bisa mendiskualifikasi regu.</li>
<li><strong>Administrasi ditulis belakangan.</strong> Dokumen yang disusun malam sebelum berangkat biasanya tidak sinkron dengan kenyataan.</li>
<li><strong>Memperlakukan kekalahan sebagai aib.</strong> Regu yang tidak lolos tetap memperoleh pengalaman, sahabat, dan catatan perbaikan, tiga hal yang disebut sebagai sasaran LT.</li>
</ol>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah LT hanya untuk Penggalang?</h3>
<p>Ya. Keputusan 1978 mengatur LT sebagai lomba tingkat regu Pramuka Penggalang. Golongan lain memiliki bentuk kegiatan sendiri.</p>
<h3>Apakah regu putra dan putri berlomba bersama?</h3>
<p>Keputusan 1978 menyebut pelaksanaan putra dan putri dilakukan secara terpisah, boleh pada waktu dan tempat yang sama bila perlu, dengan perkemahan terpisah.</p>
<h3>Berapa lama LT berlangsung?</h3>
<p>Menurut keputusan 1978, tidak kurang dari tiga hari dan tidak lebih dari lima hari (LT-I antara satu sampai lima hari). Juklak tahun berjalan menentukan jadwal sesungguhnya.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-33-KN-1978-PP-Lomba-Tingkat.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 033/KN/78 Tahun 1978 tentang Petunjuk Penyelenggaraan Lomba Tingkat Regu Pramuka Penggalang</a>.</li>
<li><a href="https://pramuka.or.id/files/document/Juklak-LT-2023.pdf">Petunjuk Pelaksanaan Gerakan Pramuka Nomor 017 Tahun 2022 tentang Lomba Tingkat Regu Pramuka Penggalang Lima Tahun 2023</a>.</li>
<li>Pengantar persiapan LT-IV dari sudut berita daerah: <a href="https://pramukajogja.or.id/jangan-hanya-paham-juklak-siapkan-fisik-hingga-mental-di-lt-iv-2026-kwarda-diy/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai tafsir praktis. Dokumen 1978 adalah dokumen lama dan juklak tahun berjalan dari kwartir penyelenggara selalu menjadi rujukan utama.</em></p>`,
      category: categories[2],
      tags: [{ id: "lomba-tingkat", name: "Lomba Tingkat" }, { id: "lt", name: "LT" }, { id: "pramuka-penggalang", name: "Pramuka Penggalang" }, { id: "regu-berprestasi", name: "regu berprestasi" }, { id: "kwarnas", name: "Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-guru-jadi-pembina-pramuka",
      slug: "guru-jadi-pembina-pramuka-rencana-satu-semester-realistis",
      permalinkSlug: "guru-jadi-pembina-pramuka",
      title: "Guru Jadi Pembina Pramuka: Rencana Satu Semester yang Realistis",
      kind: "artikel",
      excerpt: "Panduan untuk guru yang ditugasi membina Pramuka: dasar dalam UU 12/2010, rencana 16 pertemuan, cara mendelegasikan ke Pemimpin Regu, jenjang kursus KMD dan KML, dan tanda-tanda kelelahan.",
      thumbnailUrl: "/images/bacaan/guru-pembina-pramuka-dua-ruang.jpg",
      thumbnailAlt: "Meja guru dengan buku, papan tulis bertuliskan rencana semester, dan tenda dengan api unggun di padang rumput.",
      content: `<p>Di banyak sekolah, penugasan sebagai pembina Pramuka datang bersama surat tugas awal tahun ajaran, bukan lewat pilihan pribadi. Sebagian guru menyambutnya sebagai panggilan, sebagian lain sebagai beban tambahan di atas jam mengajar, administrasi, dan ujian. Kedua sikap itu wajar. Yang penting adalah bagaimana tugas itu dijalankan agar anak-anak tetap belajar dan guru tidak kehabisan tenaga. Artikel ini menawarkan rencana satu semester yang realistis untuk guru pembina, dengan landasan hukum yang jelas dan langkah-langkah yang bisa dimulai pekan depan.</p>
<figure><img src="/images/bacaan/guru-pembina-pramuka-dua-ruang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja guru dengan buku, papan tulis bertuliskan rencana semester, dan tenda dengan api unggun di padang rumput."><figcaption>Dua ruang belajar yang saling melengkapi: kelas dan lapangan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pembina adalah tenaga pendidik dengan peran yang diatur undang-undang. Ia tidak perlu mengerjakan semuanya sendiri. Rencanakan satu semester sejak awal, serahkan teknis harian ke Pemimpin Regu, dan ikuti kursus agar bekal tidak berhenti di satu pelatihan.</p></aside>
<h2 id="dasar">Apa yang dikatakan undang-undang tentang pembina</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka menyebut tenaga pendidik dalam pendidikan kepramukaan terdiri atas pembina, pelatih, pamong, dan instruktur (Pasal 14 ayat 1). Tenaga pendidik itu harus memenuhi persyaratan standar tenaga pendidik (ayat 2). Evaluasi terhadap peserta didik dilakukan oleh pembina (Pasal 17 ayat 3). Metode belajar kepramukaan sendiri mencakup kehadiran orang dewasa yang memberikan dorongan dan dukungan (Pasal 7 ayat 3 huruf f). Peserta didik juga berhak mendapat perlindungan selama mengikuti kegiatan (Pasal 38 huruf d).</p>
<p>Dari kutipan ini ada tiga pesan untuk guru. Pertama, menjadi pembina adalah peran pendidik, bukan sekadar menjaga anak berkumpul. Kedua, peran itu menuntut kompetensi yang diakui, sehingga mengikuti kursus bukan formalitas. Ketiga, orang dewasa yang hadir tugasnya mendorong dan mendukung, bukan mengambil alih. Pesan ketiga sekaligus meringankan beban: pembina yang baik justru memberi ruang kepada anak.</p>
<h2 id="kursus">Jenjang kursus yang perlu diketahui</h2>
<p>Kwartir Nasional menyelenggarakan Kursus Pembina Pramuka Mahir Tingkat Dasar (KMD) sebagai pintu masuk bagi calon pembina, dan Kursus Pembina Pramuka Mahir Tingkat Lanjutan (KML) sebagai tahap berikutnya. Pelatih pembina mengasuh kursus-kursus itu. Bila Anda ditugasi tetapi belum mengikuti KMD, daftarkan diri ke kwartir ranting atau kwartir cabang setempat. Ringkasan jenjang ada di halaman <a href="/program/kursus-pembina">Program Kursus Pembina</a>. Bagi guru yang sudah KMD, KML adalah langkah untuk mendalami golongan yang dibina.</p>
<h2 id="rencana">Rencana 16 pertemuan dalam satu semester</h2>
<p>Satu semester biasanya cukup untuk sekitar 14 sampai 18 pertemuan latihan setelah dikurangi libur dan ujian. Tabel berikut mengasumsikan 16 pertemuan berdurasi sekitar 90 sampai 120 menit untuk Pramuka Penggalang. Ini rancangan redaksi, bukan ketentuan resmi, dan mudah diadaptasi untuk golongan lain.</p>
<div class="article-table" role="region" aria-labelledby="tabel-rencana-guru" tabindex="0">
<table>
<caption id="tabel-rencana-guru">Kerangka 16 pertemuan latihan.</caption>
<thead><tr><th scope="col">Pertemuan</th><th scope="col">Fokus</th><th scope="col">Bentuk</th></tr></thead>
<tbody>
<tr><th scope="row">1 sampai 2</th><td>Pemetaan peserta, pembentukan regu, pemilihan Pemimpin Regu</td><td>Permainan perkenalan dan musyawarah regu</td></tr>
<tr><th scope="row">3 sampai 4</th><td>Satya dan Darma Pramuka serta tata tertib bersama</td><td>Diskusi kasus kecil dan latihan upacara singkat</td></tr>
<tr><th scope="row">5 sampai 8</th><td>Syarat Kecakapan Umum tahap awal (tali-temali, sandi, P3K dasar)</td><td>Pos berputar, tiap regu mengajar regu lain</td></tr>
<tr><th scope="row">9</th><td>Evaluasi tengah semester dan penyesuaian program</td><td>Rapat dewan pasukan bersama Pemimpin Regu</td></tr>
<tr><th scope="row">10 sampai 13</th><td>Keterampilan lanjutan dan kegiatan di luar kelas</td><td>Penjelajahan sekolah, kebun regu, atau bakti kecil</td></tr>
<tr><th scope="row">14</th><td>Kemah ringan atau perkemahan Jumat-Sabtu</td><td>Satu malam di sekolah atau bumi perkemahan terdekat</td></tr>
<tr><th scope="row">15</th><td>Ujian SKU dan pengakuan pencapaian</td><td>Diuji pembina; catat di buku saku regu</td></tr>
<tr><th scope="row">16</th><td>Evaluasi semester dan rencana semester berikut</td><td>Refleksi regu dan laporan singkat ke orang tua</td></tr>
</tbody>
</table>
</div>
<p>Tempel rencana ini di papan sekolah dan kirimkan ke kepala sekolah sejak awal semester, supaya latihan selaras dengan kalender akademik. Program ringkas yang terencana sejak awal jauh lebih mudah dijalankan daripada kegiatan insidental menjelang ujian. Contoh materi per pertemuan tersedia di <a href="/bacaan/program-latihan-mingguan-penggalang">program latihan mingguan Penggalang</a>.</p>
<h2 id="delegasi">Cara mendelegasikan tanpa melepas tanggung jawab</h2>
<p>Sistem among dalam UU 12/2010 (Pasal 10) menuntut pendidik berada di depan sebagai teladan, di tengah membangun kemauan, dan di belakang mendorong kemandirian. Dalam praktik guru pembina:</p>
<ul>
<li><strong>Beri Pemimpin Regu tugas nyata.</strong> Mintalah mereka memimpin pembukaan, membagi tugas regu, dan mengisi absensi. Pembina memeriksa dan memberi umpan balik singkat di akhir.</li>
<li><strong>Gunakan rotasi.</strong> Tiap pertemuan, satu regu bertugas sebagai penyaji pos. Beban persiapan pembina turun dan anak belajar lebih dalam dengan mengajar.</li>
<li><strong>Pisahkan keputusan.</strong> Keselamatan dan hal-hal yang berisiko tetap keputusan pembina. Memilih permainan, nama regu, dan pembagian tugas bisa diputuskan regu.</li>
</ul>
<p>Rujukan peran dalam regu ada di <a href="/bacaan/peran-anggota-regu">membagi peran agar semua anggota regu ikut belajar</a>, dan rencana pelatihan khusus Pemimpin Regu ada di <a href="/bacaan/melatih-pemimpin-regu-penggalang">melatih Pemimpin Regu Penggalang</a>.</p>
<h2 id="integrasi">Mengintegrasikan nilai kepramukaan ke kelas</h2>
<p>Nilai kepramukaan menurut UU 12/2010 Pasal 8 mencakup keimanan dan ketakwaan, kecintaan pada alam dan sesama, kecintaan pada tanah air, kedisiplinan dan keberanian, tolong-menolong, tanggung jawab, jernih dalam berpikir, hemat dan cermat, serta rajin dan terampil. Banyak di antaranya bisa dipraktikkan di kelas: piket yang adil, kerja kelompok bergilir memimpin, dan kebiasaan membereskan alat. Dengan begitu pembinaan karakter tidak hanya hidup pada jam latihan sore.</p>
<h2 id="mulai">Tiga langkah untuk pekan ini</h2>
<p>Jika semester sudah berjalan dan rencana belum ada, jangan menunggu semester depan. Pertama, tuliskan nama anak, regu, dan satu kekuatan tiap anak di selembar kertas, sehingga Anda memulai dari manusia, bukan dari materi. Kedua, jadwalkan rapat sepuluh menit dengan para Pemimpin Regu untuk meminta mereka memilih satu kegiatan yang ingin dipimpin pada pertemuan berikutnya. Ketiga, kirim pesan singkat kepada orang tua berisi jadwal latihan, perlengkapan, dan nama kontak pembina. Tiga langkah kecil ini sering lebih berdampak daripada dokumen rencana yang panjang.</p>
<h2 id="tanda">Tanda-tanda Anda perlu bantuan</h2>
<ul>
<li>Latihan sering dibatalkan karena guru kelelahan atau bentrok jadwal.</li>
<li>Semua urusan administrasi, mulai dari absensi sampai dokumentasi, ditangani satu orang.</li>
<li>Anak-anak menunggu perintah pembina untuk hal yang bisa mereka putuskan sendiri.</li>
</ul>
<p>Solusinya sederhana tetapi sering terlewat: ajak guru lain, alumni Pramuka, atau Pramuka Penegak dan Pandega sekolah sebagai pendamping, dan hubungi kwartir ranting setempat untuk mentor. Sekolah juga dapat membantu dengan memberi penghargaan proporsional atas jam pengabdian pembina di luar jam mengajar. Pemerintah dan pemerintah daerah menurut Pasal 36 UU 12/2010 bertugas membantu ketersediaan tenaga, dana, dan fasilitas pendidikan kepramukaan.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah guru wajib bersertifikat KMD?</h3>
<p>UU mensyaratkan tenaga pendidik memenuhi persyaratan standar. Bentuk dan prosedur sertifikasi diatur Kwartir Nasional, sehingga rujuklah kwartir setempat untuk syarat terkini.</p>
<h3>Bolehkah pembina laki-laki membina Pramuka putri?</h3>
<p>UU menyebut satuan terpisah antara putra dan putri sebagai salah satu unsur metode (Pasal 7 ayat 3 huruf h). Pastikan ada pendamping dewasa yang sesuai, sebagaimana kebijakan perlindungan anak di kwartir Anda.</p>
<h3>Bagaimana bila sekolah tidak punya dana?</h3>
<p>Iuran anggota sesuai kemampuan dan sumbangan masyarakat yang tidak mengikat adalah sumber keuangan menurut Pasal 43, dengan pengelolaan yang transparan, tertib, dan akuntabel. Catat dan laporkan semua pemasukan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 7, 8, 10, 14, 17, 36, 38, dan 43.</li>
<li><a href="https://pramuka.or.id/files/document/SK-200-2011-Panduan-Kursus-Pembina-Pramuka-Mahir.pdf">Panduan Kursus Pembina Pramuka Mahir Tingkat Dasar (SK Kwarnas 200 Tahun 2011)</a>.</li>
<li>Refleksi tentang peran ganda guru dan pembina: <a href="https://pramukajogja.or.id/pengabdian-ganda-di-ruang-kelas-dan-lapangan-refleksi-hari-guru-bagi-pembina-pramuka/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Tabel rencana adalah rancangan redaksi dan perlu disesuaikan dengan kalender sekolah serta arahan kwartir setempat.</em></p>`,
      category: categories[6],
      tags: [{ id: "guru-pembina", name: "guru pembina" }, { id: "pembina-pramuka", name: "pembina Pramuka" }, { id: "kmd", name: "KMD" }, { id: "rencana-latihan", name: "rencana latihan" }, { id: "uu-12-2010", name: "UU 12/2010" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-humas-gugus-depan",
      slug: "humas-gugus-depan-siaran-pers-kegiatan-pramuka-dan-etika-foto-anak",
      permalinkSlug: "humas-gugus-depan-siaran-pers",
      title: "Humas Gugus Depan: Menyusun Siaran Pers Kegiatan Pramuka dan Menjaga Etika Foto Anak",
      kind: "artikel",
      excerpt: "Cara gugus depan menyusun siaran pers kegiatan Pramuka: kartu fakta, struktur piramida terbalik, contoh sebelum dan sesudah, hubungan dengan media, serta aturan foto dan data anak.",
      thumbnailUrl: "/images/bacaan/dokumentasi-berita-kegiatan-pramuka.jpg",
      thumbnailAlt: "Kamera dan buku catatan di atas meja kayu dengan api unggun yang kabur di belakangnya.",
      content: `<p>Kegiatan Pramuka sering selesai dengan cerita yang tidak pernah sampai ke orang yang membutuhkannya: orang tua yang ingin tahu apa yang dipelajari anaknya, kepala sekolah yang menimbang dukungan, dan masyarakat yang perlu mengetahui bahwa pendidikan karakter benar-benar berlangsung. Foto menumpuk di ponsel, berita tidak terbit, dan rekam jejak gugus depan hilang bersama pergantian pengurus. Artikel ini membahas cara gugus depan menyusun siaran pers yang sederhana, jujur, dan aman bagi anak, sehingga kegiatan tercatat sekaligus bisa dibagikan ke media.</p>
<figure><img src="/images/bacaan/dokumentasi-berita-kegiatan-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kamera dan buku catatan di atas meja kayu dengan api unggun yang kabur di belakangnya."><figcaption>Dokumentasi yang baik dimulai dari catatan, bukan dari kamera saja.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Siapkan kartu fakta sebelum acara, catat kutipan saat acara, dan tulis siaran pers sehari setelahnya dengan struktur piramida terbalik. Setiap foto dan nama anak melewati aturan perlindungan sebelum dipublikasikan.</p></aside>
<h2 id="mengapa">Mengapa gugus depan perlu humas</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 menyebut orang tua berhak mengawasi penyelenggaraan pendidikan kepramukaan dan memperoleh informasi tentang perkembangan anaknya (Pasal 40). Pengelolaan keuangan gerakan pramuka juga harus transparan, tertib, dan akuntabel (Pasal 44). Informasi kegiatan bukan hanya pelengkap citra, melainkan bagian dari akuntabilitas. Siaran pers yang jujur memberi orang tua dan pemangku kepentingan gambaran apa yang terjadi, siapa yang terlibat, dan manfaatnya bagi anak.</p>
<h2 id="kartu-fakta">Langkah 1: Kartu fakta sebelum acara</h2>
<p>Kesulitan paling umum bukan kemampuan menulis, tetapi mencari data setelah acara selesai. Siapkan satu halaman berisi data pokok pada hari sebelum kegiatan. Tabel berikut dapat disalin ke berkas bersama pengurus.</p>
<div class="article-table" role="region" aria-labelledby="tabel-kartu-fakta" tabindex="0">
<table>
<caption id="tabel-kartu-fakta">Isi kartu fakta kegiatan.</caption>
<thead><tr><th scope="col">Bagian</th><th scope="col">Yang dicatat</th></tr></thead>
<tbody>
<tr><th scope="row">Identitas</th><td>Nama kegiatan, tema, tanggal, tempat, penyelenggara</td></tr>
<tr><th scope="row">Peserta</th><td>Golongan dan jumlah peserta (angka, tanpa data pribadi)</td></tr>
<tr><th scope="row">Narasumber</th><td>Nama dan jabatan tamu atau pemateri, ejaan yang benar</td></tr>
<tr><th scope="row">Tujuan</th><td>Dua kalimat tentang apa yang ingin dipelajari anak</td></tr>
<tr><th scope="row">Kontak</th><td>Satu orang penanggung jawab dan cara menghubunginya</td></tr>
<tr><th scope="row">Izin</th><td>Daftar anak yang foto atau namanya boleh dipublikasikan</td></tr>
</tbody>
</table>
</div>
<h2 id="catatan">Langkah 2: Catat saat acara berjalan</h2>
<p>Tunjuk satu pencatat, bukan seluruh panitia. Tugasnya sederhana: mencatat waktu, kejadian penting, dan dua atau tiga kutipan langsung dari narasumber atau peserta dengan izin mereka. Kutipan membuat berita hidup dan menjadi bukti bahwa tulisan didasarkan pada kejadian nyata. Hindari menciptakan kutipan setelah acara.</p>
<p>Agar tidak mengganggu kegiatan, gunakan catatan singkat di buku saku regu atau buku kegiatan gugus depan. Cerita yang lebih reflektif dapat ditulis anak-anak sendiri, misalnya dengan panduan <a href="/bacaan/menulis-cerita-latihan">menulis cerita latihan yang tidak sekadar daftar kegiatan</a>.</p>
<h2 id="struktur">Langkah 3: Susun dengan piramida terbalik</h2>
<p>Siaran pers yang baik menaruh hal terpenting di paragraf pertama dan makin ke bawah makin rinci. Urutan yang disarankan:</p>
<ol>
<li><strong>Judul</strong> maksimal sekitar 60 karakter, memuat kata kunci (misalnya &ldquo;perkemahan Jumat Sabtu Penggalang&rdquo;) dan kata kerja aktif.</li>
<li><strong>Teras berita (lead):</strong> satu sampai dua kalimat yang menjawab apa, siapa, kapan, dan di mana.</li>
<li><strong>Tubuh berita:</strong> alasan dan proses (mengapa dan bagaimana), disertai kutipan.</li>
<li><strong>Latar belakang:</strong> dua atau tiga kalimat tentang gugus depan atau program, agar pembaca baru memahami konteks.</li>
<li><strong>Penutup dan kontak:</strong> rencana kegiatan berikutnya dan satu nama kontak.</li>
</ol>
<h3>Contoh sebelum dan sesudah</h3>
<p><strong>Sebelum:</strong> &ldquo;Telah sukses digelar kegiatan perkemahan oleh gugus depan kami yang diikuti oleh banyak peserta dan berjalan dengan lancar sesuai rencana.&rdquo;</p>
<p><strong>Sesudah:</strong> &ldquo;Sebanyak 36 Pramuka Penggalang dari Gugus Depan 01-001 bermalam di halaman sekolah pada Sabtu (6/12) untuk berlatih mendirikan tenda dan memasak bersama. Pembina Rina menyebut latihan itu bertujuan agar tiap regu belajar membagi tugas tanpa disuruh.&rdquo; (Nama dan angka pada contoh ini fiktif.)</p>
<p>Perhatikan perbedaannya: versi kedua memuat angka, tindakan, tempat, tanggal, dan tujuan. Hindari klise seperti &ldquo;sukses digelar&rdquo; atau &ldquo;berjalan lancar&rdquo; kecuali ada bukti yang bisa disebut.</p>
<h2 id="etika">Langkah 4: Aturan foto dan data anak</h2>
<p>Peserta didik berhak mendapat perlindungan selama mengikuti kegiatan kepramukaan (UU 12/2010 Pasal 38 huruf d). Prinsip ini juga berlaku bagi jejak digital mereka. Terapkan daftar periksa berikut sebelum mengirim siaran pers:</p>
<ul>
<li><strong>Izin tertulis orang tua</strong> untuk foto atau nama anak, disimpan oleh gugus depan. Tanpa izin, gunakan foto dari belakang, siluet, atau foto kegiatan tanpa wajah.</li>
<li><strong>Nama panggilan atau nama regu</strong> lebih aman daripada nama lengkap. Jangan mencantumkan alamat rumah, nama sekolah dengan kelas, atau nomor telepon anak.</li>
<li><strong>Lokasi sensitif.</strong> Hindari menyebut waktu dan titik yang membuat anak mudah dilacak, misalnya jam tepat berjalan sendirian di rute tertentu.</li>
<li><strong>Seragam dan keadaan wajar.</strong> Jangan memublikasikan foto anak yang sedang berganti pakaian, sakit, atau menangis tanpa alasan pendidikan yang jelas.</li>
<li><strong>Hak koreksi.</strong> Sediakan satu kontak untuk menarik foto atau memperbaiki data bila orang tua keberatan.</li>
</ul>
<p>Ringkasan praktis ada di <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek sebelum mengunggah foto kegiatan Pramuka</a> dan <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a>.</p>
<h2 id="media">Langkah 5: Mengirim ke media dan kwartir</h2>
<p>Setelah naskah siap, kirim ke pengelola informasi kwartir ranting atau cabang, media lokal, dan portal sekolah. Praktik yang membantu:</p>
<ul>
<li>Kirim dalam 24 jam setelah acara sementara peristiwa masih segar.</li>
<li>Sertakan 3 sampai 5 foto terpilih dengan keterangan, bukan berkas mentah yang menumpuk.</li>
<li>Satu nama kontak yang dapat dihubungi, dengan nomor yang diangkat.</li>
<li>Tawarkan bahan yang berbeda untuk saluran berbeda: berita lengkap untuk portal, cuplikan untuk media sosial, ringkasan satu paragraf untuk grup orang tua.</li>
</ul>
<p>Ukurannya adalah manfaat bagi pembaca, bukan jumlah unggahan. Satu berita yang jujur dan rapi lebih berguna daripada sepuluh unggahan acak.</p>
<h2 id="jadwal">Ritme publikasi yang realistis</h2>
<p>Gugus depan tidak perlu menulis setiap hari. Ritme sederhana yang tahan lama: satu siaran pers untuk setiap kegiatan besar (perkemahan, pelantikan, bakti masyarakat), satu rangkuman bulanan untuk orang tua, dan satu arsip tahunan yang berisi daftar kegiatan, jumlah peserta, dan pencapaian SKU. Simpan semuanya dalam satu folder bersama yang dinamai menurut tanggal dan kegiatan, dengan cadangan di dua tempat. Dengan begitu, ketika pengurus berganti, riwayat gugus depan tidak ikut hilang, dan laporan ke kwartir bisa disusun dari bahan yang sudah ada.</p>
<h2 id="seo">Catatan untuk berita di situs sekolah atau gugus depan</h2>
<p>Bila memiliki situs, beberapa kebiasaan sederhana membantu pembaca menemukan berita: judul unik per berita, deskripsi singkat 120 sampai 160 karakter, teks alternatif pada foto yang menjelaskan isi gambar, serta tautan ke berita atau halaman terkait. Jangan menyalin berita media lain, karena isi duplikat tidak membantu pembaca maupun mesin pencari. Beri kredit dan tautan bila mengutip.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Siapa yang sebaiknya menjadi humas gugus depan?</h3>
<p>Satu orang dewasa sebagai penanggung jawab (pembina atau pengurus) dan satu Pramuka Penegak atau Pandega sebagai pencatat. Berikan tugas bergilir agar tidak bergantung pada satu orang.</p>
<h3>Apakah berita harus sempurna secara jurnalistik?</h3>
<p>Tidak. Berita yang jujur, jelas, dan tepat waktu lebih berguna daripada naskah yang tertahan berhari-hari demi kesempurnaan.</p>
<h3>Bagaimana jika orang tua menolak foto anak dipublikasikan?</h3>
<p>Hormati permintaan itu. Gunakan foto tanpa wajah atau tanpa anak tersebut, dan catat di daftar izin.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 38, 40, dan 44.</li>
<li>Pengantar tentang pentingnya mewartakan kegiatan oleh panitia: <a href="https://pramukajogja.or.id/jangan-cuma-sibuk-di-lapangan-tapi-lupa-mewartakan-catatan-internal-untuk-panitia-di-bumi-perkemahan/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan praktis. Contoh siaran pers memakai nama dan angka fiktif.</em></p>`,
      category: categories[4],
      tags: [{ id: "humas", name: "humas" }, { id: "siaran-pers", name: "siaran pers" }, { id: "dokumentasi", name: "dokumentasi" }, { id: "etika-foto-anak", name: "etika foto anak" }, { id: "gugus-depan", name: "gugus depan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-melatih-pemimpin-regu",
      slug: "melatih-pemimpin-regu-penggalang-program-dua-hari",
      permalinkSlug: "melatih-pemimpin-regu-penggalang",
      title: "Melatih Pemimpin Regu Penggalang: Program Dua Hari dan Rubrik Penilaian",
      kind: "artikel",
      excerpt: "Rancangan pelatihan dua hari bagi Pemimpin Regu Penggalang: tujuan, jadwal sesi, simulasi memimpin, rubrik lima kompetensi, dan cara menindaklanjuti di latihan mingguan.",
      thumbnailUrl: "/images/bacaan/melatih-pemimpin-regu-penggalang.jpg",
      thumbnailAlt: "Meja peta dengan kompas dan lentera, tunggul tempat duduk, dan panji regu di padang rumput.",
      content: `<p>Dalam sistem beregu, Pemimpin Regu (Pinru) adalah pembina pertama bagi anggotanya. Ia menentukan suasana regu, cara tugas dibagi, dan apakah anggota baru merasa diterima atau diabaikan. Namun di banyak gugus depan, Pinru dipilih lalu dibiarkan belajar sendiri sambil berjalan. Artikel ini menawarkan rancangan pelatihan dua hari yang dapat diselenggarakan oleh satu gugus depan atau beberapa gugus depan bersama, lengkap dengan jadwal, simulasi, dan rubrik penilaian. Rancangan ini adalah saran redaksi, bukan kurikulum resmi, dan perlu disesuaikan dengan kebutuhan gugus depan serta arahan kwartir setempat.</p>
<figure><img src="/images/bacaan/melatih-pemimpin-regu-penggalang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja peta dengan kompas dan lentera, tunggul tempat duduk, dan panji regu di padang rumput."><figcaption>Seorang Pinru belajar membaca peta, orang, dan situasi.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pinru perlu dilatih lima hal: komunikasi, pembagian peran, perencanaan, keselamatan, dan evaluasi. Dua hari cukup bila pelatihan didominasi praktik dan simulasi, dengan pembina berposisi di belakang sebagai pendorong.</p></aside>
<h2 id="dasar">Dasar: kepemimpinan yang tumbuh dari pengalaman</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 menyebut metode belajar kepramukaan dilaksanakan melalui interaksi antara lain kegiatan belajar sambil melakukan, kegiatan berkelompok, bekerja sama, dan berkompetisi, serta kehadiran orang dewasa yang memberikan dorongan dan dukungan (Pasal 7 ayat 3). Sistem among menuntut pendidik di depan sebagai teladan, di tengah membangun kemauan, dan di belakang mendorong kemandirian (Pasal 10 ayat 3). Dua pasal ini menjadi pegangan: Pinru belajar memimpin dengan memimpin, dan pembina mendampingi tanpa mengambil alih.</p>
<h2 id="tujuan">Tujuan pelatihan</h2>
<p>Setelah dua hari, setiap peserta diharapkan dapat:</p>
<ul>
<li>menyampaikan instruksi tiga kalimat dengan jelas dan sopan;</li>
<li>membagi peran regu secara adil dan mencatatnya;</li>
<li>menyusun rencana latihan regu berdurasi 60 menit;</li>
<li>mengenali tiga risiko dasar dalam kegiatan dan menghentikan kegiatan yang tidak aman;</li>
<li>memimpin evaluasi singkat yang membuat anggota merasa didengar.</li>
</ul>
<h2 id="jadwal">Jadwal dua hari</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jadwal-pinru" tabindex="0">
<table>
<caption id="tabel-jadwal-pinru">Contoh jadwal pelatihan Pemimpin Regu.</caption>
<thead><tr><th scope="col">Waktu</th><th scope="col">Sesi</th><th scope="col">Bentuk</th></tr></thead>
<tbody>
<tr><th scope="row">Hari 1, 08.00</th><td>Pembukaan dan kontrak belajar</td><td>Permainan perkenalan, kesepakatan bersama</td></tr>
<tr><th scope="row">Hari 1, 09.00</th><td>Peran Pinru: di depan, di tengah, di belakang</td><td>Diskusi kasus tiga situasi</td></tr>
<tr><th scope="row">Hari 1, 10.30</th><td>Komunikasi: instruksi tiga kalimat</td><td>Latihan berpasangan dengan umpan balik</td></tr>
<tr><th scope="row">Hari 1, 13.00</th><td>Membagi peran dan buku regu</td><td>Menyusun tabel peran dan jadwal piket</td></tr>
<tr><th scope="row">Hari 1, 15.00</th><td>Merancang latihan 60 menit</td><td>Menulis rencana di kartu; presentasi singkat</td></tr>
<tr><th scope="row">Hari 2, 08.00</th><td>Keselamatan dasar dan P3K sederhana</td><td>Pos praktik bersama pembina atau petugas kesehatan</td></tr>
<tr><th scope="row">Hari 2, 09.30</th><td>Simulasi memimpin regu 20 menit</td><td>Tiap peserta memimpin, yang lain menjadi anggota</td></tr>
<tr><th scope="row">Hari 2, 13.00</th><td>Evaluasi: dua bintang, satu harapan</td><td>Umpan balik antarpeserta dan dari pembina</td></tr>
<tr><th scope="row">Hari 2, 15.00</th><td>Rencana tindak lanjut</td><td>Komitmen satu perubahan di regu masing-masing</td></tr>
</tbody>
</table>
</div>
<h2 id="sesi">Isi sesi kunci</h2>
<h3>Peran di depan, di tengah, dan di belakang</h3>
<p>Berikan tiga situasi: regu baru menjalankan permainan (di depan memberi contoh), regu bingung membagi tugas (di tengah membangun kemauan), dan regu sudah bisa berjalan sendiri (di belakang mendorong). Minta peserta menuliskan satu kalimat yang akan mereka ucapkan di tiap situasi. Tujuannya agar mereka sadar bahwa kepemimpinan berganti posisi menurut kebutuhan regu.</p>
<h3>Instruksi tiga kalimat</h3>
<p>Instruksi yang panjang membuat anggota bingung. Latih rumus tiga kalimat: apa yang dikerjakan, siapa mengerjakan apa, dan kapan selesai. Contoh: &ldquo;Kita mendirikan tenda sekarang. Dika dan Sari memasang tiang, yang lain menyiapkan pasak. Kita selesai dalam sepuluh menit.&rdquo; Latihan berpasangan dengan penilai mencentang apakah ketiganya jelas.</p>
<h3>Membagi peran dan buku regu</h3>
<p>Gunakan tabel peran dengan rotasi mingguan agar semua anggota belajar memegang tugas berbeda. Lihat <a href="/bacaan/peran-anggota-regu">membagi peran agar semua anggota regu ikut belajar</a> dan <a href="/bacaan/buku-saku-regu">buku saku regu</a>. Pinru dilatih mengisi buku itu sendiri, sehingga data regu tidak bergantung pada pembina.</p>
<h3>Merancang latihan 60 menit</h3>
<p>Beri kerangka tiga bagian: pembukaan (10 menit), inti (40 menit), penutup dan evaluasi (10 menit). Contoh inti: pos kompas dan peta, pos tali-temali, atau pos sandi. Sumber ide ada di <a href="/bacaan/latihan-semaphore-dan-sandi-pramuka-permainan-regu-90-menit">latihan semaphore dan sandi</a> dan <a href="/bacaan/cara-melatih-kompas-dan-peta-pramuka-dengan-simulasi-lapangan">melatih kompas dan peta dengan simulasi lapangan</a>.</p>
<h3>Keselamatan dasar</h3>
<p>Pinru perlu tahu tiga hal: kapan menghentikan kegiatan (cuaca, cedera, anggota hilang dari pandangan), siapa yang dihubungi, dan bahwa keselamatan tidak dapat ditawar demi lomba atau waktu. Rujukan: <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a> dan <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>. Latihan P3K sebaiknya dibimbing orang yang kompeten.</p>
<h2 id="rubrik">Rubrik penilaian lima kompetensi</h2>
<p>Gunakan skala 1 sampai 4 pada saat simulasi. Rubrik bukan untuk meluluskan atau menggagalkan, melainkan untuk memberi umpan balik spesifik.</p>
<div class="article-table" role="region" aria-labelledby="tabel-rubrik-pinru" tabindex="0">
<table>
<caption id="tabel-rubrik-pinru">Rubrik penilaian simulasi memimpin regu.</caption>
<thead><tr><th scope="col">Kompetensi</th><th scope="col">Skor 1 (perlu dilatih)</th><th scope="col">Skor 4 (sangat baik)</th></tr></thead>
<tbody>
<tr><th scope="row">Komunikasi</th><td>Instruksi tidak jelas, banyak diulang</td><td>Instruksi tiga kalimat jelas, anggota paham</td></tr>
<tr><th scope="row">Pembagian peran</th><td>Mengerjakan sendiri atau menunjuk sembarang</td><td>Peran adil dan sesuai kemampuan</td></tr>
<tr><th scope="row">Perencanaan</th><td>Tidak ada urutan atau waktu</td><td>Urutan, waktu, dan alat tercatat</td></tr>
<tr><th scope="row">Keselamatan</th><td>Mengabaikan risiko</td><td>Mengenali risiko dan mengambil tindakan</td></tr>
<tr><th scope="row">Evaluasi</th><td>Menyalahkan anggota</td><td>Mendengar semua dan mencatat perbaikan</td></tr>
</tbody>
</table>
</div>
<h2 id="situasi-sulit">Tiga situasi sulit yang perlu dilatih</h2>
<p>Pemimpin Regu yang baik tidak hanya tangkas ketika semua lancar. Latih juga situasi berikut dengan permainan peran, dan bahas apa yang akan dikatakan Pinru.</p>
<ul>
<li><strong>Anggota enggan ikut.</strong> Pinru mendekati secara pribadi, bertanya apa yang membuatnya ragu, dan menawarkan tugas kecil yang bisa ia kuasai. Memaksa di depan umum biasanya membuat anak makin menarik diri.</li>
<li><strong>Dua anggota berselisih.</strong> Pinru memisahkan keduanya sejenak, mendengarkan masing-masing tanpa memihak, lalu mengajak kembali dengan kesepakatan sederhana. Bila perselisihan menyangkut keselamatan atau perundungan, Pinru wajib melapor kepada pembina.</li>
<li><strong>Anggota tertinggal.</strong> Pinru menyesuaikan kecepatan regu, menunjuk pendamping, dan tidak meninggalkan siapa pun di belakang barisan. Prinsip ini juga yang menjaga keselamatan dalam perjalanan.</li>
</ul>
<p>Selama pelatihan, pembina cukup mengamati, mencatat, dan memberi umpan balik di akhir. Bila pembina terlalu cepat menyela, peserta belajar menunggu jawaban dari orang dewasa dan bukan mengandalkan penilaian sendiri.</p>
<h2 id="tindak-lanjut">Tindak lanjut di latihan mingguan</h2>
<p>Pelatihan dua hari hanya awal. Pembina dapat menjadwalkan sepuluh menit pertemuan Pinru di setiap latihan mingguan: Pinru melaporkan satu keberhasilan dan satu kendala, pembina mendengarkan lebih banyak dari berbicara. Setelah satu bulan, ulangi simulasi singkat dan bandingkan skor rubrik. Anak yang sebelumnya diam sering menjadi pemimpin yang cermat bila diberi ruang yang aman untuk mencoba.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Berapa jumlah peserta ideal?</h3>
<p>Dua belas sampai dua puluh peserta dengan dua pembina, agar setiap peserta berkesempatan memimpin dalam simulasi.</p>
<h3>Apakah pelatihan harus dua hari penuh?</h3>
<p>Tidak. Jadwal dapat dipecah menjadi empat pertemuan setengah hari. Yang penting, praktik dan umpan balik lebih banyak daripada ceramah.</p>
<h3>Siapa yang cocok menjadi fasilitator?</h3>
<p>Pembina yang sudah mengikuti kursus pembina, atau Pramuka Penegak dan Pandega yang dipercaya, dengan pendampingan pembina dewasa.</p>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 7 dan 10.</li>
<li><a href="https://pramuka.or.id/files/document/SK-33-KN-1978-PP-Lomba-Tingkat.pdf">SK Kwarnas 033/KN/78</a> yang menempatkan sistem beregu sebagai dasar kegiatan Penggalang.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Jadwal dan rubrik adalah rancangan redaksi, bukan kurikulum resmi Kwarnas.</em></p>`,
      category: categories[1],
      tags: [{ id: "pemimpin-regu", name: "Pemimpin Regu" }, { id: "pinru", name: "Pinru" }, { id: "pelatihan", name: "pelatihan" }, { id: "kepemimpinan", name: "kepemimpinan" }, { id: "pramuka-penggalang", name: "Pramuka Penggalang" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-belajar-sambil-melakukan-di-era-ai",
      slug: "belajar-sambil-melakukan-di-era-ai-aturan-pakai-bagi-pembina-pramuka",
      permalinkSlug: "belajar-sambil-melakukan-di-era-ai",
      title: "Belajar Sambil Melakukan di Era AI: Enam Aturan Pakai bagi Pembina Pramuka",
      kind: "artikel",
      excerpt: "Enam aturan memakai AI di gugus depan tanpa meninggalkan prinsip belajar sambil melakukan: praktik dulu, data anak aman, hasil dicek, serta contoh tugas yang boleh, perlu hati-hati, dan jangan.",
      thumbnailUrl: "/images/bacaan/belajar-sambil-melakukan-di-era-ai-pramuka.jpg",
      thumbnailAlt: "Laptop dengan percakapan di layar di samping papan simpul tali, kompas, dan lentera di meja kayu.",
      content: `<p>Alat kecerdasan buatan (AI) sudah masuk ke ruang kelas dan ruang latihan. Ada pembina yang memakainya untuk menyusun rencana latihan dalam lima menit, ada yang khawatir anak-anak menyerahkan seluruh tugas SKU kepada mesin. Dua sikap itu sama-sama tidak membantu. Pendidikan kepramukaan punya prinsip yang justru relevan di era ini: belajar sambil melakukan. Artikel ini menawarkan enam aturan pakai AI bagi pembina dan pengurus gugus depan, ditutup dengan contoh latihan satu jam yang menyandingkan layar dan tali.</p>
<figure><img src="/images/bacaan/belajar-sambil-melakukan-di-era-ai-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Laptop dengan percakapan di layar di samping papan simpul tali, kompas, dan lentera di meja kayu."><figcaption>Layar boleh membantu, tetapi tangan tetap belajar dengan tali dan kompas.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Jadikan AI sebagai asisten pembina untuk menyiapkan bahan, bukan pengganti pengalaman anak. Jangan memasukkan data pribadi anak, selalu periksa hasilnya, dan serahkan urusan keselamatan kepada sumber resmi serta orang yang kompeten.</p></aside>
<h2 id="dasar">Dasar: belajar sambil melakukan</h2>
<p>Undang-Undang Nomor 12 Tahun 2010 menyebut metode belajar kepramukaan diwujudkan antara lain lewat pengamalan kode kehormatan, kegiatan belajar sambil melakukan, kegiatan yang menantang, kegiatan di alam terbuka, dan kehadiran orang dewasa yang memberikan dorongan dan dukungan (Pasal 7 ayat 3). Penerapannya disesuaikan dengan kemampuan fisik dan mental pramuka (ayat 4). Jika sebuah penggunaan AI membuat anak berhenti melakukan, mencoba, dan bergerak, ia bertentangan dengan jiwa metode itu. Jika ia membantu pembina menyiapkan kegiatan yang membuat anak lebih banyak melakukan, ia sejalan.</p>
<h2 id="aturan-1">Aturan 1: Praktik dulu, layar kemudian</h2>
<p>Untuk keterampilan seperti simpul, kompas, tenda, atau P3K, anak harus melakukannya dengan tangan sendiri sebelum bertanya ke AI. Layar dipakai untuk memeriksa, menambah ide, atau mencari tahu mengapa sebuah simpul slip. Urutan itu menjaga kebiasaan mencoba dan gagal yang menjadi inti belajar.</p>
<h2 id="aturan-2">Aturan 2: Jadikan AI asisten pembina</h2>
<p>Pemakaian paling aman dan berguna ada di sisi persiapan pembina: menyusun variasi permainan, membuat daftar pertanyaan kuis, menulis draf undangan orang tua, atau meringkas materi untuk dibaca ulang. Pembina tetap penulis akhir yang menyunting dan bertanggung jawab. Contoh teknis penggunaannya ada di <a href="/bacaan/cara-membuat-prompt-sketsa-panorama-ai">cara membuat prompt sketsa panorama untuk AI</a> dan <a href="/bacaan/skenario-latihan-sketsa-panorama-terintegrasi-ai">skenario latihan sketsa panorama terintegrasi AI</a>.</p>
<h2 id="aturan-3">Aturan 3: Jangan masukkan data pribadi anak</h2>
<p>Nama lengkap, alamat, foto wajah, kondisi kesehatan, atau catatan perilaku anak tidak boleh diketik atau diunggah ke layanan AI. Layanan itu dikelola pihak ketiga dan kebijakan datanya berbeda-beda. Gunakan nama samaran atau kode (misalnya &ldquo;anggota A&rdquo;), dan baca ketentuan layanan sebelum dipakai. Ikuti pula prinsip <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a> dan <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto kegiatan</a>.</p>
<h2 id="aturan-4">Aturan 4: Periksa setiap hasil</h2>
<p>AI dapat menghasilkan jawaban yang meyakinkan tetapi keliru, termasuk nama, tanggal, atau aturan yang tidak ada. Biasakan tiga langkah pemeriksaan: cocokkan dengan sumber resmi, tanyakan pada orang yang paham, dan uji dalam skala kecil sebelum dipakai. Untuk aturan kepramukaan, rujuk dokumen Kwarnas dan UU 12/2010 langsung. Untuk P3K, api unggun, cuaca, dan risiko lapangan, jangan mengandalkan jawaban AI. Pakai rujukan resmi dan pelatih yang kompeten, seperti dalam <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a>.</p>
<h2 id="aturan-5">Aturan 5: Jujur soal asal karya</h2>
<p>Karya anak untuk SKU atau SKK, seperti laporan, kliping, atau gambar, harus hasil usaha anak. Bila AI dipakai (misalnya untuk memeriksa ejaan atau memberi contoh struktur), anak mencatatnya: alat apa, untuk apa, dan bagian mana yang ia ubah. Penilaian kecakapan dalam UU 12/2010 didasarkan pada pencapaian persyaratan dan nilai kepramukaan (Pasal 7 ayat 5), sehingga bukti yang diserahkan harus mencerminkan kemampuan anak sendiri. Kejujuran juga bagian dari Darma Pramuka: bertanggung jawab dan dapat dipercaya.</p>
<h2 id="aturan-6">Aturan 6: Sesuaikan usia dan izin</h2>
<p>Banyak layanan AI memiliki batas usia pengguna dan ketentuan izin orang tua. Bacalah syarat penyedia layanan, dan pakai akun pembina atau perangkat bersama dengan pengawasan, bukan akun pribadi anak. Untuk Siaga, mulailah dari kegiatan tanpa layar. Untuk Penggalang dan Penegak, perkenalkan AI sebagai topik literasi digital bersama diskusi tentang kelebihan dan batasnya.</p>
<h2 id="tabel">Tugas yang boleh, hati-hati, dan jangan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-ai-tugas" tabindex="0">
<table>
<caption id="tabel-ai-tugas">Panduan cepat penggunaan AI di gugus depan.</caption>
<thead><tr><th scope="col">Kategori</th><th scope="col">Contoh tugas</th></tr></thead>
<tbody>
<tr><th scope="row">Boleh (dengan pengawasan)</th><td>Variasi permainan, bank soal kuis, draf undangan, ringkasan bahan bacaan untuk pembina, ide dekorasi, terjemahan istilah sederhana</td></tr>
<tr><th scope="row">Hati-hati (cek dua kali)</th><td>Sejarah dan tanggal, kutipan aturan Gerakan Pramuka, rencana anggaran, dan teks naskah pidato anak</td></tr>
<tr><th scope="row">Jangan</th><td>Saran medis atau P3K sebagai rujukan tunggal, penilaian risiko lapangan tanpa pemeriksa kompeten, data pribadi anak, menulis karya SKU tanpa dicatat</td></tr>
</tbody>
</table>
</div>
<h2 id="kebijakan">Contoh kebijakan satu halaman untuk gugus depan</h2>
<p>Agar semua pembina sepakat, tulis kebijakan pendek dan bagikan kepada orang tua. Berikut kerangka yang dapat disalin dan disesuaikan.</p>
<ul>
<li><strong>Tujuan:</strong> AI dipakai untuk membantu pembina menyiapkan kegiatan, bukan menggantikan pengalaman langsung anak.</li>
<li><strong>Siapa yang memakai:</strong> pembina dewasa. Anak memakai hanya dalam kegiatan terarah di bawah pengawasan.</li>
<li><strong>Data:</strong> tidak ada nama lengkap, foto wajah, alamat, atau catatan kesehatan anak yang dimasukkan ke layanan AI.</li>
<li><strong>Pemeriksaan:</strong> setiap hasil AI diperiksa pembina sebelum dipakai, dan hal terkait keselamatan dirujuk ke sumber resmi.</li>
<li><strong>Kejujuran:</strong> karya anak yang dibantu AI ditandai, dan penilaian kecakapan didasarkan pada kemampuan anak.</li>
<li><strong>Peninjauan:</strong> kebijakan ditinjau ulang setiap semester karena alat dan aturan layanan cepat berubah.</li>
</ul>
<p>Kebijakan pendek seperti ini juga memudahkan percakapan dengan orang tua yang cemas. Mereka dapat melihat bahwa gugus depan memikirkan data dan keselamatan anak, bukan sekadar mengikuti tren.</p>
<h2 id="latihan">Contoh latihan satu jam: tali dulu, layar kemudian</h2>
<p>Contoh ini untuk Penggalang dan dapat dijalankan dengan satu laptop di ruang latihan.</p>
<ol>
<li><strong>10 menit, tanpa layar:</strong> tiap regu mencoba membuat simpul pangkal dan simpul mati dari contoh yang ditunjukkan pembina.</li>
<li><strong>15 menit, regu menguji:</strong> regu menguji kekuatan simpul dengan beban kecil yang aman dan mencatat mana yang lepas.</li>
<li><strong>10 menit, layar:</strong> pembina menunjukkan satu pertanyaan ke AI, misalnya &ldquo;Mengapa simpul ini bisa lepas?&rdquo;, lalu jawabannya dibandingkan dengan buku panduan.</li>
<li><strong>15 menit, regu mengoreksi:</strong> regu memutuskan bagian mana dari jawaban AI yang benar, meragukan, atau salah, lalu mencobanya langsung.</li>
<li><strong>10 menit, evaluasi:</strong> tulis tiga pelajaran di buku regu, termasuk satu hal yang hanya bisa dipelajari dengan tangan.</li>
</ol>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah AI boleh dipakai di kegiatan Siaga?</h3>
<p>Sebaiknya jangan memperkenalkan layar langsung kepada Siaga. Pembina boleh memakai AI untuk menyiapkan bahan di belakang layar, tetapi kegiatannya tetap berbasis permainan dan sentuhan nyata.</p>
<h3>Bagaimana jika anak mengumpulkan karya hasil AI?</h3>
<p>Ajak anak berdiskusi, bukan menghukum. Tanyakan bagian mana yang ia pahami, minta ia mengerjakan ulang dengan kata-katanya sendiri, dan jelaskan alasan kejujuran. Catat sebagai pembelajaran.</p>
<h3>Apakah ada aturan resmi Kwarnas tentang AI?</h3>
<p>Saat artikel ini ditulis, kami tidak menemukan pedoman resmi khusus. Karena itu aturan di atas berasal dari prinsip UU 12/2010 dan praktik keamanan digital. Periksa edaran Kwarnas dan kwartir Anda untuk pembaruan.</p>
<h2 id="sumber">Sumber</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 6 dan 7.</li>
<li>Artikel terkait di Pramuka.net: <a href="/bacaan/lima-cara-istirahat-dari-layar-pramuka">lima cara istirahat dari layar</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan praktis. Aturan pakai adalah saran redaksi dan bukan ketentuan resmi Gerakan Pramuka.</em></p>`,
      category: categories[4],
      tags: [{ id: "ai", name: "AI" }, { id: "belajar-sambil-melakukan", name: "belajar sambil melakukan" }, { id: "literasi-digital", name: "literasi digital" }, { id: "pembina-pramuka", name: "pembina Pramuka" }, { id: "metode-kepramukaan", name: "metode kepramukaan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-kwartir-melayani-gugus-depan",
      slug: "kwartir-melayani-gugus-depan-tujuh-pertanyaan-untuk-mengukur-manfaat-pengurus",
      permalinkSlug: "kwartir-melayani-gugus-depan",
      title: "Kwartir yang Melayani Gugus Depan: Tujuh Pertanyaan untuk Mengukur Manfaat Pengurus",
      kind: "artikel",
      excerpt: "Tujuh pertanyaan berdasarkan AD/ART Gerakan Pramuka 2023 untuk menilai apakah sebuah kwartir benar-benar melayani gugus depan: pembinaan, musyawarah tepat waktu, data, keuangan, Dewan Kerja, dan pengawasan.",
      thumbnailUrl: "/images/bacaan/kwartir-melayani-gugus-depan.jpg",
      thumbnailAlt: "Pondok pusat dengan bendera dan jalur tanah menuju enam tenda gugus depan dilihat dari atas.",
      content: `<p>Kwartir sering dikenal lewat acara besar, surat edaran, dan seragam resmi pengurusnya. Namun bagi pembina di gugus depan, pertanyaan yang lebih praktis adalah sederhana: <em>apa yang kwartir lakukan untuk saya dan anak-anak yang saya bina?</em> Artikel ini menawarkan alat ukur sederhana berupa tujuh pertanyaan yang diturunkan dari Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Gerakan Pramuka hasil Musyawarah Nasional XI Tahun 2023. Pertanyaan ini cocok dipakai pengurus kwartir untuk bercermin dan pembina gugus depan untuk memberi masukan yang konstruktif, tanpa menunjuk orang.</p>
<figure><img src="/images/bacaan/kwartir-melayani-gugus-depan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Pondok pusat dengan bendera dan jalur tanah menuju enam tenda gugus depan dilihat dari atas."><figcaption>Jalur dari pusat ke gugus depan menunjukkan arah pelayanan kwartir.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Kwartir ada untuk mengelola dan membina gugus depan. Ukur kinerjanya dari layanan yang sampai ke gugus depan, bukan dari jumlah acara atau foto pejabat. Tujuh pertanyaan di bawah dapat dijawab dengan bukti sederhana.</p></aside>
<h2 id="dasar">Dasar: apa tugas kwartir menurut AD/ART</h2>
<p>AD Pasal 32 menyebut kwartir sebagai satuan organisasi pengelola Gerakan Pramuka yang dipimpin secara kolektif pada setiap tingkatan wilayah. Kwartir ranting mengoordinasikan gugus depan di tingkat kecamatan, sedangkan kwartir cabang mengoordinasikan kwartir ranting di tingkat kabupaten atau kota. ART Pasal 66 ayat 3 menugasi kwartir cabang melaksanakan pembinaan organisasi kepada kwartir ranting dan gugus depan, dan Pasal 67 ayat 3 menugasi kwartir ranting melaksanakan pembinaan organisasi kepada gugus depan di wilayahnya. Pengurus kwartir dipilih secara demokratis melalui musyawarah dan tidak terikat jabatan publik secara <em>ex-officio</em> (AD Pasal 33).</p>
<p>Dengan kata lain, tolok ukur utama kwartir bukan kemegahan acaranya, melainkan seberapa baik pembinaan organisasi sampai ke gugus depan. Dari sini kita turunkan tujuh pertanyaan.</p>
<h2 id="tabel">Tujuh pertanyaan dan dasarnya</h2>
<div class="article-table" role="region" aria-labelledby="tabel-tujuh-tanya" tabindex="0">
<table>
<caption id="tabel-tujuh-tanya">Pertanyaan evaluasi layanan kwartir, dasar AD/ART, dan bukti yang dapat dicek.</caption>
<thead><tr><th scope="col">No</th><th scope="col">Pertanyaan</th><th scope="col">Dasar</th><th scope="col">Bukti yang dicek</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Apakah gugus depan tahu ke siapa bertanya dan cepat mendapat jawaban?</td><td>ART Pasal 66 dan 67: pembinaan organisasi</td><td>Daftar kontak, rata-rata waktu jawab pertanyaan gugus depan</td></tr>
<tr><th scope="row">2</th><td>Apakah musyawarah gugus depan berlangsung tepat waktu dengan bantuan kwartir?</td><td>ART Pasal 67 ayat 7: peringatan tertulis dan pendampingan</td><td>Jadwal musyawarah dan surat pengingat</td></tr>
<tr><th scope="row">3</th><td>Apakah pembina mendapat kesempatan belajar yang terjangkau dan relevan?</td><td>UU 12/2010 Pasal 14 (tenaga pendidik) dan peran kwartir dalam pendidikan</td><td>Jadwal dan biaya kursus, jumlah pembina terlatih</td></tr>
<tr><th scope="row">4</th><td>Apakah data gugus depan akurat dan mudah diperbarui?</td><td>AD Pasal 45: pusat data dan informasi</td><td>Kesesuaian data kwartir dengan kenyataan di gugus depan</td></tr>
<tr><th scope="row">5</th><td>Apakah laporan program dan keuangan terbuka bagi yang berhak mengetahuinya?</td><td>ART Pasal 66 ayat 9: laporan tahunan termasuk laporan keuangan; Pasal 59: Lembaga Pemeriksa Keuangan</td><td>Ringkasan laporan dan hasil pemeriksaan keuangan</td></tr>
<tr><th scope="row">6</th><td>Apakah Pramuka Penegak dan Pandega dilibatkan menyusun kebijakan?</td><td>ART Pasal 63: Dewan Kerja sebagai wadah kaderisasi</td><td>Jadwal rapat dan keputusan yang melibatkan Dewan Kerja</td></tr>
<tr><th scope="row">7</th><td>Apakah ada pengawasan internal dan ruang menyampaikan keberatan?</td><td>ART Pasal 61 dan 62: Dewan Kehormatan dan Satuan Pengawas Internal</td><td>Laporan pengawasan, mekanisme pengaduan</td></tr>
</tbody>
</table>
</div>
<h2 id="pertanyaan-1-3">Pertanyaan 1 sampai 3: akses, musyawarah, dan belajar</h2>
<p><strong>Akses.</strong> Gugus depan yang bingung mengurus pengukuhan pengurus, tanda kecakapan, atau undangan kegiatan sering berhenti di tengah jalan. Ukuran sederhananya: siapa kontak yang dapat dihubungi, lewat saluran apa, dan berapa lama jawabannya. Kwartir dapat menyediakan satu nomor atau satu alamat surel layanan yang dipantau bergilir, serta halaman &ldquo;pertanyaan yang sering diajukan&rdquo;.</p>
<p><strong>Musyawarah tepat waktu.</strong> AD Pasal 48 menetapkan musyawarah gugus depan setiap dua tahun, kwartir ranting setiap tiga tahun, serta cabang, daerah, dan nasional setiap lima tahun. ART Pasal 67 ayat 7 meminta kwartir ranting memberi peringatan tertulis kepada gugus depan minimal tiga bulan sebelum masa bakti berakhir. Jika musyawarah gugus depan tidak terlaksana tiga bulan setelah masa bakti habis, kwartir ranting berkonsultasi dengan majelis pembimbing untuk membentuk <em>caretaker</em> beranggota tiga orang dengan masa tugas tiga bulan. Kwartir yang baik tidak menunggu jatuh tempo: ia membuat kalender musyawarah semua gugus depan dan mengirim pengingat tepat waktu.</p>
<p><strong>Belajar.</strong> Pembina tidak bisa membina lebih baik daripada bekalnya. Kwartir dapat mengukur berapa pembina di wilayahnya yang sudah mengikuti kursus dasar (KMD) dan lanjutan (KML), berapa biayanya, dan apakah jadwalnya mempertimbangkan guru yang mengajar. Tautan ringkas ada di halaman <a href="/program/kursus-pembina">Program Kursus Pembina</a> dan artikel <a href="/bacaan/guru-jadi-pembina-pramuka">Guru Jadi Pembina Pramuka</a>.</p>
<h2 id="pertanyaan-4-5">Pertanyaan 4 dan 5: data dan keterbukaan</h2>
<p>AD Pasal 45 menyebut pusat data dan informasi sebagai bagian integral kwartir yang mengelola data dan melayani informasi, baik di dalam maupun di luar Gerakan Pramuka. Data yang rapi membuat kwartir tahu berapa gugus depan, siapa pembinanya, dan golongan mana yang kekurangan pendamping. Cara uji sederhana: ambil lima gugus depan secara acak, cocokkan data di kwartir dengan keadaan di lapangan, dan hitung selisihnya.</p>
<p>Soal keuangan, ART Pasal 66 ayat 9 mewajibkan kwartir cabang membuat laporan tahunan termasuk laporan keuangan untuk Rapat Kerja Cabang. ART Pasal 59 menyebut Lembaga Pemeriksa Keuangan (LPK) sebagai badan independen yang mengawasi dan memeriksa keuangan kwartir, dan kwartir wajib memfasilitasi kinerjanya. UU 12/2010 Pasal 44 menambahkan prinsip pengelolaan keuangan yang transparan, tertib, dan akuntabel. Ringkasan satu halaman berisi sumber dana, pengeluaran utama, dan sisa dana, yang dibagikan kepada gugus depan, sudah memenuhi semangat itu. Lihat juga <a href="/bacaan/keuangan-dan-kekayaan-gerakan-pramuka-ad-art">keuangan dan kekayaan Gerakan Pramuka</a>.</p>
<h2 id="pertanyaan-6-7">Pertanyaan 6 dan 7: kaderisasi dan pengawasan</h2>
<p>ART Pasal 63 menyebut Dewan Kerja Penegak dan Pandega sebagai wadah pembinaan kaderisasi kepemimpinan masa depan Gerakan Pramuka dan diberi wewenang membantu kwartir menyusun kebijakan serta mengelola kegiatan Penegak dan Pandega, dengan pendampingan andalan dan staf. Ukur dengan data: berapa kali Dewan Kerja terlibat dalam rapat pimpinan, dan apakah ada keputusan yang berasal dari usulan mereka. Penjelasan peran ada di <a href="/bacaan/dewan-kerja-pramuka-dkr-dkc-dkd-dkn">Dewan Kerja Pramuka</a>.</p>
<p>Untuk pengawasan, Satuan Pengawas Internal (ART Pasal 62) mengawasi pelaksanaan kegiatan sesuai rencana, pelaksanaan prosedur dan peraturan, serta pengadaan barang dan jasa. Kepalanya tidak boleh dijabat pejabat struktural kwartir. Dewan Kehormatan (Pasal 61) memberi pertimbangan atas anugerah dan sanksi. Kwartir yang sehat menyediakan jalur bagi gugus depan untuk menyampaikan keberatan dan memberi jawaban tertulis dalam jangka yang wajar.</p>
<h2 id="cara-pakai">Cara memakai tujuh pertanyaan</h2>
<ol>
<li><strong>Survei lima menit.</strong> Kirim tujuh pertanyaan dalam bentuk skala 1 sampai 4 kepada ketua gugus depan dan pembina satuan. Minta satu kalimat alasan untuk setiap nilai.</li>
<li><strong>Rapat evaluasi terbuka.</strong> Bacakan ringkasan hasil di rapat kerja, tanpa menyebut nama pribadi. Fokus pada layanan yang perlu dibenahi.</li>
<li><strong>Pilih tiga perbaikan.</strong> Tetapkan tiga perbaikan dengan penanggung jawab dan tenggat tiga bulan. Terlalu banyak target membuat tidak ada yang selesai.</li>
<li><strong>Ulangi tiap semester.</strong> Bandingkan hasil dan umumkan perbaikan yang tercapai.</li>
</ol>
<h2 id="pengurus">Mengubah cara kerja pengurus</h2>
<p>Kwartir yang melayani berbeda dari kwartir yang sekadar memerintah. Surat edaran tanpa pendampingan membuat gugus depan merasa diawasi tetapi tidak dibantu. Beberapa kebiasaan sederhana membantu: turun ke gugus depan secara bergilir, mendengarkan pembina sebelum merancang program, menulis surat edaran dengan bahasa yang jelas dan tenggat yang masuk akal, dan menyimpan arsip rapi agar program tidak bergantung pada ingatan satu orang. ART Pasal 48 ayat 7 juga menyebut pengurus kwartir terdiri dari unsur pengurus lama dan pengurus baru. Ketentuan itu mendorong sinambung pengetahuan sekaligus pembaruan. Pembahasannya ada di artikel <a href="/bacaan/pramuka-seumur-hidup">Pramuka Seumur Hidup</a>.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah gugus depan boleh menilai kwartir?</h3>
<p>AD/ART menempatkan musyawarah sebagai forum tertinggi dan kwartir bertanggung jawab kepadanya. Masukan konstruktif lewat survei, rapat kerja, dan musyawarah adalah jalur yang sah dan sehat.</p>
<h3>Bagaimana jika kwartir tidak responsif?</h3>
<p>Naikkan ke kwartir satu tingkat di atas atau ke majelis pembimbing setempat, sebutkan kejadian dengan tanggal dan bukti, dan hindari menyebarkan tuduhan di media sosial sebelum jalur organisasi ditempuh.</p>
<h3>Apakah pengukuran ini wajib?</h3>
<p>Tidak. Ini alat bantu redaksi, bukan ketentuan resmi. Kwarnas dan kwartir setempat dapat memiliki format evaluasi sendiri.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/AD-ART-Gerakan-Pramuka-Munas-2023.pdf">Anggaran Dasar dan Anggaran Rumah Tangga Gerakan Pramuka hasil Musyawarah Nasional XI Tahun 2023</a>, AD Pasal 32, 33, 45, 48 dan ART Pasal 48, 59, 61 sampai 63, 66, 67.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">Undang-Undang Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 44.</li>
<li>Opini tentang pengurus kwartir yang berinovasi, berkarya, dan bermanfaat: <a href="https://pramukajogja.or.id/pengurus-kwartir-gerakan-pramuka-itu-harus-bisa-berinovasi-berkarya-dan-bermanfaat/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Tujuh pertanyaan adalah alat bantu redaksi. Rujuk teks AD/ART dan keputusan kwartir untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "kwartir", name: "kwartir" }, { id: "pengurus-kwartir", name: "pengurus kwartir" }, { id: "ad-art-2023", name: "AD/ART 2023" }, { id: "evaluasi-layanan", name: "evaluasi layanan" }, { id: "gugus-depan", name: "gugus depan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pramuka-seumur-hidup",
      slug: "pramuka-seumur-hidup-peta-peran-dan-serah-terima-pengurus",
      permalinkSlug: "pramuka-seumur-hidup",
      title: "Pramuka Seumur Hidup: Peta Peran dan Serah Terima Pengurus yang Tertib",
      kind: "artikel",
      excerpt: "Peta peran anggota dewasa setelah Pandega menurut AD/ART 2023: pembina, pelatih, andalan, majelis pembimbing, Gugus Darma, serta kalender serah terima pengurus dan daftar periksa regenerasi.",
      thumbnailUrl: "/images/bacaan/pramuka-seumur-hidup-peta-peran.jpg",
      thumbnailAlt: "Jalur berliku dengan papan penanda bernomor menuju bangku di bawah pohon dengan kacu dan lentera.",
      content: `<p>Banyak orang mengira satu-satunya cara tetap menjadi Pramuka sesudah dewasa adalah dengan menjadi pengurus kwartir. Padahal AD/ART Gerakan Pramuka menyediakan banyak pintu pengabdian, dan sebagian di antaranya tidak memerlukan jabatan struktural sama sekali. Artikel ini menyajikan peta peran bagi anggota dewasa, ditambah kalender serah terima pengurus agar regenerasi berjalan tertib tanpa saling menuding. Sudut pandangnya sederhana: jadilah Pramuka sepanjang hayat, dan pilih peran yang paling berguna pada tahap hidup Anda.</p>
<figure><img src="/images/bacaan/pramuka-seumur-hidup-peta-peran.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Jalur berliku dengan papan penanda bernomor menuju bangku di bawah pohon dengan kacu dan lentera."><figcaption>Perjalanan seorang Pramuka punya beberapa persinggahan, dan bangku di bawah pohon pun bagian dari pengabdian.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Peran anggota dewasa ada banyak: pembina, pelatih, pamong, instruktur, andalan, tokoh dalam majelis pembimbing, dan anggota Gugus Darma. Regenerasi pengurus berjalan baik bila ada kalender, arsip, dan pendampingan, bukan semata niat baik.</p></aside>
<h2 id="peta">Peta peran setelah Pandega</h2>
<p>UU Nomor 12 Tahun 2010 Pasal 14 menyebut tenaga pendidik dalam kepramukaan terdiri atas pembina, pelatih, pamong, dan instruktur, yang disebut anggota dewasa. AD/ART 2023 menambah jalur organisasi: pengurus kwartir yang berstatus andalan, majelis pembimbing, dan Gugus Darma. Tabel berikut merangkum pilihannya.</p>
<div class="article-table" role="region" aria-labelledby="tabel-peta-peran" tabindex="0">
<table>
<caption id="tabel-peta-peran">Pilihan peran anggota dewasa Gerakan Pramuka.</caption>
<thead><tr><th scope="col">Peran</th><th scope="col">Inti tugas</th><th scope="col">Dasar</th></tr></thead>
<tbody>
<tr><th scope="row">Pembina dan pembantu pembina</th><td>Mendampingi satuan di gugus depan secara langsung</td><td>UU 12/2010 Pasal 14; ART Pasal 45</td></tr>
<tr><th scope="row">Pelatih pembina</th><td>Mengasuh kursus bagi calon pembina dan pembina</td><td>UU 12/2010 Pasal 14; sistem pendidikan dan pelatihan</td></tr>
<tr><th scope="row">Pamong dan instruktur Saka</th><td>Mengelola dan mengajar di satuan karya</td><td>ART Pasal 53</td></tr>
<tr><th scope="row">Pengurus kwartir (andalan)</th><td>Mengelola kebijakan dan program kwartir</td><td>AD Pasal 32 dan 33; ART Pasal 48</td></tr>
<tr><th scope="row">Majelis pembimbing</th><td>Memberi bimbingan moral dan organisatoris, serta dukungan sumber daya</td><td>AD Pasal 39; ART Pasal 52</td></tr>
<tr><th scope="row">Gugus Darma</th><td>Wadah pengabdian bagi anggota dewasa yang tidak aktif sebagai pengurus atau tenaga pendidik</td><td>ART Pasal 54</td></tr>
</tbody>
</table>
</div>
<h2 id="gugus-darma">Gugus Darma: pintu yang sering terlewat</h2>
<p>ART Pasal 54 mendefinisikan Gugus Darma Pramuka sebagai satuan organisasi bagi anggota dewasa sebagai wadah pengabdian untuk memajukan Gerakan Pramuka dan berbakti kepada masyarakat, bangsa, dan negara. Ayat 2 menyebut secara jelas bahwa Gugus Darma mewadahi anggota dewasa yang tidak bisa aktif sebagai pengurus atau tenaga pendidik. Ia dapat dibentuk dari bawah oleh sedikitnya 20 orang dewasa yang bersepakat dan melaporkan kepada kwartir untuk disahkan, atau dari atas oleh kwartir. Pengurusnya sedikitnya terdiri atas ketua, sekretaris, dan bendahara, dan dapat dibentuk di tingkat cabang, daerah, dan nasional. Bentuk pengabdiannya luas, misalnya menjadi orang tua asuh gugus depan, mengumpulkan dana, menyelenggarakan pelatihan, atau menulis. Pembahasan lanjutan ada di <a href="/bacaan/gugus-darma-pramuka">Gugus Darma Pramuka</a> dan <a href="/bacaan/anggota-dewasa-gerakan-pramuka">Anggota Dewasa Gerakan Pramuka</a>.</p>
<h2 id="tokoh">Menjadi tokoh tanpa jabatan</h2>
<p>Majelis pembimbing kwartir menurut AD Pasal 39 ayat 4 berasal dari unsur pemerintah atau pemerintah daerah, tokoh masyarakat, dan tokoh pramuka. Majelis pembimbing gugus depan, pada ayat 3, berasal dari unsur pimpinan satuan pendidikan atau komunitas, tokoh masyarakat, tokoh pramuka, orang tua peserta didik, dan pembina pramuka. Artinya, pengalaman dan keteladanan seorang Pramuka senior dapat disalurkan sebagai pemberi bimbingan tanpa harus memegang jabatan eksekutif. Peran ini cocok bagi mereka yang ingin tetap dekat dengan gerakan sambil memberi ruang bagi generasi berikutnya.</p>
<h2 id="regenerasi">Regenerasi menurut AD/ART</h2>
<p>AD/ART menyiapkan beberapa mekanisme yang mendukung pergantian yang sehat:</p>
<ul>
<li><strong>Musyawarah berkala.</strong> AD Pasal 48 menetapkan musyawarah nasional, daerah, dan cabang setiap lima tahun, ranting setiap tiga tahun, dan gugus depan setiap dua tahun.</li>
<li><strong>Pengurus lama dan baru.</strong> ART Pasal 48 ayat 7 menyatakan pengurus kwartir terdiri dari unsur pengurus lama dan pengurus baru, sehingga ada penerusan pengetahuan sekaligus pembaruan.</li>
<li><strong>Dewan Kerja.</strong> ART Pasal 63 menempatkan Dewan Kerja Penegak dan Pandega sebagai wadah kaderisasi kepemimpinan masa depan, dan ketua serta wakilnya adalah andalan kwartir secara <em>ex-officio</em>.</li>
<li><strong>Pergantian antar waktu.</strong> ART Pasal 50 mengatur pergantian pengurus bila berhalangan tetap, mengundurkan diri, atau melanggar kode kehormatan atau disiplin organisasi sesuai sidang Dewan Kehormatan.</li>
<li><strong>Peringatan dan caretaker.</strong> ART Pasal 64 sampai 67 meminta kwartir di atasnya memberi peringatan tertulis minimal enam bulan sebelum masa bakti berakhir (tiga bulan untuk gugus depan). Bila musyawarah tertunda tiga bulan setelah masa bakti berakhir, dibentuk <em>caretaker</em> dengan masa tugas paling lama tiga bulan.</li>
</ul>
<h2 id="kalender">Kalender serah terima 12 bulan</h2>
<p>Berikut kerangka serah terima yang bisa dipakai kwartir atau gugus depan. Ini saran redaksi, bukan ketentuan resmi.</p>
<div class="article-table" role="region" aria-labelledby="tabel-kalender-serah" tabindex="0">
<table>
<caption id="tabel-kalender-serah">Kalender serah terima menjelang musyawarah.</caption>
<thead><tr><th scope="col">Waktu</th><th scope="col">Langkah</th></tr></thead>
<tbody>
<tr><th scope="row">12 sampai 9 bulan sebelum musyawarah</th><td>Petakan calon penerus dari Dewan Kerja, pembina, dan alumni; mulai ajak mereka mengikuti rapat</td></tr>
<tr><th scope="row">9 sampai 6 bulan</th><td>Susun arsip: surat keputusan, laporan, data anggota, daftar aset, rekening, kontrak</td></tr>
<tr><th scope="row">6 bulan</th><td>Kwartir di atasnya mengirim peringatan tertulis; pengurus menetapkan jadwal musyawarah</td></tr>
<tr><th scope="row">6 sampai 3 bulan</th><td>Laporan pertanggungjawaban disusun; calon pengurus magang pada program berjalan</td></tr>
<tr><th scope="row">3 sampai 0 bulan</th><td>Musyawarah, pemilihan, pengesahan, pelantikan, serah terima berita acara</td></tr>
<tr><th scope="row">0 sampai 3 bulan sesudahnya</th><td>Pengurus lama tetap tersedia sebagai penasihat untuk transisi, lalu beralih ke peran baru</td></tr>
</tbody>
</table>
</div>
<h2 id="daftar-periksa">Daftar periksa serah terima</h2>
<ul>
<li>Arsip surat keputusan dan keputusan musyawarah terdahulu.</li>
<li>Daftar anggota, pembina, dan gugus depan yang mutakhir.</li>
<li>Daftar aset dan kondisi, serta rekening dan akses perbankan sesuai prosedur.</li>
<li>Daftar program berjalan, penanggung jawab, dan tenggat.</li>
<li>Kontak mitra: pemerintah, sekolah, sponsor, media.</li>
<li>Catatan pelajaran: apa yang berhasil, apa yang gagal, dan alasannya.</li>
</ul>
<p>Serah terima yang baik membuat penerus tidak mulai dari nol, dan pengurus lama tidak merasa dibuang. Fokusnya adalah keberlanjutan program bagi anak-anak, bukan perebutan kursi.</p>
<h2 id="pilihan">Memilih peran dengan jujur</h2>
<p>Beberapa pertanyaan membantu menentukan peran: berapa jam seminggu yang realistis, apakah Anda lebih nyaman bekerja dengan anak-anak, dengan program, atau dengan dana, dan apa yang membuat Anda bersemangat. Jika energi menurun, itu bukan kegagalan. Beralih ke Gugus Darma atau menjadi tokoh dalam majelis pembimbing adalah cara lain berbakti. Sebaliknya, jika terlalu banyak jabatan sekaligus, kualitas pelayanan biasanya turun. Beberapa orang dalam gerakan mengajak untuk memisahkan identitas sebagai Pramuka dari jabatan pengurus, dan gagasan itu sejalan dengan peta peran di atas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah ada batas masa jabatan pengurus kwartir?</h3>
<p>Pembahasan dalam artikel ini hanya merujuk pasal yang tertulis dalam AD/ART. Periksa teks lengkap dan petunjuk penyelenggaraan untuk ketentuan masa jabatan yang berlaku, dan tanyakan ke kwartir Anda.</p>
<h3>Bolehkah anggota dewasa aktif di beberapa peran sekaligus?</h3>
<p>Peran ganda umum terjadi, misalnya pembina yang juga andalan. Yang perlu dijaga adalah kemampuan menjalankan masing-masing dengan baik dan tidak mengabaikan satuan yang dibina.</p>
<h3>Bagaimana cara membentuk Gugus Darma?</h3>
<p>Menurut ART Pasal 54, sedikitnya 20 orang dewasa bersepakat dan melaporkan kepada kwartir untuk pengesahan, atau kwartir mengumpulkan orang dewasa yang berminat. Pengurusnya minimal ketua, sekretaris, dan bendahara.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/AD-ART-Gerakan-Pramuka-Munas-2023.pdf">AD/ART Gerakan Pramuka hasil Munas XI Tahun 2023</a>, AD Pasal 32, 33, 39, 48 dan ART Pasal 48, 50, 53, 54, 63 sampai 67.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 14.</li>
<li>Opini yang mengajak membedakan menjadi Pramuka selamanya dari menjadi pengurus: <a href="https://pramukajogja.or.id/pramuka-itu-saklawase-jadi-pengurus-sakcukupe/">PramukaJogja</a>. Pandangan dalam opini itu milik penulisnya.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Kalender dan daftar periksa adalah saran redaksi. Rujuk teks AD/ART dan keputusan kwartir untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "regenerasi", name: "regenerasi" }, { id: "anggota-dewasa", name: "anggota dewasa" }, { id: "gugus-darma", name: "Gugus Darma" }, { id: "serah-terima", name: "serah terima" }, { id: "ad-art-2023", name: "AD/ART 2023" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-kwartir-dan-media-lokal",
      slug: "kwartir-dan-media-lokal-membangun-hubungan-sebelum-butuh-pemberitaan",
      permalinkSlug: "kwartir-dan-media-lokal",
      title: "Kwartir dan Media Lokal: Membangun Hubungan Sebelum Butuh Pemberitaan",
      kind: "artikel",
      excerpt: "Panduan kehumasan kwartir untuk bermitra dengan media lokal: peta media, paket informasi, cara menawarkan berita, kalender editorial, hak jawab dan koreksi, serta komunikasi saat kejadian tidak diinginkan.",
      thumbnailUrl: "/images/bacaan/kwartir-dan-media-lokal.jpg",
      thumbnailAlt: "Papan pengumuman bergambar kertas berita dan agenda, megafon merah, dan panji di padang rumput senja.",
      content: `<p>Banyak kwartir mengirim pemberitaan hanya ketika sebuah acara besar akan atau telah berlangsung. Di waktu lain, nomor kontak humas sunyi dan wartawan lokal tidak tahu siapa yang harus dihubungi. Akibatnya, kegiatan yang sebenarnya bermanfaat sering tidak terdengar, dan ketika terjadi kejadian yang tidak diinginkan, kwartir harus menjelaskan diri kepada media yang belum mengenalnya. Artikel ini membahas kehumasan di tingkat kwartir: cara membangun hubungan yang jujur dengan media lokal sebelum Anda membutuhkannya, dan cara berkomunikasi ketika keadaan sulit. Tulisan ini melengkapi artikel <a href="/bacaan/humas-gugus-depan-siaran-pers">humas gugus depan dan siaran pers</a> yang berfokus pada satu gugus depan.</p>
<figure><img src="/images/bacaan/kwartir-dan-media-lokal.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan pengumuman bergambar kertas berita dan agenda, megafon merah, dan panji di padang rumput senja."><figcaption>Informasi yang tertata memudahkan media dan masyarakat memahami kegiatan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Humas kwartir adalah penghubung, bukan penjaga gerbang. Siapkan paket informasi dan daftar kontak media lebih dulu, tawarkan cerita yang berpusat pada dampak, hormati hak jawab, dan lindungi data anak dalam situasi apa pun.</p></aside>
<h2 id="mandat">Mandat kehumasan di kwartir</h2>
<p>AD Pasal 45 menyebut pusat data dan informasi sebagai bagian integral kwartir yang berfungsi mengelola data dan melayani informasi baik di dalam maupun di luar lingkungan Gerakan Pramuka. Pasal 66 ayat 5 dan Pasal 67 ayat 5 ART juga menugasi kwartir cabang dan ranting menjalin hubungan dan kerja sama dengan masyarakat setempat, instansi pemerintah, dan pihak swasta yang sejalan dengan tujuan Gerakan Pramuka. Media lokal termasuk bagian dari masyarakat setempat. Dengan demikian, kehumasan bukan pekerjaan sampingan, melainkan bagian dari tugas kwartir menjelaskan pendidikan kepramukaan kepada publik.</p>
<h2 id="peta-media">Langkah 1: Peta media lokal</h2>
<p>Mulailah dengan daftar sederhana, diperbarui dua kali setahun. Catat nama media (portal berita, radio, kanal komunitas, buletin sekolah, kanal resmi pemerintah daerah), nama kontak, topik yang biasa diliput, jam tenggat, dan cara pengiriman yang disukai. Tambahkan juga pegiat media di komunitas Pramuka sendiri. Simpan sebagai berkas bersama pengurus dan tunjuk satu orang yang memperbaruinya.</p>
<h2 id="paket">Langkah 2: Paket informasi kwartir</h2>
<p>Paket informasi (<em>media kit</em>) mempersingkat pekerjaan wartawan dan mengurangi salah kutip. Isinya:</p>
<ul>
<li>Profil satu halaman: apa itu kwartir, wilayah kerja, jumlah gugus depan dan anggota (angka agregat), program unggulan.</li>
<li>Lembar fakta: nama dan jabatan resmi pengurus dengan ejaan yang benar, satu juru bicara, dan satu cadangan.</li>
<li>Foto resmi pengurus dan logo, dengan izin penggunaan.</li>
<li>Pedoman penyebutan istilah: Gerakan Pramuka, gugus depan, kwartir, Siaga, Penggalang, Penegak, Pandega.</li>
<li>Kontak dan jam layanan, serta tautan ke halaman berita resmi.</li>
</ul>
<h2 id="menawarkan">Langkah 3: Menawarkan cerita yang layak</h2>
<p>Wartawan menimbang apakah cerita Anda penting bagi pembacanya. Cerita yang berpusat pada dampak lebih menarik daripada daftar pejabat yang hadir. Gunakan tiga kalimat penawaran: <em>apa yang terjadi, siapa yang terdampak, dan mengapa pembaca peduli</em>. Contoh: &ldquo;Regu Penggalang dari lima gugus depan di kecamatan ini membuat peta rawan banjir sederhana bersama warga. Peta itu memudahkan keluarga mengetahui jalur aman. Kami dapat memfasilitasi wawancara dan peliputan pada hari Sabtu.&rdquo; (Contoh ini fiktif.)</p>
<div class="article-table" role="region" aria-labelledby="tabel-media-saluran" tabindex="0">
<table>
<caption id="tabel-media-saluran">Menyesuaikan bahan dengan saluran.</caption>
<thead><tr><th scope="col">Kebutuhan</th><th scope="col">Saluran yang cocok</th><th scope="col">Bahan</th></tr></thead>
<tbody>
<tr><th scope="row">Kegiatan besar yang bernilai berita</th><td>Portal berita lokal, radio</td><td>Siaran pers, foto, narasumber</td></tr>
<tr><th scope="row">Kabar rutin untuk anggota</th><td>Kanal resmi kwartir, grup pembina</td><td>Ringkasan pendek, tautan lengkap</td></tr>
<tr><th scope="row">Cerita pembelajaran anak</th><td>Buletin sekolah, kanal komunitas</td><td>Cerita reflektif dengan izin orang tua</td></tr>
<tr><th scope="row">Pengumuman pendaftaran atau kursus</th><td>Kanal resmi, papan pengumuman</td><td>Syarat, jadwal, biaya, kontak</td></tr>
</tbody>
</table>
</div>
<h2 id="kalender">Langkah 4: Kalender editorial kwartir</h2>
<p>Pasangkan kegiatan dalam setahun dengan peluang pemberitaan: Hari Pramuka, perkemahan, kursus pembina, peringatan hari nasional, dan bakti masyarakat. Beri tanda kegiatan yang perlu persiapan dua minggu sebelumnya (undangan media, narasumber, izin foto). Dengan kalender, kwartir tidak lagi reaktif, dan anggota merasa kegiatan mereka ditampilkan secara adil.</p>
<h2 id="etika">Etika, hak jawab, dan perlindungan anak</h2>
<p>UU 12/2010 Pasal 38 huruf d menyatakan setiap peserta didik berhak mendapat perlindungan selama mengikuti kegiatan kepramukaan. Dalam pemberitaan, itu berarti: tidak membuka identitas anak tanpa izin orang tua, tidak memberi akses wartawan ke tempat anak berganti pakaian atau beristirahat, dan tidak mempublikasikan data yang memudahkan pelacakan anak. Rujukan ada di <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto kegiatan</a> dan <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a>.</p>
<p>Sebagai penyedia informasi, kwartir juga perlu menghargai prinsip pers, termasuk mekanisme hak jawab dan hak koreksi yang dikenal dalam hukum pers. Bila ada pemberitaan yang keliru, hubungi redaksi secara tertulis dengan fakta dan bukti, mintalah koreksi dengan sopan, dan hindari menyerang pribadi wartawan di media sosial.</p>
<h2 id="krisis">Bila terjadi kejadian yang tidak diinginkan</h2>
<p>Kecelakaan atau pelanggaran dalam kegiatan menguji kehumasan. Prinsip dasarnya:</p>
<ol>
<li><strong>Utamakan keselamatan dan keluarga.</strong> Pastikan anak aman dan keluarga dihubungi lebih dulu, sebelum menjawab media.</li>
<li><strong>Satu juru bicara.</strong> Hanya satu orang yang berbicara atas nama kwartir. Anggota lain meneruskan pertanyaan kepadanya.</li>
<li><strong>Sampaikan fakta yang sudah terverifikasi.</strong> Apa yang terjadi, tindakan yang sudah diambil, dan kapan kabar berikutnya. Jangan menebak penyebab.</li>
<li><strong>Tunjukkan empati.</strong> Ungkapkan keprihatinan tanpa menyalahkan pihak mana pun sebelum ada pemeriksaan.</li>
<li><strong>Lindungi data anak.</strong> Jangan menyebut nama, sekolah, atau alamat anak tanpa izin keluarga dan kewenangan.</li>
<li><strong>Dokumentasikan dan evaluasi.</strong> Catat kronologi, lalu tinjau prosedur keselamatan. Rujukan: <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a>.</li>
</ol>
<h2 id="mengukur">Mengukur hasil</h2>
<p>Ukuran sederhana: jumlah media yang menayangkan berita kwartir, apakah informasi akurat, berapa kali media menghubungi kwartir untuk narasumber, dan umpan balik gugus depan tentang seberapa terwakili mereka. Jangan menilai hanya dari jumlah tayangan. Satu liputan yang menjangkau orang tua yang tepat lebih berharga daripada puluhan unggahan yang tidak dibaca.</p>
<p>Biasakan juga tinjauan tiga bulanan yang singkat: apa yang sudah kami tawarkan, apa yang ditayangkan, apa yang salah kutip, dan siapa narasumber yang paling siap. Catatan itu menjadi bahan serah terima ketika humas berganti, sehingga hubungan dengan media tidak putus bersama orangnya. Kirim pula ucapan terima kasih singkat kepada wartawan yang meliput dengan akurat. Hubungan yang dibangun dengan sopan dan konsisten biasanya lebih tahan lama daripada hubungan yang hanya muncul menjelang acara.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah kwartir perlu membayar media agar diberitakan?</h3>
<p>Tidak perlu. Berita yang bernilai dapat ditayangkan tanpa bayaran. Bila ada kerja sama berbayar, tandai sebagai iklan atau advertorial dan catat dalam laporan keuangan secara transparan.</p>
<h3>Bagaimana jika wartawan meminta foto anak?</h3>
<p>Berikan hanya foto yang sudah memiliki izin orang tua, atau foto tanpa wajah. Jelaskan alasan perlindungan anak kepada wartawan, dan tawarkan alternatif seperti foto kegiatan dari belakang atau tangan anak yang sedang bekerja.</p>
<h3>Siapa yang cocok menjadi humas kwartir?</h3>
<p>Anggota dewasa yang komunikatif, rapi mencatat, dan dipercaya pengurus, ditambah Pramuka Penegak atau Pandega dari Dewan Kerja sebagai pencatat dan pengelola media sosial.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramukadiy.or.id/files/document/AD-ART-Gerakan-Pramuka-Munas-2023.pdf">AD/ART Gerakan Pramuka hasil Munas XI Tahun 2023</a>, AD Pasal 45 dan ART Pasal 57, 66, 67.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 38.</li>
<li>Opini tentang kolaborasi kehumasan Gerakan Pramuka dengan ekosistem media: <a href="https://pramukajogja.or.id/meruntuhkan-sekat-menjembatani-makna-urgensi-kolaborasi-insan-kehumasan-di-gerakan-pramuka-dengan-ekosistem-media/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan praktis. Contoh penawaran berita memakai kejadian fiktif.</em></p>`,
      category: categories[4],
      tags: [{ id: "humas-kwartir", name: "humas kwartir" }, { id: "media-lokal", name: "media lokal" }, { id: "siaran-pers", name: "siaran pers" }, { id: "komunikasi-krisis", name: "komunikasi krisis" }, { id: "perlindungan-anak", name: "perlindungan anak" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-proyek-hijau-90-hari",
      slug: "proyek-hijau-90-hari-pramuka-santri-ukur-sampah-air-pohon",
      permalinkSlug: "proyek-hijau-90-hari-pramuka",
      title: "Proyek Hijau 90 Hari untuk Pramuka Santri dan Sekolah: Mengukur Sampah, Air, dan Pohon",
      kind: "artikel",
      excerpt: "Rancangan proyek lingkungan 90 hari untuk gugus depan di pesantren atau sekolah: enam indikator terukur (sampah, air, listrik, sisa makanan, plastik, pohon), jadwal 13 minggu, lembar data, dan catatan keselamatan.",
      thumbnailUrl: "/images/bacaan/pramuka-santri-aksi-hijau-pesantren.jpg",
      thumbnailAlt: "Bedengan sayur, tong air hujan, tempat kompos, dan aula berkubah di kejauhan pada pagi hari.",
      content: `<p>Menjaga lingkungan hidup termasuk tujuan Gerakan Pramuka, tetapi di banyak gugus depan ia berhenti sebagai ajakan: bersih-bersih sekali setahun, tanam pohon saat peringatan hari tertentu, lalu selesai. Artikel ini menawarkan rancangan proyek hijau 90 hari yang berbasis pengukuran sederhana, cocok untuk pesantren, madrasah, sekolah, atau komunitas. Gagasan intinya: tentukan satu masalah, ukur sebelum dan sesudah, dan libatkan semua regu. Kerangka yang menjadikan kepedulian lingkungan sebagai amanah moral dipakai banyak pesantren, dan Pramuka Santri dapat menjadikannya latihan nyata.</p>
<figure><img src="/images/bacaan/pramuka-santri-aksi-hijau-pesantren.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Bedengan sayur, tong air hujan, tempat kompos, dan aula berkubah di kejauhan pada pagi hari."><figcaption>Bedengan, kompos, dan air hujan: tiga titik awal proyek hijau.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pilih satu atau dua indikator, ukur selama satu minggu sebagai garis dasar, jalankan perbaikan selama 90 hari, lalu bandingkan. Lingkungan berubah ketika kebiasaan berubah, dan kebiasaan berubah ketika ada angka yang dilihat bersama.</p></aside>
<h2 id="dasar">Dasar: lingkungan dalam kepramukaan</h2>
<p>UU Nomor 12 Tahun 2010 Pasal 4 menyatakan Gerakan Pramuka bertujuan membentuk Pramuka yang antara lain berjiwa patriotik, disiplin, dan memiliki kecakapan hidup sebagai kader bangsa dalam menjaga dan membangun NKRI, mengamalkan Pancasila, serta melestarikan lingkungan hidup. Darma Pramuka kedua menyatakan Pramuka itu cinta alam dan kasih sayang sesama manusia (Pasal 6 ayat 5). Nilai kepramukaan Pasal 8 mencakup kecintaan pada alam dan sesama manusia serta hemat, cermat, dan bersahaja. Semua itu dapat diterjemahkan menjadi tindakan terukur. Pembahasan umum ada di <a href="/bacaan/aksi-lingkungan-pramuka">aksi lingkungan Pramuka</a> dan <a href="/bacaan/pramuka-santri-memadukan-kepramukaan-nilai-pesantren">Pramuka Santri</a>.</p>
<h2 id="indikator">Enam indikator yang mudah diukur</h2>
<div class="article-table" role="region" aria-labelledby="tabel-indikator-hijau" tabindex="0">
<table>
<caption id="tabel-indikator-hijau">Indikator, cara mengukur, dan contoh perbaikan.</caption>
<thead><tr><th scope="col">Indikator</th><th scope="col">Cara mengukur</th><th scope="col">Contoh perbaikan</th></tr></thead>
<tbody>
<tr><th scope="row">Sampah</th><td>Timbang sampah terpilah (organik, plastik, kertas, residu) per minggu dengan sarung tangan dan timbangan dapur atau gantung</td><td>Pemilahan di sumber, bank sampah, kompos organik</td></tr>
<tr><th scope="row">Plastik sekali pakai</th><td>Hitung jumlah botol, gelas, dan kantong yang masuk ke tempat sampah</td><td>Botol isi ulang, wadah makan sendiri</td></tr>
<tr><th scope="row">Air</th><td>Catat angka meter air awal dan akhir minggu, atau perkirakan dengan ember ukuran tetap</td><td>Perbaiki keran bocor, tampung air hujan untuk menyiram</td></tr>
<tr><th scope="row">Listrik</th><td>Catat angka meter listrik awal dan akhir minggu pada area yang dipantau</td><td>Matikan peralatan, ganti lampu hemat energi</td></tr>
<tr><th scope="row">Sisa makanan</th><td>Timbang sisa makanan setelah makan bersama</td><td>Porsi sesuai kebutuhan, kompos sisa</td></tr>
<tr><th scope="row">Pohon dan tanaman</th><td>Hitung jumlah ditanam dan jumlah yang hidup setelah 90 hari</td><td>Pilih jenis lokal, jadwal siram, penanggung jawab per regu</td></tr>
</tbody>
</table>
</div>
<p>Pilih satu atau dua indikator saja pada percobaan pertama. Banyak proyek gagal karena terlalu ambisius.</p>
<h2 id="jadwal">Jadwal 13 minggu</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jadwal-hijau" tabindex="0">
<table>
<caption id="tabel-jadwal-hijau">Rencana proyek hijau 90 hari.</caption>
<thead><tr><th scope="col">Minggu</th><th scope="col">Kegiatan</th><th scope="col">Hasil</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>Pemetaan masalah dan pemilihan indikator; bagi tugas per regu</td><td>Satu halaman rencana</td></tr>
<tr><th scope="row">2</th><td>Garis dasar: ukur indikator terpilih satu minggu penuh</td><td>Lembar data minggu 0</td></tr>
<tr><th scope="row">3 sampai 4</th><td>Pelatihan singkat: memilah, menimbang, mencatat, menjaga keselamatan</td><td>Anggota regu siap menjadi pencatat</td></tr>
<tr><th scope="row">5 sampai 9</th><td>Pelaksanaan perbaikan; ukur setiap minggu</td><td>Grafik sederhana yang dipasang di papan</td></tr>
<tr><th scope="row">10</th><td>Evaluasi tengah: apa yang berhasil dan apa yang macet</td><td>Penyesuaian target</td></tr>
<tr><th scope="row">11 sampai 12</th><td>Pelaksanaan lanjutan dan ajakan kepada keluarga atau masyarakat sekitar</td><td>Kegiatan berbagi</td></tr>
<tr><th scope="row">13</th><td>Ukur akhir, bandingkan, rayakan, dan tetapkan kebiasaan yang dipertahankan</td><td>Laporan dan rencana lanjutan</td></tr>
</tbody>
</table>
</div>
<h2 id="peran">Pembagian peran antarregu</h2>
<p>Bagi regu menurut indikator sehingga tiap regu memiliki tanggung jawab yang jelas: regu pencatat sampah, regu penjaga air dan listrik, regu kebun dan pohon, dan regu komunikasi yang membuat poster, papan grafik, dan laporan. Putar peran tiap beberapa minggu agar semua anggota merasakan pekerjaan yang berbeda. Pembina menjadi pendamping dan penjaga keselamatan, sesuai semangat sistem among.</p>
<h2 id="keselamatan">Catatan keselamatan dan kesehatan</h2>
<ul>
<li><strong>Sampah:</strong> pakai sarung tangan dan alas kaki tertutup, jangan menyentuh benda tajam, pecahan kaca, atau limbah medis dan kimia. Pilah hanya sampah rumah tangga biasa. Cuci tangan dengan sabun setelahnya.</li>
<li><strong>Penampung air hujan:</strong> tutup rapat dan kuras berkala agar tidak menjadi tempat jentik nyamuk. Jaga agar anak kecil tidak jatuh ke dalam wadah.</li>
<li><strong>Kompos:</strong> gunakan sisa makanan nabati, hindari daging dan produk susu yang menimbulkan bau dan hewan pengganggu, dan jaga kelembapan.</li>
<li><strong>Kerja kebun:</strong> pakai topi, bawa air minum, batasi kerja di bawah terik matahari, dan awasi penggunaan alat seperti cangkul.</li>
<li><strong>Pupuk dan pestisida kimia:</strong> jangan dipakai oleh anak. Pilih cara alami dengan pendampingan orang dewasa.</li>
</ul>
<h2 id="contoh">Contoh target realistis</h2>
<p>Target berikut hanya ilustrasi dan harus disesuaikan dengan kondisi masing-masing tempat. Di sebuah pesantren atau sekolah, regu dapat menargetkan penurunan jumlah botol plastik sekali pakai dalam 90 hari, atau pemilahan sampah organik yang diolah menjadi kompos untuk bedengan, atau penanaman dan perawatan bibit pohon dengan tingkat hidup yang dicatat. Hal yang diukur tidak harus besar. Satu bedengan yang rutin disiram lebih berharga daripada seratus bibit yang ditanam lalu ditinggalkan. Panduan kebun kecil ada di <a href="/bacaan/kebun-regu-pramuka-pot-lahan-kecil">kebun regu: pot dan lahan kecil</a>, sedangkan syarat kecakapan terkait ada di <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK Penghijauan</a>.</p>
<h2 id="makna">Dari angka ke makna</h2>
<p>Di banyak pesantren, menjaga bumi dipahami sebagai amanah dan bagian dari akhlak. Pembina dapat menyambungkan pengukuran dengan diskusi nilai: mengapa kita tidak boros, apa tanggung jawab kita terhadap lingkungan sekitar, dan bagaimana kebiasaan kecil menjadi bentuk pengabdian. Ajak guru agama atau tokoh pesantren memberi pandangan dari tradisinya. Namun proyek tetap dapat diikuti anak dari latar belakang apa pun, karena tujuan utamanya adalah perubahan kebiasaan yang bermanfaat.</p>
<h2 id="laporan">Melaporkan hasil</h2>
<p>Susun laporan satu halaman berisi indikator, angka awal dan akhir, tiga kegiatan utama, tantangan, dan rencana lanjutan. Sertakan foto sebelum dan sesudah tanpa wajah anak yang tidak memiliki izin orang tua. Kirim ke majelis pembimbing, kwartir ranting, dan orang tua. Bila memungkinkan, tulis cerita singkat untuk kanal sekolah mengikuti <a href="/bacaan/humas-gugus-depan-siaran-pers">panduan humas gugus depan</a>.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah proyek ini cocok untuk Siaga?</h3>
<p>Cocok dengan penyesuaian: Siaga ikut menyiram tanaman, memilah sampah dengan pendampingan penuh, dan menggambar hasil. Penimbangan dan pencatatan sebaiknya dikerjakan Penggalang ke atas.</p>
<h3>Bagaimana jika tidak ada lahan?</h3>
<p>Mulai dari pot, botol bekas, atau tanaman gantung, dan fokus pada indikator sampah, plastik, atau air yang tidak memerlukan lahan.</p>
<h3>Bagaimana mempertahankan kebiasaan setelah 90 hari?</h3>
<p>Tetapkan petugas piket tetap, tempel grafik di tempat yang sering dilihat, dan jadikan hasil sebagai bagian dari kegiatan rutin gugus depan, misalnya pemeriksaan bulanan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 4, 6, dan 8.</li>
<li>Opini tentang Pramuka Santri dan ekoteologi, ditayangkan ulang dari Kementerian Agama: <a href="https://pramukajogja.or.id/pramuka-santri-dan-jalan-ekoteologi-merawat-bumi/">PramukaJogja</a>. Pandangan dalam opini itu milik penulisnya.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan praktis. Target dan jadwal adalah saran redaksi yang perlu disesuaikan dengan kondisi setempat.</em></p>`,
      category: categories[3],
      tags: [{ id: "proyek-hijau", name: "proyek hijau" }, { id: "pramuka-santri", name: "Pramuka Santri" }, { id: "lingkungan-hidup", name: "lingkungan hidup" }, { id: "pengelolaan-sampah", name: "pengelolaan sampah" }, { id: "kebun-sekolah", name: "kebun sekolah" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-penggalang-garuda",
      slug: "pramuka-penggalang-garuda-jalur-persiapan-dan-penilaian",
      permalinkSlug: "penggalang-garuda",
      title: "Pramuka Penggalang Garuda: Jalur Persiapan 12 Bulan dan Cara Penilaian yang Adil",
      kind: "artikel",
      excerpt: "Syarat Pramuka Penggalang Garuda menurut Keputusan Kwarnas 038 Tahun 2017, susunan tim penilai, cara menilai, dan rencana persiapan 12 bulan bagi pembina, orang tua, dan peserta didik.",
      thumbnailUrl: "/images/bacaan/penggalang-garuda-jalur-persiapan.jpg",
      thumbnailAlt: "Jalur tanah dengan papan SKU, TKK, dan UJI menuju gerbang kayu yang menggantungkan lencana Garuda berpita merah putih.",
      content: `<p>Setiap beberapa bulan, pangkalan di berbagai daerah melantik Penggalang yang mencapai tingkat Garuda. Pelantikan itu sering tampak seperti puncak sebuah acara, padahal sebenarnya ia ujung dari perjalanan panjang yang dimulai bertahun-tahun sebelumnya. Artikel ini menguraikan syarat Pramuka Penggalang Garuda yang tercantum dalam Keputusan Kwartir Nasional Gerakan Pramuka Nomor 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda, lalu menawarkan rencana persiapan 12 bulan yang bisa dipakai pembina dan orang tua tanpa mengubah isi ketentuan.</p>
<figure><img src="/images/bacaan/penggalang-garuda-jalur-persiapan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Jalur tanah dengan papan SKU, TKK, dan UJI menuju gerbang kayu yang menggantungkan lencana Garuda berpita merah putih."><figcaption>Jalur menuju Garuda: kecakapan umum, kecakapan khusus, lalu penilaian.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Garuda adalah pengakuan atas kecakapan dan keteladanan, bukan hadiah lomba. Syaratnya berlapis: SKU tingkat Terap, TKK, hasta karya, kecakapan teknologi dan bahasa, serta penilaian oleh tim yang melibatkan gugus depan, orang tua, kwartir, dan tokoh masyarakat.</p></aside>
<h2 id="apa">Apa itu Pramuka Garuda</h2>
<p>Keputusan Kwarnas 038/2017 mendefinisikan Pramuka Garuda sebagai anggota muda Gerakan Pramuka yang telah mencapai kecakapan dan penghargaan tertinggi pada masing-masing jenjang pendidikan kepramukaan. Ada empat macam: Siaga Garuda, Penggalang Garuda, Penegak Garuda, dan Pandega Garuda. Tanda Pramuka Garuda berbentuk segi lima beraturan dengan relief burung Garuda, dan warna dasarnya berbeda menurut golongan: hijau untuk Siaga, merah untuk Penggalang, kuning untuk Penegak, dan cokelat untuk Pandega. Selain tanda harian, ada tanda dari logam yang digantungkan pada pita kalung. Pemilik tanda berhak mengenakannya dan menerima sertifikat, serta berkewajiban mengamalkan Satya dan Darma Pramuka, meningkatkan kemampuan, dan membantu menggiatkan gugus depan.</p>
<p>Tujuan penyelenggaraannya, menurut petunjuk yang sama, adalah memberi motivasi agar peserta didik mengamalkan Satya dan Darma Pramuka, memberi kebanggaan atas perbuatan baik yang dibiasakan, dan menarik minat kaum muda mengikuti jejak Pramuka Garuda. Perhatikan bahwa semua tujuan itu berbicara tentang kebiasaan dan keteladanan, bukan tentang perolehan tanda semata.</p>
<h2 id="syarat">Syarat Penggalang Garuda</h2>
<div class="article-table" role="region" aria-labelledby="tabel-syarat-garuda" tabindex="0">
<table>
<caption id="tabel-syarat-garuda">Syarat Pramuka Penggalang Garuda menurut Keputusan Kwarnas 038 Tahun 2017.</caption>
<thead><tr><th scope="col">Bidang</th><th scope="col">Isi syarat</th></tr></thead>
<tbody>
<tr><th scope="row">SKU</th><td>Telah menyelesaikan SKU tingkat Penggalang Terap dan berlatih sekurang-kurangnya dua bulan setelah dilantik</td></tr>
<tr><th scope="row">TKK</th><td>Memiliki sekurang-kurangnya lima macam TKK dari bidang-bidang kecakapan khusus, di antaranya sekurang-kurangnya dua macam Tingkat Utama dan tiga macam Tingkat Madya; jenis TKK wajib mengikuti ketentuan gugus depan</td></tr>
<tr><th scope="row">Teladan</th><td>Menjadi contoh yang baik dalam pasukan Penggalang, di rumah, di sekolah, dan bermanfaat bagi lingkungan pergaulannya sesuai Satya dan Darma Pramuka</td></tr>
<tr><th scope="row">Hasta karya</th><td>Dapat membuat hasta karya sekurang-kurangnya enam macam</td></tr>
<tr><th scope="row">Teknologi</th><td>Dapat menggunakan komputer dan teknologi informasi minimal internet</td></tr>
<tr><th scope="row">Bahasa</th><td>Dapat berkomunikasi menggunakan salah satu bahasa internasional</td></tr>
</tbody>
</table>
</div>
<p>Dua catatan penting. Pertama, syarat TKK menyebut tingkat Utama dan Madya. Pembahasan jenis dan tingkatnya ada di <a href="/bacaan/tanda-kecakapan-khusus-tkk-pramuka">TKK Pramuka</a> dan <a href="/bacaan/juknis-kecakapan-khusus-tkk">juknis kecakapan khusus</a>. Kedua, syarat komputer dan internet tidak berarti anak bebas daring tanpa pengawasan. Kegiatan yang dinilai harus dilakukan bersama pembina dan memakai kebiasaan aman seperti pada <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a>.</p>
<h2 id="penilai">Siapa yang menilai</h2>
<p>Menurut Bab IV petunjuk itu, penilai calon Pramuka Garuda terdiri dari Ketua Gugus Depan, Pembina Satuan, orang tua atau wali calon, seorang Andalan Ranting, dan tokoh masyarakat. Bila Andalan Ranting tidak tersedia, dapat diisi andalan satu tingkat di atasnya. Susunan tim disahkan dengan surat keputusan Ketua Kwartir Cabang. Komposisi ini patut dihargai: penilaian tidak dibebankan pada satu orang, dan orang tua ikut menjadi bagian dari proses.</p>
<p>Dalam melaksanakan tugas, tim wajib memperhatikan keadaan, waktu, dan lingkungan setempat; sifat, kebiasaan, dan perilaku calon, termasuk bakat, kecerdasan, ketangkasan, keterampilan, kondisi awal, usaha, dan kemajuannya; serta keterangan tertulis dari pihak yang berkepentingan seperti guru, orang tua, dan tokoh masyarakat. Penilaian dilakukan secara perorangan, bukan kolektif.</p>
<h2 id="cara-menilai">Cara menilai</h2>
<p>Untuk Penggalang Garuda, penilaian dilakukan dengan cara pengamatan langsung, wawancara langsung, membaca dan mendengar keterangan pihak ketiga seperti teman sebaya dan unsur lingkungan terdekat, mengisi formulir penilaian Pramuka Garuda, dan beberapa di antaranya melalui uji kecakapan. Dengan kata lain, bukti dikumpulkan dari beberapa arah. Anak yang pandai menjawab di depan penguji tetapi diceritakan temannya sebagai pengganggu tidak otomatis lolos, dan anak yang pemalu tetapi dikenal tekun dapat ditunjukkan dengan keterangan pihak ketiga.</p>
<h2 id="jalur">Jalur persiapan 12 bulan</h2>
<p>Kerangka berikut adalah saran redaksi, bukan bagian dari ketentuan Kwarnas. Sesuaikan dengan kalender sekolah dan kebijakan gugus depan.</p>
<div class="article-table" role="region" aria-labelledby="tabel-jalur-garuda" tabindex="0">
<table>
<caption id="tabel-jalur-garuda">Rencana persiapan Penggalang Garuda selama 12 bulan.</caption>
<thead><tr><th scope="col">Bulan</th><th scope="col">Fokus</th><th scope="col">Bukti yang disimpan</th></tr></thead>
<tbody>
<tr><th scope="row">1 sampai 2</th><td>Cek posisi: SKU Terap tuntas? TKK apa yang sudah dimiliki? Pilih TKK yang cocok dengan minat dan kegiatan gugus depan</td><td>Daftar capaian dan rencana</td></tr>
<tr><th scope="row">3 sampai 5</th><td>Kejar TKK Madya; latihan hasta karya (target enam macam, sesuaikan bahan murah dan aman)</td><td>Foto karya dengan tanggal, catatan pembimbing TKK</td></tr>
<tr><th scope="row">6 sampai 8</th><td>TKK Utama, kegiatan yang bermanfaat bagi lingkungan, latihan komputer dan internet bersama pembina</td><td>Laporan kegiatan, catatan keamanan daring</td></tr>
<tr><th scope="row">9 sampai 10</th><td>Bahasa internasional: kosakata kepramukaan, perkenalan diri, presentasi singkat; latihan wawancara</td><td>Rekaman latihan atau catatan penguji</td></tr>
<tr><th scope="row">11</th><td>Kumpulkan keterangan dari guru, orang tua, tokoh masyarakat; rapikan portofolio</td><td>Surat keterangan, formulir penilaian</td></tr>
<tr><th scope="row">12</th><td>Penilaian oleh tim, tindak lanjut, dan pelantikan bila ditetapkan</td><td>Berita acara dan sertifikat</td></tr>
</tbody>
</table>
</div>
<h2 id="portofolio">Portofolio yang jujur</h2>
<p>Portofolio sederhana membantu semua penilai: satu map berisi daftar syarat, bukti setiap syarat (foto, catatan, laporan, karya), keterangan pihak ketiga, dan refleksi anak tentang apa yang ia pelajari. Prinsipnya sama dengan portofolio SKU Penegak yang dibahas di <a href="/bacaan/cara-membuat-portofolio-sku-penegak">cara membuat portofolio SKU</a>. Jangan menyuruh orang dewasa membuatkan karya. Penilai yang memperhatikan perilaku dan kemajuan akan segera tahu ketika bukti tidak sesuai dengan kemampuan yang tampak.</p>
<h2 id="peran">Peran pembina, orang tua, dan kwartir</h2>
<p>Petunjuk Kwarnas membagi peran: peserta didik mengikuti proses latihan dan menjadi teladan, pembina memberi motivasi dan bimbingan terus-menerus, keluarga memberi dorongan dan suasana yang menyenangkan, dan kwartir memotivasi serta memfasilitasi penyelenggaraan penilaian. Orang tua tidak perlu mengajari semua kecakapan, tetapi perlu menjaga agar anak tidak merasa dikejar target. Tanda yang dikejar demi gengsi cenderung rapuh, sedangkan kebiasaan yang tumbuh dari minat bertahan lebih lama.</p>
<h2 id="keliru">Kesalahan yang sering terjadi</h2>
<ul>
<li>Menjadikan Garuda sebagai target kelas atau lomba antarpangkalan, padahal petunjuk menekankan keteladanan dan penilaian perorangan.</li>
<li>Mengabaikan syarat berlatih setelah pelantikan SKU Terap, sehingga calon belum memiliki cukup waktu untuk membuktikan kebiasaan.</li>
<li>Menyerahkan penilaian kepada satu pembina, tanpa orang tua, Andalan Ranting, dan tokoh masyarakat.</li>
<li>Mengumpulkan TKK semata untuk memenuhi jumlah, tanpa kaitan dengan minat dan manfaat bagi lingkungan.</li>
<li>Memakai tanda tanpa pelantikan atau pengesahan, atau meniru tanda sembarangan.</li>
</ul>
<h2 id="berita">Contoh pelantikan di lapangan</h2>
<p>Pemberitaan tentang pelantikan Pramuka Garuda, misalnya 21 Penggalang di sebuah madrasah di Kulon Progo yang dimuat <a href="https://pramukajogja.or.id/capaian-tertinggi-21-penggalang-mtsn-3-kulon-progo-raih-pramuka-garuda/">PramukaJogja</a>, memperlihatkan bahwa pelantikan sering dihadiri majelis pembimbing dan dipandang sebagai amanah untuk menjadi teladan. Gunakan berita seperti ini sebagai gambaran suasana, bukan sebagai pengganti petunjuk resmi.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah syarat ini masih berlaku?</h3>
<p>Petunjuk yang dirujuk adalah Keputusan Kwarnas 038 Tahun 2017. Kwarnas dapat memperbarui ketentuan, dan kwartir setempat dapat memiliki petunjuk teknis tambahan. Periksa ke kwartir cabang sebelum menetapkan jadwal penilaian.</p>
<h3>Bagaimana dengan Siaga Garuda?</h3>
<p>Siaga memiliki syarat sendiri pada petunjuk yang sama. Rangkuman ada di <a href="/bacaan/pramuka-siaga-garuda">Pramuka Siaga Garuda</a>.</p>
<h3>Apakah Garuda menjamin sesuatu setelah lulus?</h3>
<p>Petunjuk menjamin hak mengenakan tanda dan menerima sertifikat. Klaim lain, seperti kemudahan seleksi tertentu, harus diperiksa pada aturan lembaga yang bersangkutan dan jangan dijanjikan kepada peserta.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-038-2017-Jukran-Pramuka-Garuda.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda</a>, Bab II sampai V.</li>
<li><a href="/bacaan/sku-dan-tku-pramuka">SKU dan TKU Pramuka</a> dan <a href="/bacaan/sistem-tanda-kecakapan-pramuka">sistem tanda kecakapan</a> di Pramuka.net.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Rencana 12 bulan adalah saran redaksi. Rujuk teks keputusan Kwarnas dan petunjuk kwartir untuk ketentuan yang mengikat.</em></p>`,
      category: categories[1],
      tags: [{ id: "pramuka-garuda", name: "Pramuka Garuda" }, { id: "penggalang", name: "Penggalang" }, { id: "tkk", name: "TKK" }, { id: "sku", name: "SKU" }, { id: "penilaian", name: "penilaian" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-perjusa-sekolah",
      slug: "perjusa-rancangan-perkemahan-jumat-sabtu-di-halaman-sekolah",
      permalinkSlug: "perjusa-perkemahan-jumat-sabtu",
      title: "Perjusa: Rancangan Perkemahan Jumat-Sabtu di Halaman Sekolah yang Aman dan Bermakna",
      kind: "artikel",
      excerpt: "Rancangan Perkemahan Jumat-Sabtu (Perjusa) di halaman sekolah: tujuan belajar, perizinan, jadwal 24 jam, tata tenda, makanan dan air, keselamatan, perlindungan peserta, serta evaluasi.",
      thumbnailUrl: "/images/bacaan/perjusa-perkemahan-jumat-sabtu-sekolah.jpg",
      thumbnailAlt: "Lapangan sekolah senja dengan deretan tenda warna-warni, api unggun menyala, menara pionering berbendera, dan papan bertuliskan Perjusa.",
      content: `<p>Perkemahan Jumat-Sabtu, yang di banyak sekolah disingkat Perjusa, adalah cara yang realistis untuk memberi pengalaman berkemah bagi Penggalang tanpa biaya besar dan perjalanan jauh. Kegiatannya diadakan di halaman sekolah atau lingkungan terdekat, dimulai sepulang sekolah Jumat dan berakhir pada Sabtu. Sebuah gugus depan yang menjalankannya di Sleman, misalnya, memadukan salat Jumat berjamaah, lomba pionering, cerdas cermat, hasta karya, jelajah alam sekitar sekolah, api unggun, pentas seni, dan pelantikan pada upacara penutupan. Artikel ini tidak mengulang berita itu, tetapi menyusun rancangan yang bisa ditiru dengan memperhatikan keselamatan dan tujuan belajar.</p>
<figure><img src="/images/bacaan/perjusa-perkemahan-jumat-sabtu-sekolah.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lapangan sekolah senja dengan deretan tenda warna-warni, api unggun menyala, menara pionering berbendera, dan papan bertuliskan Perjusa."><figcaption>Perjusa memindahkan suasana perkemahan ke halaman sekolah.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Perjusa bukan sekadar acara menginap. Rancanglah satu tujuan belajar, jadwal yang menyeimbangkan kegiatan, ibadah, dan istirahat, dan prosedur keselamatan yang sudah diuji sebelum hari pertama.</p></aside>
<h2 id="tujuan">Mulai dari tujuan belajar</h2>
<p>Pendidikan kepramukaan memakai beberapa metode, di antaranya belajar sambil melakukan, sistem berkelompok, kegiatan di alam terbuka, dan sistem satuan terpisah untuk putra dan putri. Pembahasannya ada di <a href="/bacaan/8-metode-kepramukaan-contoh-penerapan-latihan">delapan metode kepramukaan</a>. Perjusa cocok untuk melatih beberapa di antaranya sekaligus. Tuliskan satu atau dua tujuan yang dapat diamati, misalnya: setiap regu mampu mendirikan tenda dan menyusun jadwal piket tanpa disuruh, atau setiap regu mampu memasak sederhana dan menjaga kebersihan area. Tujuan itulah yang menentukan jadwal, bukan sebaliknya.</p>
<h2 id="izin">Perizinan dan persiapan administratif</h2>
<ul>
<li>Izin tertulis dari kepala sekolah atau pimpinan lembaga, serta pemberitahuan kepada majelis pembimbing gugus depan.</li>
<li>Surat izin dan data kontak orang tua, termasuk catatan alergi, penyakit kronis, dan obat yang dikonsumsi.</li>
<li>Surat pemberitahuan kepada kwartir ranting atau cabang bila kegiatan memerlukan pendampingan atau pelantikan tingkat tertentu.</li>
<li>Daftar peserta dan pendamping dengan kontak darurat, serta pembagian tugas pendamping putra dan putri.</li>
</ul>
<h2 id="jadwal">Contoh jadwal 24 jam</h2>
<p>Jadwal berikut adalah saran redaksi untuk Penggalang di halaman sekolah. Sesuaikan dengan waktu ibadah, cuaca, dan jumlah peserta.</p>
<div class="article-table" role="region" aria-labelledby="tabel-jadwal-perjusa" tabindex="0">
<table>
<caption id="tabel-jadwal-perjusa">Contoh jadwal Perjusa dari Jumat sore sampai Sabtu siang.</caption>
<thead><tr><th scope="col">Waktu</th><th scope="col">Kegiatan</th><th scope="col">Catatan</th></tr></thead>
<tbody>
<tr><th scope="row">Jumat 14.00</th><td>Registrasi, pembagian regu, mendirikan tenda</td><td>Pembina mengecek patok, tali, dan alas tenda</td></tr>
<tr><th scope="row">Jumat 16.00</th><td>Upacara pembukaan, pengarahan keselamatan, simulasi evakuasi</td><td>Tunjukkan titik kumpul dan lokasi alat pemadam</td></tr>
<tr><th scope="row">Jumat 17.00</th><td>Memasak dan makan malam regu, istirahat, ibadah</td><td>Beri waktu cukup untuk ibadah sesuai keyakinan masing-masing</td></tr>
<tr><th scope="row">Jumat 19.30</th><td>Api unggun dan pentas seni regu</td><td>Petugas api dan ember air disiapkan sebelum menyala</td></tr>
<tr><th scope="row">Jumat 21.30</th><td>Apel malam dan istirahat</td><td>Jaga bergilir oleh pendamping</td></tr>
<tr><th scope="row">Sabtu 05.00</th><td>Bangun, ibadah, olahraga ringan, sarapan</td><td>Cek kesehatan anak</td></tr>
<tr><th scope="row">Sabtu 08.00</th><td>Pionering, cerdas cermat, hasta karya, jelajah sekitar sekolah</td><td>Rotasi pos, pembina mengamati proses</td></tr>
<tr><th scope="row">Sabtu 11.00</th><td>Refleksi regu, upacara penutupan, pelantikan bila memenuhi syarat</td><td>Bongkar tenda dan bersih-bersih area</td></tr>
</tbody>
</table>
</div>
<h2 id="tata-tenda">Tata tenda dan area</h2>
<p>Susun tenda dengan jarak cukup antartenda dan jauh dari pohon besar, tiang listrik, dan saluran air. Pisahkan area putra dan putri sesuai prinsip satuan terpisah, dengan pendamping dewasa yang sesuai. Tentukan satu pintu masuk, area dapur, area cuci, toilet, dan titik kumpul, lalu tandai dengan papan. Jangan menyalakan api unggun di dekat tenda, atap, atau semak kering. Rancangan penyelamatan dari kebakaran dibahas di <a href="/bacaan/tanggap-kebakaran-pramuka">tanggap kebakaran untuk Pramuka</a>, dan perawatan tenda sesudah kegiatan di <a href="/bacaan/merawat-tenda-sepulang-kemah">merawat tenda sepulang kemah</a>.</p>
<h2 id="makan-air">Makanan, air, dan kebersihan</h2>
<ul>
<li>Pastikan air minum cukup dan bersih. Bila ada materi penjernihan air, ukur kebersihan hasilnya dan jangan menyuruh peserta meminum hasil praktik kecuali sudah dijamin aman.</li>
<li>Pilih menu sederhana yang dimasak matang. Tanyakan alergi sebelum menyusun menu dan sediakan alternatif.</li>
<li>Pisahkan sampah organik dan anorganik, dan bawa pulang semua sampah.</li>
<li>Cuci tangan dengan sabun sebelum makan dan setelah memasak.</li>
</ul>
<h2 id="keselamatan">Keselamatan dan perlindungan peserta</h2>
<p>UU 12/2010 Pasal 38 huruf d menyatakan peserta didik berhak mendapat perlindungan dalam mengikuti kegiatan kepramukaan. Terjemahannya untuk Perjusa: rasio pendamping yang memadai, pendamping putri untuk peserta putri, jaga malam, kotak P3K lengkap dan petugas yang paham cara memakainya, nomor darurat yang ditempel, dan kesiapan membawa anak ke fasilitas kesehatan. Siapkan juga rencana cuaca: tempat berlindung bila hujan deras atau petir. Prosedur petir ada di <a href="/bacaan/bahaya-petir-saat-berkemah-prosedur">bahaya petir saat berkemah</a>. Metode menilai risiko dijelaskan di <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>.</p>
<h2 id="pelantikan">Pelantikan dan kegiatan prestasi</h2>
<p>Banyak gugus depan memanfaatkan perkemahan untuk pelantikan tingkat Penggalang, misalnya Ramu. Pastikan pelantikan hanya diberikan bagi peserta yang telah memenuhi syarat dan diuji, serta tidak menjadikan Perjusa pembenaran untuk melantik semua peserta. Perlombaan seperti pionering dan cerdas cermat sebaiknya mengacu pada tujuan belajar: bukan siapa terbaik, tetapi apa yang dipelajari setiap regu. Contoh pendekatan lomba yang berfokus pada proses ada di <a href="/bacaan/lomba-tingkat-regu-penggalang">lomba tingkat regu Penggalang</a>, dan teknik pionering ada di <a href="/bacaan/pionering-pramuka">pionering Pramuka</a>.</p>
<h2 id="evaluasi">Evaluasi</h2>
<p>Akhiri dengan refleksi singkat di setiap regu: apa yang paling berhasil, apa yang paling sulit, apa yang akan kami ubah. Catat juga dari sisi penyelenggara: jumlah anak yang sakit, kejadian nyaris celaka, waktu yang molor, dan keluhan orang tua. Simpan catatan itu untuk perkemahan berikutnya.</p>
<h2 id="daftar-periksa">Daftar periksa hari-H</h2>
<p>Satu lembar daftar periksa yang dibaca bersama pendamping sebelum anak berdatangan akan mencegah banyak kelalaian kecil. Periksa bahwa lokasi sudah disurvei dan bebas dari benda tajam, lubang, dan genangan; kotak P3K terisi dan petugasnya jelas; air minum, tempat cuci, dan toilet siap; titik kumpul dan alat pemadam telah ditunjukkan; daftar hadir dan kontak darurat orang tua ada di tangan pembina; pendamping putra dan putri sudah mendapat pembagian jaga; serta jadwal dan rencana cuaca sudah dibaca semua regu. Bila ada satu butir yang belum terpenuhi, tunda bagian kegiatan yang bergantung padanya. Menunda kegiatan jauh lebih murah daripada menangani kejadian yang tidak diinginkan.</p>
<p>Libatkan juga pemimpin regu sejak awal. Mintalah mereka menyusun jadwal piket, memeriksa perlengkapan regu, dan memimpin simulasi evakuasi. Dengan demikian, perkemahan menjadi tempat latihan kepemimpinan, sesuai semangat <a href="/bacaan/melatih-pemimpin-regu-penggalang">melatih pemimpin regu Penggalang</a>.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Perjusa harus di halaman sekolah?</h3>
<p>Tidak harus. Halaman sekolah dipilih karena dekat, murah, dan mudah diawasi, tetapi lokasi lain dapat dipakai asalkan aman dan mendapat izin.</p>
<h3>Berapa jumlah pendamping yang ideal?</h3>
<p>Tidak ada angka tunggal yang dikutip di sini. Sesuaikan dengan ketentuan kwartir dan hasil penilaian risiko, dan pastikan setiap regu dapat diawasi, termasuk pada malam hari.</p>
<h3>Bagaimana jika sebagian anak tidak boleh menginap?</h3>
<p>Sediakan format alternatif, misalnya mengikuti kegiatan siang hari tanpa menginap, agar anak tidak tertinggal dalam pendidikan kepramukaan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 38.</li>
<li>Contoh pemberitaan Perjusa di tingkat pangkalan: <a href="https://pramukajogja.or.id/wujudkan-generasi-cerdas-tangguh-dan-berkarakter-sdn-godean-2-sukses-gelar-perjusa/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Jadwal dan daftar periksa adalah saran redaksi. Tanyakan kwartir setempat untuk persyaratan resmi perkemahan.</em></p>`,
      category: categories[2],
      tags: [{ id: "perjusa", name: "Perjusa" }, { id: "perkemahan", name: "perkemahan" }, { id: "penggalang", name: "Penggalang" }, { id: "keselamatan", name: "keselamatan" }, { id: "kegiatan-sekolah", name: "kegiatan sekolah" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-tanggap-kebakaran",
      slug: "tanggap-kebakaran-untuk-pramuka-pencegahan-apar-dan-api-unggun",
      permalinkSlug: "tanggap-kebakaran-pramuka",
      title: "Tanggap Kebakaran untuk Pramuka: Pencegahan, APAR, dan Pengamanan Api Unggun",
      kind: "artikel",
      excerpt: "Panduan keselamatan kebakaran untuk gugus depan dan perkemahan: sumber api yang sering lalai, teknik APAR Tarik-Arahkan-Tekan-Sapu, aturan api unggun, latihan evakuasi, dan peran Pramuka sebagai penyampai pesan pencegahan.",
      thumbnailUrl: "/images/bacaan/tanggap-kebakaran-pramuka-apar.jpg",
      thumbnailAlt: "Alat pemadam api ringan, ember pasir dan air di dekat api unggun terkendali, dengan papan titik kumpul di belakangnya.",
      content: `<p>Api adalah bagian dari kenangan berkemah, tetapi juga salah satu bahaya yang paling cepat berubah menjadi bencana. Di kegiatan Pramuka, api muncul dari kompor, api unggun, lilin, lampu, kabel listrik, dan korek yang dibawa anak-anak. Kesadaran baru terbentuk bila pengetahuan dipadukan dengan pengalaman langsung. Sejumlah gugus depan di Yogyakarta, misalnya, bekerja sama dengan dinas pemadam kebakaran untuk melatih ratusan anggota mengenali penyebab kebakaran dan memakai alat pemadam api ringan (APAR). Artikel ini merangkum prinsip yang bisa dipakai gugus depan mana pun: cegah dulu, siapkan alat, latihan, dan tahu kapan harus lari, bukan melawan api.</p>
<figure><img src="/images/bacaan/tanggap-kebakaran-pramuka-apar.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Alat pemadam api ringan, ember pasir dan air di dekat api unggun terkendali, dengan papan titik kumpul di belakangnya."><figcaption>Alat pemadam, ember pasir dan air, serta titik kumpul harus siap sebelum api dinyalakan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pencegahan lebih penting daripada pemadaman. Selamatkan orang lebih dulu, hubungi bantuan, dan padamkan hanya api kecil yang baru mulai dengan jalur keluar di belakang Anda. Anak-anak tidak diminta memadamkan api besar.</p></aside>
<h2 id="penyebab">Sumber api yang sering diabaikan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-sumber-api" tabindex="0">
<table>
<caption id="tabel-sumber-api">Sumber api di kegiatan Pramuka dan pencegahan dasarnya.</caption>
<thead><tr><th scope="col">Sumber</th><th scope="col">Risiko</th><th scope="col">Pencegahan</th></tr></thead>
<tbody>
<tr><th scope="row">Api unggun</th><td>Percikan mengenai tenda, semak, atau pakaian; api ditinggal</td><td>Lokasi terbuka berbatas batu atau tanah, petugas api tetap, ember air dan pasir, padamkan hingga dingin</td></tr>
<tr><th scope="row">Kompor dan tabung gas</th><td>Kebocoran dan ledakan; tumpahan minyak</td><td>Pasang di tempat datar dan berventilasi, jauh dari tenda, periksa selang dan sambungan, jangan mengisi ulang saat kompor menyala</td></tr>
<tr><th scope="row">Lilin dan obor</th><td>Menyambar kain dan kertas</td><td>Gunakan lentera tertutup; jangan meninggalkan nyala tanpa pengawas</td></tr>
<tr><th scope="row">Listrik dan pengisi daya</th><td>Korsleting, kabel panas</td><td>Jangan menumpuk kabel, jangan memakai peralatan yang rusak, jauhkan dari air</td></tr>
<tr><th scope="row">Korek dan petasan</th><td>Dipakai bermain oleh anak</td><td>Hanya pembina yang membawa korek; larang petasan dan kembang api</td></tr>
</tbody>
</table>
</div>
<h2 id="api-unggun">Mengamankan api unggun</h2>
<ol>
<li><strong>Pilih lokasi.</strong> Tanah terbuka yang jauh dari tenda, pohon, semak kering, dan atap. Sebagai patokan redaksi, jauhkan lebih dari beberapa langkah lebar dari tenda terdekat, dan patuhi aturan pengelola lokasi.</li>
<li><strong>Siapkan batas.</strong> Bersihkan daun dan rumput kering di sekeliling lingkaran, dan buat batas batu atau parit kecil.</li>
<li><strong>Siapkan alat.</strong> Ember air, ember pasir, sekop, dan satu pembina dewasa yang bertugas menjaga api sampai padam.</li>
<li><strong>Atur peserta.</strong> Peserta duduk melingkar dengan jarak aman, rambut panjang diikat, dan tidak ada yang melompati api.</li>
<li><strong>Padamkan.</strong> Siram dengan air, aduk, siram lagi, dan pastikan abu dingin saat disentuh punggung tangan dari jarak dekat. Jangan menguburkan bara yang masih panas.</li>
</ol>
<h2 id="apar">APAR: Tarik, Arahkan, Tekan, Sapu</h2>
<p>Teknik yang banyak diajarkan dengan singkatan PASS (<em>pull, aim, squeeze, sweep</em>) dapat dipakai sebagai kartu ingatan: <strong>Tarik</strong> pin pengaman, <strong>Arahkan</strong> selang atau nozzle ke dasar api, <strong>Tekan</strong> tuas, dan <strong>Sapu</strong> dari sisi ke sisi. Beberapa hal yang sering terlewat:</p>
<ul>
<li>Periksa jarum pada indikator tekanan: jarum pada daerah hijau berarti tekanan cukup. Periksa pula masa berlaku dan segel pin.</li>
<li>APAR memiliki jenis berbeda, misalnya berisi air, busa, serbuk kimia kering, atau karbon dioksida, dan cocok untuk kelas api tertentu. Baca label.</li>
<li>Berdiri dengan jalur keluar di belakang Anda, dan berhenti bila api membesar atau asap menebal.</li>
<li>Jangan menyiramkan air pada api minyak atau peralatan listrik yang bertegangan.</li>
<li>Untuk api kecil di wajan, menutup dengan penutup panci atau kain basah yang diperas dapat membantu; jangan mengangkat wajan yang menyala.</li>
</ul>
<p>Latihan memakai APAR sebaiknya dipandu petugas pemadam kebakaran atau pelatih resmi, dengan alat latihan yang aman. Jangan menguji APAR sungguhan di gugus depan tanpa pendampingan.</p>
<h2 id="evakuasi">Evakuasi dan titik kumpul</h2>
<p>Sebelum kegiatan dimulai, tunjukkan titik kumpul dan jalur keluar. Aturannya sederhana: bunyikan tanda bahaya, tinggalkan barang, keluar dengan tenang, menuju titik kumpul, hitung peserta per regu, dan baru kemudian laporkan kepada pembina. Hubungi nomor darurat nasional 112 atau dinas pemadam kebakaran setempat dan sebutkan lokasi, jenis kejadian, dan keadaan korban. Simpan nomor itu di papan pengumuman dan telepon pembina. Bila pakaian seseorang terbakar, ajarkan urutan <em>berhenti, jatuhkan diri, guling</em> sambil menutupi wajah. Penanganan luka bakar dibahas di <a href="/bacaan/luka-bakar-p3k-pramuka">luka bakar dan P3K</a>.</p>
<h2 id="latihan">Latihan sederhana untuk gugus depan</h2>
<ul>
<li><strong>Jelajah risiko.</strong> Regu berkeliling sekolah atau tempat latihan mencari sumber api, jalur keluar, dan alat pemadam, lalu menggambar peta.</li>
<li><strong>Latihan evakuasi.</strong> Satu kali sebulan, bunyikan peluit tanda bahaya dan ukur berapa lama seluruh peserta tiba di titik kumpul.</li>
<li><strong>Iklan layanan masyarakat.</strong> Setiap regu membuat poster atau video singkat tentang satu penyebab kebakaran. Pendekatan ini mengubah peserta menjadi penyampai pesan, bukan hanya penerima materi.</li>
<li><strong>Kunjungan ke dinas pemadam.</strong> Ajukan permohonan kunjungan atau pelatihan, dan bawa catatan pertanyaan dari regu.</li>
</ul>
<h2 id="kaitan">Kaitan dengan kecakapan Pramuka</h2>
<p>Keselamatan dari api sejalan dengan semangat Siap Menghadapi Apa Pun yang dibahas di <a href="/bacaan/siap-menghadapi-apa-pun-keterampilan-hidup-pramuka">keterampilan hidup Pramuka</a>, dengan latihan menghadapi kecelakaan di <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>, dan dengan manajemen risiko di <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a>. Persyaratan berkemah ada di <a href="/bacaan/skk-berkemah-pramuka">SKK Berkemah</a>.</p>
<h2 id="peran-pramuka">Pramuka sebagai agen pencegahan</h2>
<p>Pesan pencegahan lebih tahan lama bila disampaikan teman sebaya. Ajak regu menjadi duta keselamatan: memeriksa colokan listrik dan kompor di sekretariat, membuat stiker nomor darurat untuk rumah anggota, dan mengajari adik Siaga cara keluar ruangan saat alarm berbunyi. Hasilnya dapat dilaporkan kepada majelis pembimbing sebagai kegiatan bakti yang konkret. Libatkan orang tua dengan mengirim daftar periksa kecil untuk rumah: apakah kabel masih utuh, apakah tabung gas terpasang rapi, dan apakah ada jalur keluar yang tidak terhalang.</p>
<p>Evaluasi dengan angka sederhana: berapa lama waktu yang dibutuhkan seluruh anggota untuk tiba di titik kumpul, berapa titik rawan yang ditemukan dan diperbaiki, dan berapa anggota yang dapat menyebutkan langkah APAR tanpa membaca. Angka itu menunjukkan apakah latihan benar-benar mengubah kebiasaan.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah anak boleh memakai APAR?</h3>
<p>Hanya dalam latihan yang dipandu petugas dan dengan alat yang aman. Dalam keadaan nyata, prioritas anak adalah menjauh dan memberi tahu orang dewasa.</p>
<h3>Perlukah gugus depan memiliki APAR sendiri?</h3>
<p>Sebuah perkemahan sebaiknya memiliki alat pemadam yang sesuai dan petugas yang tahu cara memakainya. Kebutuhan pastinya bergantung pada hasil penilaian risiko dan aturan pengelola lokasi.</p>
<h3>Apakah api unggun masih layak dipertahankan?</h3>
<p>Api unggun dapat dipertahankan bila dikelola dengan aman. Jika kondisi kering atau berangin, gantilah dengan lentera atau lilin elektronik dan tetap pertahankan makna kebersamaannya.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li>Contoh pelatihan tanggap kebakaran bersama dinas pemadam kebakaran: <a href="https://pramukajogja.or.id/siap-jadi-agen-pencegahan-ratusan-pramuka-stembayo-ikuti-edukasi-tanggap-kebakaran/">PramukaJogja</a>.</li>
<li>Pedoman dari dinas pemadam kebakaran, BPBD, atau pelatih resmi setempat untuk jenis APAR dan prosedur di wilayah Anda.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan umum. Artikel ini bukan pengganti pelatihan resmi pemadam kebakaran. Patokan jarak dan latihan adalah saran redaksi.</em></p>`,
      category: categories[5],
      tags: [{ id: "kebakaran", name: "kebakaran" }, { id: "apar", name: "APAR" }, { id: "api-unggun", name: "api unggun" }, { id: "keselamatan", name: "keselamatan" }, { id: "evakuasi", name: "evakuasi" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-bertemu-ular",
      slug: "bertemu-ular-di-kegiatan-pramuka-jaga-jarak-dan-tindakan-saat-tergigit",
      permalinkSlug: "bertemu-ular-kegiatan-pramuka",
      title: "Bertemu Ular di Kegiatan Pramuka: Jaga Jarak, Cegah Gigitan, dan Tindakan Saat Tergigit",
      kind: "artikel",
      excerpt: "Panduan keselamatan bagi gugus depan yang berkegiatan di alam terbuka: mencegah gigitan ular, aturan jaga jarak, memanggil petugas terlatih, dan pertolongan pertama yang dianjurkan WHO.",
      thumbnailUrl: "/images/bacaan/bertemu-ular-jaga-jarak-pramuka.jpg",
      thumbnailAlt: "Jalur tanah di padang rumput dengan papan Jaga Jarak, ular melingkar di kejauhan, dan kotak P3K di sisi kiri.",
      content: `<p>Ular hampir pasti hadir di wilayah tropis tempat Pramuka berkegiatan: kebun, tepi sungai, semak sekitar perkemahan, bahkan halaman sekolah. Kebanyakan ular menghindari manusia, tetapi pertemuan tetap bisa berakhir buruk bila orang panik, mendekat, atau mencoba menangkapnya. Beberapa Saka dan komunitas memberikan pengenalan reptil kepada anggotanya, termasuk cara mengenali jenis dan menanganinya dengan prosedur keselamatan. Artikel ini mengambil sudut pandang yang lebih sederhana untuk gugus depan umum: anak-anak tidak perlu belajar memegang ular. Mereka perlu belajar mencegah gigitan, menjaga jarak, dan menyiapkan bantuan.</p>
<figure><img src="/images/bacaan/bertemu-ular-jaga-jarak-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Jalur tanah di padang rumput dengan papan Jaga Jarak, ular melingkar di kejauhan, dan kotak P3K di sisi kiri."><figcaption>Jaga jarak dan panggil petugas terlatih. Anak tidak perlu mendekat.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Jangan mendekati, menangkap, atau memukul ular. Gunakan alas kaki tertutup, penerangan di malam hari, dan area perkemahan yang bersih. Bila ada yang tergigit, tenangkan, batasi gerakan bagian tubuh yang tergigit, dan segera bawa ke fasilitas kesehatan.</p></aside>
<h2 id="mengapa">Mengapa topik ini penting</h2>
<p>WHO memperkirakan sekitar 5,4 juta orang digigit ular setiap tahun, dengan 1,8 sampai 2,7 juta kasus keracunan bisa dan sekitar 81.410 sampai 137.880 kematian. Pekerja pertanian dan anak-anak termasuk yang paling terdampak. Anak biasanya mengalami efek lebih berat daripada orang dewasa karena massa tubuhnya lebih kecil. Angka itu berlaku global, bukan khusus untuk Indonesia atau Pramuka, tetapi pesan praktisnya jelas: sebagian besar kasus parah dapat dicegah, dan penanganan yang cepat membantu menyelamatkan nyawa.</p>
<h2 id="cegah">Mencegah gigitan di perkemahan</h2>
<p>Penjelasan WHO tentang pencegahan sangat sejalan dengan kebiasaan baik berkemah. Hingga 80 persen gigitan terjadi pada kaki atau tungkai di bawah lutut, sehingga alas kaki yang menutup dan celana panjang sangat membantu. Ular cenderung pemalu dan bersembunyi di tumpukan sampah dan material bekas, sehingga menjaga rumput pendek dan membersihkan area dekat tempat tidur, jalur, dan tempat bermain mengurangi risiko. Berjalan di malam hari tanpa penerangan menambah bahaya karena beberapa ular aktif di malam hari.</p>
<div class="article-table" role="region" aria-labelledby="tabel-cegah-ular" tabindex="0">
<table>
<caption id="tabel-cegah-ular">Kebiasaan pencegahan gigitan ular di kegiatan Pramuka.</caption>
<thead><tr><th scope="col">Situasi</th><th scope="col">Kebiasaan yang dianjurkan</th></tr></thead>
<tbody>
<tr><th scope="row">Memilih lokasi tenda</th><td>Hindari semak lebat, tumpukan kayu atau batu, dan lubang di tanah; bersihkan sampah dan makanan yang mengundang tikus</td></tr>
<tr><th scope="row">Berjalan</th><td>Pakai sepatu tertutup dan celana panjang; jangan berjalan sambil menatap telepon; gunakan tongkat atau tanda langkah di semak</td></tr>
<tr><th scope="row">Malam hari</th><td>Bawa senter atau lampu kepala ke toilet dan area dapur; jangan berjalan berkelompok tanpa cahaya</td></tr>
<tr><th scope="row">Mengambil kayu atau barang</th><td>Lihat dulu sebelum mengangkat; jangan memasukkan tangan ke lubang atau celah tanpa memeriksa</td></tr>
<tr><th scope="row">Menyimpan sepatu</th><td>Gantung atau simpan tertutup; periksa dan kibaskan sebelum dipakai</td></tr>
</tbody>
</table>
</div>
<h2 id="bertemu">Bila bertemu ular</h2>
<ol>
<li><strong>Berhenti dan tenang.</strong> Gerakan mendadak dan teriakan membuat ular terancam dan membuat anak lain panik.</li>
<li><strong>Mundur perlahan.</strong> Beri ruang dan jangan memotong jalan keluar ular. Ular lebih sering lari bila diberi jalan.</li>
<li><strong>Kumpulkan peserta.</strong> Hitung anak di titik aman. Pembina menjaga pandangan ke ular dari jarak aman, bila memungkinkan.</li>
<li><strong>Jangan menangkap, memukul, atau melempar.</strong> Banyak gigitan terjadi justru saat orang mencoba membunuh atau menangkap ular.</li>
<li><strong>Panggil petugas terlatih.</strong> Di banyak daerah, dinas pemadam kebakaran dan komunitas reptil setempat membantu mengevakuasi ular dari permukiman. Simpan nomornya sebelum kegiatan.</li>
<li><strong>Foto dari jauh hanya bila aman.</strong> Gambar dapat membantu petugas mengenali jenis, tetapi jangan berisiko demi foto.</li>
</ol>
<p>Membedakan ular berbisa dan tidak berbisa dari bentuk kepala atau pola warna tidak dapat diandalkan oleh orang awam. Karena itu, anggap setiap ular liar berpotensi berbahaya. Perspektif konservasi juga penting: banyak ular tidak berbahaya bagi manusia dan berperan mengendalikan hama pengerat. Evakuasi oleh petugas terlatih melindungi manusia sekaligus hewan.</p>
<h2 id="gigitan">Bila ada yang tergigit</h2>
<p>WHO menyatakan sebagian besar cara pertolongan pertama yang sering dipakai tidak efektif, berbahaya, atau menunda perawatan medis. Pendekatan terbaik yang dinyatakan adalah membuat korban tidak bergerak dan mencegahnya berjalan-jalan, lalu membawanya tanpa menunda ke fasilitas kesehatan. Bila memungkinkan, baringkan miring untuk melindungi jalan napas. Tekanan pada lokasi gigitan dengan bantalan atau perban kompresi dapat menunda efek sistemik, tetapi hanya dianjurkan untuk ular yang bisanya dominan menyerang saraf, bukan yang menyebabkan kerusakan jaringan setempat. Karena orang awam sulit mengenali jenisnya, ikuti arahan tenaga kesehatan.</p>
<ul>
<li><strong>Lakukan:</strong> tenangkan korban, batasi gerak, lepaskan cincin atau gelang di dekat gigitan sebelum bengkak, catat waktu kejadian dan perkembangan gejala, hubungi layanan darurat, dan angkut korban dengan tandu darurat.</li>
<li><strong>Jangan lakukan:</strong> mengikat dengan tali sempit, menyayat luka, menghisap bisa, menggunakan bahan kimia, menempelkan benda panas, atau memberi ramuan tradisional. WHO menyebut tindakan seperti ini berbahaya, tidak efektif, atau membuang waktu berharga.</li>
<li><strong>Penanganan medis:</strong> obat penawar bisa (antivenom) adalah perawatan paling efektif untuk gigitan yang mengancam nyawa, dan hasilnya terbaik bila diberikan sedini mungkin. Ketersediaannya berbeda di tiap fasilitas, sehingga tanyakan fasilitas terdekat sebelum kegiatan.</li>
</ul>
<p>Latihan P3K umum dibahas di <a href="/bacaan/skk-pppk-pertolongan-pertama-kecelakaan">SKK Pertolongan Pertama pada Kecelakaan</a> dan <a href="/bacaan/contoh-latihan-p3k-pramuka-penegak-untuk-sku">contoh latihan P3K Penegak</a>.</p>
<h2 id="persiapan">Persiapan sebelum kegiatan di alam terbuka</h2>
<ul>
<li>Survei lokasi: tanyakan pengelola tentang satwa yang sering terlihat dan fasilitas kesehatan terdekat.</li>
<li>Catat nomor puskesmas, rumah sakit, dan petugas evakuasi satwa setempat.</li>
<li>Briefing singkat sebelum berangkat: aturan sepatu, senter, jangan menyentuh hewan liar, dan siapa yang dilapori.</li>
<li>Jangan membiarkan anak berjalan sendirian ke semak atau toilet malam hari.</li>
<li>Masukkan skenario gigitan ke dalam rencana risiko: lihat <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">manajemen risiko alam terbuka</a> dan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">penilaian risiko</a>.</li>
</ul>
<h2 id="sikap">Sikap terhadap satwa liar</h2>
<p>Pendidikan kepramukaan menanamkan cinta alam dan kasih sayang sesama manusia. Dalam konteks ular, sikap itu berarti menghormati satwa tanpa menempatkan diri dalam bahaya. Ajarkan anak bahwa menjaga jarak adalah bentuk hormat, bahwa kita tidak mengganggu satwa di habitatnya, dan bahwa menelepon petugas bukan tanda takut. Pembina dapat mengundang narasumber dari komunitas pencinta reptil atau petugas setempat untuk bercerita tentang jenis satwa di wilayah itu, dengan peragaan dari jarak aman. Tugaskan pula regu untuk membuat poster sederhana yang menjelaskan kebiasaan aman di perkemahan sehingga pesan tersebut menyebar kepada keluarga.</p>
<p>Setelah kejadian apa pun, sekecil apa pun, catat apa yang terjadi, siapa yang terlibat, dan apa yang dipelajari. Catatan itu membantu gugus depan memperbaiki prosedur dan menjadi bahan pelatihan berikutnya.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Bolehkah Pramuka belajar memegang ular?</h3>
<p>Pengenalan hewan dapat dilakukan oleh narasumber terlatih dengan prosedur keselamatan. Untuk anak, redaksi menyarankan belajar mengamati dari jauh dan mengenali perilaku. Memegang ular liar tidak termasuk latihan dasar kepramukaan.</p>
<h3>Apakah ular harus dibunuh bila masuk perkemahan?</h3>
<p>Tidak. Jaga jarak dan panggil petugas terlatih. Membunuh ular justru berisiko tinggi bagi orang yang melakukannya dan tidak selalu perlu.</p>
<h3>Apakah perban kompresi cocok untuk semua gigitan?</h3>
<p>Tidak. WHO hanya mengaitkannya dengan ular yang bisanya terutama menyerang saraf. Karena orang awam sulit mengidentifikasi jenis ular, tindakan paling aman adalah mengikuti arahan tenaga kesehatan dan segera ke fasilitas kesehatan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://www.who.int/en/news-room/fact-sheets/detail/snakebite-envenoming">WHO: Snakebite envenoming (lembar fakta)</a>.</li>
<li><a href="https://www.who.int/news-room/questions-and-answers/item/snakebite-envenoming">WHO: Snakebite envenoming (tanya jawab), bagian pencegahan dan pertolongan pertama</a>.</li>
<li>Contoh latihan pengenalan reptil oleh Saka Bhayangkara: <a href="https://pramukajogja.or.id/kenali-karakter-hingga-cara-evakuasi-saka-bhayangkara-seyegan-bekali-anggota-dengan-pengetahuan-dunia-reptil/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai informasi umum dan bukan pengganti nasihat medis. Dalam keadaan darurat, hubungi layanan kesehatan setempat.</em></p>`,
      category: categories[5],
      tags: [{ id: "ular", name: "ular" }, { id: "gigitan-ular", name: "gigitan ular" }, { id: "p3k", name: "P3K" }, { id: "keselamatan", name: "keselamatan" }, { id: "alam-terbuka", name: "alam terbuka" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-merawat-relawan-pembina",
      slug: "merawat-relawan-pembina-lima-kebutuhan-agar-bertahan",
      permalinkSlug: "merawat-relawan-pembina",
      title: "Merawat Relawan Pembina: Lima Kebutuhan agar Mereka Bertahan dan Berkembang",
      kind: "artikel",
      excerpt: "Pembina, pelatih, dan pamong adalah relawan. Berdasarkan pesan World Scouting pada Hari Relawan Internasional, artikel ini menyusun lima kebutuhan relawan dewasa dan alat praktis bagi gugus depan dan kwartir untuk merawatnya.",
      thumbnailUrl: "/images/bacaan/merawat-relawan-pembina-pramuka.jpg",
      thumbnailAlt: "Bangku kayu melingkar di sekitar api unggun dengan kacu merah putih dan papan Terima Kasih Pembina dan Pelatih saat senja.",
      content: `<p>Setiap tanggal 5 Desember dunia memperingati Hari Relawan Internasional. Dalam pesannya pada peringatan 2026, Ketua World Scout Committee Daniël Corsen menyampaikan terima kasih kepada seluruh relawan Pramuka dengan tema &ldquo;Volunteering in Scouting: Celebrating our commitment, shaping our future&rdquo;. Menurut pesan yang dimuat ulang oleh PramukaJogja, lebih dari 4,2 juta relawan dewasa berkontribusi dalam kepramukaan di seluruh dunia. Di Indonesia, mereka adalah pembina, pelatih, pamong, instruktur, dan anggota dewasa lainnya. Pertanyaannya sederhana tetapi sering dilupakan: setelah kita berterima kasih, apa yang kita lakukan supaya mereka tetap bertahan?</p>
<figure><img src="/images/bacaan/merawat-relawan-pembina-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Bangku kayu melingkar di sekitar api unggun dengan kacu merah putih dan papan Terima Kasih Pembina dan Pelatih saat senja."><figcaption>Ucapan terima kasih perlu dibarengi tempat duduk, suara, dan pengalaman yang baik.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Relawan bertahan bila pengalamannya bermakna, aman, fleksibel, dihargai, dan didengar. Lima kebutuhan ini dapat dikelola dengan alat sederhana tanpa biaya besar.</p></aside>
<h2 id="dasar">Mengapa relawan perlu dirawat</h2>
<p>UU 12/2010 menyebut tenaga pendidik kepramukaan terdiri dari pembina, pelatih, pamong, dan instruktur, yang dikenal sebagai anggota dewasa. Gerakan Pramuka juga memiliki sifat sukarela, sebagaimana dibahas di <a href="/bacaan/sifat-gerakan-pramuka-mandiri-sukarela-nonpolitis">sifat Gerakan Pramuka</a>. Sukarela berarti tidak dibayar sebagai pekerja, tetapi bukan berarti boleh diperlakukan sebagai tenaga murah. Pesan World Scouting menyoroti bahwa mempertahankan dan melibatkan relawan sama pentingnya dengan menarik relawan baru, sebab pengalaman hari ini menentukan kekuatan gerakan di masa depan.</p>
<h2 id="kebutuhan">Lima kebutuhan relawan dewasa</h2>
<p>Pesan itu menyebut beberapa hal: peluang yang relevan, fleksibel, dan sesuai kenyataan hidup masa kini; kualitas pengalaman yang memberi tujuan, kebersamaan, pembelajaran, dan dampak nyata; pengakuan yang tidak hanya melihat lamanya pengabdian tetapi juga tanggung jawab, keterampilan, dan kepemimpinan; lingkungan yang aman, sehat, dan berkelanjutan; dan ruang bagi relawan di meja pengambilan keputusan. Redaksi merangkumnya menjadi lima kebutuhan yang mudah diingat.</p>
<div class="article-table" role="region" aria-labelledby="tabel-lima-kebutuhan" tabindex="0">
<table>
<caption id="tabel-lima-kebutuhan">Lima kebutuhan relawan dewasa dan tindakan sederhana untuk memenuhinya.</caption>
<thead><tr><th scope="col">Kebutuhan</th><th scope="col">Pertanyaan relawan</th><th scope="col">Tindakan gugus depan atau kwartir</th></tr></thead>
<tbody>
<tr><th scope="row">1. Tujuan</th><td>Apa gunanya waktu saya di sini?</td><td>Sampaikan dampak pada anak: cerita perubahan, bukan hanya daftar kegiatan</td></tr>
<tr><th scope="row">2. Belajar</th><td>Apakah saya bertambah mampu?</td><td>Tawarkan kursus, pendampingan senior, dan rotasi tugas</td></tr>
<tr><th scope="row">3. Kebersamaan dan rasa aman</th><td>Apakah saya dihormati dan aman?</td><td>Aturan perilaku jelas, tempat mengadu, perlindungan terhadap pelecehan dan perundungan</td></tr>
<tr><th scope="row">4. Fleksibilitas</th><td>Apakah peran ini sesuai dengan hidup saya?</td><td>Tawarkan peran per proyek, daring, atau jam terbatas</td></tr>
<tr><th scope="row">5. Pengakuan dan suara</th><td>Apakah kontribusi saya dilihat dan saya didengar?</td><td>Ucapan terima kasih yang spesifik, kesempatan memimpin, tempat di rapat keputusan</td></tr>
</tbody>
</table>
</div>
<h2 id="alat">Alat praktis untuk gugus depan</h2>
<h3>Peta peran tiga ukuran waktu</h3>
<p>Tidak semua orang bisa hadir tiap minggu. Buat daftar tugas dengan tiga ukuran: tugas kecil (satu sampai dua jam, misalnya menjadi juri satu pos atau menulis laporan), tugas sedang (satu hari, misalnya menemani kemah), dan tugas rutin (mendampingi satuan mingguan). Alumni, orang tua, dan profesional dapat mengambil tugas kecil dan sedang. Gagasan ini sejalan dengan <a href="/bacaan/pramuka-seumur-hidup">peta peran Pramuka seumur hidup</a>.</p>
<h3>Kartu selamat datang 30 hari</h3>
<p>Relawan baru sering tersesat pada bulan pertama. Siapkan kartu berisi nama pendamping, jadwal latihan, peran yang diharapkan, tempat bertanya, dan tiga hal yang boleh dan tidak boleh dilakukan. Tawarkan pertemuan singkat pada hari ketujuh dan hari ketiga puluh untuk menanyakan apa yang membingungkan.</p>
<h3>Belajar yang terjangkau</h3>
<p>Informasikan jalur kursus pembina di <a href="/program/kursus-pembina">Program Kursus Pembina</a>, dan bantu guru yang ditugasi menjadi pembina dengan pendampingan seperti pada <a href="/bacaan/guru-jadi-pembina-pramuka">guru jadi pembina Pramuka</a>. Pembina yang merasa belum siap lebih mudah mundur.</p>
<h3>Pengakuan yang spesifik</h3>
<p>&ldquo;Terima kasih atas bantuannya&rdquo; mudah dilupakan. Ucapan yang menyebut tindakan dan dampaknya lebih berkesan: &ldquo;Terima kasih sudah menyiapkan pos tali-temali sampai selesai, regu kami jadi berani mencoba simpul baru.&rdquo; Selain ucapan, pertimbangkan sertifikat, kesempatan menjadi narasumber, atau catatan di laporan tahunan. Hindari membandingkan relawan secara terbuka.</p>
<h3>Suara dalam keputusan</h3>
<p>Undang pembina satuan ke rapat perencanaan program, dan minta masukan sebelum jadwal ditetapkan. Pada tingkat kwartir, libatkan mereka dalam evaluasi pelayanan seperti pada <a href="/bacaan/kwartir-melayani-gugus-depan">tujuh pertanyaan evaluasi layanan kwartir</a>.</p>
<h2 id="aman">Lingkungan yang aman dan sehat</h2>
<p>Rasa aman mencakup beberapa hal: bebas dari perundungan, pelecehan, dan diskriminasi; beban kerja yang wajar; keselamatan saat kegiatan; dan perlindungan data pribadi. Siapkan jalur pengaduan yang bisa dipercaya dan tanggapi dengan serius. Bila relawan merasa lelah, tawarkan jeda atau peran yang lebih ringan sebelum mereka mundur sepenuhnya. Peran Gugus Darma bagi anggota dewasa yang tidak aktif sebagai pembina dibahas di <a href="/bacaan/gugus-darma-pramuka">Gugus Darma Pramuka</a>.</p>
<h2 id="mundur">Ketika relawan hendak berhenti</h2>
<p>Berhenti tidak selalu merupakan kegagalan. Tanyakan alasannya dengan terbuka, tawarkan peran yang lebih ringan, dan catat masukan sebagai bahan perbaikan. Pastikan serah terima tugas dan arsip dilakukan dengan baik agar satuan tidak kehilangan kontinuitas. Ucapan terima kasih yang tulus saat mereka pergi sering membuat mereka kembali di kemudian hari atau membantu merekrut orang lain.</p>
<h2 id="ukur">Mengukur apakah kita berhasil</h2>
<ul>
<li>Berapa pembina yang masih aktif setelah satu tahun sejak bergabung?</li>
<li>Berapa banyak yang mengikuti kursus atau pelatihan dalam setahun?</li>
<li>Berapa banyak peran kecil yang terisi oleh orang tua atau alumni?</li>
<li>Apakah relawan merasa didengar? Tanyakan dengan survei tiga pertanyaan setiap semester.</li>
</ul>
<h2 id="contoh">Contoh rencana satu semester</h2>
<p>Sebuah gugus depan dapat memulai dengan langkah kecil. Pada bulan pertama, pembina mendata relawan yang ada, termasuk alumni dan orang tua, dan menanyakan berapa waktu yang realistis bagi masing-masing. Pada bulan kedua, pengurus menyusun peta peran tiga ukuran waktu dan membagikan kartu selamat datang kepada setiap relawan baru. Pada bulan ketiga, gugus depan mengadakan pertemuan apresiasi yang sederhana, misalnya makan bersama dan penyampaian cerita tentang perubahan anak yang didampingi. Pada bulan keempat, pengurus meminta masukan lewat survei tiga pertanyaan dan membahas hasilnya terbuka. Pada bulan kelima dan keenam, gugus depan menindaklanjuti dua usulan yang paling banyak disebut dan melaporkan hasilnya kepada semua relawan.</p>
<p>Rencana ini tidak memerlukan anggaran besar, tetapi menuntut konsistensi. Satu pesan penting dari pesan World Scouting adalah bahwa relawan ingin merasa dihargai, didukung, dan terhubung dengan tujuan bersama. Perasaan itu dibangun lewat kebiasaan kecil yang dilakukan berulang, bukan lewat satu acara besar setahun sekali.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah relawan boleh dibayar honor?</h3>
<p>Honor atau uang transpor, bila ada, harus mengikuti aturan keuangan kwartir dan gugus depan serta dicatat transparan. Artikel ini tidak menetapkan besaran dan fokus pada bentuk penghargaan nonuang.</p>
<h3>Bagaimana jika pembina tidak aktif tetapi tidak mau mundur?</h3>
<p>Ajak bicara dengan hormat, tawarkan peran yang lebih ringan, dan rujuk ketentuan AD/ART tentang keanggotaan dan pergantian pengurus bila menyangkut jabatan.</p>
<h3>Apakah relawan boleh memberi masukan terhadap program kwartir?</h3>
<p>Boleh dan sebaiknya. Gunakan jalur yang sah seperti rapat kerja dan musyawarah, serta sampaikan masukan secara konstruktif.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li>Pesan Hari Relawan Internasional 2026 dari World Scouting, dimuat ulang di <a href="https://pramukajogja.or.id/hari-relawan-internasional-2026-pesan-daniel-corsen-rayakan-komitmen-bentuk-masa-depan-kepramukaan/">PramukaJogja</a>.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, ketentuan tentang tenaga pendidik.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Lima kebutuhan adalah rangkuman redaksi dari pesan World Scouting, bukan istilah resmi. Alat praktis adalah saran redaksi.</em></p>`,
      category: categories[6],
      tags: [{ id: "relawan", name: "relawan" }, { id: "pembina", name: "pembina" }, { id: "pengakuan", name: "pengakuan" }, { id: "regenerasi", name: "regenerasi" }, { id: "hari-relawan", name: "Hari Relawan Internasional" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pesta-siaga",
      slug: "pesta-siaga-rancangan-pertemuan-sehari-untuk-pramuka-siaga",
      permalinkSlug: "pesta-siaga-rancangan-sehari",
      title: "Pesta Siaga: Rancangan Pertemuan Sehari yang Menyenangkan dan Aman untuk Pramuka Siaga",
      kind: "artikel",
      excerpt: "Rancangan Pesta Siaga satu hari untuk anak 7 sampai 10 tahun: tujuan belajar, jadwal, pos permainan, rasio pendamping, penjemputan, kesehatan, dan hubungannya dengan syarat Siaga Garuda.",
      thumbnailUrl: "/images/bacaan/pesta-siaga-sehari-pramuka-siaga.jpg",
      thumbnailAlt: "Lapangan rumput dengan umbul-umbul warna-warni, empat pos bernomor, dan lingkaran permainan berwarna di tanah.",
      content: `<p>Pesta Siaga adalah pertemuan sehari bagi Pramuka Siaga, biasanya diadakan di bumi perkemahan atau lapangan terbuka dengan beberapa pos permainan. Pemberitaan dari Bantul, misalnya, menyebut 35 Pramuka Siaga kelas 3 dan 4 sebuah sekolah dasar di Yogyakarta mengikuti Pesta Siaga di Bumi Perkemahan Lembah Sorory, Imogiri, pada akhir November 2026. Artikel ini tidak mengulang berita itu. Ia menyusun kerangka perencanaan untuk pembina yang ingin mengadakan acara serupa dengan memperhatikan kebutuhan anak berusia sekitar tujuh sampai sepuluh tahun: bermain, aman, dan pulang dengan cerita yang bisa mereka ceritakan sendiri kepada orang tua.</p>
<figure><img src="/images/bacaan/pesta-siaga-sehari-pramuka-siaga.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lapangan rumput dengan umbul-umbul warna-warni, empat pos bernomor, dan lingkaran permainan berwarna di tanah."><figcaption>Pesta Siaga: pos permainan dan suasana pesta untuk anak-anak kecil.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Anak Siaga belajar lewat bermain dalam kelompok kecil. Rancang acara pendek dengan jeda yang cukup, pendamping yang banyak, dan prosedur penjemputan yang jelas. Setiap pos mengajarkan satu hal sederhana.</p></aside>
<h2 id="mengapa">Mengapa acara satu hari</h2>
<p>Anak Siaga masih belajar berpisah dari orang tua, mengikuti aturan kelompok, dan merawat diri. Acara satu hari mengurangi kecemasan berpisah dan memudahkan pengawasan. Petunjuk penyelenggaraan Pramuka Garuda (Keputusan Kwarnas 038 Tahun 2017) mencantumkan, di antara syarat Pramuka Siaga Garuda, bahwa calon pernah mengikuti Pertemuan Pramuka Siaga di kwartirnya dan pernah mengikuti Perkemahan Satu Hari (Persari). Artinya, pengalaman acara sehari memang dipandang sebagai bagian dari jalur pembelajaran Siaga. Ringkasan syarat Siaga Garuda ada di <a href="/bacaan/pramuka-siaga-garuda">Pramuka Siaga Garuda</a>.</p>
<h2 id="tujuan">Tentukan satu tujuan</h2>
<p>Pilih satu tujuan yang dapat diamati, misalnya: setiap anak dapat memperkenalkan diri di depan kelompoknya, mencuci tangan dengan benar sebelum makan, dan bekerja sama menyelesaikan satu tantangan. Tujuan sederhana mencegah acara berubah menjadi daftar permainan tanpa makna. Sambungkan dengan SKU Siaga yang sedang dikerjakan, seperti pada <a href="/bacaan/sku-siaga-bantu">SKU Siaga Bantu</a> dan <a href="/bacaan/sku-siaga-tata">SKU Siaga Tata</a>, serta kebiasaan mengamalkan Dwi Satya dan Dwi Darma yang dibahas di <a href="/bacaan/latihan-pramuka-siaga-mengamalkan-dwi-satya-dwidarma">latihan Pramuka Siaga</a>.</p>
<h2 id="jadwal">Contoh jadwal lima jam</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jadwal-pesta-siaga" tabindex="0">
<table>
<caption id="tabel-jadwal-pesta-siaga">Contoh jadwal Pesta Siaga satu hari. Sesuaikan dengan cuaca dan jumlah peserta.</caption>
<thead><tr><th scope="col">Waktu</th><th scope="col">Kegiatan</th><th scope="col">Catatan</th></tr></thead>
<tbody>
<tr><th scope="row">07.30</th><td>Kedatangan, registrasi, kartu nama, dan pembagian barung kecil</td><td>Orang tua menyerahkan data alergi dan nomor kontak</td></tr>
<tr><th scope="row">08.00</th><td>Upacara pembukaan singkat, tepuk, dan lagu</td><td>Jangan lebih dari 15 menit</td></tr>
<tr><th scope="row">08.30</th><td>Pos 1 dan 2 dengan rotasi</td><td>Minum air setelah tiap pos</td></tr>
<tr><th scope="row">09.45</th><td>Istirahat, jajan sehat, toilet</td><td>Pendamping menghitung anak</td></tr>
<tr><th scope="row">10.15</th><td>Pos 3 dan 4 dengan rotasi</td><td>Pilih tempat teduh bila matahari terik</td></tr>
<tr><th scope="row">11.30</th><td>Makan siang, cerita, dan refleksi bergambar</td><td>Anak menggambar bagian yang paling disukai</td></tr>
<tr><th scope="row">12.30</th><td>Penutupan dan penjemputan</td><td>Serah terima anak hanya kepada penjemput yang terdaftar</td></tr>
</tbody>
</table>
</div>
<h2 id="pos">Pos permainan yang mengajarkan sesuatu</h2>
<div class="article-table" role="region" aria-labelledby="tabel-pos-siaga" tabindex="0">
<table>
<caption id="tabel-pos-siaga">Contoh pos dan hal yang dipelajari anak.</caption>
<thead><tr><th scope="col">Pos</th><th scope="col">Permainan</th><th scope="col">Yang dipelajari</th></tr></thead>
<tbody>
<tr><th scope="row">1. Sehat</th><td>Estafet cuci tangan dengan sabun dan lagu</td><td>Kebiasaan bersih</td></tr>
<tr><th scope="row">2. Cekatan</th><td>Melompati lingkaran dan membawa bola dengan sendok</td><td>Ketangkasan dan sabar</td></tr>
<tr><th scope="row">3. Alam</th><td>Mencari tiga benda alam dan menceritakannya</td><td>Mengamati dan mencintai alam</td></tr>
<tr><th scope="row">4. Kerja sama</th><td>Membawa kain berisi bola bersama-sama</td><td>Berbagi dan saling menolong</td></tr>
</tbody>
</table>
</div>
<p>Permainan harus tanpa benda tajam, tanpa memanjat tinggi, dan tanpa kompetisi yang membuat anak menangis. Beri nilai pada usaha, bukan pada kemenangan. Pos Alam dapat dikaitkan dengan <a href="/bacaan/skk-penjelajah-pencari-jejak">SKK Penjelajah</a>, dan pos Sehat dengan latihan kebersihan pada SKU.</p>
<h2 id="pendamping">Pendamping dan pengawasan</h2>
<p>Anak seusia ini membutuhkan pengawasan lebih rapat daripada Penggalang. Tidak ada angka tunggal yang dikutip di sini. Tetapkan rasio pendamping berdasarkan ketentuan kwartir, jumlah peserta, dan hasil penilaian risiko, dan pastikan setiap barung memiliki satu orang dewasa yang ditugaskan. Beri anak kartu nama dan gelang atau stiker dengan nomor kontak pendamping. Siapkan prosedur anak hilang: berhenti, kumpulkan yang lain, hitung ulang, cari di sekitar, dan laporkan kepada panitia, tanpa membuat anak yang ditemukan merasa dimarahi. Pendamping putri sebaiknya ada untuk anak putri, sesuai prinsip perlindungan peserta didik dalam UU 12/2010 Pasal 38 huruf d.</p>
<h2 id="kesehatan">Kesehatan, cuaca, dan makanan</h2>
<ul>
<li>Minta orang tua menyampaikan alergi, penyakit bawaan, dan obat yang rutin diminum. Simpan datanya secara rahasia.</li>
<li>Sediakan air minum yang cukup, tempat teduh, topi, dan kesempatan buang air kecil sebelum dan sesudah tiap pos.</li>
<li>Pilih makanan sederhana, matang, dan tertutup. Hindari kacang atau bahan alergen bila ada anak yang alergi.</li>
<li>Siapkan kotak P3K dan petugas yang tahu cara memakainya. Rujukan latihan ada di <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>.</li>
<li>Siapkan rencana cuaca: tempat berlindung bila hujan dan petir.</li>
</ul>
<h2 id="refleksi">Refleksi yang ramah anak</h2>
<p>Anak Siaga belum terbiasa menjelaskan perasaan dengan kata-kata. Beri mereka kertas dan krayon untuk menggambar &ldquo;bagian yang paling seru&rdquo; dan &ldquo;bagian yang agak sulit&rdquo;. Pendamping lalu bertanya satu pertanyaan sederhana: apa yang kamu lakukan di sana? Jawaban anak memberi informasi bagi pembina tentang apa yang dipelajari dan apa yang perlu diubah.</p>
<h2 id="orang-tua">Melibatkan orang tua</h2>
<p>Kirim surat pemberitahuan satu minggu sebelumnya berisi tujuan, jadwal, perlengkapan, dan nomor kontak. Setelah acara, kirim ringkasan singkat dan beberapa foto yang aman, dengan izin dan tanpa data identitas yang berlebihan. Rujukan etika dokumentasi ada di <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto kegiatan Pramuka</a>.</p>
<h2 id="perlengkapan">Perlengkapan dan tata area</h2>
<p>Bagi area menjadi zona yang mudah dikenali: zona kedatangan, zona pos, zona istirahat, dan zona toilet serta cuci tangan. Tandai dengan warna agar anak kecil mudah mengingat, misalnya pos satu dengan umbul-umbul kuning. Siapkan tikar atau terpal untuk tempat duduk, tong sampah yang jelas, dan satu meja panitia sebagai pusat informasi. Pembina membawa daftar peserta, nomor kontak orang tua, dan kotak P3K. Hindari menaruh peralatan di jalur anak berlari, dan periksa lapangan dari paku, batu tajam, dan sampah kaca sebelum anak datang. Bila ada pohon besar atau selokan, beri pembatas sederhana. Jangan lupa menyiapkan pakaian ganti cadangan karena anak Siaga mudah basah dan kotor.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Pesta Siaga harus di bumi perkemahan?</h3>
<p>Tidak. Halaman sekolah atau taman juga dapat dipakai asal aman dan mendapat izin.</p>
<h3>Apakah Pesta Siaga sama dengan Persari?</h3>
<p>Keduanya adalah acara sehari bagi Siaga, tetapi namanya dipakai berbeda oleh penyelenggaranya. Petunjuk Kwarnas menyebut Pertemuan Pramuka Siaga di kwartir dan Perkemahan Satu Hari sebagai dua hal yang berbeda dalam syarat Siaga Garuda. Tanyakan kwartir setempat bagaimana mereka menyelenggarakannya.</p>
<h3>Bagaimana jika anak menangis ingin pulang?</h3>
<p>Tenangkan, ajak duduk di tempat teduh, hubungi orang tua bila perlu, dan jangan memaksa. Pengalaman yang baik lebih penting daripada menyelesaikan semua pos.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-038-2017-Jukran-Pramuka-Garuda.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda</a>, syarat Pramuka Siaga Garuda.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 38.</li>
<li>Contoh pemberitaan Pesta Siaga: <a href="https://pramukajogja.or.id/sd-prawirotaman-gelar-pesta-siaga-di-buper-lembah-sorory-tanamkan-kebersamaan-dan-karakter-juara/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Jadwal dan permainan adalah saran redaksi. Tanyakan kwartir setempat untuk ketentuan resmi dan rasio pendamping.</em></p>`,
      category: categories[2],
      tags: [{ id: "pesta-siaga", name: "Pesta Siaga" }, { id: "siaga", name: "Pramuka Siaga" }, { id: "persari", name: "Persari" }, { id: "permainan-edukatif", name: "permainan edukatif" }, { id: "keselamatan-anak", name: "keselamatan anak" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-orientasi-racana",
      slug: "orientasi-anggota-baru-racana-aman-tanpa-perpeloncoan",
      permalinkSlug: "orientasi-racana-tanpa-perpeloncoan",
      title: "Orientasi Anggota Baru Racana: Rancangan yang Mendidik, Aman, dan Tanpa Perpeloncoan",
      kind: "artikel",
      excerpt: "Panduan merancang orientasi calon anggota Racana di perguruan tinggi: tujuan belajar, tahapan dari pra-orientasi hingga pelantikan, batas perlakuan yang aman, jalur pelaporan, dan hubungannya dengan Permendikbudristek 55 Tahun 2024.",
      thumbnailUrl: "/images/bacaan/orientasi-racana-aman-tanpa-perpeloncoan.jpg",
      thumbnailAlt: "Papan pengumuman bertuliskan Aturan, Jadwal, Kontak, Lapor, Etika, dan P3K di depan tenda kubah dan ransel.",
      content: `<p>Setiap awal semester, Racana di banyak perguruan tinggi menerima calon anggota baru. Kegiatan orientasi biasanya berlangsung dua hari satu malam: pos-pos materi, permainan, mendirikan tenda, api unggun, pentas seni, dan pelantikan. Pemberitaan dari Yogyakarta, misalnya, menggambarkan orientasi calon anggota Racana yang didahului pra-orientasi satu minggu sebelumnya dan dilanjutkan pelantikan angkatan ke-44 sebuah Racana. Pola ini wajar dan dapat berjalan baik. Namun ketika format orientasi berubah menjadi tekanan, bentakan, atau hukuman, risiko bagi peserta menjadi nyata. Artikel ini menawarkan rancangan orientasi yang mendidik, dengan batas perlakuan yang jelas dan sejalan dengan peraturan yang berlaku di perguruan tinggi.</p>
<figure><img src="/images/bacaan/orientasi-racana-aman-tanpa-perpeloncoan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan pengumuman bertuliskan Aturan, Jadwal, Kontak, Lapor, Etika, dan P3K di depan tenda kubah dan ransel."><figcaption>Aturan, jadwal, kontak, dan jalur lapor ditempel sebelum orientasi dimulai.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Orientasi bertujuan memperkenalkan, bukan menguji ketahanan mental. Tetapkan aturan tertulis, larang kekerasan fisik dan psikis serta perundungan, sediakan jalur pelaporan, dan evaluasi bersama.</p></aside>
<h2 id="dasar">Dasar yang perlu diketahui</h2>
<p>Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 55 Tahun 2024 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Perguruan Tinggi mendefinisikan kekerasan sebagai setiap perbuatan, dengan atau tanpa kekuatan fisik, yang menimbulkan bahaya bagi badan atau nyawa, mengakibatkan penderitaan fisik, seksual, atau psikologis, dan merampas kemerdekaan, termasuk menjadikan orang pingsan atau tidak berdaya. Pasal 7 menyebut bentuknya: kekerasan fisik, kekerasan psikis, perundungan, kekerasan seksual, diskriminasi dan intoleransi, serta kebijakan yang mengandung kekerasan, yang dapat dilakukan langsung atau lewat media elektronik. Pasal 6 menugaskan warga kampus, pimpinan, dan mitra untuk mencegah, melaksanakan kebijakan, dan melaporkan dugaan kekerasan kepada satuan tugas, perguruan tinggi, dan/atau kementerian. Tanyakan kepada bagian kemahasiswaan atau satuan tugas di kampus Anda bagaimana peraturan itu diterapkan pada kegiatan unit kegiatan mahasiswa.</p>
<p>Di sisi kepramukaan, UU 12/2010 Pasal 38 huruf d menyatakan peserta didik berhak mendapat perlindungan selama mengikuti kegiatan kepramukaan. Penegak dan Pandega adalah peserta didik, bukan bahan latihan senior.</p>
<h2 id="tujuan">Mulai dari tujuan belajar</h2>
<p>Tentukan apa yang harus dipahami anggota baru setelah orientasi: sejarah dan nilai Gerakan Pramuka, struktur Racana dan Dewan Kerja, kecakapan dasar (tali, tenda, peta, P3K), dan budaya kerja sama. Jadikan setiap sesi punya tujuan tertulis dan penilaian. Bila sebuah kegiatan tidak dapat dijelaskan manfaat belajarnya, hapus dari jadwal. Kaitkan dengan pendidikan Penegak dan Pandega, termasuk kepemimpinan dan pengabdian, yang dibahas di <a href="/bacaan/golongan-pramuka-siaga-penggalang-penegak-pandega">golongan Pramuka</a>.</p>
<h2 id="tahapan">Tahapan dari pra-orientasi sampai pelantikan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-tahapan-racana" tabindex="0">
<table>
<caption id="tabel-tahapan-racana">Contoh tahapan orientasi calon anggota Racana.</caption>
<thead><tr><th scope="col">Tahap</th><th scope="col">Isi</th><th scope="col">Pengaman</th></tr></thead>
<tbody>
<tr><th scope="row">Pra-orientasi</th><td>Perkenalan, penjelasan aturan, kuesioner kesehatan, pembagian tugas</td><td>Persetujuan tertulis calon, kontak darurat, kebebasan menarik diri</td></tr>
<tr><th scope="row">Hari pertama</th><td>Pos materi, permainan kerja sama, mendirikan tenda, api unggun, pentas seni</td><td>Pendamping dewasa, petugas P3K, aturan jam istirahat</td></tr>
<tr><th scope="row">Malam</th><td>Refleksi, kegiatan tenang, jaga bergilir</td><td>Tidak ada kegiatan memaksa, tidur cukup</td></tr>
<tr><th scope="row">Hari kedua</th><td>Penilaian praktik, pelantikan, penutupan</td><td>Kriteria jelas, umpan balik tertulis</td></tr>
<tr><th scope="row">Pasca-orientasi</th><td>Evaluasi anonim, pendampingan anggota baru</td><td>Tindak lanjut atas keluhan</td></tr>
</tbody>
</table>
</div>
<h2 id="batas">Batas perlakuan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-batas-racana" tabindex="0">
<table>
<caption id="tabel-batas-racana">Praktik yang dianjurkan dan yang harus dihindari.</caption>
<thead><tr><th scope="col">Dianjurkan</th><th scope="col">Dihindari</th></tr></thead>
<tbody>
<tr><td>Instruksi yang jelas dan sopan</td><td>Bentakan, makian, atau merendahkan</td></tr>
<tr><td>Tantangan fisik yang sesuai kondisi dan diawasi</td><td>Hukuman fisik, push-up massal, kurang tidur yang disengaja</td></tr>
<tr><td>Tugas kelompok yang bermanfaat</td><td>Mempermalukan di depan umum atau lewat media sosial</td></tr>
<tr><td>Hak menolak dan beristirahat bila sakit</td><td>Memaksa tetap ikut saat sakit atau cedera</td></tr>
<tr><td>Kontak dan jalur lapor yang terbuka</td><td>Ancaman terhadap yang melapor</td></tr>
<tr><td>Makanan dan minuman yang cukup</td><td>Menahan makanan atau air sebagai hukuman</td></tr>
</tbody>
</table>
</div>
<h2 id="peran">Peran senior, pembina, dan pimpinan kampus</h2>
<p>Panitia, yang di beberapa Racana disebut Reka Kerja, perlu memahami bahwa mereka memegang tanggung jawab keselamatan. Dampingi dengan pembina atau pembimbing yang hadir selama kegiatan, bukan hanya menandatangani izin. Libatkan Dewan Kerja dalam penyusunan jadwal, dan tunjuk satu orang sebagai petugas perlindungan yang menerima laporan. Simpan daftar nomor satuan tugas kampus dan layanan darurat di papan pengumuman. Rujukan peran Dewan Kerja ada di <a href="/bacaan/dewan-kerja-pramuka-dkr-dkc-dkd-dkn">Dewan Kerja Pramuka</a>.</p>
<h2 id="lapor">Jalur pelaporan</h2>
<p>Setiap peserta harus tahu ke mana melapor bila merasa dirugikan: pendamping, ketua panitia, pembina, satuan tugas kampus, atau layanan resmi perguruan tinggi. Tegaskan bahwa laporan tidak akan membuat pelapor dikucilkan. Tindak lanjut harus dilakukan serius dan tidak dilakukan sebagai urusan internal belaka bila menyangkut kekerasan.</p>
<h2 id="kesehatan">Kesehatan dan keselamatan fisik</h2>
<p>Minta calon mengisi kuesioner kesehatan dan menjamin kerahasiaan datanya. Sediakan air minum, makanan, tempat teduh, dan jam tidur yang cukup. Pastikan kegiatan malam tidak melibatkan area berbahaya, jauh dari sungai dan tebing, dan selalu didampingi. Siapkan alat P3K dan rencana evakuasi, seperti pada <a href="/bacaan/manajemen-risiko-giat-orienteering-pembina">manajemen risiko kegiatan lapangan</a>.</p>
<h2 id="evaluasi">Evaluasi anonim</h2>
<p>Sepekan setelah orientasi, bagikan survei anonim berisi tiga pertanyaan: apa yang paling bermanfaat, apa yang membuat Anda tidak nyaman, dan apa yang perlu diubah. Bahas hasilnya terbuka dengan panitia, dan umumkan perubahan yang akan dilakukan. Evaluasi seperti ini membangun budaya yang sehat dan membuat angkatan berikutnya tidak mengulang kesalahan yang sama.</p>
<h2 id="pengalaman">Pengalaman yang ingin dibangun</h2>
<p>Orientasi yang baik membuat anggota baru merasa diterima, bukan diuji sampai menyerah. Ukurannya bukan seberapa lelah peserta, melainkan apakah setelah kegiatan mereka mengenal teman, memahami apa yang akan dikerjakan di Racana, dan ingin kembali. Angkatan yang pernah mengalami perlakuan keras sering mewariskannya karena merasa itulah cara menjadi anggota sejati. Putuskan rantai itu dengan menuliskan cerita angkatan: apa yang kita pelajari, siapa yang menolong kita, dan bagaimana kita ingin menyambut anggota berikutnya. Cerita seperti ini membuat tradisi positif lebih kuat daripada tradisi yang bergantung pada rasa takut.</p>

<h2 id="mentor">Pendampingan setelah pelantikan</h2>
<p>Pelantikan bukan garis akhir. Tetapkan seorang kakak pendamping untuk setiap kelompok kecil anggota baru, dengan tugas menanyakan kabar, menjelaskan jadwal latihan, dan memastikan tidak ada yang tertinggal. Adakan pertemuan singkat tiap bulan selama satu semester untuk membahas kesulitan membagi waktu antara kuliah dan kegiatan. Anggota yang aktif dan merasa dihargai sejak awal biasanya bertahan sampai tugas akhir, dan menjadi kader yang menyiapkan orientasi berikutnya dengan cara yang lebih baik.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah tantangan fisik boleh ada dalam orientasi?</h3>
<p>Boleh, bila sesuai dengan tujuan belajar, diawasi, memperhatikan kondisi peserta, dan tidak merendahkan. Contohnya jelajah dengan peta atau membangun pionering bersama.</p>
<h3>Bagaimana jika senior merasa &ldquo;dulu juga begitu&rdquo;?</h3>
<p>Kebiasaan lama tidak menjadi alasan. Peraturan yang berlaku dan hak peserta didik menjadi acuan. Tunjukkan bahwa kecakapan dan persaudaraan dapat dibangun tanpa kekerasan.</p>
<h3>Siapa yang bertanggung jawab bila terjadi cedera?</h3>
<p>Tanggung jawab bersama antara panitia, pembina, dan pimpinan kegiatan. Karena itu, dokumentasikan perizinan, pengawasan, dan prosedur darurat sebelum acara dimulai.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://peraturan.go.id/files/permendikbudristek-no-55-tahun-2024.pdf">Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 55 Tahun 2024 tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Perguruan Tinggi</a>, Pasal 1, 6, dan 7.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 38.</li>
<li>Contoh pemberitaan orientasi calon anggota Racana: <a href="https://pramukajogja.or.id/pramuka-uad-gelar-orientasi-dan-pelantikan-anggota-baru-cetak-generasi-yang-siap-berkontribusi-nyata-untuk-masyarakat/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Tabel dan tahapan adalah saran redaksi, bukan penafsiran hukum. Untuk penerapan peraturan pada unit kegiatan mahasiswa, rujuk perguruan tinggi Anda.</em></p>`,
      category: categories[6],
      tags: [{ id: "racana", name: "Racana" }, { id: "orientasi", name: "orientasi" }, { id: "perundungan", name: "perundungan" }, { id: "pramuka-kampus", name: "Pramuka kampus" }, { id: "perlindungan", name: "perlindungan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-temu-pembina",
      slug: "temu-pembina-merancang-pertemuan-pembina-yang-benar-benar-bermanfaat",
      permalinkSlug: "temu-pembina-pasar-belajar",
      title: "Temu Pembina: Merancang Pertemuan Pembina yang Benar-Benar Bermanfaat",
      kind: "artikel",
      excerpt: "Rancangan pertemuan pembina dengan format pasar belajar: survei kebutuhan, jadwal setengah hari, narasumber sebaya, komitmen 30 hari, dan ukuran keberhasilan, dengan contoh Karang Pamitran di Gunungkidul.",
      thumbnailUrl: "/images/bacaan/temu-pembina-pasar-belajar.jpg",
      thumbnailAlt: "Tiga lapak kayu bertuliskan Praktik, Diskusi, dan Jejaring di bawah umbul-umbul warna-warni.",
      content: `<p>Pertemuan pembina sering berakhir sebagai deretan sambutan, foto bersama, dan makan siang. Peserta pulang dengan perasaan hangat tetapi tanpa satu kebiasaan baru untuk dibawa ke gugus depan. Padahal pertemuan semacam ini adalah salah satu cara termurah untuk meningkatkan mutu pembinaan. Kwartir Cabang Gunungkidul, misalnya, bekerja sama dengan sebuah perguruan tinggi menggelar Karang Pamitran 2026 di Patuk pada 28 November 2026, pertemuan untuk para pembina yang diniatkan sebagai tempat berbagi pengalaman, mempererat persaudaraan, dan meningkatkan wawasan serta keterampilan agar pembinaan di gugus depan aktif, kreatif, edukatif, dan menyenangkan. Artikel ini menawarkan cara merancang pertemuan seperti itu agar hasilnya terasa di latihan mingguan.</p>
<figure><img src="/images/bacaan/temu-pembina-pasar-belajar.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga lapak kayu bertuliskan Praktik, Diskusi, dan Jejaring di bawah umbul-umbul warna-warni."><figcaption>Format pasar belajar: peserta berpindah antar lapak, bukan duduk mendengarkan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Mulailah dari kebutuhan pembina, bukan dari susunan acara. Pakai format pasar belajar dengan narasumber sebaya, akhiri dengan komitmen kecil yang dapat dipraktikkan dalam 30 hari, dan ukur hasilnya.</p></aside>
<h2 id="dasar">Mengapa pertemuan pembina penting</h2>
<p>UU 12/2010 menyebut tenaga pendidik kepramukaan terdiri dari pembina, pelatih, pamong, dan instruktur. Pembina mendampingi anak setiap minggu, sering tanpa kesempatan bertemu pembina lain. Pertemuan memberi ruang untuk bertukar cara, mengatasi kesulitan, dan merasa tidak sendirian. Hal ini sejalan dengan kebutuhan relawan akan belajar dan kebersamaan yang dibahas di <a href="/bacaan/merawat-relawan-pembina">merawat relawan pembina</a>.</p>
<h2 id="survei">Langkah 1: Survei kebutuhan</h2>
<p>Dua minggu sebelumnya, kirim formulir pendek kepada pembina: tiga kesulitan terbesar di latihan, tiga topik yang ingin dipelajari, dan satu keterampilan yang dapat mereka bagikan. Hasilnya menentukan lapak dan narasumber. Kwartir yang melayani gugus depan menanyakan kebutuhan sebelum menyusun program, seperti pada <a href="/bacaan/kwartir-melayani-gugus-depan">tujuh pertanyaan evaluasi layanan kwartir</a>.</p>
<h2 id="format">Langkah 2: Format pasar belajar</h2>
<p>Alih-alih satu ruangan dengan satu pembicara, siapkan beberapa lapak berjalan paralel dan biarkan peserta berpindah dalam kelompok kecil. Setiap lapak dipandu pembina yang berpengalaman pada topik itu.</p>
<div class="article-table" role="region" aria-labelledby="tabel-lapak-pembina" tabindex="0">
<table>
<caption id="tabel-lapak-pembina">Contoh lapak dan hasil yang diharapkan.</caption>
<thead><tr><th scope="col">Lapak</th><th scope="col">Kegiatan</th><th scope="col">Hasil yang dibawa pulang</th></tr></thead>
<tbody>
<tr><th scope="row">Praktik</th><td>Mencoba satu permainan atau keterampilan, misalnya pionering atau navigasi</td><td>Satu kegiatan siap dipakai</td></tr>
<tr><th scope="row">Diskusi</th><td>Membahas satu kasus nyata: anak sulit diatur, absensi, kekurangan pembina</td><td>Tiga cara mencoba</td></tr>
<tr><th scope="row">Jejaring</th><td>Bertukar kontak, membentuk kelompok belajar per kecamatan atau golongan</td><td>Daftar kontak dan jadwal temu berikutnya</td></tr>
<tr><th scope="row">Administrasi</th><td>Menyederhanakan catatan latihan dan SKU</td><td>Satu format yang rapi</td></tr>
</tbody>
</table>
</div>
<h2 id="jadwal">Langkah 3: Jadwal setengah hari</h2>
<ul>
<li><strong>08.00:</strong> Registrasi dan sapaan hangat. Beri nama di kartu dan tempat duduk campuran lintas gugus depan.</li>
<li><strong>08.30:</strong> Pembukaan singkat, 15 menit, tanpa sambutan panjang.</li>
<li><strong>08.45:</strong> Putaran lapak pertama dan kedua, masing-masing 40 menit.</li>
<li><strong>10.30:</strong> Istirahat dan jejaring.</li>
<li><strong>11.00:</strong> Putaran lapak ketiga dan keempat.</li>
<li><strong>12.30:</strong> Refleksi bersama: satu hal yang akan saya coba dalam 30 hari.</li>
<li><strong>13.00:</strong> Penutupan, makan siang, dan foto bersama.</li>
</ul>
<h2 id="narasumber">Narasumber sebaya dan dukungan perguruan tinggi</h2>
<p>Pembina yang baru berhasil mengatasi masalah sering menjadi narasumber terbaik karena ceritanya konkret. Undang juga dosen atau mahasiswa pendidikan, pelatih kursus, dan anggota Racana setempat. Kerja sama dengan perguruan tinggi, seperti pada contoh Karang Pamitran di atas, membantu soal tempat dan narasumber. Tautkan dengan jalur belajar formal di <a href="/program/kursus-pembina">Program Kursus Pembina</a> dan dukung guru yang baru menjadi pembina seperti pada <a href="/bacaan/guru-jadi-pembina-pramuka">guru jadi pembina Pramuka</a>.</p>
<h2 id="komitmen">Langkah 4: Komitmen 30 hari</h2>
<p>Minta setiap peserta menulis satu kebiasaan kecil yang akan dicoba dalam 30 hari, misalnya mengganti satu bagian latihan dengan permainan baru atau mengajak seorang orang tua menjadi pendamping. Simpan kartunya dan kirim pengingat pada hari ke-14 dan hari ke-30. Tanyakan apa yang berhasil dan apa kendalanya. Panduan program latihan dapat dilihat di <a href="/bacaan/program-latihan-mingguan-penggalang">program latihan mingguan Penggalang</a>.</p>
<h2 id="inklusif">Membuat pertemuan inklusif</h2>
<ul>
<li>Pilih tempat yang mudah dijangkau, dengan toilet dan ruang ibadah.</li>
<li>Jadwalkan di akhir pekan atau waktu yang tidak menyulitkan guru dan pekerja.</li>
<li>Sediakan konsumsi sederhana dan akomodasi bagi pembina berkebutuhan khusus.</li>
<li>Jaga biaya terjangkau dan transparan, termasuk sumber pendanaannya.</li>
</ul>
<h2 id="ukur">Mengukur keberhasilan</h2>
<p>Ukuran sederhana: berapa persen peserta yang menyelesaikan komitmen 30 hari, berapa kelompok belajar yang terbentuk, berapa pembina yang mengikuti kursus setelahnya, dan bagaimana penilaian peserta terhadap manfaat acara pada skala 1 sampai 4. Jangan hanya menghitung jumlah hadir. Laporkan hasilnya kepada pengurus dan peserta, dan gunakan untuk merancang pertemuan berikutnya.</p>
<h2 id="biaya">Biaya, tempat, dan kemitraan</h2>
<p>Pertemuan pembina tidak harus mahal. Pertimbangkan tiga sumber dukungan: tempat dari sekolah, perguruan tinggi, atau pengelola wisata edukasi yang bersedia menjadi mitra; narasumber dari pembina senior, pelatih kursus, dan dosen; serta konsumsi dari patungan peserta atau dukungan orang tua dan mitra. Catat semua pemasukan dan pengeluaran dalam laporan sederhana, dan bagikan kepada peserta. Keterbukaan seperti ini sesuai prinsip pengelolaan keuangan yang transparan dan akuntabel yang diatur untuk Gerakan Pramuka, sebagaimana dibahas di <a href="/bacaan/keuangan-dan-kekayaan-gerakan-pramuka-ad-art">keuangan dan kekayaan Gerakan Pramuka</a>.</p>
<p>Bila pertemuan dilakukan di tempat wisata edukasi, bicarakan sejak awal soal tiket masuk, fasilitas ibadah, parkir, dan lokasi yang teduh untuk lapak. Siapkan juga rencana cadangan bila hujan: aula, tenda besar, atau jadwal yang dipadatkan. Kirim peta lokasi dan jadwal kepada peserta dua hari sebelumnya, dan sediakan petugas di pintu masuk untuk mengarahkan. Pertemuan yang terasa rapi sejak pintu masuk membuat peserta lebih siap belajar.</p>
<h2 id="tindak-lanjut">Tindak lanjut setelah pertemuan</h2>
<p>Nilai sebuah pertemuan terlihat pada tiga bulan setelahnya. Bentuk kelompok belajar kecil per kecamatan atau golongan yang bertemu sebulan sekali selama satu jam, bergilir di gugus depan anggotanya. Setiap pertemuan membahas satu masalah dari latihan dan satu praktik baik. Tunjuk satu koordinator dari kelompok itu dan dokumentasikan hasilnya dalam catatan satu halaman. Dengan cara ini, pertemuan tahunan tidak berhenti sebagai acara, tetapi menjadi awal komunitas belajar yang hidup.</p>

<h2 id="peserta-baru">Menyambut pembina baru</h2>
<p>Pertemuan juga kesempatan menyambut pembina yang baru bergabung. Sediakan meja sapa, kartu perkenalan, dan pendamping yang mengajak mereka berkeliling lapak. Pembina baru sering merasa canggung di antara yang sudah lama saling kenal. Pasangkan mereka dengan pembina berpengalaman selama acara, dan beri tugas kecil agar merasa dibutuhkan, misalnya menjadi pencatat di salah satu lapak. Sambutan hangat pada hari pertama sering menentukan apakah seorang relawan baru akan kembali.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah pertemuan harus dihadiri pejabat?</h3>
<p>Tidak. Kehadiran pengurus berguna untuk mendengar langsung, tetapi sambutan panjang dapat mengurangi waktu belajar. Batasi sambutan dan beri panggung bagi pembina.</p>
<h3>Bagaimana jika dananya terbatas?</h3>
<p>Gunakan halaman sekolah atau aula, minta peserta membawa bekal, dan manfaatkan narasumber sebaya. Pasar belajar tidak memerlukan alat mahal.</p>
<h3>Apakah nama pertemuan harus Karang Pamitran?</h3>
<p>Tidak. Nama itu dipakai di beberapa kwartir untuk pertemuan pembina. Kwartir Anda dapat memakai nama lain yang dipahami pembina setempat.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, ketentuan tentang tenaga pendidik.</li>
<li>Contoh pemberitaan Karang Pamitran Kwarcab Gunungkidul: <a href="https://pramukajogja.or.id/kolaborasi-dengan-umy-kwarcab-gunungkidul-gelar-karang-pamitran-2026-di-hermoyo-edupark/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Format dan jadwal adalah saran redaksi untuk dikembangkan sesuai kondisi kwartir masing-masing.</em></p>`,
      category: categories[6],
      tags: [{ id: "temu-pembina", name: "temu pembina" }, { id: "karang-pamitran", name: "Karang Pamitran" }, { id: "pasar-belajar", name: "pasar belajar" }, { id: "pembina-pramuka", name: "pembina Pramuka" }, { id: "kwartir", name: "kwartir" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-saka-pom-cek-klik",
      slug: "cek-klik-literasi-obat-dan-makanan-jajanan-sekolah-lewat-saka-pom",
      permalinkSlug: "saka-pom-cek-klik",
      title: "Cek KLIK: Literasi Obat dan Makanan bagi Pramuka lewat Permainan dan Saka POM",
      kind: "artikel",
      excerpt: "Empat langkah Cek KLIK dari BPOM (Kemasan, Label, Izin edar, Kedaluwarsa) dan cara mengajarkannya kepada Pramuka lewat engklek, congklak, dan pos latihan, dengan catatan keselamatan dan peran Saka POM.",
      thumbnailUrl: "/images/bacaan/saka-pom-cek-klik-jajanan.jpg",
      thumbnailAlt: "Meja berisi kemasan jajanan dan kaca pembesar di depan empat papan K, L, I, K, dengan petak engklek di tanah.",
      content: `<p>Anak dan remaja adalah pembeli jajanan, minuman, dan kadang obat bebas tanpa selalu memeriksa apa yang mereka beli. Kebiasaan memeriksa produk sebelum membeli dapat ditanamkan lewat kepramukaan. Badan Pengawas Obat dan Makanan (BPOM) memiliki pesan ringkas yang mudah diingat, yaitu Cek KLIK: Cek Kemasan, Cek Label, Cek Izin Edar, dan Cek Kedaluwarsa. Sebuah sharing session antara Balai Besar POM di Yogyakarta dan Gorontalo mengenai pembinaan Satuan Karya Pramuka Pengawas Obat dan Makanan (Saka POM) memperlihatkan bahwa edukasi ini bisa dikemas dengan permainan tradisional seperti engklek dan congklak. Artikel ini mengubah gagasan itu menjadi rancangan latihan yang dapat dipakai gugus depan.</p>
<figure><img src="/images/bacaan/saka-pom-cek-klik-jajanan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja berisi kemasan jajanan dan kaca pembesar di depan empat papan K, L, I, K, dengan petak engklek di tanah."><figcaption>Cek KLIK: kemasan, label, izin edar, dan kedaluwarsa.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Ajarkan empat kebiasaan sebelum membeli: periksa kemasan, baca label, cek izin edar, dan cek tanggal kedaluwarsa. Jadikan latihan berupa permainan, dan tekankan bahwa Pramuka tidak menguji atau mengobati, tetapi belajar memilih dengan cermat dan melapor bila menemukan masalah.</p></aside>
<h2 id="klik">Empat langkah Cek KLIK</h2>
<div class="article-table" role="region" aria-labelledby="tabel-cek-klik" tabindex="0">
<table>
<caption id="tabel-cek-klik">Empat langkah Cek KLIK dan contoh pertanyaan pemeriksaan.</caption>
<thead><tr><th scope="col">Huruf</th><th scope="col">Langkah</th><th scope="col">Pertanyaan sederhana</th></tr></thead>
<tbody>
<tr><th scope="row">K</th><td>Cek Kemasan</td><td>Apakah kemasan utuh, tidak rusak, tidak berlubang, tidak menggembung, dan tidak berkarat atau bocor?</td></tr>
<tr><th scope="row">L</th><td>Cek Label</td><td>Apakah ada nama produk, komposisi, nama dan alamat produsen, serta petunjuk penggunaan atau penyimpanan yang terbaca jelas?</td></tr>
<tr><th scope="row">I</th><td>Cek Izin Edar</td><td>Apakah ada nomor izin edar, dan apakah nomor itu sesuai ketika dicari di layanan resmi BPOM?</td></tr>
<tr><th scope="row">K</th><td>Cek Kedaluwarsa</td><td>Apakah tanggal kedaluwarsa masih berlaku dan terbaca jelas?</td></tr>
</tbody>
</table>
</div>
<p>Nama empat langkah itu bersumber dari infografis resmi BPOM. Pertanyaan rinci di kolom ketiga adalah penjabaran redaksi untuk keperluan latihan. Untuk daftar persyaratan label dan jenis izin edar yang berlaku pada produk tertentu, rujuk penjelasan BPOM. BPOM menyediakan layanan pengecekan produk di situs resminya (CekBPOM) dan kanal pengaduan, sehingga anak dapat dilatih memakai sumber resmi, bukan sekadar menebak.</p>
<h2 id="engklek">Engklek Cek KLIK</h2>
<p>Gambar petak engklek di tanah atau lantai dengan kapur. Setiap petak berisi satu pertanyaan atau gambar kemasan. Anak melompat sesuai urutan, dan di tiap petak ia menjawab pertanyaan: &ldquo;Apa yang kamu periksa pada kemasan ini?&rdquo; atau &ldquo;Di mana letak tanggal kedaluwarsa?&rdquo; Anak yang berhasil menjawab lanjut melompat. Mereka yang bingung dibantu temannya, sehingga permainan melatih kerja sama dan bukan hanya menang. Pos serupa dapat memakai congklak dengan kartu pertanyaan di tiap lubang.</p>
<h2 id="pos">Pos latihan dengan kemasan kosong</h2>
<ol>
<li><strong>Siapkan kemasan.</strong> Kumpulkan kemasan kosong yang bersih: sebagian dengan label lengkap, sebagian sengaja dipalsukan oleh pembina, misalnya tanpa tanggal kedaluwarsa atau tanpa nomor izin. Jangan memakai produk yang berisi dan dapat dikonsumsi.</li>
<li><strong>Kerja kelompok.</strong> Setiap regu memeriksa lima kemasan menggunakan lembar Cek KLIK, lalu menandai mana yang aman dibeli dan mana yang tidak.</li>
<li><strong>Kaca pembesar.</strong> Beri kaca pembesar untuk membaca huruf kecil. Anak menyadari bahwa informasi penting sering ditulis kecil.</li>
<li><strong>Debat singkat.</strong> Bahas dilema: bagaimana jika produk murah tetapi labelnya tidak lengkap? Siapa yang dapat kita beri tahu?</li>
<li><strong>Refleksi.</strong> Setiap anak menyebutkan satu kebiasaan baru yang akan dilakukan saat berbelanja.</li>
</ol>
<h2 id="jajanan">Jajanan tanpa kemasan</h2>
<p>Tidak semua jajanan memiliki kemasan berlabel. Untuk makanan yang dijual segar, ajarkan pemeriksaan kebersihan: tempat tertutup, penjual mencuci tangan, makanan matang, air bersih, dan peralatan yang bersih. Latih anak untuk menolak makanan yang berbau atau berubah warna dan memberi tahu orang dewasa. Batasi kegiatan pada observasi dan diskusi, bukan menilai penjual secara pribadi.</p>
<h2 id="saka">Peran Saka POM dan kemitraan</h2>
<p>Saka POM adalah satuan karya yang membina anggota Pramuka dalam pengawasan obat dan makanan, biasanya bekerja sama dengan BPOM setempat. Ketentuan umum tentang Saka dibahas di <a href="/bacaan/satuan-karya-pramuka-saka-ad-art-2023">satuan karya Pramuka (Saka)</a> dan pedoman pembinaan di <a href="/bacaan/revitalisasi-saka-tujuan-pembinaan-anggota-saka">revitalisasi Saka</a>. Gugus depan yang belum memiliki Saka POM dapat mengundang petugas BPOM atau anggota Saka POM terdekat untuk berbagi di acara latihan, dengan syarat permohonan resmi kepada instansi dan jadwal yang jelas.</p>
<h2 id="batas">Batas yang perlu dijaga</h2>
<ul>
<li>Pramuka bukan tenaga medis. Jangan memberi saran dosis obat atau mendiagnosis penyakit. Arahkan pertanyaan kesehatan kepada tenaga kesehatan.</li>
<li>Jangan mengajak anak membeli obat sendiri atau mencoba produk yang belum jelas. Gunakan kemasan kosong untuk latihan.</li>
<li>Jangan menuduh penjual atau produsen tertentu secara terbuka. Bila menemukan produk bermasalah, catat dan laporkan kepada orang dewasa atau kanal resmi.</li>
<li>Perhatikan keamanan data: jangan membagikan foto anak yang sedang berbelanja di media sosial tanpa izin orang tua.</li>
</ul>
<h2 id="ukur">Mengukur hasil</h2>
<p>Setelah dua bulan, minta anak menunjukkan satu produk yang pernah mereka periksa di rumah dan ceritakan hasilnya. Hitung berapa anak yang dapat menyebut empat langkah Cek KLIK tanpa membaca. Dokumentasikan hasil sebagai bagian dari kegiatan bakti atau pendidikan konsumen di gugus depan.</p>
<h2 id="contoh-pos">Contoh pos lengkap untuk satu pertemuan</h2>
<p>Berikut contoh rangkaian pos berdurasi sekitar 20 menit per pos untuk Penggalang atau Penegak. Pos pertama mengajak peserta mencocokkan empat kartu langkah Cek KLIK dengan gambar kemasan. Pos kedua meminta regu mengurutkan lima kemasan dari yang paling aman hingga paling meragukan beserta alasannya. Pos ketiga memakai engklek: setiap petak berisi satu pertanyaan tentang label, dan peserta yang melompat harus menyebut jawabannya. Pos keempat berupa kuis kilat tentang kebiasaan membeli jajanan, misalnya apa yang dilakukan bila kemasan menggembung. Pos terakhir adalah poster: regu membuat slogan yang mudah diingat tentang Cek KLIK dan menempelkannya di papan gugus depan.</p>
<p>Beri penilaian berdasarkan proses: apakah regu membaca label dengan teliti, apakah semua anggota berpendapat, dan apakah mereka dapat menjelaskan alasan. Hindari memberi hadiah makanan ringan dalam permainan edukasi tentang jajanan. Gunakan stiker, kartu bintang, atau lencana kegiatan sebagai penghargaan agar pesan yang disampaikan konsisten.</p>
<h2 id="keluarga">Membawa pesan ke rumah</h2>
<p>Pesan Cek KLIK paling efektif bila dipraktikkan keluarga. Bagikan kartu kecil berisi empat langkah untuk ditempel di lemari dapur, dan beri tugas sederhana: periksa tiga kemasan di rumah bersama orang tua dan ceritakan hasilnya pada latihan berikutnya. Anak yang menjadi pengingat bagi keluarganya memperoleh rasa percaya diri, dan orang tua ikut belajar. Lakukan dengan nada ajakan, bukan menyalahkan orang tua, dan hindari meminta anak membuang barang di rumah tanpa pembicaraan.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah semua produk wajib memiliki izin edar BPOM?</h3>
<p>Ketentuan berbeda menurut jenis produk. Rujuk penjelasan BPOM untuk produk tertentu dan jangan menyimpulkan sendiri dari label saja.</p>
<h3>Apakah Cek KLIK hanya untuk makanan?</h3>
<p>Infografis BPOM menyebut produk obat dan makanan. Untuk Pramuka kecil, mulailah dari jajanan dan minuman yang paling sering mereka beli.</p>
<h3>Bagaimana jika menemukan produk yang mencurigakan?</h3>
<p>Jangan dikonsumsi, simpan kemasannya, beri tahu orang dewasa, dan laporkan melalui kanal pengaduan resmi BPOM atau kepada pengelola tempat penjualan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://www.pom.go.id/katabpom/infografis/cek-klik">Badan Pengawas Obat dan Makanan: infografis Cek KLIK</a>.</li>
<li>Contoh pembinaan Saka POM melalui permainan tradisional: <a href="https://pramukajogja.or.id/bbpom-yogyakarta-pelajari-praktik-baik-saka-pom-gorontalo-perkuat-pembinaan-generasi-muda/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai informasi umum dan bukan nasihat medis. Pertanyaan pemeriksaan dan rancangan permainan adalah saran redaksi.</em></p>`,
      category: categories[1],
      tags: [{ id: "saka-pom", name: "Saka POM" }, { id: "cek-klik", name: "Cek KLIK" }, { id: "bpom", name: "BPOM" }, { id: "literasi-konsumen", name: "literasi konsumen" }, { id: "permainan-tradisional", name: "permainan tradisional" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-jelajah-sejarah",
      slug: "jelajah-sejarah-pramuka-etika-cagar-budaya-dan-keselamatan-gua",
      permalinkSlug: "jelajah-sejarah-cagar-budaya",
      title: "Jelajah Sejarah bagi Pramuka: Etika Cagar Budaya dan Keselamatan di Situs dan Gua",
      kind: "artikel",
      excerpt: "Rancangan kegiatan jelajah sejarah (history hunting) bagi Pramuka: persiapan, lembar pengamatan, aturan UU Cagar Budaya 11/2010 tentang larangan merusak dan kewajiban melapor temuan, serta keselamatan di gua dan situs.",
      thumbnailUrl: "/images/bacaan/jelajah-sejarah-cagar-budaya-pramuka.jpg",
      thumbnailAlt: "Candi batu bertingkat dengan pagar tali dan papan Cagar Budaya dilindungi undang-undang di pagi berkabut.",
      content: `<p>Menjelajahi tempat bersejarah adalah salah satu cara belajar yang paling disukai Pramuka Penegak dan Pandega: berjalan, mengamati, mencatat, dan bercerita. Racana sebuah universitas Islam di Yogyakarta, misalnya, menyelenggarakan penjelajahan bertajuk History Hunting di kawasan wisata alam dan sejarah sebuah gua di Bantul pada akhir November 2026, memadukan penelusuran jejak sejarah dengan pengenalan kekayaan alam. Kegiatan seperti ini bernilai pendidikan tinggi, tetapi juga membawa dua tanggung jawab: melindungi peninggalan yang kita kunjungi dan menjaga keselamatan peserta. Artikel ini merangkum prinsip yang perlu diketahui pembina dan pemimpin regu sebelum membawa regu ke situs bersejarah.</p>
<figure><img src="/images/bacaan/jelajah-sejarah-cagar-budaya-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Candi batu bertingkat dengan pagar tali dan papan Cagar Budaya dilindungi undang-undang di pagi berkabut."><figcaption>Lihat, catat, dan jangan menyentuh apa yang dilindungi.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Jelajah sejarah belajar lewat mengamati, bukan mengambil. Ikuti aturan pengelola, jangan merusak atau memindahkan apa pun, laporkan temuan baru kepada pihak berwenang, dan jangan memasuki gua tanpa pemandu dan perlengkapan yang sesuai.</p></aside>
<h2 id="cagar-budaya">Apa itu cagar budaya</h2>
<p>Undang-Undang Nomor 11 Tahun 2010 tentang Cagar Budaya mendefinisikan Cagar Budaya sebagai warisan budaya bersifat kebendaan, berupa benda, bangunan, struktur, situs, dan kawasan di darat dan/atau di air, yang perlu dilestarikan karena memiliki nilai penting bagi sejarah, ilmu pengetahuan, pendidikan, agama, dan/atau kebudayaan melalui proses penetapan. Pasal 5 menyebut kriteria benda, bangunan, atau struktur yang dapat diusulkan: berusia 50 tahun atau lebih, mewakili masa gaya paling singkat 50 tahun, memiliki arti khusus bagi sejarah, ilmu pengetahuan, pendidikan, agama, dan/atau kebudayaan, serta memiliki nilai budaya bagi penguatan kepribadian bangsa. Karena status cagar budaya diperoleh melalui penetapan, jangan menyatakan suatu tempat &ldquo;sudah ditetapkan&rdquo; tanpa memeriksa ke dinas kebudayaan atau pengelola setempat.</p>
<h2 id="aturan">Aturan yang berlaku bagi pengunjung</h2>
<div class="article-table" role="region" aria-labelledby="tabel-uu-cagar" tabindex="0">
<table>
<caption id="tabel-uu-cagar">Ketentuan UU 11/2010 yang relevan bagi kegiatan jelajah.</caption>
<thead><tr><th scope="col">Pasal</th><th scope="col">Isi</th><th scope="col">Artinya bagi regu</th></tr></thead>
<tbody>
<tr><th scope="row">23 ayat 1</th><td>Penemu benda, bangunan, struktur, atau lokasi yang diduga cagar budaya wajib melaporkannya kepada instansi yang berwenang di bidang kebudayaan, kepolisian, dan/atau instansi terkait paling lama 30 hari sejak ditemukan</td><td>Bila menemukan benda tua di lapangan, jangan membawanya pulang; foto dari jauh, catat lokasi, dan laporkan</td></tr>
<tr><th scope="row">56 dan 63</th><td>Setiap orang dapat berperan serta melakukan pelindungan dan pengamanan cagar budaya</td><td>Pramuka dapat menjadi penjaga: membersihkan dengan izin, memberi tahu pengelola bila ada kerusakan</td></tr>
<tr><th scope="row">66 ayat 1 dan 2</th><td>Setiap orang dilarang merusak atau mencuri cagar budaya, seluruh maupun bagiannya</td><td>Dilarang mencoret, memanjat bangunan, mencongkel batu, dan mengambil serpihan</td></tr>
<tr><th scope="row">72 ayat 3</th><td>Pemanfaatan zona dapat untuk tujuan rekreatif, edukatif, apresiatif, dan/atau religi</td><td>Kegiatan edukatif diperbolehkan sesuai zonasi dan aturan pengelola</td></tr>
</tbody>
</table>
</div>
<p>Undang-undang juga memuat ketentuan pidana bagi pelanggar. Artikel ini tidak merinci sanksi, karena tujuan utamanya adalah mengajak kita menghormati warisan sejarah. Bila ragu, bertanya kepada pengelola lebih aman daripada mengambil tindakan sendiri.</p>
<h2 id="persiapan">Persiapan sebelum berangkat</h2>
<ol>
<li><strong>Izin dan pemandu.</strong> Hubungi pengelola atau juru pelihara, sampaikan tujuan pendidikan, jumlah peserta, dan waktu. Mintalah pemandu setempat.</li>
<li><strong>Riset awal.</strong> Setiap regu mencari tahu sejarah tempat itu dari buku, laman resmi, atau museum, lalu menyusun tiga pertanyaan untuk dijawab di lapangan.</li>
<li><strong>Lembar pengamatan.</strong> Siapkan lembar berisi kolom: nama tempat, ciri bangunan, bahan, kondisi, kegiatan masyarakat sekitar, dan hal yang masih menjadi pertanyaan.</li>
<li><strong>Perlengkapan.</strong> Air minum, topi, sepatu tertutup, buku catatan, pensil, P3K, dan penerangan pribadi bila ada area gelap.</li>
<li><strong>Izin foto.</strong> Tanyakan aturan memotret, terutama di dalam bangunan, dan hormati tempat ibadah atau tempat yang dianggap sakral.</li>
</ol>
<h2 id="di-lapangan">Perilaku di lapangan</h2>
<ul>
<li>Berjalan di jalur yang ditentukan dan jangan melewati pagar atau tali pembatas.</li>
<li>Jangan memanjat, menyandar, atau menyentuh relief dan permukaan batu yang rapuh.</li>
<li>Jangan membuang sampah, menyalakan api, atau menempelkan stiker dan coretan.</li>
<li>Bicara dengan hormat kepada juru pelihara dan warga. Mereka adalah sumber belajar yang berharga.</li>
<li>Bawa pulang hanya foto, catatan, dan cerita.</li>
</ul>
<h2 id="gua">Keselamatan di gua dan lorong</h2>
<p>Gua dan lorong menarik tetapi berisiko: licin, gelap, sempit, kadang tergenang, dan dapat menimbulkan kecemasan. Beberapa prinsip umum: masuk hanya bila pengelola mengizinkan dan ada pemandu yang berpengalaman; ikuti jalur yang disediakan; gunakan alas kaki yang tidak licin, penerangan kepala dengan cadangan, dan bila diwajibkan, helm; batasi jumlah per kelompok dan hitung peserta saat masuk dan keluar; hindari kegiatan bila hujan deras atau ada risiko banjir bandang; jangan masuk sendirian; dan jangan mengganggu satwa seperti kelelawar. Peserta yang takut ruang sempit atau memiliki kondisi kesehatan tertentu berhak tidak ikut. Penilaian risiko dapat mengikuti <a href="/bacaan/manajemen-risiko-giat-orienteering-pembina">manajemen risiko kegiatan lapangan</a> dan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>.</p>
<h2 id="belajar">Dari pengamatan ke pembelajaran</h2>
<p>Setelah kegiatan, minta setiap regu menyusun satu halaman cerita: apa yang kami lihat, apa yang kami pelajari, apa yang masih kami pertanyakan, dan apa yang dapat kami lakukan untuk melindungi tempat itu. Hasilnya dapat dibagikan kepada pengelola atau dijadikan bahan di kanal gugus depan dengan memperhatikan <a href="/bacaan/menulis-cerita-latihan">cara menulis cerita latihan</a>. Penjelajahan dengan peta dan kompas dibahas di <a href="/bacaan/pelaksanaan-latihan-orienteering-teknik-kompas-peta-lapangan">latihan orienteering</a>, sedangkan makna pelestarian budaya dapat dihubungkan dengan <a href="/bacaan/hari-pramuka-14-agustus-sejarah-panji">sejarah Hari Pramuka</a> dan nilai-nilai Dasa Darma.</p>
<h2 id="peran-regu">Peran dalam regu</h2>
<p>Bagikan peran agar semua terlibat: pemandu waktu yang mencatat jadwal dan jumlah peserta, pencatat yang mengisi lembar pengamatan, juru gambar yang membuat sketsa denah, juru wawancara yang bertanya kepada juru pelihara, dan penjaga keselamatan yang memastikan regu tidak keluar dari jalur. Putar peran pada kunjungan berikutnya. Dengan peran yang jelas, anak yang pendiam pun memiliki kontribusi, dan kegiatan tidak hanya dikuasai peserta yang paling aktif. Pembina berfungsi sebagai pendamping yang bertanya, bukan penjelas tunggal.</p>
<h2 id="dokumentasi">Dokumentasi yang bertanggung jawab</h2>
<p>Foto dan video membantu belajar, tetapi dapat pula merugikan situs bila dilakukan sembarangan. Jangan memakai lampu kilat pada lukisan atau relief yang rapuh bila dilarang, jangan menaruh peralatan di atas batu, dan jangan meminta peserta berpose di bagian bangunan yang dilarang dipanjat. Minta izin sebelum memotret orang, dan lindungi identitas anak sesuai panduan di <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto kegiatan Pramuka</a>. Saat membagikan hasil, sebutkan nama tempat dan sumber informasi dengan benar agar pembaca tidak memperoleh keterangan yang keliru.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Bolehkah membawa pulang batu kecil sebagai kenang-kenangan?</h3>
<p>Tidak. Mengambil bagian dari cagar budaya dilarang menurut Pasal 66. Bahkan bila tempatnya belum ditetapkan, mengambil benda dari situs dapat merusak konteks yang penting bagi penelitian.</p>
<h3>Bagaimana jika menemukan pecahan keramik atau benda tua?</h3>
<p>Jangan dibawa. Foto dari jauh, catat lokasi dan waktu, dan laporkan kepada dinas kebudayaan, kepolisian, atau pengelola dalam 30 hari menurut Pasal 23.</p>
<h3>Apakah anak Siaga boleh ikut jelajah sejarah?</h3>
<p>Boleh dalam bentuk kunjungan singkat ke museum atau situs ramah anak dengan pendampingan penuh. Gua dan medan sulit lebih cocok untuk Penegak dan Pandega.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://peraturan.bpk.go.id/Download/27798/UU%20Nomor%2011%20Tahun%202010.pdf">Undang-Undang Nomor 11 Tahun 2010 tentang Cagar Budaya</a>, Pasal 1, 5, 23, 56, 63, 66, dan 72.</li>
<li>Contoh kegiatan penjelajahan sejarah oleh Racana: <a href="https://pramukajogja.or.id/pramuka-uin-jogja-sukses-gelar-history-hunting-2-di-gua-cerme-telusuri-jejak-sejarah-dan-kekayaan-alam/">PramukaJogja</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai panduan pendidikan dan bukan nasihat hukum. Prinsip keselamatan gua adalah panduan umum; ikuti aturan pengelola dan pemandu setempat.</em></p>`,
      category: categories[0],
      tags: [{ id: "jelajah-sejarah", name: "jelajah sejarah" }, { id: "cagar-budaya", name: "cagar budaya" }, { id: "racana", name: "Racana" }, { id: "keselamatan-gua", name: "keselamatan gua" }, { id: "penegak-pandega", name: "Penegak dan Pandega" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-safe-from-harm",
      slug: "safe-from-harm-peraturan-perlindungan-anggota-gerakan-pramuka-dijelaskan-praktis",
      permalinkSlug: "safe-from-harm-pramuka",
      title: "Safe From Harm: Peraturan Perlindungan Anggota Gerakan Pramuka (Jukran 004/2021) Dijelaskan Praktis",
      kind: "artikel",
      excerpt: "Ringkasan praktis Jukran Kwarnas 004 Tahun 2021 tentang Peraturan Perlindungan bagi Anggota Gerakan Pramuka: jenis bahaya, kewajiban pembina, komite perlindungan, jalur lapor, larangan, dan sanksi.",
      thumbnailUrl: "/images/bacaan/safe-from-harm-lingkungan-aman.jpg",
      thumbnailAlt: "Kotak bertuliskan Lapor dan papan Aman untuk semua anggota di depan tenda dan lentera saat senja.",
      content: `<p>Setiap orang tua yang melepas anaknya ke kegiatan Pramuka sedang memercayai satu hal: anak itu aman bersama kita. Kepercayaan itu perlu dijaga dengan aturan yang tertulis, bukan hanya niat baik. Kwartir Nasional Gerakan Pramuka telah menetapkan aturan itu dalam Petunjuk Penyelenggaraan Nomor 004 Tahun 2021 tentang Peraturan Perlindungan bagi Anggota Gerakan Pramuka, yang dikenal sebagai <em>Safe From Harm</em>. Artikel ini meringkas isinya dengan bahasa praktis untuk pembina, pengurus gugus depan, dan pengurus kwartir. Rujukan utamanya adalah teks petunjuk itu sendiri, yang saya baca dari berkas resmi Kwarnas.</p>
<figure><img src="/images/bacaan/safe-from-harm-lingkungan-aman.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kotak bertuliskan Lapor dan papan Aman untuk semua anggota di depan tenda dan lentera saat senja."><figcaption>Lingkungan yang aman memerlukan aturan, kotak lapor, dan orang yang menindaklanjutinya.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Petunjuk ini mewajibkan kwartir dan gugus depan menciptakan lingkungan yang aman, melarang perilaku yang membahayakan anggota muda, mewajibkan pelatihan perlindungan bagi orang dewasa, dan menyediakan jalur lapor dan sanksi. Tindak lanjut laporan paling lambat 12 jam setelah laporan pertama diterima.</p></aside>
<h2 id="latar">Latar belakang</h2>
<p>Menurut bagian menimbang, Gerakan Pramuka adalah organisasi pendidikan nonformal yang sebagian besar anggotanya anak dan pemuda yang berkegiatan di bawah bimbingan orang dewasa, sehingga memerlukan lingkungan berlatih dan berkegiatan yang aman, nyaman, sehat, dan selamat. Petunjuk ini mengingat UU 12/2010 tentang Gerakan Pramuka, UU 35/2014 tentang perubahan atas UU 23/2002 tentang Perlindungan Anak, AD/ART hasil Munas X, dan memperhatikan amandemen Konstitusi WOSM 2021 tentang <em>Safe From Harm</em>. Tujuan yang dinyatakan adalah melindungi anggota dari penyalahgunaan, pelecehan, penyimpangan, penelantaran, atau eksploitasi, dan mencapai indikator <em>zero harm, zero accident</em>.</p>
<h2 id="istilah">Istilah kunci</h2>
<p>Pasal 1 mendefinisikan sejumlah istilah. Beberapa yang penting: <strong>perundungan</strong> adalah tindakan menyakiti secara fisik maupun verbal oleh satu orang atau kelompok yang lebih kuat terhadap orang lain untuk merusak kepercayaan diri dan menimbulkan kecemasan atau ketakutan; <strong>pelecehan seksual</strong> mencakup perilaku bersifat penyalahgunaan seksual, permintaan bantuan seksual, perilaku verbal atau sentuhan fisik bernuansa seksual yang membuat penerima terhina, tersinggung, atau terintimidasi; <strong>pengabaian</strong> adalah meninggalkan anggota tanpa perawatan dan pengawasan memadai, termasuk kekurangan gizi dan makanan. Petunjuk juga mendefinisikan <strong>Komite Perlindungan</strong> sebagai kelompok yang dibentuk Dewan Kehormatan untuk edukasi, pencegahan, penanganan, dan penindakan, serta <strong>Kode Etik</strong> sebagai sistem norma yang menjadi pedoman perilaku. Anggota muda adalah yang berusia 7 sampai 25 tahun, sedangkan anggota dewasa mencakup mereka yang berusia di atas 26 tahun atau sudah menikah, termasuk pembina, andalan, pimpinan Saka dan Sako, anggota Gugus Darma, majelis pembimbing, dan staf kwartir.</p>
<h2 id="bahaya">Jenis bahaya yang dihindari</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jenis-bahaya" tabindex="0">
<table>
<caption id="tabel-jenis-bahaya">Jenis potensi bahaya menurut Pasal 3 dan 4.</caption>
<thead><tr><th scope="col">Ranah</th><th scope="col">Jenis</th></tr></thead>
<tbody>
<tr><th scope="row">Kegiatan tatap muka</th><td>Perundungan, pelecehan seksual, kekerasan fisik, kekerasan verbal, pengabaian atau penelantaran</td></tr>
<tr><th scope="row">Kegiatan dalam jaringan</th><td>Perundungan dunia maya, pencurian data, penyebaran hoaks, dan konten tidak pantas</td></tr>
</tbody>
</table>
</div>
<p>Perhatikan bahwa petunjuk memasukkan bahaya daring secara tersendiri. Latihan yang diselenggarakan secara <em>online</em> atau campuran harus mencerminkan prinsip yang sama (Pasal 9). Untuk kebiasaan aman di internet, lihat <a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART keamanan internet</a>.</p>
<h2 id="area">Empat area penerapan</h2>
<p>Pasal 5 menyebut empat area: program pembinaan anggota muda, pengelolaan serta pendidikan dan pelatihan anggota dewasa, struktur organisasi dan tata kelola, dan penyelenggaraan kegiatan. Setiap area punya strategi.</p>
<ul>
<li><strong>Program anggota muda (Pasal 6).</strong> Kembangkan budaya mendengarkan dan berkonsultasi. Semua kegiatan latihan, partisipasi, bakti masyarakat, atau tanggap darurat harus lebih dulu dinilai risikonya dengan standar manajemen risiko. Monitoring dan evaluasi mencakup kepatuhan pada prosedur keselamatan. Peralatan diperiksa berkala. Data pribadi anggota muda seperti kebutuhan medis dan pola makan disimpan rahasia dan hanya dapat diakses pihak berwenang. Penggunaan internet harus sehat dan aman.</li>
<li><strong>Anggota dewasa (Pasal 7).</strong> Rekrutmen, seleksi, orientasi, dan diklat diselaraskan dengan tujuan perlindungan. Tanggung jawab menjaga kaum muda tercantum dalam uraian tugas. Pengangkatan anggota dewasa melalui pemeriksaan riwayat hidup dan rekam jejak. Pembina menaati kode etik dan menandatangani pakta integritas. Materi perlindungan menjadi komponen dalam KMD, KML, KPD, KPL, dan pelatihan lain. Penilaian kinerja memuat sikap dan dukungan terhadap perlindungan.</li>
<li><strong>Struktur organisasi (Pasal 8).</strong> Dibentuk Komite Perlindungan, permanen atau <em>ad hoc</em>, dengan melibatkan secara <em>ex-officio</em> bidang terkait seperti pembinaan anggota muda dan dewasa, organisasi dan hukum, kehumasan, pengabdian masyarakat, Dewan Kerja, pendidikan dan pelatihan, dan pusat informasi. Setiap kwartir membangun sistem deteksi dini dan prosedur tertulis pelaporan. Dokumen penanganan bersifat rahasia.</li>
<li><strong>Kegiatan (Pasal 9).</strong> Perlindungan menjadi pedoman perencanaan, pelaksanaan, pengawasan, evaluasi, pelaporan, dan tindak lanjut. Semua orang dewasa yang terlibat dalam kegiatan harus lulus Pelatihan Perlindungan, informasi perlindungan diberikan kepada semua peserta, dan setiap kwartir atau gugus depan harus segera bertindak atas tuduhan pelecehan.</li>
</ul>
<h2 id="lapor">Jalur lapor dan penanganan</h2>
<p>Pasal 10 menyatakan laporan kejadian yang membahayakan disampaikan kepada Komite Perlindungan. Pimpinan kwartir, pimpinan gugus depan, dan anggota dewasa lain yang menerima laporan karena jabatannya meneruskannya kepada komite, dan setiap kwartir serta gugus depan wajib memiliki prosedur penerimaan laporan. Pasal 11 memuat kerangka penanganan: penerimaan laporan oleh komite, penyelidikan dan pengumpulan informasi, mendengar korban, saksi, dan terlapor, memberi tahu pembina, orang tua, atau wali bila korban anggota muda, dan melaporkan kepada instansi pemerintah atau otoritas hukum bila perlu. Sedapat mungkin penanganan juga memastikan dukungan psikososial atau perlindungan hukum segera dan berkelanjutan kepada korban, pengelolaan respons pers dengan juru bicara tunggal, pengarsipan kasus secara rahasia, protokol yang melindungi identitas pelapor, dan tindak lanjut paling lambat 12 jam sejak laporan pertama diterima.</p>
<h2 id="larangan">Larangan bagi anggota dewasa dan muda</h2>
<p>Pasal 12 memuat daftar larangan bagi anggota dewasa yang cukup rinci. Beberapa di antaranya: mendiskriminasi anggota berdasarkan profesi orang tua, status sosial, kondisi ekonomi, agama, atau identitas etnis; merespons perilaku yang tidak diinginkan dengan kekerasan; berduaan dalam waktu lama dengan anggota muda di tempat sepi; kontak fisik atau verbal yang tidak pantas; memanggil anggota muda dengan julukan yang tidak mereka sukai; menyuruh anggota muda melakukan pekerjaan yang seharusnya dilakukan orang dewasa; memakai kata-kata kasar; membuat komentar bernuansa seksual; memancing perasaan atau hubungan seksual dengan anggota muda; menonton konten tidak layak; membiarkan anggota muda terpapar bahan berbahaya; kekerasan fisik atau verbal; memberi perhatian khusus kepada satu anak; memaksa anak mengikuti kegiatan di luar minatnya; tidak melaporkan pelanggaran atas permohonan pelaku; merokok atau minum minuman keras di lingkungan anggota muda; dan melibatkan anggota muda sebagai pekerja anak. Pasal 13 menyatakan larangan yang sama berlaku bagi anggota muda terhadap anggota muda lainnya. Hal-hal lain yang termasuk pelanggaran akan diatur dalam pedoman tersendiri.</p>
<h2 id="sanksi">Sanksi dan pengambilan keputusan</h2>
<p>Pasal 14 sampai 17 menyatakan sanksi dimaksudkan sebagai pembinaan dan perubahan sikap, dapat diumumkan tanpa menyebut identitas pelaku sebagai pelajaran, dan bagi anggota muda bertujuan pendidikan kecuali diputuskan lain oleh pengadilan. Jenis sanksi: teguran lisan, teguran tertulis, pencabutan lisensi (Surat Hak Bina dan Surat Hak Latih), pemberhentian dari jabatan tertentu, dan pemberhentian dari keanggotaan. Bila dugaan melanggar hukum, penanganannya diserahkan kepada aparat penegak hukum. Keputusan diambil melalui sidang Dewan Kehormatan setelah menerima laporan Komite Perlindungan.</p>
<h2 id="gugus-depan">Langkah praktis bagi gugus depan</h2>
<ol>
<li><strong>Tunjuk penanggung jawab.</strong> Satu orang atau tim kecil sebagai penerima laporan, dengan nomor kontak yang jelas.</li>
<li><strong>Siapkan kode etik tertulis</strong> dan pakta integritas yang ditandatangani semua pembina.</li>
<li><strong>Latih pembina.</strong> Pastikan pembina baru mengikuti pelatihan perlindungan sebelum bertugas mandiri, dan sertakan topik itu dalam <a href="/program/kursus-pembina">kursus pembina</a>.</li>
<li><strong>Pasang informasi.</strong> Tempel aturan, kontak, dan jalur lapor di pangkalan, dan sampaikan kepada orang tua.</li>
<li><strong>Nilai risiko tiap kegiatan.</strong> Terapkan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">penilaian risiko</a> dan pastikan pendamping putra dan putri sesuai.</li>
<li><strong>Jaga data dan foto.</strong> Rahasiakan data medis dan identitas, dan terapkan <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto</a>.</li>
<li><strong>Tindak lanjuti cepat.</strong> Bila ada laporan, ikuti prosedur, lindungi pelapor, dan teruskan kepada komite atau dewan kehormatan.</li>
</ol>
<h2 id="kaitan">Kaitan dengan aturan lain</h2>
<p>Petunjuk ini sejalan dengan hak peserta didik atas perlindungan menurut UU 12/2010, dengan peran Dewan Kehormatan yang dibahas di <a href="/bacaan/paw-dewan-kehormatan-pramuka-ad-art-2023">Dewan Kehormatan dalam AD/ART 2023</a>, dan dengan aturan anggota dewasa di <a href="/bacaan/anggota-dewasa-gerakan-pramuka">anggota dewasa Gerakan Pramuka</a>. Untuk perundungan di perguruan tinggi, lihat <a href="/bacaan/orientasi-racana-tanpa-perpeloncoan">orientasi Racana tanpa perpeloncoan</a>.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Siapa yang harus mengikuti pelatihan perlindungan?</h3>
<p>Pasal 9 menyatakan semua orang dewasa yang terlibat dalam kegiatan harus lulus Pelatihan Perlindungan. Orang tua pendamping dan panitia yang terlibat langsung sebaiknya ikut.</p>
<h3>Apa yang dilakukan bila pelakunya pembina senior?</h3>
<p>Prosedur yang sama berlaku. Laporan diteruskan kepada Komite Perlindungan dan Dewan Kehormatan, dan identitas pelapor dilindungi. Jangan menyelesaikan secara kekeluargaan bila menyangkut kekerasan atau pelecehan terhadap anak.</p>
<h3>Apakah petunjuk ini bisa diubah atau dilengkapi?</h3>
<p>Pasal 5 menyatakan landasan tambahan seperti pedoman, prosedur, dan pelatihan dapat dibuat. Periksa ke kwartir Anda untuk pedoman yang berlaku di wilayah itu.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Jukran-Kwarnas-004-2021-Safe-From-Harm.pdf">Petunjuk Penyelenggaraan Gerakan Pramuka Nomor 004 Tahun 2021 tentang Peraturan Perlindungan bagi Anggota Gerakan Pramuka (Safe From Harm)</a>, Pasal 1 sampai 17.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net sebagai ringkasan. Langkah praktis adalah saran redaksi. Untuk keperluan resmi, rujuk teks petunjuk dan ketentuan kwartir Anda.</em></p>`,
      category: categories[6],
      tags: [{ id: "safe-from-harm", name: "Safe From Harm" }, { id: "perlindungan-anak", name: "perlindungan anak" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }, { id: "kode-etik", name: "kode etik" }, { id: "anggota-dewasa", name: "anggota dewasa" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pramuka-peduli",
      slug: "pramuka-peduli-bencana-sdm-lingkungan-menurut-juknis-230-2007",
      permalinkSlug: "pramuka-peduli-juknis",
      title: "Pramuka Peduli: Tiga Bidang, Tujuh Prinsip, dan Cara Gugus Depan Ikut Beraksi (Juknis 230/2007)",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Penyelenggaraan Pramuka Peduli (Keputusan Kwarnas 230/2007): pengembangan SDM, penanggulangan bencana, pelestarian lingkungan, prinsip 7M, satgas, unit, aksi, dan catatan keselamatan.",
      thumbnailUrl: "/images/bacaan/pramuka-peduli-dapur-umum-bantuan.jpg",
      thumbnailAlt: "Dapur umum di bawah terpal biru dengan dandang beruap, kotak bantuan beras, air, P3K, dan selimut.",
      content: `<p>Ketika bencana datang, Pramuka sering terlihat di lapangan: membantu dapur umum, menyortir bantuan, menjaga pengungsi anak, atau membersihkan lumpur. Di balik itu ada program yang tertata bernama Pramuka Peduli. Artikel ini menjelaskan isi Petunjuk Penyelenggaraan Pramuka Peduli yang ditetapkan dengan Keputusan Kwartir Nasional Nomor 230 Tahun 2007 (30 November 2007), yang saya baca dari berkas resmi Kwarnas, dan menerjemahkannya menjadi langkah yang bisa dipakai kwartir dan gugus depan. Keputusan itu mencabut Keputusan Kwarnas 148 dan 149 Tahun 1999.</p>
<figure><img src="/images/bacaan/pramuka-peduli-dapur-umum-bantuan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Dapur umum di bawah terpal biru dengan dandang beruap, kotak bantuan beras, air, P3K, dan selimut."><figcaption>Dapur umum dan logistik adalah salah satu bentuk aksi Pramuka Peduli saat bencana.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pramuka Peduli mencakup tiga bidang: pengembangan sumber daya manusia, penanggulangan bencana, dan pelestarian lingkungan hidup. Pendekatannya Tri Bina (Bina Diri, Bina Satuan, Bina Masyarakat) dan prinsip 7M. Ia dikelola oleh Satuan Tugas di kwartir dan dilaksanakan oleh unit bersama masyarakat.</p></aside>
<h2 id="pengertian">Pengertian dan struktur</h2>
<p>Juknis mendefinisikan Pramuka Peduli sebagai bentuk kepedulian Pramuka dalam menghadapi situasi yang tidak menguntungkan bagi sebagian masyarakat. Ada tiga istilah organisasi. <strong>Satuan Tugas (Satgas)</strong> dibentuk kwartir untuk mengelola kegiatan. <strong>Unit Pramuka Peduli</strong> dibentuk oleh satgas atau anggota Gerakan Pramuka bersama masyarakat dengan koordinasi Kwartir Cabang. <strong>Aksi Pramuka Peduli</strong> adalah kegiatan bakti bersama masyarakat, pemerintah, lembaga swadaya, dan organisasi masyarakat lain. Satgas terdiri atas unsur pimpinan kwartir, andalan, Dewan Kerja Penegak dan Pandega, staf kwartir, pimpinan Saka, dan unsur pendukung lain, dengan ketua, wakil ketua, sekretaris, dan anggota yang terbagi menurut tiga bidang.</p>
<h2 id="tujuan">Tujuan dan sasaran</h2>
<p>Tujuan khususnya antara lain menumbuhkan kesetiakawanan sosial, meningkatkan pengetahuan dan keterampilan anggota tentang pengembangan sumber daya manusia, penanggulangan bencana, dan pelestarian lingkungan, membantu mencegah bahaya narkoba, HIV/AIDS dan masalah kesehatan, membantu meringankan beban masyarakat yang tertimpa bencana alam, kebakaran, dan konflik, serta mencegah terjadinya bencana. Sasarannya mencakup anggota Pramuka dari Siaga hingga Pandega beserta anggota dewasa, masyarakat dan kaum dhuafa yang menjadi sasaran program pemerintah, dan masyarakat yang terkena bencana atau tinggal di daerah rawan.</p>
<h2 id="tri-bina">Tri Bina dan prinsip 7M</h2>
<p>Juknis memakai pendekatan Tri Bina: Bina Diri, Bina Satuan, dan Bina Masyarakat. Pelaksanaan dipandu tujuh prinsip yang disebut 7M.</p>
<div class="article-table" role="region" aria-labelledby="tabel-7m" tabindex="0">
<table>
<caption id="tabel-7m">Prinsip 7M Pramuka Peduli menurut Keputusan Kwarnas 230/2007.</caption>
<thead><tr><th scope="col">Prinsip</th><th scope="col">Maknanya</th></tr></thead>
<tbody>
<tr><th scope="row">Mendidik</th><td>Mengandung pendidikan nyata, termasuk keterampilan dasar untuk hidup</td></tr>
<tr><th scope="row">Mudah</th><td>Praktis dan dapat dilakukan siapa saja, berkesinambungan</td></tr>
<tr><th scope="row">Manfaat</th><td>Manfaatnya langsung dirasakan masyarakat dan Pramuka</td></tr>
<tr><th scope="row">Murah</th><td>Memanfaatkan media dan barang yang ada, biaya serendah mungkin</td></tr>
<tr><th scope="row">Massal</th><td>Melibatkan masyarakat luas dengan asas gotong royong</td></tr>
<tr><th scope="row">Mitra kerja</th><td>Melibatkan pemerintah, swasta, dan organisasi kemasyarakatan</td></tr>
<tr><th scope="row">Media massa</th><td>Menyebarluaskan informasi untuk meningkatkan kepedulian dan citra Gerakan Pramuka</td></tr>
</tbody>
</table>
</div>
<h2 id="bidang">Tiga bidang kegiatan</h2>
<ul>
<li><strong>Pengembangan sumber daya manusia:</strong> pelatihan dan pendidikan seperti pembinaan anak jalanan, kemah sastra, pemberantasan buta aksara, penyuluhan pertanian, dan penyuluhan pemberantasan penyakit; serta aksi seperti karya bakti Lebaran, bantuan bagi yatim piatu dan kaum dhuafa, pendidikan, dan kesehatan atau gizi.</li>
<li><strong>Penanggulangan bencana:</strong> tahap pra bencana berupa pelatihan manajemen bencana, pelatihan berbasis masyarakat, sosialisasi, dan pelatihan brigade penolong. Tahap saat bencana berupa kelompok brigade penolong atau SAR, kelompok kesehatan, kelompok bantuan sosial (dapur umum, logistik, pendataan), dan kelompok pekerjaan umum (rehabilitasi sarana dan prasarana). Tahap pasca bencana berupa aksi peduli, bantuan kemanusiaan seperti bumbung kemanusiaan, natura, dan pakaian layak pakai, serta kemah bakti.</li>
<li><strong>Pelestarian lingkungan hidup:</strong> pelatihan budidaya tanaman, sarana air bersih, pengelolaan sampah terpadu (<em>reduce, reuse, recycle, replant</em>), daur ulang, dan pencegahan perubahan iklim; aksi seperti bersih pantai, laut, dan daerah aliran sungai, penghijauan, pelestarian flora dan fauna, dan wisata alam.</li>
</ul>
<h2 id="rencana">Rencana kerja dan mekanisme</h2>
<p>Rencana kerja mencakup pembentukan satgas di kwartir daerah dan cabang, koordinasi dengan unsur terkait, identifikasi potensi Pramuka dan masyarakat, perencanaan program serta komunikasi, informasi, dan edukasi, perencanaan dan pelaksanaan aksi, dan pelaporan, monitoring, dan evaluasi. Unit dibina satgas kwartir cabang, satgas kwartir daerah memberi pelayanan dan informasi, dan satgas nasional dapat membentuk kelompok kerja kebijakan. Dana bersumber dari Gerakan Pramuka, pemerintah, serta sumbangan masyarakat dan mitra yang tidak mengikat. Monitoring dilakukan periodik minimal tiga bulan sekali dan insidental setiap aksi. Evaluasi mencakup proses, hasil, dan dampak. Penghargaan dapat berupa TKK, Tanda Ikut Serta Kegiatan (TISKA), Tanda Ikut Serta Gotong Royong (TIGOR), atau piagam.</p>
<h2 id="gugus-depan">Apa yang dapat dilakukan gugus depan</h2>
<ol>
<li><strong>Petakan potensi.</strong> Catat keterampilan anggota, perlengkapan, dan kontak instansi setempat seperti BPBD, puskesmas, dan pemadam kebakaran.</li>
<li><strong>Latih lebih dulu.</strong> Fokus pada pra bencana: pengenalan risiko di lingkungan, P3K, evakuasi, dan kebakaran. Rujukan di <a href="/bacaan/tanggap-kebakaran-pramuka">tanggap kebakaran untuk Pramuka</a> dan <a href="/bacaan/siaga-menghadapi-kecelakaan">Siaga menghadapi kecelakaan</a>.</li>
<li><strong>Gabung dengan kwartir.</strong> Hubungi satgas Pramuka Peduli di kwartir cabang agar aksi terkoordinasi, bukan berjalan sendiri-sendiri.</li>
<li><strong>Kerjakan aksi yang sesuai usia.</strong> Aksi lapangan berat seperti SAR atau rehabilitasi lebih cocok untuk Penegak, Pandega, dan orang dewasa terlatih. Siaga dan Penggalang dapat terlibat dalam bentuk yang aman, misalnya menyiapkan paket bantuan, menggambar kartu penyemangat, atau kampanye di lingkungan, dengan pendamping penuh.</li>
<li><strong>Catat dan laporkan.</strong> Buat laporan singkat, termasuk foto yang aman, dan kirimkan kepada kwartir.</li>
</ol>
<h2 id="keselamatan">Catatan keselamatan</h2>
<p>Juknis bertujuan membantu masyarakat, tetapi relawan yang tidak siap dapat menjadi korban baru. Rujuk kebijakan manajemen risiko Gerakan Pramuka dan penilaian risiko di <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>. Jangan mengirim anak ke zona bencana tanpa koordinasi dengan petugas dan izin orang tua, hindari pekerjaan berbahaya, perhatikan kesehatan mental peserta yang melihat kondisi korban, dan lindungi anak dan korban dari pengambilan foto tanpa izin. Prinsip perlindungan anggota juga berlaku di lapangan, seperti dibahas di <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>. Terdapat pula juknis terpisah tentang Pramuka Peduli penanggulangan bencana (Keputusan Kwarnas 248/2010) yang perlu dirujuk untuk detail teknis.</p>
<h2 id="memulai">Memulai dari yang kecil</h2>
<p>Gugus depan yang baru mengenal program ini tidak perlu langsung membentuk satgas. Mulailah dengan satu pertemuan pemetaan: apa risiko di lingkungan sekolah atau desa, siapa yang bisa dihubungi, dan keterampilan apa yang dimiliki anggota. Tetapkan satu aksi sederhana per semester, misalnya membuat peta jalur evakuasi, melatih P3K dasar, atau kampanye pemilahan sampah bersama warga. Dokumentasikan hasilnya, dan sampaikan kepada kwartir cabang agar dapat disambungkan ke jaringan Pramuka Peduli yang lebih luas. Ingat prinsip murah dan mudah: kegiatan yang berhasil biasanya memakai barang yang sudah ada dan melibatkan warga sejak awal.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Pramuka Peduli hanya untuk bencana?</h3>
<p>Tidak. Menurut juknis, ada tiga bidang: pengembangan sumber daya manusia, penanggulangan bencana, dan pelestarian lingkungan hidup.</p>
<h3>Apakah setiap gugus depan harus membentuk satgas?</h3>
<p>Juknis menyebut satgas dibentuk di kwartir daerah dan cabang. Gugus depan berperan sebagai bagian dari unit atau pelaksana aksi bersama masyarakat dengan koordinasi kwartir cabang.</p>
<h3>Dari mana dana kegiatan?</h3>
<p>Dari Gerakan Pramuka, pemerintah, dan sumbangan masyarakat atau mitra yang tidak mengikat. Catat dan pertanggungjawabkan secara terbuka.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-230-2007-Jukran-Pramuka-Peduli.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 230 Tahun 2007 tentang Petunjuk Penyelenggaraan Pramuka Peduli</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>, termasuk Keputusan 248 Tahun 2010 tentang Juknis Pramuka Peduli Penanggulangan Bencana.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Langkah gugus depan dan catatan keselamatan adalah saran redaksi, bukan bagian dari keputusan Kwarnas.</em></p>`,
      category: categories[6],
      tags: [{ id: "pramuka-peduli", name: "Pramuka Peduli" }, { id: "penanggulangan-bencana", name: "penanggulangan bencana" }, { id: "bakti-masyarakat", name: "bakti masyarakat" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }, { id: "satgas", name: "satgas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-gudep-ramah-lingkungan",
      slug: "gudep-ramah-lingkungan-lima-komponen-enam-perilaku-dan-indikatornya",
      permalinkSlug: "gudep-ramah-lingkungan",
      title: "Gugus Depan Ramah Lingkungan: Lima Komponen, Enam Perilaku, dan Indikator yang Bisa Diukur",
      kind: "artikel",
      excerpt: "Panduan Program Gugus Depan Ramah Lingkungan (Keputusan Kwarnas 106/2017): lima komponen, enam perilaku peduli, indikator pengukuran, tahapan, dan kaitannya dengan penilaian Gudep Tergiat dan akreditasi.",
      thumbnailUrl: "/images/bacaan/gudep-ramah-lingkungan-enam-perilaku.jpg",
      thumbnailAlt: "Tiga tong pilah sampah, penampung air hujan, panel surya, dan kebun bibit di depan papan Gudep Hijau.",
      content: `<p>Banyak gugus depan melakukan kegiatan lingkungan, tetapi sedikit yang mengukur hasilnya. Kwartir Nasional menyediakan kerangka pengukuran itu dalam Panduan Program Gugus Depan Ramah Lingkungan, yang ditetapkan dengan Keputusan Kwarnas Nomor 106 Tahun 2017 (31 Maret 2017). Panduan ini saya baca dari berkas resmi Kwarnas. Isinya dapat dipakai pembina yang ingin lebih dari sekadar aksi tanam pohon tahunan: ada komponen, perilaku, dan indikator yang bisa dicatat. Artikel ini merangkumnya dan menunjukkan cara memulainya dengan sumber daya sederhana. Untuk rancangan proyek 90 hari yang melengkapi kerangka ini, lihat <a href="/bacaan/proyek-hijau-90-hari-pramuka">proyek hijau 90 hari</a>.</p>
<figure><img src="/images/bacaan/gudep-ramah-lingkungan-enam-perilaku.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga tong pilah sampah, penampung air hujan, panel surya, dan kebun bibit di depan papan Gudep Hijau."><figcaption>Sarana sederhana seperti tong pilah dan penampung air hujan menjadi media belajar.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Gugus depan ramah lingkungan dinilai dari lima komponen (kebijakan, kurikulum, kemitraan, sarana, dan dokumentasi) dan enam perilaku peduli. Indikator diukur minimal setelah satu tahun, dan hasilnya menjadi bagian penilaian Gudep Tergiat dan akreditasi.</p></aside>
<h2 id="dasar">Dasar dan tujuan</h2>
<p>Panduan menyebut UU 12/2010 Pasal 4 yang menyatakan salah satu tujuan Gerakan Pramuka adalah melestarikan lingkungan hidup, dan Prinsip Dasar Kepramukaan tentang kepedulian terhadap bangsa, tanah air, sesama hidup, dan alam seisinya. Dasar lainnya antara lain UU 32/2009 tentang Perlindungan dan Pengelolaan Lingkungan Hidup dan Keputusan Kwarnas 151/1995 tentang TKK Lingkungan Hidup. Tujuannya memberi acuan kerja kwartir dan gugus depan dalam mewujudkan gugus depan ramah lingkungan. Sasaran yang dirumuskan: Gerakan Pramuka menjadi garda terdepan, gugus depan menjadi tempat pendidikan nilai pelestarian lingkungan, dan anggota menjadi Pramuka Patriot Lingkungan di tempat tinggalnya.</p>
<h2 id="komponen">Lima komponen</h2>
<p>Bab II menyebut lima komponen yang membentuk program. (Bagian penutup panduan menyebut empat komponen; di sini kita mengikuti rincian lima komponen pada Bab II.)</p>
<div class="article-table" role="region" aria-labelledby="tabel-komponen-ramling" tabindex="0">
<table>
<caption id="tabel-komponen-ramling">Lima komponen Gugus Depan Ramah Lingkungan dan contoh indikatornya.</caption>
<thead><tr><th scope="col">Komponen</th><th scope="col">Isi</th><th scope="col">Contoh indikator</th></tr></thead>
<tbody>
<tr><th scope="row">Kebijakan</th><td>Kesepakatan dan aturan di tingkat pengurus gugus depan</td><td>Visi dan misi, rencana dan anggaran, peraturan, program peningkatan kapasitas pembina</td></tr>
<tr><th scope="row">Kurikulum</th><td>Mendorong perubahan perilaku, minimal enam perilaku peduli</td><td>SKU dan SKK berisi kegiatan dan aksi ramah lingkungan</td></tr>
<tr><th scope="row">Kemitraan dan partisipatif</th><td>Bekerja sama dengan pihak lain dalam aksi</td><td>Rencana dan laporan, surat kesepakatan kerja sama, daftar peserta dari luar Gerakan Pramuka</td></tr>
<tr><th scope="row">Sarana dan prasarana</th><td>Sarana berbasis lingkungan sebagai media belajar</td><td>Tempat sampah terpisah, komposter, biopori, penampung air hujan, stiker hemat energi, kebun percontohan</td></tr>
<tr><th scope="row">Dokumentasi dan media</th><td>Menyebarluaskan proses dan hasil</td><td>Papan imbauan, majalah dinding, publikasi di media sosial dan media massa</td></tr>
</tbody>
</table>
</div>
<h2 id="perilaku">Enam perilaku peduli</h2>
<div class="article-table" role="region" aria-labelledby="tabel-perilaku-ramling" tabindex="0">
<table>
<caption id="tabel-perilaku-ramling">Enam perilaku peduli lingkungan dan contoh indikator terukur.</caption>
<thead><tr><th scope="col">Perilaku</th><th scope="col">Indikator terukur (contoh dari panduan)</th></tr></thead>
<tbody>
<tr><th scope="row">1. Sampah 3R</th><td>Sampah organik dan anorganik terpilah; jumlah sampah berkurang konsisten; sampah organik menjadi kompos; residu yang dibawa ke pembuangan berkurang</td></tr>
<tr><th scope="row">2. Hemat dan konservasi air</th><td>Penggunaan atau biaya air menurun; air hujan dan air bekas ditampung dan dimanfaatkan secara proporsional</td></tr>
<tr><th scope="row">3. Energi ramah lingkungan</th><td>Kwh listrik atau biayanya menurun; ada peralatan hemat energi; ada upaya energi terbarukan</td></tr>
<tr><th scope="row">4. Mengurangi emisi karbon</th><td>Penurunan emisi dari kendaraan atau peralatan; transportasi hijau, angkutan massal, produk lokal</td></tr>
<tr><th scope="row">5. Hidup sehat</th><td>Berkurangnya penyakit endemik seperti demam berdarah dan sakit perut; cuci tangan, jamban sehat, tidak merokok, memberantas jentik</td></tr>
<tr><th scope="row">6. Konservasi keanekaragaman hayati</th><td>Bertambahnya jenis tumbuhan atau hewan di gugus depan; jumlah bibit yang ditanam dan dilindungi; pemanfaatan pangan lokal</td></tr>
</tbody>
</table>
</div>
<p>Panduan menegaskan bahwa indikator dapat diukur minimal setelah dijalankan selama satu tahun. Itu pengingat bahwa perubahan perilaku tidak instan. Contoh praktik di panduan antara lain membawa botol minum dan tempat makan sendiri, membuat kompos dengan keranjang takakura, menampung air bekas cucian beras untuk menyiram tanaman, membuat lubang resapan biopori, menempel stiker hemat air dan listrik, serta menanam tanaman obat dan buah di lahan sempit. Rujukan praktis lahan kecil ada di <a href="/bacaan/kebun-regu-pramuka-pot-lahan-kecil">kebun regu pot dan lahan kecil</a>.</p>
<h2 id="prinsip">Prinsip pelaksanaan</h2>
<p>Panduan mengacu pada prinsip 7M Pramuka Peduli (mendidik, mudah, manfaat, murah, massal, mitra kerja, media massa) dan menambah prinsip partisipatif dan berkelanjutan. Partisipatif berarti seluruh unsur gugus depan, yakni majelis pembimbing, pembina, dan peserta didik, terlibat sejak perencanaan hingga evaluasi. Berkelanjutan berarti kegiatan terencana dan terus-menerus. Sarana tidak harus mahal: komposter dapat dibuat dari kaleng atau tong bekas, dan pembibitan dapat memakai gelas plastik bekas. Penjelasan 7M ada di <a href="/bacaan/pramuka-peduli-juknis">Pramuka Peduli</a>.</p>
<h2 id="tahapan">Tahapan di gugus depan</h2>
<ol>
<li>Ketua gugus depan bersama pembina satuan menyusun rencana penerapan: anggaran, sarana, program latihan, kerja sama, media, dan koordinasi dengan kwartir.</li>
<li>Rencana mencakup pengelolaan sampah, air, energi, emisi, hidup sehat, dan keanekaragaman hayati, serta kemah ramah lingkungan, misalnya berkemah dengan target <em>zero waste</em>.</li>
<li>Gugus depan menyiapkan sarana yang menjadi media belajar.</li>
<li>Ketua menyampaikan kesiapan kepada Kwartir Ranting atau Cabang, yang mengutus perwakilan untuk membimbing dan memberi tahu bahwa gugus depan telah ikut program.</li>
<li>Gugus depan melaksanakan program dan melaporkan capaian indikator, bekerja sama dengan media, dan melapor rutin kepada kwartir.</li>
<li>Kwartir menilai berkala dan menyampaikan hasilnya. Monitoring dilakukan minimal tiga bulan sekali.</li>
</ol>
<h2 id="penilaian">Penilaian dan penghargaan</h2>
<p>Evaluasi mencakup proses, hasil, dan dampak. Evaluasi dampak dilakukan pihak eksternal seperti kwartir dengan alat evaluasi, misalnya daftar periksa sederhana yang dicontohkan di lampiran. Pencapaian program menjadi bagian instrumen penilaian Gugus Depan Tergiat dan akreditasi, serta dasar pengakuan dari kwartir. Akreditasi gugus depan sendiri dinilai oleh tim asesor yang ditunjuk kwartir dan, menurut <a href="https://pramuka.id/akreditasi-gugus-depan-sebagai-upaya-penjaminan-mutu-pendidikan-kepramukaan">penjelasan Kwarnas di Warta Pramuka</a>, mencakup antara lain data keanggotaan, administrasi, pengelolaan, kompetensi pembina, kegiatan, pencapaian SKU, SKK, dan SPG, serta sarana dan prasarana.</p>
<h2 id="mulai">Memulai dalam tiga langkah</h2>
<ol>
<li><strong>Pilih dua perilaku.</strong> Misalnya sampah dan air. Tulis kondisi awal selama satu minggu.</li>
<li><strong>Tetapkan petugas dan sarana.</strong> Satu regu bertanggung jawab atas tong pilah, satu regu atas penampung air, dan satu regu atas dokumentasi.</li>
<li><strong>Laporkan setiap tiga bulan.</strong> Tempel grafik di papan dan kirim ringkasan kepada majelis pembimbing dan kwartir ranting.</li>
</ol>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah gugus depan harus punya komposter dan panel surya?</h3>
<p>Tidak. Panduan memberi contoh indikator, bukan daftar wajib. Pilih sarana yang sesuai dengan kondisi dan anggaran, dan pastikan ia benar-benar dipakai sebagai media belajar.</p>
<h3>Bagaimana mengukur air dan listrik tanpa meteran terpisah?</h3>
<p>Gunakan tagihan sekolah atau perkiraan wadah ukur untuk bagian yang dipantau. Catat kondisi awal dan bandingkan secara proporsional, sebagaimana diminta panduan.</p>
<h3>Apakah program ini hanya untuk sekolah?</h3>
<p>Tidak. Gugus depan dapat berbasis sekolah, komunitas, atau lembaga. Terapkan sesuai fasilitas yang ada.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-Kwarnas-106-2017-Panduan-Program-Gudep-Ramling.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 106 Tahun 2017 tentang Panduan Program Gugus Depan Ramah Lingkungan</a>, Bab I sampai V dan lampiran evaluasi.</li>
<li><a href="https://pramuka.or.id/files/document/UU-Gerakan-Pramuka.pdf">UU Nomor 12 Tahun 2010 tentang Gerakan Pramuka</a>, Pasal 4.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Langkah memulai adalah saran redaksi. Rujuk panduan dan kwartir setempat untuk alat evaluasi resmi.</em></p>`,
      category: categories[3],
      tags: [{ id: "gudep-ramah-lingkungan", name: "gudep ramah lingkungan" }, { id: "perilaku-peduli", name: "perilaku peduli lingkungan" }, { id: "indikator", name: "indikator" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }, { id: "3r", name: "3R" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-anti-tembakau",
      slug: "gerakan-pramuka-anti-tembakau-kawasan-tanpa-asap-rokok-di-kegiatan-kepramukaan",
      permalinkSlug: "pramuka-anti-tembakau",
      title: "Gerakan Pramuka Anti Tembakau: Kawasan Tanpa Asap Rokok di Kegiatan dan Pangkalan",
      kind: "artikel",
      excerpt: "Isi Surat Keputusan Kwarnas 095 Tahun 2007 tentang Gerakan Pramuka Anti Tembakau: larangan merokok saat kegiatan, penolakan sponsor rokok, perkemahan tanpa asap, kantor dan gugus depan sebagai Kawasan Tanpa Rokok, serta cara menerapkannya.",
      thumbnailUrl: "/images/bacaan/pramuka-bebas-asap-rokok.jpg",
      thumbnailAlt: "Gerbang kayu dengan tanda dilarang merokok besar di depan deretan tenda berwarna-warni.",
      content: `<p>Di sebagian kegiatan Pramuka, asap rokok masih menjadi pemandangan yang dianggap biasa: pembina merokok di tepi lapangan, panitia mengisap rokok di belakang tenda, atau spanduk acara memuat nama perusahaan rokok. Padahal Kwartir Nasional telah menetapkan sikap yang jelas sejak 2007 melalui Surat Keputusan Nomor 095 Tahun 2007 tentang Gerakan Pramuka Anti Tembakau. Artikel ini menguraikan isi surat keputusan itu, yang saya baca dari berkas resmi Kwarnas, dan menunjukkan cara menerapkannya di gugus depan, perkemahan, dan kwartir tanpa menghakimi perokok.</p>
<figure><img src="/images/bacaan/pramuka-bebas-asap-rokok.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Gerbang kayu dengan tanda dilarang merokok besar di depan deretan tenda berwarna-warni."><figcaption>Gerbang perkemahan tanpa asap rokok: aturan yang terlihat sejak pintu masuk.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Surat Keputusan Kwarnas 095/2007 melarang pembina, pamong, instruktur, anggota dewasa, dan peserta didik merokok saat kegiatan kepramukaan, melarang sponsor dan iklan rokok, dan mendorong perkemahan serta kantor kwartir dan gugus depan menjadi kawasan tanpa asap rokok.</p></aside>
<h2 id="isi">Tujuh ketetapan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-sk-tembakau" tabindex="0">
<table>
<caption id="tabel-sk-tembakau">Ketetapan Surat Keputusan Kwarnas 095 Tahun 2007 (31 Mei 2007).</caption>
<thead><tr><th scope="col">Urutan</th><th scope="col">Isi ketetapan</th></tr></thead>
<tbody>
<tr><th scope="row">Pertama</th><td>Pembina, pamong, instruktur, anggota dewasa lainnya, dan peserta didik tidak dibenarkan merokok pada saat kegiatan kepramukaan</td></tr>
<tr><th scope="row">Kedua</th><td>Setiap kegiatan kepramukaan tidak dibenarkan melibatkan sponsorship, reklame, iklan, dan sejenisnya dari perusahaan rokok dan turunannya</td></tr>
<tr><th scope="row">Ketiga</th><td>Setiap kegiatan perkemahan di semua tingkatan diupayakan menjadi Perkemahan Tanpa Asap Rokok</td></tr>
<tr><th scope="row">Keempat</th><td>Menciptakan kantor kwartir di setiap tingkatan dan gugus depan tanpa asap rokok, yang secara bertahap diwujudkan menjadi Kawasan Tanpa Asap Rokok (KTR)</td></tr>
<tr><th scope="row">Kelima</th><td>Setiap anggota wajib membantu mengembangkan wilayah atau KTR</td></tr>
<tr><th scope="row">Keenam</th><td>Gerakan Pramuka bersama komponen bangsa lain secara konsisten menyelamatkan kaum muda dari bahaya adiksi merokok dan turunannya</td></tr>
<tr><th scope="row">Ketujuh</th><td>Keputusan berlaku sejak ditetapkan</td></tr>
</tbody>
</table>
</div>
<h2 id="dasar">Dasar pertimbangan</h2>
<p>Surat keputusan menimbang bahwa untuk melindungi kaum muda, khususnya anggota Gerakan Pramuka, dari bahaya asap rokok yang berpotensi mengganggu kesehatan, perlu ditumbuhkan kesadaran bahaya tembakau dalam setiap kegiatan kepramukaan secara internal maupun eksternal. Ia juga menimbang perlunya ketetapan yang menyentuh setiap anggota dan membatasi perilaku merokok di setiap aktivitas kepramukaan. Dasar yang dicantumkan mencakup AD/ART, UU 23/1992 tentang Kesehatan, PP 19/2003 tentang Pengamanan Rokok bagi Kesehatan, kesepakatan WOSM dan WHO tahun 2007 tentang penanggulangan masalah tembakau bagi kaum muda, dan kesepakatan bersama peserta Rakernas Gerakan Pramuka 2006. Karena beberapa peraturan perundangan itu telah berubah sejak 2007, periksa ketentuan terbaru tentang kawasan tanpa rokok di daerah Anda, tetapi substansi keputusan ini tetap dapat dipakai sebagai sikap organisasi.</p>
<h2 id="sfh">Kaitan dengan Safe From Harm</h2>
<p>Petunjuk perlindungan anggota (Jukran 004/2021) melarang anggota dewasa merokok dan minum minuman keras di lingkungan anggota muda (Pasal 12). Dua aturan ini saling menguatkan: keputusan 2007 menetapkan sikap anti tembakau, sedangkan petunjuk 2021 mengaitkannya dengan perlindungan anggota muda. Penjelasannya ada di <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</p>
<h2 id="gudep">Menerapkan di gugus depan</h2>
<ol>
<li><strong>Umumkan aturan.</strong> Tempel tanda dilarang merokok di pangkalan, sanggar, dan pintu masuk, dan sebutkan dalam surat pemberitahuan kegiatan kepada orang tua.</li>
<li><strong>Beri teladan.</strong> Pembina yang merokok perlu menahan diri selama kegiatan, tidak merokok di hadapan peserta, dan tidak menyediakan area merokok yang terlihat anak. Teladan lebih kuat daripada ceramah.</li>
<li><strong>Tolak sponsor rokok.</strong> Bila ada tawaran dukungan, jelaskan dengan sopan bahwa kegiatan Pramuka tidak menerima sponsor atau iklan rokok, dan cari mitra lain.</li>
<li><strong>Jadikan perkemahan tanpa asap.</strong> Cantumkan di surat edaran dan tata tertib perkemahan, siapkan petugas yang mengingatkan dengan sopan, dan sediakan alternatif seperti jadwal istirahat dan minuman hangat.</li>
<li><strong>Edukasi.</strong> Masukkan materi bahaya tembakau dalam latihan, misalnya diskusi, poster, dan permainan peran menolak ajakan merokok. Rujukan latihan gaya hidup sehat ada di <a href="/bacaan/siap-menghadapi-apa-pun-keterampilan-hidup-pramuka">keterampilan hidup Pramuka</a> dan di perilaku hidup sehat pada <a href="/bacaan/gudep-ramah-lingkungan">gugus depan ramah lingkungan</a>.</li>
<li><strong>Dukung yang ingin berhenti.</strong> Arahkan perokok dewasa ke layanan berhenti merokok di puskesmas, tanpa mempermalukan.</li>
</ol>
<h2 id="kwartir">Menerapkan di kwartir dan kegiatan besar</h2>
<p>Kwartir dapat menetapkan kantor dan ruang rapat sebagai kawasan tanpa asap rokok, memasang tanda, dan mencantumkan aturan dalam surat edaran kegiatan. Panitia perkemahan besar dapat menyediakan satu pos informasi yang menjelaskan aturan, menyusun tata tertib bersama petugas keamanan, dan menolak sponsor produk tembakau. Rancangan <a href="/bacaan/perjusa-perkemahan-jumat-sabtu">Perjusa</a> dan <a href="/bacaan/pesta-siaga-rancangan-sehari">Pesta Siaga</a> dapat memuat aturan ini sejak awal.</p>
<h2 id="alasan">Mengapa penting bagi anak dan remaja</h2>
<p>Surat keputusan menyebut tujuan melindungi kaum muda dari bahaya asap rokok yang berpotensi mengganggu kesehatan dan dari adiksi merokok. Anak melihat dan meniru orang dewasa di sekitarnya, termasuk pembina. Selain itu, perkemahan dan ruang latihan sering berupa area terbatas seperti tenda atau sanggar, tempat asap mudah menumpuk dan terhirup orang lain. Organisasi kesehatan dunia secara umum menyatakan tidak ada tingkat paparan asap rokok orang lain yang dianggap aman, sehingga kebijakan paling sederhana adalah tidak ada asap sama sekali di sekitar anak. Karena itu aturan ini bukan soal moral, melainkan soal kesehatan dan keteladanan.</p>
<h2 id="contoh-aturan">Contoh kalimat tata tertib perkemahan</h2>
<p>Berikut contoh rumusan yang dapat dimasukkan ke tata tertib, sebagai saran redaksi: &ldquo;Seluruh area perkemahan adalah kawasan tanpa asap rokok. Pembina, pamong, instruktur, panitia, tamu, dan peserta tidak merokok selama kegiatan berlangsung. Kegiatan ini tidak menerima sponsor atau iklan produk tembakau. Pelanggaran ditegur dengan sopan oleh petugas tata tertib dan dicatat.&rdquo; Cetak aturan itu pada papan pengumuman di pintu masuk dan bagikan kepada tamu undangan sejak awal agar tidak ada yang merasa dipermalukan di tengah acara.</p>
<h2 id="teguran">Menegur dengan sopan</h2>
<p>Menegur orang dewasa memang canggung. Tunjuk dua atau tiga petugas yang sudah dibekali kalimat sederhana, misalnya: &ldquo;Mohon maaf, Kak, di area ini kami tidak merokok. Ada ruang terbuka di luar gerbang bila diperlukan.&rdquo; Bila yang melanggar adalah tamu penting atau pejabat, serahkan teguran kepada ketua panitia. Jangan menegur sambil mengomentari pribadi, dan jangan mengajak anak ikut menegur orang dewasa. Catat pelanggaran berulang dan bahas dalam evaluasi. Kuncinya konsisten: aturan yang ditegakkan setengah hati justru melemahkan pesan kepada peserta.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah larangan hanya berlaku saat kegiatan?</h3>
<p>Ketetapan pertama berlaku pada saat kegiatan kepramukaan. Ketetapan keempat dan kelima mendorong kantor, gugus depan, dan wilayah menjadi kawasan tanpa asap rokok secara bertahap.</p>
<h3>Bagaimana dengan rokok elektrik?</h3>
<p>Surat keputusan tahun 2007 menyebut tembakau dan turunannya serta bahaya adiksi merokok. Banyak kwartir dan sekolah kini juga membatasi rokok elektrik. Tanyakan ke kwartir atau satuan pendidikan Anda untuk aturan tambahan yang berlaku.</p>
<h3>Apakah boleh menerima bantuan dari perusahaan yang punya lini rokok?</h3>
<p>Ketetapan kedua melarang sponsor dan iklan dari perusahaan rokok dan turunannya. Bila ragu, diskusikan dengan pengurus kwartir dan majelis pembimbing.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-095-2007-Gerakan-Pramuka-Anti-Tembakau.pdf">Surat Keputusan Ketua Kwartir Nasional Gerakan Pramuka Nomor 095 Tahun 2007 tentang Gerakan Pramuka Anti Tembakau</a>.</li>
<li><a href="https://pramuka.or.id/files/document/Jukran-Kwarnas-004-2021-Safe-From-Harm.pdf">Jukran Kwarnas 004 Tahun 2021 (Safe From Harm)</a>, Pasal 12.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Langkah penerapan adalah saran redaksi. Periksa peraturan daerah tentang kawasan tanpa rokok di wilayah Anda.</em></p>`,
      category: categories[1],
      tags: [{ id: "anti-tembakau", name: "anti tembakau" }, { id: "kawasan-tanpa-rokok", name: "kawasan tanpa rokok" }, { id: "hidup-sehat", name: "hidup sehat" }, { id: "jukran-kwarnas", name: "SK Kwarnas" }, { id: "perkemahan", name: "perkemahan" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-dianpinsat",
      slug: "geladian-pimpinan-satuan-penegak-dianpinsat-tujuan-isi-dan-cara-menyelenggarakan",
      permalinkSlug: "dianpinsat-pimpinan-satuan-penegak",
      title: "Geladian Pimpinan Satuan Penegak (Dianpinsat): Tujuan, Isi Latihan, dan Cara Menyelenggarakannya",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Geladian Pimpinan Satuan Penegak (Keputusan Kwarnas 031/KN/78): tujuan, peserta, bentuk, metode, mata latihan, penyelenggara, dan saran penyesuaian untuk gugus depan masa kini.",
      thumbnailUrl: "/images/bacaan/dianpinsat-geladian-pimpinan-satuan-penegak.jpg",
      thumbnailAlt: "Papan tulis Rencana Semester dengan empat panji sangga berwarna dan ransel di padang rumput senja.",
      content: `<p>Setiap tahun, banyak gugus depan di berbagai daerah menyelenggarakan Dianpinsat, singkatan dari Geladian atau Gladian Pimpinan Satuan Penegak, bagi pengurus dewan ambalan dan pemimpin sangga. Pemberitaan dari Yogyakarta menunjukkan format ini masih hidup: sebuah gugus depan di Sleman mengusung tema khusus, dan yang lain memadukan manajemen organisasi dengan praktik lapangan. Artikel ini kembali ke dokumen asalnya, yaitu Petunjuk Penyelenggaraan Geladian Pimpinan Satuan Penegak yang ditetapkan dengan Keputusan Kwarnas Nomor 031/KN/78 pada 8 April 1978. Dokumen itu sudah tua, tetapi logikanya jelas: latih pemimpin lewat praktik. Saya membacanya dari berkas resmi dan menambahkan saran penyesuaian untuk masa kini.</p>
<figure><img src="/images/bacaan/dianpinsat-geladian-pimpinan-satuan-penegak.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan tulis Rencana Semester dengan empat panji sangga berwarna dan ransel di padang rumput senja."><figcaption>Empat panji sangga dan papan rencana: pemimpin belajar merencanakan, memimpin, dan melapor.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Dianpinsat melatih pengurus dewan ambalan, pemimpin sangga, dan wakilnya melalui kegiatan praktik, bukan ceramah. Pembina menerapkan sistem among dan sistem beregu. Peserta berganti peran sebagai pemimpin, dan hasilnya dilaporkan serta dievaluasi.</p></aside>
<h2 id="pengertian">Pengertian dan tujuan</h2>
<p>Menurut dokumen itu, geladian pimpinan satuan penegak adalah alat bagi pembina dan pembantu pembina untuk menerapkan sistem among dan melatih langsung teknik kepramukaan dengan prinsip dasar metodik, khususnya sistem beregu. Ia juga tempat memberi latihan kepada pengurus Dewan Ambalan, Pemimpin Sangga, dan Wakil Pemimpin Sangga untuk mengembangkan kepemimpinan, meningkatkan kecakapan dalam teknik kepramukaan, dan menanamkan kesadaran akan tugas dan kewajiban sebagai pemimpin satuan. Tujuannya meningkatkan pengetahuan dan kemampuan para pemimpin satuan sekaligus mendorong pembina menerapkan sistem among dan sistem beregu sebaik-baiknya. Penjelasan sistem among ada di <a href="/bacaan/sistem-among-pramuka">sistem among Pramuka</a>.</p>
<h2 id="sasaran">Sasaran</h2>
<p>Peserta diharapkan mampu mengelola dan memimpin satuannya, menyelenggarakan administrasi dan keuangan dengan cermat dan tertib, merencanakan, melaksanakan, dan menilai program dan kegiatan, membuat laporan, meningkatkan mutu kecakapan diri dan anggota satuan, membina kerja sama, dan aktif bermusyawarah dalam dewan ambalan atau pertemuan penegak tingkat kecamatan. Semua kemampuan ini mudah dikenali sebagai kompetensi yang dibutuhkan pemimpin muda hari ini.</p>
<h2 id="bentuk">Bentuk dan waktu</h2>
<ul>
<li>Berbentuk latihan atau kegiatan praktik secara praktis, dengan teori sekadarnya.</li>
<li>Dapat tanpa bermalam, yaitu beberapa kali latihan dalam jangka tertentu, atau dengan bermalam di tenda atau asrama.</li>
<li>Dapat dilaksanakan satu kali atau beberapa kali pada hari Minggu atau hari lain di luar jadwal ambalan, pada satu kali atau beberapa kali persami, atau dalam perkemahan atau asrama tiga sampai lima hari berturut-turut saat liburan sekolah.</li>
<li>Diselenggarakan terpisah untuk putra dan putri. Kegiatan bersama dapat dilakukan dengan persetujuan majelis pembimbing, dan bila bermalam tempat putra dan putri harus terpisah cukup jauh dengan pembina masing-masing.</li>
</ul>
<h2 id="penyelenggara">Penyelenggara dan peserta</h2>
<p>Penyelenggaraan menjadi kewajiban pembina penegak atas nama pembina gugus depan untuk tingkat ambalan atau gugus depan, kwartir ranting atas nama kwartir cabang untuk tingkat kecamatan, dan kwartir cabang untuk tingkat cabang, dengan pelaksanaan diserahkan kepada Dewan Kerja Penegak dan Pandega di bawah bimbingan kwartir. Peserta adalah anggota dewan penegak di tingkat ambalan, pemimpin sangga dan wakilnya, serta calon pemimpin sangga yang ditugaskan pembina. Peserta disusun dalam sangga dan peran pemimpin dipilih lalu digilir sehingga semua pernah merasakan menjadi pemimpin atau wakil. Untuk tingkat kecamatan atau cabang, peserta 30 sampai 60 orang dengan ambalan tidak lebih dari lima sangga atau 40 orang. Setelah selesai, peserta menerima surat keterangan sebagai penghargaan.</p>
<h2 id="metode">Metode latihan</h2>
<p>Dokumen menyebut banyak metode: ceramah dengan banyak tanya jawab, musyawarah, seminar dan lokakarya, diskusi, pemecahan masalah, studi kasus, curah gagasan, bermain peran, penampilan dan pameran, berganti pangkalan (<em>base method</em>), darmawisata dan karyawisata, kerja kelompok, alat bantu pandang-dengar, pencatatan dan pelaporan, wawancara, penggalakan (stimulans), dan kejutan. Dengan kata lain, pelatihannya bervariasi dan aktif, jauh dari model satu arah.</p>
<h2 id="mata-latihan">Mata latihan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-mata-latihan" tabindex="0">
<table>
<caption id="tabel-mata-latihan">Bidang mata latihan menurut Pt. 36.</caption>
<thead><tr><th scope="col">Bidang</th><th scope="col">Contoh materi</th></tr></thead>
<tbody>
<tr><th scope="row">Patriotisme dan spiritual</th><td>Kegiatan keagamaan, Pancasila, mengenal lingkungan, masyarakat, dan negara, seni budaya, hukum, pembangunan</td></tr>
<tr><th scope="row">Organisasi dan administrasi</th><td>Sejarah kepramukaan, organisasi kepramukaan dunia, administrasi sangga, ambalan, dan gugus depan, pembukuan keuangan sederhana</td></tr>
<tr><th scope="row">Peranan pemimpin satuan</th><td>Sikap dan disiplin pribadi, dewan kerja ambalan, sistem beregu, merencanakan hingga melapor, melatih SKU dan SKK</td></tr>
<tr><th scope="row">Kegiatan</th><td>Perkemahan, api unggun, gizi dan memasak, upacara dan adat ambalan, mengenal alam dan cuaca, kelestarian alam, hasta karya, olahraga dan ketahanan mental, gladi tangguh dan halang rintang</td></tr>
</tbody>
</table>
</div>
<p>Kegiatan diselenggarakan bertahap, bervariasi, dalam suasana persaudaraan yang akrab dan menyenangkan namun bersungguh-sungguh, serta secara jujur dan disiplin.</p>
<h2 id="panitia">Panitia, penilaian, dan pembiayaan</h2>
<p>Bila perlu dibentuk panitia sederhana yang terdiri atas pembina, orang tua, atau tokoh masyarakat. Tim teknis terdiri atas pembina dan pembantu pembina, dengan ketua tim bergilir sehingga banyak pembina mendapat kesempatan memimpin, dan dapat dibantu pembina lain, Penegak dan Pandega melalui Dewan Kerja Cabang, atau ahli dari luar Gerakan Pramuka. Penilaian dilakukan oleh penyelenggara, peserta, dan pihak lain yang terkait. Penyelenggara menyusun laporan tentang kesulitan dan hambatan, usaha mengatasinya, perkembangan, serta kesimpulan dan saran. Biaya diusahakan dengan swadaya dan gotong royong, bantuan masyarakat atau pemerintah yang tidak mengikat, dan hasil usaha dana, dengan prinsip hemat, dan wajib dipertanggungjawabkan.</p>
<h2 id="masa-kini">Penyesuaian untuk masa kini</h2>
<p>Dokumen 1978 ditulis dalam bahasa dan konteks zamannya, sehingga beberapa hal perlu disesuaikan. Saran redaksi berikut tidak mengubah isi dokumen, tetapi membantu pelaksanaannya: tambahkan sesi perlindungan anggota dan etika kepemimpinan sesuai <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>; masukkan literasi digital dan keamanan internet (<a href="/bacaan/aturan-smart-keamanan-internet-pramuka">aturan SMART</a>); latih penyusunan program dengan contoh nyata seperti <a href="/bacaan/latihan-musyawarah-ambalan-untuk-sku-penegak">latihan musyawarah ambalan</a>; kaitkan dengan pengembangan SKU dan portofolio seperti <a href="/bacaan/cara-membuat-portofolio-sku-penegak">portofolio SKU Penegak</a>; dan terapkan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">penilaian risiko</a> sebelum kegiatan lapangan. Peran Dewan Kerja dalam penyelenggaraan dibahas di <a href="/bacaan/dewan-kerja-pramuka-dkr-dkc-dkd-dkn">Dewan Kerja Pramuka</a>.</p>
<h2 id="contoh">Contoh rancangan dua hari</h2>
<p>Hari pertama: pembukaan dan pembagian sangga, sesi peran pemimpin sangga dan sistem beregu, pos kasus nyata tentang konflik dalam sangga, penyusunan rencana kegiatan satu bulan, dan malam refleksi di tenda. Hari kedua: latihan administrasi dan pembukuan sederhana, bermain peran memimpin rapat, gladi halang rintang yang aman, penyusunan laporan, dan evaluasi oleh peserta dan penyelenggara. Setiap peserta mendapat giliran memimpin satu sesi pendek dan menerima umpan balik tertulis.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Dianpinsat sama dengan Dianpinru?</h3>
<p>Keduanya geladian pimpinan satuan, tetapi untuk golongan berbeda. Dianpinsat untuk Penegak (dewan ambalan dan pemimpin sangga), sedangkan Dianpinru untuk pemimpin regu Penggalang, seperti pada <a href="/bacaan/melatih-pemimpin-regu-penggalang">melatih pemimpin regu Penggalang</a>.</p>
<h3>Apakah dokumen 1978 masih berlaku?</h3>
<p>Dokumen itu masih tercantum dalam daftar peraturan Kwarnas. Karena sudah lama, periksa petunjuk terbaru dan kebijakan kwartir setempat, dan padukan dengan ketentuan Pola dan Mekanisme Pembinaan Penegak dan Pandega yang lebih baru.</p>
<h3>Siapa yang cocok menjadi pelatih?</h3>
<p>Pembina Penegak yang terlatih, pelatih kursus, dan Penegak atau Pandega berpengalaman dari Dewan Kerja, dengan pengawasan pembina. Tim bergilir agar banyak pembina belajar.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-31-KN-1978-Juklak-Dianpinsat.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 031/KN/78 tentang Petunjuk Penyelenggaraan Geladian Pimpinan Satuan Penegak</a>, Pt. 1 sampai 40.</li>
<li>Contoh pemberitaan Dianpinsat di gugus depan: <a href="https://pramukajogja.or.id/gugus-depan-sma-negeri-1-tempel-gelar-dianpinsat-2026-usung-tema-cakrabuana/">PramukaJogja (SMA Negeri 1 Tempel)</a> dan <a href="https://pramukajogja.or.id/padukan-manajemen-organisasi-dan-praktik-lapangan-dianpinsat-man-2-kulon-progo-siapkan-pemimpin-berkarakter/">PramukaJogja (MAN 2 Kulon Progo)</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Contoh rancangan dan penyesuaian masa kini adalah saran redaksi, bukan bagian dari keputusan Kwarnas.</em></p>`,
      category: categories[1],
      tags: [{ id: "dianpinsat", name: "Dianpinsat" }, { id: "dewan-ambalan", name: "dewan ambalan" }, { id: "pemimpin-sangga", name: "pemimpin sangga" }, { id: "kepemimpinan-penegak", name: "kepemimpinan Penegak" }, { id: "sk-kwarnas", name: "SK Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-manajemen-risiko-juknis",
      slug: "kebijakan-manajemen-risiko-gerakan-pramuka-daftar-risiko-dan-cara-memakainya",
      permalinkSlug: "manajemen-risiko-juknis",
      title: "Kebijakan Manajemen Risiko Gerakan Pramuka (SK 227/2007): Daftar Risiko, Matriks, dan Cara Memakainya",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Penyelenggaraan Kebijakan Manajemen Risiko Gerakan Pramuka (Keputusan Kwarnas 227/2007): tanggung jawab, proses penilaian, matriks kecenderungan dan konsekuensi, pilihan tindakan, daftar risiko kwartir, dan cara memakainya di kegiatan.",
      thumbnailUrl: "/images/bacaan/manajemen-risiko-daftar-risiko-kwartir.jpg",
      thumbnailAlt: "Papan Daftar Risiko berisi matriks lima kali lima berwarna hijau, kuning, oranye, dan merah di padang rumput.",
      content: `<p>Hampir setiap pembina pernah mendengar kalimat &ldquo;nilai risikonya dulu&rdquo;, tetapi tidak semua tahu bahwa Gerakan Pramuka punya kebijakan tertulis tentang itu. Kwartir Nasional menetapkan Petunjuk Penyelenggaraan Kebijakan Manajemen Risiko dalam Gerakan Pramuka dengan Keputusan Nomor 227 Tahun 2007 pada 28 November 2007. Dokumen itu, yang saya baca dari berkas resmi Kwarnas (teksnya memakai ejaan &ldquo;resiko&rdquo;), berisi tanggung jawab, proses, tabel penilaian, dan kewajiban kwartir menyimpan daftar risiko. Artikel ini merangkumnya dan menunjukkan cara memakainya pada kegiatan sehari-hari. Untuk contoh penerapan pada kegiatan lapangan, lihat juga <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a> dan <a href="/bacaan/enam-langkah-penerapan-manajemen-risiko-alam-terbuka">enam langkah manajemen risiko alam terbuka</a>.</p>
<figure><img src="/images/bacaan/manajemen-risiko-daftar-risiko-kwartir.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan Daftar Risiko berisi matriks lima kali lima berwarna hijau, kuning, oranye, dan merah di padang rumput."><figcaption>Matriks kecenderungan dan konsekuensi: dasar menentukan risiko mana yang ditangani lebih dulu.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Risiko tidak dihindari secara membabi buta. Identifikasi, ukur lewat kecenderungan dan konsekuensi, pilih tindakan, tinjau kembali, dan catat dalam daftar risiko. Penilaian risiko dan rencana aksi diperlukan sebelum acara atau kegiatan kaum muda yang baru.</p></aside>
<h2 id="latar">Latar belakang dan tujuan</h2>
<p>Menurut bagian menimbang, kepramukaan adalah proses pendidikan di luar sekolah dan keluarga yang dilakukan dalam kegiatan menarik dan menyenangkan di alam terbuka, sehingga menghadapi sejumlah risiko yang menjadi tanggung jawab seluruh anggota. Dokumen ini mengingat rekomendasi lokakarya manajemen risiko dan keselamatan regional Asia-Pasifik 2003 di Singapura. Tujuannya menanggulangi akibat negatif, baik moril maupun materiil, pada kegiatan kecil di gugus depan maupun besar di cabang, daerah, dan nasional. Sasarannya memberi rasa aman bagi pelaksana dan peserta, memberi jaminan kepada peserta, memberi informasi dan dukungan pengaturan keamanan dan keselamatan, serta mengurangi hingga menghapus risiko terhadap nyawa, cedera, material, maupun finansial.</p>
<h2 id="kebijakan">Isi kebijakan</h2>
<p>Gerakan Pramuka berkomitmen mengelola risiko dalam pelaksanaan program dan pelayanan. Kebijakan dirancang agar risiko sisa (<em>residual</em>) berada pada tingkat yang dapat diterima dengan kontrol yang efektif. Semua anggota, pembina, pelatih, pengurus, staf, dan majelis pembimbing wajib &ldquo;sadar akan risiko&rdquo;, dan sesi pelatihan reguler yang memuat latihan manajemen risiko harus dilakukan secara teratur sebagai bagian dari pelatihan kepramukaan. Kebijakan dianalisis ulang sekurang-kurangnya sekali setahun.</p>
<h2 id="tanggung-jawab">Siapa bertanggung jawab atas apa</h2>
<div class="article-table" role="region" aria-labelledby="tabel-tanggung-risiko" tabindex="0">
<table>
<caption id="tabel-tanggung-risiko">Pembagian tanggung jawab menurut Bab III.</caption>
<thead><tr><th scope="col">Pihak</th><th scope="col">Tanggung jawab utama</th></tr></thead>
<tbody>
<tr><th scope="row">Kwartir Nasional</th><td>Mengamati dan mengevaluasi kebijakan, mengkaji ulang, memberi bimbingan, memastikan audit tahunan, dan memastikan minimal satu daftar risiko dikelola di setiap kwartir daerah dan cabang</td></tr>
<tr><th scope="row">Pengurus</th><td>Mengintegrasikan manajemen risiko dalam perencanaan dan pelaksanaan program, menganggarkan dana, menyediakan pelatihan, berkomunikasi, dan memelihara daftar risiko</td></tr>
<tr><th scope="row">Pelatih dan pembina</th><td>Mengomunikasikan kebijakan, memastikan anggota sadar prinsipnya, melaksanakan semua aktivitas sesuai kebijakan, dan menerapkan intervensi dan kontrol di area risiko masing-masing</td></tr>
<tr><th scope="row">Anggota</th><td>Mendukung inisiatif, mengikuti prosedur dari pengelola, dan memberi saran tentang risiko yang perlu perhatian</td></tr>
</tbody>
</table>
</div>
<p>Perhatikan bahwa &ldquo;pengurus&rdquo; dalam dokumen ini luas: semua pengurus Gerakan Pramuka, relawan atau bukan, termasuk andalan, pelatih, pembina, pimpinan kwartir, koordinator kegiatan, dan pimpinan kontingen.</p>
<h2 id="proses">Proses empat langkah</h2>
<p>Proses manajemen risiko terdiri dari penilaian risiko (menetapkan konteks, mengidentifikasi, menganalisis, mengevaluasi) dan proses manajemen (tindakan, pemantauan, kaji ulang, dan komunikasi).</p>
<ol>
<li><strong>Menetapkan konteks.</strong> Siapa pihak terkait, bagaimana lingkungan tempat Pramuka berkegiatan, dan apa tujuan kegiatan.</li>
<li><strong>Mengidentifikasi risiko.</strong> Pertanyaannya: apa yang bisa terjadi, bagaimana, dan mengapa? Gunakan daftar periksa, pengalaman sebelumnya, dan sesi curah pendapat. Risiko yang tidak teridentifikasi tidak akan dianalisis lebih lanjut.</li>
<li><strong>Menganalisis risiko.</strong> Tentukan penyebab, nilai kecenderungan (seberapa sering atau mungkin), dan nilai konsekuensi (seberapa parah).</li>
<li><strong>Mengevaluasi risiko.</strong> Putuskan apakah risiko sisa dapat diterima, memakai tabel prioritas.</li>
</ol>
<h2 id="matriks">Matriks kecenderungan dan konsekuensi</h2>
<p>Kecenderungan dibagi lima: hampir pasti, cenderung, mungkin, tidak cenderung, dan jarang. Konsekuensi dibagi lima: tidak signifikan (tanpa luka, kerusakan sangat kecil), minor (hanya butuh pertolongan pertama), moderat (luka yang membutuhkan perawatan medis), mayor (kecelakaan signifikan atau kerugian besar), dan katastropik (ancaman ekstrem pada keberlangsungan organisasi). Gabungan keduanya menghasilkan peringkat.</p>
<div class="article-table" role="region" aria-labelledby="tabel-matriks-risiko" tabindex="0">
<table>
<caption id="tabel-matriks-risiko">Rating dampak risiko (Tabel 3.3). Baris: kecenderungan; kolom: konsekuensi.</caption>
<thead><tr><th scope="col">Kecenderungan</th><th scope="col">Tidak signifikan</th><th scope="col">Minor</th><th scope="col">Moderat</th><th scope="col">Mayor</th><th scope="col">Katastropik</th></tr></thead>
<tbody>
<tr><th scope="row">Hampir pasti</th><td>Signifikan</td><td>Signifikan</td><td>Tinggi</td><td>Tinggi</td><td>Tinggi</td></tr>
<tr><th scope="row">Cenderung</th><td>Moderat</td><td>Signifikan</td><td>Signifikan</td><td>Tinggi</td><td>Tinggi</td></tr>
<tr><th scope="row">Mungkin</th><td>Rendah</td><td>Moderat</td><td>Signifikan</td><td>Tinggi</td><td>Tinggi</td></tr>
<tr><th scope="row">Tidak cenderung</th><td>Rendah</td><td>Rendah</td><td>Moderat</td><td>Signifikan</td><td>Tinggi</td></tr>
<tr><th scope="row">Jarang</th><td>Rendah</td><td>Rendah</td><td>Moderat</td><td>Signifikan</td><td>Signifikan</td></tr>
</tbody>
</table>
</div>
<p>Prioritas tindakan (Tabel 3.4): risiko tinggi diatasi segera dan dipantau pimpinan tertinggi; risiko signifikan diatasi setelah yang tinggi dan diawasi tingkat pimpinan; risiko moderat diatasi dengan prosedur rutin oleh pengurus tingkat menengah; risiko rendah dapat diterima tetapi dipantau berkala.</p>
<h2 id="tindakan">Lima pilihan tindakan</h2>
<ul>
<li><strong>Menghindari risiko</strong> dengan tidak meneruskan aktivitas. Dokumen memperingatkan bahwa menghindari secara berlebihan bisa merugikan: orang mengabaikan informasi, gagal mengintervensi, menunda keputusan, atau memilih opsi hanya karena tampak lebih rendah risikonya tanpa menimbang manfaat.</li>
<li><strong>Mengurangi kecenderungan</strong> lewat kebijakan dan prosedur, audit dan pengawasan, manajemen proyek, penjaminan mutu, pelatihan terstruktur, dan supervisi.</li>
<li><strong>Mengurangi konsekuensi</strong> lewat perencanaan kemungkinan, pengaturan terstandar, skema pengendalian, dan hubungan masyarakat yang baik dan tepat waktu.</li>
<li><strong>Memindahkan risiko</strong> dengan kontrak atau asuransi.</li>
<li><strong>Mempertahankan risiko</strong> yang tersisa, dengan rencana mengelola konsekuensinya.</li>
</ul>
<p>Setelah tindakan, lakukan penilaian ulang untuk mengetahui risiko sisa. Bila risiko sisa masih terlalu tinggi dan pengurus tidak siap menerimanya, aktivitas atau fungsi itu harus digugurkan, dan keputusan itu dicatat dalam daftar risiko.</p>
<h2 id="daftar">Daftar risiko kwartir</h2>
<p>Setiap kwartir wajib memelihara Daftar Risiko (<em>risk register</em>) yang didukung penilaian risiko dan rencana aksi terdokumentasi. Kategorinya meliputi aktivitas kaum muda, kebijakan dan peraturan, perlindungan anak, manajemen aset dan properti, sumber daya manusia, pelatihan, keuangan dan asuransi, teknologi informasi, perencanaan organisasi dan strategis, penilaian risiko, dan area lain yang sesuai. Kategori perlindungan anak sangat relevan dengan <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</p>
<h2 id="satu-ke-atas">Satu tingkat ke atas, dua tingkat ke bawah</h2>
<p>Lampiran A memberi pedoman praktis: pertimbangkan setiap masalah dari perspektif &ldquo;satu tingkat ke atas&rdquo; dan &ldquo;dua tingkat ke bawah&rdquo;. Ketua kelompok memikirkan dampak pada kelompok dan individu di dalamnya, sekaligus dampak yang mungkin menimpa organisasi di atasnya. Bila sebuah risiko tinggi, atau berdampak signifikan dengan konsekuensi mayor atau katastropik, kwartir harus segera diberi laporan. Setiap anggota boleh merujuk risiko ke tingkat lebih tinggi tanpa menunggu proses formal. Laporan sebaiknya memuat nama dan kontak pelapor, pengelola yang bertanggung jawab, kejadian atau aktivitas berisiko, sebabnya, peringkat (bila diketahui), tindakan yang direncanakan, dan tanggal rencana penyelesaian.</p>
<h2 id="kapan">Kapan penilaian risiko wajib dibuat</h2>
<p>Penilaian risiko dan rencana aksi dipersyaratkan sebelum memulai acara, aktivitas kaum muda, atau fungsi bisnis yang baru; ketika sebuah risiko teridentifikasi dalam aktivitas yang sedang berjalan; dan sesuai kebijakan pengurus untuk aktivitas apa pun yang dipandang berisiko. Bentuknya bisa berupa daftar periksa untuk aktivitas rutin hingga kajian yang lebih kompleks untuk acara besar.</p>
<h2 id="gudep">Contoh pemakaian di gugus depan</h2>
<p>Misalkan sebuah Perjusa dengan api unggun. Risiko yang diidentifikasi: percikan mengenai tenda (kecenderungan mungkin, konsekuensi moderat, peringkat signifikan), anak tersesat di malam hari (mungkin, mayor, tinggi), dan alergi makanan (cenderung, moderat, signifikan). Pembina menyusun tindakan: lokasi api yang aman, petugas dan alat pemadam, sistem pasangan (<em>buddy</em>) dan hitung ulang peserta, serta data alergi. Hasil penilaian ulang dicatat, dan peserta diberi tahu. Rancangannya dapat dibandingkan dengan <a href="/bacaan/perjusa-perkemahan-jumat-sabtu">rancangan Perjusa</a> dan <a href="/bacaan/tanggap-kebakaran-pramuka">tanggap kebakaran</a>. Contoh ini ilustrasi redaksi, bukan bagian dari keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah gugus depan wajib memiliki daftar risiko?</h3>
<p>Kewajiban tertulis dalam dokumen berlaku bagi kwartir (daerah dan cabang). Namun prinsipnya berlaku untuk semua anggota, dan gugus depan dianjurkan memiliki catatan risiko yang dilaporkan ke kwartir ranting.</p>
<h3>Bagaimana jika tidak ada ahli?</h3>
<p>Dokumen menyebut daftar periksa, pengalaman, dan curah pendapat sebagai alat. Libatkan pembina senior, orang tua yang berprofesi relevan, dan petugas setempat seperti puskesmas atau pemadam kebakaran.</p>
<h3>Apakah kegiatan berisiko tinggi harus dibatalkan?</h3>
<p>Tidak otomatis. Evaluasi apakah risiko sisa dapat diterima setelah tindakan. Bila tidak dapat diterima, kegiatan digugurkan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-227-2007-Manajemen-Risiko.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 227 Tahun 2007 tentang Petunjuk Penyelenggaraan Kebijakan Manajemen Resiko dalam Gerakan Pramuka</a>, Bab I sampai VI dan Lampiran A.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Contoh pemakaian adalah ilustrasi redaksi. Rujuk teks keputusan dan kebijakan kwartir untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "manajemen-risiko", name: "manajemen risiko" }, { id: "daftar-risiko", name: "daftar risiko" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }, { id: "keselamatan", name: "keselamatan" }, { id: "kwartir", name: "kwartir" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-humas-juknis",
      slug: "hubungan-masyarakat-gerakan-pramuka-menurut-juknis-229-2007",
      permalinkSlug: "humas-juknis",
      title: "Hubungan Masyarakat Gerakan Pramuka menurut Juknis 229/2007: Tujuan, Khalayak, dan Sebelas Kegiatan",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Penyelenggaraan Humas Gerakan Pramuka (Keputusan Kwarnas 229/2007): pengertian, tujuan, tiga kelompok khalayak, fungsi dan peran, sebelas kegiatan, pengelolaan oleh Andalan Bidang Humas, dan pendanaan.",
      thumbnailUrl: "/images/bacaan/humas-kehumasan-gerakan-pramuka.jpg",
      thumbnailAlt: "Meja dengan kamera, mikrofon, koran, dan buku catatan di bawah umbul-umbul dan papan bertuliskan Humas.",
      content: `<p>Kehumasan sering dianggap pekerjaan membuat berita dan spanduk. Dokumen resmi Kwartir Nasional memberi gambaran yang lebih luas: humas adalah upaya terencana dan terus-menerus untuk membangun saling pengertian antara Gerakan Pramuka dan masyarakat, ke dalam maupun ke luar, dan pelakunya adalah setiap anggota. Dokumen itu adalah Petunjuk Penyelenggaraan Hubungan Masyarakat Gerakan Pramuka, Keputusan Kwarnas Nomor 229 Tahun 2007 (29 November 2007), yang mencabut petunjuk kehumasan 1995. Saya membacanya dari berkas resmi Kwarnas, dan artikel ini merangkum isinya sebagai pelengkap panduan praktis seperti <a href="/bacaan/humas-gugus-depan-siaran-pers">humas gugus depan dan siaran pers</a> dan <a href="/bacaan/kwartir-dan-media-lokal">kwartir dan media lokal</a>.</p>
<figure><img src="/images/bacaan/humas-kehumasan-gerakan-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja dengan kamera, mikrofon, koran, dan buku catatan di bawah umbul-umbul dan papan bertuliskan Humas."><figcaption>Humas bukan hanya publikasi: ia dimulai dari perilaku anggota dan kegiatan yang bermutu.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Tujuan humas adalah membuat masyarakat menerima, peduli, dan mendukung Gerakan Pramuka. Sasarannya mencakup citra baik, hubungan timbal balik, dukungan masyarakat, dan hubungan internal yang harmonis. Kegiatannya jauh lebih luas daripada publikasi.</p></aside>
<h2 id="pengertian">Pengertian dan tujuan</h2>
<p>Humas Gerakan Pramuka didefinisikan sebagai upaya, kegiatan, atau proses yang terencana, sistematis, terarah, terus-menerus, dan cermat untuk menciptakan, membina, dan mengembangkan saling pengertian antara Gerakan Pramuka dan masyarakat. Tujuannya menjadikan masyarakat menerima, peduli, dan mendukung Gerakan Pramuka. Sasaran kegiatannya empat: meningkatkan citra baik, terpeliharanya hubungan baik melalui komunikasi timbal balik, meningkatnya dukungan moral, material, dan finansial, serta terpeliharanya hubungan internal dan kerja sama yang dilandasi rasa saling percaya untuk menegakkan jati diri Pramuka.</p>
<h2 id="khalayak">Tiga kelompok khalayak</h2>
<div class="article-table" role="region" aria-labelledby="tabel-khalayak" tabindex="0">
<table>
<caption id="tabel-khalayak">Sasaran khalayak humas menurut Bab II.</caption>
<thead><tr><th scope="col">Khalayak</th><th scope="col">Cakupan</th></tr></thead>
<tbody>
<tr><th scope="row">Internal</th><td>Anggota Gerakan Pramuka menurut AD/ART</td></tr>
<tr><th scope="row">Eksternal</th><td>Orang tua atau wali peserta didik, masyarakat umum, pemerintah, perusahaan, ormas, lembaga swadaya masyarakat, dan organisasi terkait</td></tr>
<tr><th scope="row">Internasional</th><td>WOSM dan kawasan Asia-Pasifiknya, ASARC, organisasi pramuka nasional negara lain, badan internasional, dan perwakilan negara sahabat di Indonesia</td></tr>
</tbody>
</table>
</div>
<h2 id="fungsi">Fungsi dan peran</h2>
<p>Fungsi humas ada dua. Pertama, menjalin hubungan yang kondusif dan produktif dengan masyarakat lewat komunikasi timbal balik yang terbuka, saling percaya, dan terus-menerus. Kedua, menjadi sumber informasi bagi manajemen dengan mengumpulkan dan menganalisis data tentang sikap dan tanggapan masyarakat secara akurat dan terukur. Perannya adalah alat motivasi untuk membina sikap positif masyarakat, baik ke dalam maupun ke luar. Perhatikan bahwa fungsi kedua mengubah humas dari penyiar menjadi pendengar: kwartir perlu tahu apa yang dipikirkan masyarakat tentang Pramuka.</p>
<h2 id="kegiatan">Sebelas kegiatan humas</h2>
<ol>
<li><strong>Unjuk pribadi anggota:</strong> sikap, disiplin, penampilan, ucapan, kerapian, kebersihan, kejujuran, dan keluhuran sesuai Satya dan Darma.</li>
<li><strong>Kepramukaan yang berkualitas:</strong> pendidikan di alam terbuka yang memikirkan aspek keselamatan, kesehatan, dan lingkungan.</li>
<li><strong>Pengabdian masyarakat</strong> yang nyata dan berkesinambungan.</li>
<li><strong>Penampilan identitas organisasi</strong> secara konsisten.</li>
<li><strong>Forum tatap muka</strong> dengan masyarakat, termasuk orang tua atau wali.</li>
<li><strong>Transparansi:</strong> semua kegiatan dilaksanakan transparan dan bertanggung jawab, termasuk administrasi dan keuangan.</li>
<li><strong>Melibatkan organisasi remaja dan pemuda lain.</strong></li>
<li><strong>Kerja sama internasional</strong> untuk persaudaraan dan perdamaian dunia.</li>
<li><strong>Kerja sama dengan instansi pemerintah, ormas, dan LSM.</strong></li>
<li><strong>Publikasi</strong> lewat media cetak, elektronik, luar ruang, kegiatan seni dan budaya, dan kegiatan diskusi seperti seminar dan lomba karya ilmiah.</li>
<li><strong>Dukungan (sponsorship)</strong> yang melibatkan masyarakat untuk menumbuhkan rasa memiliki.</li>
</ol>
<p>Selain itu ada kegiatan penelitian untuk memperoleh masukan penyusunan strategi menumbuhkan kepedulian dan dukungan masyarakat. Perhatikan urutannya: publikasi baru nomor sepuluh. Dokumen menempatkan perilaku anggota, mutu kegiatan, dan pengabdian di depan, karena itulah bahan baku berita yang baik. Kegiatan lingkungan dan kebencanaan yang menjadi bahan cerita dibahas di <a href="/bacaan/pramuka-peduli-juknis">Pramuka Peduli</a>.</p>
<h2 id="pengelolaan">Pengelolaan dan pelaku</h2>
<p>Pengelolaan humas di kwartir dilaksanakan oleh Andalan Bidang Humas yang berminat dan memahami humas, dibantu staf kwartir dan berkoordinasi dengan bidang lain. Pengelolaan mencakup penelitian, perencanaan, pengorganisasian, pelaksanaan, pengendalian, pelaporan, dan evaluasi. Dokumen merekomendasikan agar pelaku humas memiliki akses langsung kepada pimpinan kwartir, dan menyatakan perlunya pendidikan humas untuk meningkatkan mutu pelaksanaannya. Pelaku humas adalah setiap anggota, sedangkan pelaksana di kwartir adalah andalan yang melibatkan pelatih, pembina, dan anggota dewasa.</p>
<h2 id="dana">Pendanaan</h2>
<p>Dana humas bersumber dari anggaran belanja kwartir, bantuan majelis pembimbing, bantuan dan anggaran pemerintah, serta sumber dana dan usaha lain yang sah. Hal ini mengingatkan bahwa kehumasan perlu dianggarkan, tidak sekadar mengandalkan inisiatif perorangan.</p>
<h2 id="praktik">Menerjemahkan ke praktik</h2>
<ul>
<li><strong>Mulai dari pendengaran.</strong> Lakukan survei kecil kepada orang tua dan mitra: apa yang mereka ketahui dan harapkan dari Pramuka?</li>
<li><strong>Petakan khalayak.</strong> Siapa orang tua, sekolah, pemerintah desa, media, dan mitra yang perlu dihubungi rutin?</li>
<li><strong>Siapkan bahan cerita.</strong> Tiap kegiatan mencatat tiga hal: apa yang terjadi, siapa yang terdampak, dan apa buktinya.</li>
<li><strong>Patuhi etika.</strong> Lindungi data dan foto anak sesuai <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto</a> dan <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</li>
<li><strong>Hargai transparansi.</strong> Laporkan penggunaan dana secara terbuka, sebagaimana diminta dokumen.</li>
<li><strong>Evaluasi.</strong> Ukur jumlah dukungan, mitra baru, dan sikap masyarakat, bukan hanya jumlah tayangan.</li>
</ul>
<h2 id="rencana">Rencana humas tahunan yang sederhana</h2>
<p>Berangkat dari tahapan pengelolaan dalam dokumen (penelitian, perencanaan, pengorganisasian, pelaksanaan, pengendalian, pelaporan, evaluasi), sebuah kwartir atau gugus depan dapat menyusun rencana satu halaman. Kolom pertama berisi khalayak yang disasar, misalnya orang tua, sekolah, pemerintah desa, dan media setempat. Kolom kedua berisi pesan utama yang ingin dipahami masing-masing khalayak. Kolom ketiga berisi kegiatan, misalnya pertemuan orang tua di awal semester, aksi bakti masyarakat, dan laporan tahunan terbuka. Kolom keempat berisi penanggung jawab dan tanggal. Kolom terakhir berisi ukuran keberhasilan. Dengan satu halaman itu, humas tidak lagi bergantung pada ingatan satu orang. Saran ini adalah ilustrasi redaksi untuk menerapkan isi dokumen.</p>
<h2 id="penelitian">Penelitian tiga pertanyaan</h2>
<p>Dokumen menyebut kegiatan penelitian untuk mengetahui sikap dan tanggapan masyarakat. Bentuk paling sederhana adalah kuesioner tiga pertanyaan kepada orang tua setiap semester: apa yang paling bermanfaat dari kegiatan Pramuka bagi anak Anda, apa yang masih mengkhawatirkan, dan informasi apa yang ingin Anda dapatkan lebih sering. Ringkas jawabannya dan bahas dalam rapat pengurus. Dengan cara ini humas benar-benar menjalankan fungsinya sebagai sumber informasi bagi pengambilan keputusan manajemen, bukan sekadar corong.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah gugus depan perlu andalan humas?</h3>
<p>Struktur humas dalam dokumen menyebut andalan di kwartir. Gugus depan dapat menunjuk satu pembina atau pengurus Dewan Ambalan sebagai penanggung jawab informasi, dan berkoordinasi dengan kwartir ranting.</p>
<h3>Bolehkah menerima sponsor?</h3>
<p>Dokumen menyebut dukungan (<em>sponsorship</em>) sebagai salah satu kegiatan humas. Namun ada pengecualian yang tegas dalam aturan lain, misalnya larangan sponsor rokok pada <a href="/bacaan/pramuka-anti-tembakau">Gerakan Pramuka Anti Tembakau</a>.</p>
<h3>Apakah dokumen 2007 masih berlaku?</h3>
<p>Dokumen itu masih tercantum dalam daftar peraturan Kwarnas. Karena sudah lama, periksa kebijakan komunikasi terbaru dari Kwarnas dan kwartir Anda, terutama untuk media sosial.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-229-2007-Jukran-Humas-Gerakan-Pramuka.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 229 Tahun 2007 tentang Petunjuk Penyelenggaraan Hubungan Masyarakat Gerakan Pramuka</a>, Bab I sampai VII.</li>
<li><a href="https://pramukajogja.or.id/meruntuhkan-sekat-menjembatani-makna-urgensi-kolaborasi-insan-kehumasan-di-gerakan-pramuka-dengan-ekosistem-media/">Opini tentang kolaborasi kehumasan dan media (PramukaJogja)</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Langkah praktik adalah saran redaksi, bukan bagian dari keputusan Kwarnas.</em></p>`,
      category: categories[4],
      tags: [{ id: "humas", name: "humas" }, { id: "kehumasan", name: "kehumasan" }, { id: "komunikasi", name: "komunikasi" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }, { id: "kwartir", name: "kwartir" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-gudep-perguruan-tinggi",
      slug: "gugus-depan-di-kampus-perguruan-tinggi-juklak-180a-2011",
      permalinkSlug: "gudep-perguruan-tinggi",
      title: "Gugus Depan di Kampus Perguruan Tinggi: Mabigus, Keanggotaan, dan Program Terpadu (Juklak 180A/2011)",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Pelaksanaan Gugus Depan yang Berpangkalan di Kampus Perguruan Tinggi (Keputusan Kwarnas 180A/2011): dasar hukum, gudep lengkap dan tidak lengkap, susunan Mabigus, keanggotaan, pengesahan, administrasi, dan kegiatan.",
      thumbnailUrl: "/images/bacaan/gudep-kampus-perguruan-tinggi.jpg",
      thumbnailAlt: "Aula berkubah di belakang bangku taman, tenda, bendera, dan papan Gudep Kampus Racana dan Mabigus.",
      content: `<p>Sebuah Racana di kampus tidak berdiri sendiri. Ia adalah bagian dari gugus depan yang berpangkalan di perguruan tinggi, dengan aturan khusus dalam Petunjuk Pelaksanaan yang ditetapkan Keputusan Kwartir Nasional Nomor 180A Tahun 2011 (18 Oktober 2011). Keputusan itu mencabut petunjuk lama tahun 1982 dan 1987. Saya membaca dokumen tersebut dari salinan yang diunggah kwartir cabang karena berkas di situs Kwarnas saat ini tidak tersedia, dan membandingkannya dengan daftar peraturan di <a href="https://pramuka.or.id/peraturan">pramuka.or.id</a>. Artikel ini merangkum isinya bagi pengurus Racana, pembina, dan pimpinan perguruan tinggi, sebagai pelengkap <a href="/bacaan/orientasi-racana-tanpa-perpeloncoan">orientasi Racana tanpa perpeloncoan</a>.</p>
<figure><img src="/images/bacaan/gudep-kampus-perguruan-tinggi.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Aula berkubah di belakang bangku taman, tenda, bendera, dan papan Gudep Kampus Racana dan Mabigus."><figcaption>Gugus depan kampus punya struktur, pembimbing, dan jalur pembinaan yang jelas.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Perguruan tinggi dapat membentuk gugus depan berbasis satuan pendidikan. Dokumen mengatur gudep lengkap atau tidak lengkap, Majelis Pembimbing yang diketuai pimpinan kampus, keanggotaan terbuka, pengesahan oleh kwartir cabang, dan program yang terpadu dengan kegiatan akademik.</p></aside>
<h2 id="dasar">Dasar dan tujuan</h2>
<p>Dokumen menyebut UU 12/2010 Pasal 21 yang mengenal gugus depan berbasis satuan pendidikan dan berbasis komunitas, sehingga perguruan tinggi dapat membentuknya. Tujuannya membentuk dan mengembangkan karakter bangsa dengan meningkatkan peran perguruan tinggi dalam menjalankan Tridarma di bidang pendidikan, penelitian, dan pengabdian masyarakat melalui pendidikan kepramukaan. Maksudnya menghimpun potensi civitas akademika dan komunitas sekitar kampus, serta memberi kesempatan mahasiswa dan kaum muda di sekelilingnya berkegiatan positif, konstruktif, dan edukatif. Dasar lain dokumen ini mencakup Keputusan Bersama Dirjen Pendidikan Tinggi dan Ketua Kwarnas tahun 1981.</p>
<h2 id="organisasi">Organisasi gugus depan kampus</h2>
<ul>
<li>Pada dasarnya mengikuti Juknis Gugus Depan (Keputusan Kwarnas 231/2007).</li>
<li>Dihimpun dan dikoordinasikan oleh kwartir cabang.</li>
<li>Pada tahap awal boleh berupa <strong>gugus depan tidak lengkap</strong>, yaitu hanya memiliki satu atau dua golongan seperti Ambalan Penegak dan atau Racana Pandega. Sebaiknya dikembangkan menjadi <strong>gugus depan lengkap</strong> yang memiliki perindukan Siaga, pasukan Penggalang, Ambalan Penegak, dan Racana Pandega.</li>
<li>Terdiri atas satu gugus depan putra dan satu putri; bila anggota melebihi ketentuan dibentuk satuan baru, misalnya Racana dengan anggota lebih dari 32 orang membentuk Racana baru. Gudep putra dipimpin pembina putra dan gudep putri pembina putri.</li>
</ul>
<h2 id="mabigus">Majelis Pembimbing</h2>
<div class="article-table" role="region" aria-labelledby="tabel-mabigus-kampus" tabindex="0">
<table>
<caption id="tabel-mabigus-kampus">Ketentuan Majelis Pembimbing Gugus Depan (Mabigus) kampus.</caption>
<thead><tr><th scope="col">Hal</th><th scope="col">Ketentuan</th></tr></thead>
<tbody>
<tr><th scope="row">Ketua</th><td>Rektor secara <em>ex-officio</em> pada universitas, ketua pada sekolah tinggi, direktur pada akademi</td></tr>
<tr><th scope="row">Anggota</th><td>Jajaran pimpinan perguruan tinggi, dewan penyantun, tenaga pengajar, pejabat kemahasiswaan, tenaga administrasi kemahasiswaan, dan tokoh masyarakat; ketua gugus depan secara <em>ex-officio</em></td></tr>
<tr><th scope="row">Pelantikan</th><td>Dilakukan ketua kwartir cabang</td></tr>
<tr><th scope="row">Masa bakti</th><td>Sama dengan masa bakti gugus depan, yaitu tiga tahun</td></tr>
<tr><th scope="row">Rapat</th><td>Sekurang-kurangnya satu kali setahun</td></tr>
<tr><th scope="row">Penghubung</th><td>Melalui pimpinan kampus, menghubungkan gugus depan dengan Direktorat Jenderal Pendidikan Tinggi</td></tr>
</tbody>
</table>
</div>
<p>Fungsi majelis pembimbing secara umum dibahas di <a href="/bacaan/majelis-pembimbing-pramuka-mabigus-mabinas">Majelis Pembimbing</a>. Pada kampus, kehadiran pimpinan perguruan tinggi memudahkan pendanaan, izin kegiatan, dan pengakuan akademik, tetapi tetap perlu dijaga agar pembinaan dilakukan oleh pembina yang terlatih.</p>
<h2 id="pembentukan">Pembentukan dan pengesahan</h2>
<p>Gugus depan dapat dibentuk atas prakarsa masyarakat setempat, pimpinan perguruan tinggi, tenaga pengajar, orang tua atau mahasiswa, melalui pertemuan atau musyawarah yang mengundang kwartir ranting dan cabang, pimpinan organisasi mahasiswa, rektor atau ketua atau direktur, tenaga pengajar, tokoh masyarakat, dan orang tua. Musyawarah memilih ketua gugus depan dan anggota Mabigus. Setelah struktur, program, pembina, dan peserta didik terbentuk, dalam tiga atau empat bulan ketua Mabigus melapor kepada kwartir cabang (tembusan kwartir ranting) untuk pengesahan. Pengesahan dilakukan kwartir cabang dalam upacara yang dapat dihadiri pejabat dikti, dikbud, kwartir, tokoh masyarakat, dan orang tua.</p>
<h2 id="anggota">Keanggotaan terbuka</h2>
<p>Anggota gugus depan kampus terbuka bagi mahasiswa, keluarga tenaga pengajar, keluarga tenaga administrasi, serta anak dan pemuda di sekitar kampus. Calon Siaga dan Penggalang melampirkan surat pernyataan orang tua atau wali yang tidak keberatan. Calon Penegak dan Pandega melampirkan surat pernyataan sendiri bahwa mereka sanggup menjadi anggota secara sukarela tanpa paksaan, atas kemauan dan minat sendiri. Syarat ini sangat relevan dengan orientasi: sukarela berarti tidak ada tekanan atau ancaman bagi yang ingin berhenti, selaras dengan <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</p>
<h2 id="pembinaan">Pembinaan dan pengembangan</h2>
<p>Pembinaan dilakukan oleh majelis pembimbing dan pengurus kwartir cabang. Inti keanggotaan di kampus adalah Penegak dan Pandega, dengan pola bina diri, bina satuan, dan bina masyarakat. Hubungan pembina dan peserta didik dikatakan seperti kakak dan adik. Pengembangan mencakup lima ranah (spiritual, emosional, sosial, intelektual, fisik), melibatkan Mabigus, pembina, Penegak dan Pandega, Dewan Kerja Ranting dan Cabang, serta cendekiawan dan tokoh masyarakat. Untuk meningkatkan mutu, pembina mengikuti kursus pembina mahir, Penegak dan Pandega mengikuti kursus instruktur muda, sarana seperti sanggar bakti dilengkapi, program dibuat terpadu dengan kebutuhan masyarakat sekitar, dan anggota ikut kegiatan bakti masyarakat. Peta jalur pembinaan Penegak dan Pandega dibahas di <a href="/bacaan/peta-perjalanan-penegak-pandega">peta perjalanan Penegak dan Pandega</a>.</p>
<h2 id="administrasi">Administrasi dan dana</h2>
<ul>
<li>Penerimaan anggota dicatat di buku induk gugus depan. Pindah gugus depan memerlukan surat keterangan yang dilaporkan ke kwartir cabang dan ketua Mabigus.</li>
<li>Setiap tahun dibuat laporan berkala kepada Mabigus dengan tembusan kwartir daerah, cabang, dan ranting, dan gugus depan mendaftar ulang melalui kwartir ranting ke kwartir cabang.</li>
<li>Dana berasal dari iuran anggota, bantuan pemerintah atau pemerintah daerah melalui perguruan tinggi, bantuan masyarakat yang tidak mengikat, dan usaha lain yang sah.</li>
<li>Administrasi lain mengikuti Juknis Gugus Depan; lihat <a href="/bacaan/administrasi-gugus-depan-buku-dan-dokumen-wajib">administrasi gugus depan</a>.</li>
</ul>
<h2 id="kegiatan">Kegiatan</h2>
<p>Program disusun terpadu dengan kegiatan akademik melalui musyawarah dewan racana, dewan ambalan, dan dewan penggalang, dengan persetujuan pembina dan usulan kepada Mabigus. Untuk anggota dewasa tersedia orientasi bagi dosen, anggota majelis, dan karyawan, serta berbagai kursus seperti pembina mahir, pelatih pembina, pamong dan instruktur Saka, kepemimpinan, dan bela negara, serta kursus penunjang seperti kewirausahaan dan ekonomi mikro. Untuk peserta didik, daftar kegiatannya mencakup Pesta Siaga dan Persari bagi Siaga, Dianpinru dan lomba tingkat bagi Penggalang, serta Dianpinsat, Raimuna, Musppanitra, Perkemahan Wirakarya, LPK, KPDK, dan kegiatan bakti bagi Penegak dan Pandega. Contoh kegiatan keterampilan dan bakti antara lain pelestarian lingkungan, penghijauan, SAR, napak tilas, seni budaya, olahraga, pelatihan tanggap bencana, dan pencegahan narkoba.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Racana dan Unit Kegiatan Mahasiswa Pramuka sama?</h3>
<p>Dokumen ini membahas gugus depan yang berpangkalan di kampus. Banyak kampus menyebut wadah mahasiswa Pramuka sebagai unit kegiatan mahasiswa. Hubungan keduanya mengikuti kebijakan kampus, tetapi pembinaan kepramukaannya tetap mengacu pada petunjuk ini dan kwartir cabang.</p>
<h3>Mengapa ada batas 32 anggota?</h3>
<p>Dokumen ini menyebut contoh bahwa Racana beranggota lebih dari 32 orang dapat membentuk Racana baru. Petunjuk Pola dan Mekanisme Pembinaan Penegak dan Pandega tahun 2013 menyebut racana paling banyak 30 orang, sehingga periksa petunjuk terbaru kwartir Anda.</p>
<h3>Siapa yang mengesahkan gugus depan kampus?</h3>
<p>Kwartir cabang setempat, setelah ketua Mabigus melaporkan struktur, program, pembina, dan peserta didik.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://kwarcabkotasalatiga.or.id/wp-content/uploads/2024/09/2011-Juklak-Gudep-Perguruan-Tinggi.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 180A Tahun 2011 tentang Petunjuk Pelaksanaan Gugus Depan Gerakan Pramuka yang Berpangkalan di Kampus Perguruan Tinggi (salinan Kwarcab Kota Salatiga)</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Rujuk teks keputusan dan kebijakan kwartir cabang Anda untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "gudep-perguruan-tinggi", name: "gudep perguruan tinggi" }, { id: "racana", name: "Racana" }, { id: "mabigus", name: "Mabigus" }, { id: "jukran-kwarnas", name: "Juklak Kwarnas" }, { id: "pramuka-kampus", name: "Pramuka kampus" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-peta-penegak-pandega",
      slug: "peta-perjalanan-penegak-dan-pandega-dari-tamu-ambalan-hingga-garuda",
      permalinkSlug: "peta-perjalanan-penegak-pandega",
      title: "Peta Perjalanan Penegak dan Pandega: dari Tamu Ambalan hingga Garuda (Jukran 176/2013)",
      kind: "artikel",
      excerpt: "Tahapan pembinaan Penegak dan Pandega menurut Keputusan Kwarnas 176/2013: tamu, calon, bantara, laksana, garuda, ambalan dan racana, dewan, dewan kehormatan, kegiatan, dan catatan perbedaan dengan juknis Garuda 2017.",
      thumbnailUrl: "/images/bacaan/peta-perjalanan-penegak-pandega.jpg",
      thumbnailAlt: "Tangga batu lima tingkat dengan papan Tamu, Calon, Bantara, Laksana, dan Garuda menuju lencana Garuda.",
      content: `<p>Banyak anggota Penegak dan Pandega mengenal tingkatannya dari tanda di seragam, tetapi tidak selalu tahu jalur lengkapnya: siapa yang disebut tamu, berapa lama masa calon, apa hak dan kewajibannya, dan bagaimana kepemimpinan di ambalan atau racana disusun. Jawabannya ada dalam Petunjuk Penyelenggaraan Pola dan Mekanisme Pembinaan Pramuka Penegak dan Pramuka Pandega, Keputusan Kwarnas Nomor 176 Tahun 2013 (21 Oktober 2013), yang mencabut petunjuk tahun 1988. Saya membacanya dari berkas resmi Kwarnas. Artikel ini merangkum jalur itu sebagai peta perjalanan, dengan catatan di mana dokumen ini berbeda dari petunjuk lain yang lebih baru.</p>
<figure><img src="/images/bacaan/peta-perjalanan-penegak-pandega.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tangga batu lima tingkat dengan papan Tamu, Calon, Bantara, Laksana, dan Garuda menuju lencana Garuda."><figcaption>Jalur Penegak: tamu, calon, bantara, laksana, lalu Garuda.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Penegak (16 sampai 20 tahun) dan Pandega (21 sampai 25 tahun) dibina dengan Sistem Among melalui tri bina: bina diri, bina satuan, bina masyarakat. Jalurnya bertahap, dengan masa adaptasi, pendampingan kanan dan kiri, kenaikan tingkat lewat SKU, dan syarat Garuda.</p></aside>
<h2 id="prinsip">Prinsip pembinaan</h2>
<p>Dokumen menyebut Penegak dan Pandega sebagai kader utama pelanjut misi dan calon pembina serta pemimpin masa depan. Pembinaan mempersiapkan mereka menjadi pemimpin yang bertanggung jawab melalui tri bina. Untuk Penegak, bina diri meningkatkan pengetahuan dan keterampilan, bina satuan mempersiapkan menjadi instruktur keterampilan bagi Siaga dan Penggalang, dan bina masyarakat mempersiapkan menjadi pemimpin di masyarakat. Untuk Pandega, bina satuan berarti menjadi instruktur bagi Siaga, Penggalang, dan Penegak, dan bina masyarakat berarti menjadi pemimpin, penyuluh, pelopor, dan peneliti. Pembinaan di gugus depan dilakukan pembina sebagai pembimbing, penasihat, motivator, dan pengarah; di Saka oleh pamong; dan di kwartir oleh pimpinan kwartir terhadap Dewan Kerja.</p>
<h2 id="jalur-penegak">Jalur Penegak</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jalur-penegak" tabindex="0">
<table>
<caption id="tabel-jalur-penegak">Mekanisme pembinaan Pramuka Penegak (Lampiran I).</caption>
<thead><tr><th scope="col">Tahap</th><th scope="col">Ketentuan utama</th></tr></thead>
<tbody>
<tr><th scope="row">Tamu ambalan</th><td>Penggalang yang pindah karena usia, atau pemuda 16 sampai 20 tahun yang belum pernah menjadi anggota; mengikuti latihan rutin dan beradaptasi paling lama tiga bulan</td></tr>
<tr><th scope="row">Calon Penegak</th><td>Menyatakan sanggup menaati peraturan dan adat ambalan serta diterima semua anggota; sedikitnya enam bulan; tidak punya hak suara tetapi punya hak bicara; wajib menyelesaikan SKU Bantara; didampingi dua Penegak sebagai pendamping kanan (moral) dan pendamping kiri (keterampilan)</td></tr>
<tr><th scope="row">Penegak Bantara</th><td>Telah memenuhi SKU Bantara; dilantik dengan mengucapkan Tri Satya; berlatih membaktikan diri kepada masyarakat; dapat menjadi anggota Saka tanpa meninggalkan gugus depan</td></tr>
<tr><th scope="row">Penegak Laksana</th><td>Telah memenuhi SKU Laksana; mengucapkan ulang Tri Satya; wajib memimpin kegiatan bakti; membantu latihan Siaga atau Penggalang</td></tr>
<tr><th scope="row">Penegak Garuda</th><td>Telah menyelesaikan syarat Garuda golongan Penegak, menaati adat ambalan, dan menjadi teladan</td></tr>
</tbody>
</table>
</div>
<p>Rincian SKU ada di <a href="/bacaan/cara-menyelesaikan-sku-penegak-bantara">cara menyelesaikan SKU Bantara</a>, <a href="/bacaan/cara-menyelesaikan-sku-penegak-laksana">SKU Laksana</a>, dan <a href="/bacaan/penegak-bantara-pramuka">Penegak Bantara</a>.</p>
<h2 id="jalur-pandega">Jalur Pandega</h2>
<p>Jalur Pandega paralel. Tamu racana (21 sampai 25 tahun) beradaptasi paling lama tiga bulan. Calon pandega minimal enam bulan, dipersiapkan menjadi pembina yang cakap, jujur, dan bertanggung jawab, wajib menyelesaikan SKU Pandega sambil mempraktikkannya dalam satuan Siaga, Penggalang, atau Penegak, dan didampingi dua Pandega sebagai pendamping kanan dan kiri. Pandega adalah calon yang telah menyelesaikan SKU Pandega, dilantik dalam upacara sederhana disertai pengucapan Tri Satya, wajib mengikuti kegiatan di Saka, dan diharapkan memenuhi SKK Pandega. Pandega terus berlatih lewat pendidikan orang dewasa di dalam dan di luar Gerakan Pramuka, membantu kwartir menambah jumlah pembina, dan membaktikan diri kepada masyarakat. Pandega Garuda diperoleh setelah memenuhi syarat Garuda golongan Pandega.</p>
<h2 id="organisasi">Ambalan, racana, dan dewan</h2>
<ul>
<li><strong>Ambalan Penegak:</strong> 12 sampai 32 orang dalam 3 sampai 4 sangga; sangga beranggota 4 sampai 8 orang yang dibentuk Penegak sendiri dengan nama dari perintis, pencoba, pendobrak, penegas, atau pelaksana.</li>
<li><strong>Dewan Ambalan:</strong> Pradana (ketua), Kerani (sekretaris), bendahara, pemangku adat (penjaga kode etik ambalan), dan anggota. Tugasnya merancang dan melaksanakan program, mengevaluasi, melapor kepada pembina, merekrut anggota baru, dan membantu sangga mengintegrasikan anggota baru.</li>
<li><strong>Dewan Kehormatan Penegak:</strong> beranggota yang sudah dilantik, diketuai pemangku adat dan didampingi pembina, memberi rekomendasi kepada ketua gugus depan tentang penghargaan, sanksi atas pelanggaran kode etik ambalan, dan rehabilitasi. Rapatnya formal dengan undangan paling lama seminggu sebelumnya.</li>
<li><strong>Racana Pandega:</strong> paling banyak 30 orang, dibagi dalam reka (kelompok belajar berdasarkan minat), dipimpin ketua yang dipilih musyawarah; organisasinya mengikuti organisasi di masyarakat, dengan Dewan Racana dan Dewan Kehormatan Pandega.</li>
</ul>
<p>Peran sangga dijelaskan di <a href="/bacaan/sangga-pramuka-penegak-pengertian-tugas">sangga Pramuka Penegak</a>. Pelatihan pemimpin satuan ada di <a href="/bacaan/dianpinsat-pimpinan-satuan-penegak">Dianpinsat</a>.</p>
<h2 id="garuda">Syarat Garuda dan catatan perbedaan</h2>
<p>Syarat Penegak Garuda dalam dokumen 2013 antara lain: contoh yang baik di gugus depan, rumah, kampus atau sekolah, tempat kerja, dan masyarakat; memahami UUD 1945, UU Gerakan Pramuka, serta AD/ART; menyelesaikan SKU Laksana; memiliki sekurang-kurangnya 10 TKK (5 wajib dan 5 pilihan gugus depan) dengan minimal 3 tingkat Utama dan 5 Madya; sekurang-kurangnya tiga kali mengikuti pertemuan Penegak; dapat memakai komputer dan berkomunikasi dalam bahasa internasional; tergabung dalam satu Saka; dapat menyelenggarakan proyek produktif; menjadi penabung yang rajin; menampilkan kecakapan di depan umum; melakukan kegiatan pembangunan di lingkungan; dan aktif membantu pembina. Syarat Pandega Garuda serupa, ditambah tiga kali merencanakan dan menyelenggarakan kegiatan seperti Pesta Siaga atau perkemahan Penggalang, dan tiga kali membantu atau memimpin kegiatan pembangunan di masyarakat.</p>
<p><strong>Catatan perbedaan.</strong> Petunjuk Pramuka Garuda yang lebih baru (Keputusan Kwarnas 038/2017) menyebut syarat Penegak Garuda sekurang-kurangnya 9 macam TKK, dengan minimal 2 tingkat Utama dan 3 Madya. Karena angka dalam dua dokumen berbeda, anggaplah petunjuk khusus Garuda yang lebih baru sebagai acuan lebih spesifik, dan tanyakan kepada kwartir cabang sebelum menetapkan target. Pembahasan ada di <a href="/bacaan/penggalang-garuda">Penggalang Garuda</a> yang juga merujuk keputusan yang sama.</p>
<h2 id="kegiatan">Prinsip dan jenis kegiatan</h2>
<p>Prinsip kegiatan: dari, oleh, dan untuk Penegak dengan tanggung jawab pembina; berkarakter, dinamis, menantang, dan bermanfaat; serta membangkitkan minat, semangat, keterampilan, dan jiwa wirausaha. Metodenya antara lain permainan, diskusi, ceramah, demonstrasi, lomba, kerja kelompok, penugasan pribadi, perkemahan, dan seminar. Materinya dikemas dalam 4H dari Baden-Powell: <em>health, happiness, helpfulness, handicraft</em>. Kegiatan di gugus depan meliputi keterampilan, kewirausahaan, pelestarian lingkungan, Pramuka Peduli, napak tilas, pengembaraan, forum penegak, dan giat prestasi. Di kwartir tersedia LPK, kursus instruktur, KPDK, bela negara, Raimuna, Perkemahan Wirakarya, Musppanitra, sidang paripurna, pelatihan tanggap bencana, gladian pemimpin satuan, JOTA-JOTI, dan pelatihan SAR. Latihan rutin mingguan diawali upacara, permainan ringan, penanaman nilai dan keterampilan, dan diakhiri kesimpulan; latihan bulanan atau dua atau tiga bulanan dapat berupa hiking, orienteering, survival, pioneering, dan bakti masyarakat.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Penegak baru langsung punya hak suara?</h3>
<p>Menurut dokumen, calon Penegak memiliki hak bicara tetapi tidak memiliki hak suara dalam musyawarah. Hak suara melekat pada anggota yang sudah dilantik.</p>
<h3>Apa fungsi pendamping kanan dan kiri?</h3>
<p>Pendamping kanan membantu watak dan mental spiritual, sedangkan pendamping kiri membantu keterampilan. Keduanya dari Penegak atau Pandega yang lebih senior.</p>
<h3>Apakah dokumen ini sudah diganti?</h3>
<p>Dokumen tercantum dalam daftar peraturan Kwarnas. Periksa pembaruan, termasuk perubahan sistem kecakapan, kepada kwartir Anda.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-176-2013-Jukran-Polmekbin-TD.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 176 Tahun 2013 tentang Petunjuk Penyelenggaraan Pola dan Mekanisme Pembinaan Pramuka Penegak dan Pramuka Pandega</a>.</li>
<li><a href="https://pramuka.or.id/files/document/SK-038-2017-Jukran-Pramuka-Garuda.pdf">Keputusan Kwarnas 038 Tahun 2017 tentang Petunjuk Penyelenggaraan Pramuka Garuda</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Rujuk teks keputusan dan petunjuk kwartir untuk ketentuan yang mengikat.</em></p>`,
      category: categories[1],
      tags: [{ id: "penegak", name: "Penegak" }, { id: "pandega", name: "Pandega" }, { id: "ambalan", name: "ambalan" }, { id: "racana", name: "Racana" }, { id: "jukran-kwarnas", name: "Jukran Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pelatihan-kewirausahaan",
      slug: "pelatihan-dasar-kewirausahaan-gerakan-pramuka-73-jam-enam-modul",
      permalinkSlug: "pelatihan-kewirausahaan-pramuka",
      title: "Pelatihan Dasar Kewirausahaan Gerakan Pramuka (SK 142/2004): 73 Jam, Enam Modul, dan Etika Usaha",
      kind: "artikel",
      excerpt: "Isi Panduan Pelatihan Dasar Kewirausahaan dalam Gerakan Pramuka (Keputusan Kwarnas 142/2004): tujuan, peserta, kurikulum 73 jam pelajaran, metode, perkemahan, dan saran etika usaha bagi gugus depan masa kini.",
      thumbnailUrl: "/images/bacaan/pelatihan-dasar-kewirausahaan-pramuka.jpg",
      thumbnailAlt: "Dua lapak berisi toples hasta karya dan tanaman pot di bawah umbul-umbul, dengan tumpukan koin emas di depannya.",
      content: `<p>Kewirausahaan hampir selalu muncul di daftar kegiatan Penegak dan Pandega: bazar, kantin sekolah, produk hasta karya, atau usaha dana. Namun jarang ada yang bertanya: apa yang sebenarnya diharapkan Gerakan Pramuka dari pendidikan kewirausahaan? Kwartir Nasional menjawabnya dalam Panduan Pelatihan Dasar Kewirausahaan dalam Gerakan Pramuka, Keputusan Kwarnas Nomor 142 Tahun 2004 (31 Desember 2004). Panduan itu saya baca dari berkas resmi Kwarnas. Isinya berupa kurikulum pelatihan bagi Pandega dan anggota dewasa, bukan resep bisnis, tetapi memberi kerangka yang berguna. Artikel ini merangkumnya dan menambahkan catatan etika usaha untuk gugus depan masa kini.</p>
<figure><img src="/images/bacaan/pelatihan-dasar-kewirausahaan-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Dua lapak berisi toples hasta karya dan tanaman pot di bawah umbul-umbul, dengan tumpukan koin emas di depannya."><figcaption>Kewirausahaan Pramuka: karya, kebun, dan pembukuan yang jujur.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pelatihan dasar kewirausahaan berlangsung enam hari (empat hari kelas dan dua hari berkemah) dengan 73 jam pelajaran untuk Pandega dan anggota dewasa. Tujuannya menumbuhkan jiwa kewirausahaan dan motivasi mengembangkan potensi diri dan masyarakat.</p></aside>
<h2 id="dasar">Dasar dan definisi</h2>
<p>Panduan menimbang bahwa Gerakan Pramuka perlu menyelenggarakan pendidikan kader pembangunan yang berorientasi pada pembinaan sikap kewirausahaan, dan bahwa Instruksi Presiden Nomor 4 Tahun 1995 tentang Gerakan Nasional Memasyarakatkan dan Membudayakan Kewirausahaan perlu ditumbuhkembangkan dalam jajaran Gerakan Pramuka. Kewirausahaan didefinisikan sebagai semangat, sikap, perilaku, dan kemauan seseorang dalam menangani usaha atau kegiatan yang mengarah pada upaya mencari, menciptakan, dan menerapkan cara kerja, teknologi, dan produk baru dengan meningkatkan efisiensi untuk memberikan pelayanan yang lebih baik atau memperoleh manfaat yang lebih besar. Definisi ini menarik karena menekankan pelayanan dan efisiensi, bukan semata laba.</p>
<h2 id="tujuan">Tujuan dan sasaran</h2>
<p>Tujuannya menumbuhkan jiwa kewirausahaan dan motivasi mengembangkan potensi yang ada dalam diri sendiri dan masyarakat. Setelah pelatihan, peserta diharapkan mampu menjelaskan apa, mengapa, dan bagaimana kewirausahaan dalam Gerakan Pramuka, menerapkan jiwa kewirausahaan pada diri dan orang lain, menjadi motivator kewirausahaan, melakukan kegiatan nyata yang berhasil guna dan tepat guna, dan mempersiapkan diri untuk pelatihan lanjutan.</p>
<h2 id="peserta">Peserta dan penyelenggara</h2>
<p>Peserta adalah anggota dewasa muda (Pramuka Pandega) dan anggota dewasa (pembina, pembantu pembina, pelatih pembina, dan pamong Saka), dengan kelas yang terpisah antara dewasa muda dan dewasa. Penyelenggara adalah kwartir dan pelaksananya Lembaga Pendidikan Kader (Lemdika). Tim pelatih dibentuk oleh kepala Lemdika dan terdiri atas pelatih, pembina, dan pelatih tamu atau instruktur dari instansi terkait.</p>
<h2 id="kurikulum">Kurikulum 73 jam pelajaran</h2>
<div class="article-table" role="region" aria-labelledby="tabel-kurikulum-wirausaha" tabindex="0">
<table>
<caption id="tabel-kurikulum-wirausaha">Struktur modul Pelatihan Dasar Kewirausahaan.</caption>
<thead><tr><th scope="col">Modul</th><th scope="col">Isi</th><th scope="col">Jam pelajaran</th></tr></thead>
<tbody>
<tr><th scope="row">I. Pengantar</th><td>Upacara pembukaan, orientasi pelatihan, dinamika kelompok</td><td>5</td></tr>
<tr><th scope="row">II. Penghayatan AD/ART</th><td>AD/ART Gerakan Pramuka</td><td>8</td></tr>
<tr><th scope="row">III. Inpres 4/1995 dan kewirausahaan</th><td>Penghayatan Inpres (8), kewirausahaan (4), kewirausahaan dalam Gerakan Pramuka (6), keberhasilan dalam bisnis (3)</td><td>21</td></tr>
<tr><th scope="row">IV. Manajemen</th><td>Dasar manajemen (4), dasar SDM (4), manajemen bisnis (4), Saka sebagai wadah pembinaan kewirausahaan (6)</td><td>18</td></tr>
<tr><th scope="row">V. Wisata karya</th><td>Peninjauan lapangan ke objek wirausaha</td><td>10</td></tr>
<tr><th scope="row">VI. Pelengkap</th><td>Rencana tindak lanjut (3), forum terbuka (2), malam gembira (3), evaluasi (2), upacara penutupan (1)</td><td>11</td></tr>
<tr><th scope="row">Jumlah</th><td></td><td>73</td></tr>
</tbody>
</table>
</div>
<p>Pelatihan dilaksanakan enam hari: empat hari dalam kelas dan dua hari berkemah, atau dapat paruh waktu sesuai kondisi setempat tanpa mengurangi jam pelajaran. Metodenya diskusi, studi kasus, proyek kelompok, permainan, wisata karya, lokakarya, <em>meta plan</em>, dan kegiatan luar ruang. Prosesnya dimulai dengan pembukaan yang menekankan wawasan kewirausahaan, orientasi, dan dinamika kelompok; dilanjutkan forum pembelajaran interaktif, praktik diskusi, dan peninjauan lapangan; dan ditutup dengan forum terbuka, kesan dan pesan, evaluasi, dan penutupan.</p>
<h2 id="perkemahan">Perkemahan dua hari</h2>
<p>Lampiran II mengatur perkemahan pelatihan: dua hari bagi peserta yang telah mengikuti empat hari kelas, dan menjadi persyaratan memperoleh sertifikat. Tujuannya memberi pengetahuan praktis berkemah sebagai kegiatan alam terbuka dan menerapkan keterampilan manajerial dalam mengelola kwartir dan satuan. Perkemahan dipimpin tim pelatih sebagai pembina perkemahan, dengan perkemahan putri dan putra terpisah. Materi mencakup membangun tim, kerja sama, kegiatan kepramukaan, pengembangan keterampilan manajerial dan kepemimpinan, dan materi yang belum tersampaikan di kelas. Peserta merumuskan tata tertib bersama dalam sidang pleno, mengisi formulir evaluasi, dan pada penutupan membongkar kemah, membersihkan lokasi hingga tidak tampak bekas berkemah, dan mengembalikan perlengkapan.</p>
<h2 id="polmekbin">Kaitan dengan pembinaan Penegak dan Pandega</h2>
<p>Petunjuk pola pembinaan Penegak dan Pandega (2013) menempatkan kewirausahaan sebagai salah satu jenis kegiatan gugus depan dan menyebut pendekatan peningkatan kemampuan manajerial dan <em>entrepreneur</em> untuk Pandega. Keduanya selaras: pelatihan dasar menyiapkan fasilitator dewasa, sedangkan kegiatan di ambalan dan racana memberi ruang praktik. Gambaran jalur itu ada di <a href="/bacaan/peta-perjalanan-penegak-pandega">peta perjalanan Penegak dan Pandega</a>, dan contoh kegiatan siap pakai di <a href="/bacaan/contoh-kegiatan-kewirausahaan-pramuka-penegak-untuk-sku">kegiatan kewirausahaan untuk SKU Penegak</a>.</p>
<h2 id="etika">Etika usaha di gugus depan</h2>
<p>Dokumen 2004 tidak membahas etika usaha secara rinci, sehingga saran berikut adalah catatan redaksi untuk melengkapinya.</p>
<ul>
<li><strong>Libatkan anak secara tepat.</strong> Aturan perlindungan anggota melarang melibatkan anggota muda sebagai pekerja anak (<a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>, Pasal 12). Kegiatan usaha untuk Penggalang dan Penegak harus bersifat belajar, sukarela, dan tidak mengganggu sekolah.</li>
<li><strong>Jujur dalam pembukuan.</strong> Catat modal, penjualan, dan sisa dengan terbuka dan laporkan kepada majelis pembimbing, selaras prinsip pengelolaan keuangan di <a href="/bacaan/keuangan-dan-kekayaan-gerakan-pramuka-ad-art">keuangan Gerakan Pramuka</a>.</li>
<li><strong>Utamakan keamanan produk.</strong> Untuk produk pangan, perhatikan kebersihan dan ketentuan izin yang berlaku, dan tanyakan kepada dinas setempat. Kebiasaan memeriksa kemasan dan label ada di <a href="/bacaan/saka-pom-cek-klik">Cek KLIK</a>.</li>
<li><strong>Beri pelajaran dari rugi.</strong> Kegagalan kecil yang dianalisis bersama lebih mendidik daripada keuntungan yang tidak dipahami asalnya.</li>
<li><strong>Pisahkan dana pribadi dan satuan.</strong> Tentukan peruntukan keuntungan sejak awal dan umumkan.</li>
</ul>
<h2 id="tindak-lanjut">Rencana tindak lanjut tiga bulan</h2>
<p>Modul penutup dokumen mewajibkan penyusunan rencana tindak lanjut sebanyak tiga jam pelajaran. Gugus depan yang mengirim pembinanya dapat meminta mereka menyusun rencana tiga bulan yang sederhana: satu kegiatan usaha kecil dengan tujuan belajar, anggaran modal, pembagian tugas antarregu, jadwal penjualan atau pelayanan, pembukuan mingguan, dan evaluasi akhir. Hasil evaluasi dipresentasikan kepada majelis pembimbing dan dijadikan bahan keputusan: dilanjutkan, diperbaiki, atau dihentikan. Kebiasaan menutup siklus seperti ini lebih penting daripada besarnya keuntungan. Rencana ini adalah ilustrasi redaksi untuk menerapkan isi dokumen.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah pelatihan ini masih diselenggarakan?</h3>
<p>Dokumen tercantum dalam daftar peraturan Kwarnas. Namun sistem pendidikan dan pelatihan telah beberapa kali diperbarui, sehingga tanyakan kepada pusat pendidikan dan pelatihan kwartir tentang jadwal dan format yang berlaku.</p>
<h3>Apakah Penegak boleh mengikuti pelatihan dasar ini?</h3>
<p>Menurut dokumen, pesertanya Pandega dan anggota dewasa. Penegak dapat belajar kewirausahaan lewat kegiatan di ambalan dan Saka yang dibimbing pembina.</p>
<h3>Apa bedanya dengan kegiatan bazar?</h3>
<p>Bazar adalah kegiatan sesekali. Kewirausahaan dalam dokumen mencakup sikap, manajemen, dan perencanaan tindak lanjut yang berkelanjutan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-142-2004-Panduan-Pelatihan-Dasar-Kewirausahaan.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 142 Tahun 2004 tentang Panduan Pelatihan Dasar Kewirausahaan dalam Gerakan Pramuka</a>, Lampiran I dan II.</li>
<li><a href="https://pramuka.or.id/files/document/SK-176-2013-Jukran-Polmekbin-TD.pdf">Keputusan Kwarnas 176 Tahun 2013 tentang Pola dan Mekanisme Pembinaan Penegak dan Pandega</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Catatan etika usaha adalah saran redaksi, bukan bagian dari keputusan Kwarnas.</em></p>`,
      category: categories[1],
      tags: [{ id: "kewirausahaan", name: "kewirausahaan" }, { id: "pelatihan-pembina", name: "pelatihan pembina" }, { id: "pandega", name: "Pandega" }, { id: "jukran-kwarnas", name: "SK Kwarnas" }, { id: "etika-usaha", name: "etika usaha" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-raimuna-juknis",
      slug: "raimuna-perkemahan-penegak-dan-pandega-menurut-juknis-13-1978",
      permalinkSlug: "raimuna-juknis",
      title: "Raimuna: Perkemahan Penegak dan Pandega menurut Juknis 13/1978, dari Tujuan hingga Laporan",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Raimuna (Keputusan Kwarnas 13/KN/1978): asal nama, tujuan, fungsi, jenjang dan jadwal, pelaksana, peserta tamu, pengorganisasian, pembiayaan, laporan, serta catatan untuk gugus depan masa kini.",
      thumbnailUrl: "/images/bacaan/raimuna-pertemuan-penegak-pandega.jpg",
      thumbnailAlt: "Perkemahan senja dengan api unggun, tenda berwarna-warni, dua tiang bendera, dan papan Raimuna Penegak dan Pandega.",
      content: `<p>Raimuna sering disebut seperti Jambore untuk Penegak dan Pandega, tetapi dokumen asalnya memuat lebih banyak daripada itu: siapa yang memimpin, siapa yang hanya mendampingi, siapa boleh diundang, dan bagaimana uang dipertanggungjawabkan. Dokumen itu adalah Petunjuk Penyelenggaraan Raimuna, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 13/KN/1978, ditetapkan di Jakarta pada 11 Februari 1978 oleh Pj. Ketua Kwarnas saat itu, Letjen TNI (Purn) Mashudi. Saya membacanya langsung dari berkas resmi di situs Kwarnas. Naskahnya lama dan memakai istilah zamannya, tetapi ia masih menjadi acuan sejarah bagi banyak kegiatan Penegak dan Pandega, termasuk <a href="/bacaan/dianpinsat-pimpinan-satuan-penegak">Dianpinsat</a> dan <a href="/bacaan/peta-perjalanan-penegak-pandega">jalur pembinaan Penegak dan Pandega</a>.</p>
<figure><img src="/images/bacaan/raimuna-pertemuan-penegak-pandega.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Perkemahan senja dengan api unggun, tenda berwarna-warni, dua tiang bendera, dan papan Raimuna Penegak dan Pandega."><figcaption>Raimuna: perkemahan besar yang direncanakan dan dipimpin Penegak dan Pandega sendiri.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Raimuna adalah pertemuan Pramuka berbentuk perkemahan untuk Penegak dan Pandega putra dan putri dari berbagai satuan. Pelaksananya adalah Penegak dan Pandega dengan Dewan Kerja sebagai inti, sedangkan orang dewasa berperan sebagai pelindung, penasihat, dan pendamping.</p></aside>
<h2 id="asal-nama">Mengapa ada Raimuna</h2>
<p>Bagian menimbang menyebut tiga alasan. Pertama, Penggalang sudah memiliki Jambore sebagai wadah kegiatan bersama, sehingga Penegak dan Pandega perlu wadah tersendiri dengan istilah lain sesuai prinsip dasar metodik pendidikan kepramukaan. Kedua, Penegak dan Pandega perlu diberi kesempatan memimpin, merencanakan, melaksanakan, dan mengevaluasi kegiatan sesuai kebutuhan dan aspirasi pemuda. Ketiga, kata &ldquo;Raimuna&rdquo; yang berasal dari bahasa daerah Irian Jaya dipandang tepat sebagai pengganti kata Jambore bagi Penegak dan Pandega, karena memperkaya bahasa Indonesia dan memiliki kesamaan cita-cita, tujuan, dan sasaran dengan Jambore. Penjelasan itu bersumber dari bagian menimbang dokumen.</p>
<h2 id="tujuan">Pengertian, tujuan, sasaran, dan fungsi</h2>
<p>Raimuna didefinisikan sebagai pertemuan Pramuka berbentuk perkemahan yang diselenggarakan untuk Pramuka Penegak dan Pandega, putra maupun putri, dari berbagai satuan. Tujuannya membina dan mengembangkan persaudaraan dan persatuan di kalangan Penegak dan Pandega, sekaligus memberi kegiatan yang kreatif, rekreatif, dan produktif yang bersifat edukatif. Sasarannya empat: meningkatnya takwa, meningkatnya rasa tanggung jawab dan cinta terhadap bangsa serta diri sendiri, meningkatnya kemantapan mental, fisik, pengetahuan, jiwa kepemimpinan dan kepercayaan diri, serta bertambahnya pengalaman, keterampilan, dan sahabat.</p>
<p>Lima fungsi disebutkan: sarana membina mental, fisik, pengetahuan, dan keterampilan; sarana membina kepemimpinan dan kemampuan mengelola organisasi; sarana kepercayaan untuk menyelenggarakan acara pertemuan besar &ldquo;dari, oleh, dan untuk&rdquo; Penegak dan Pandega di bawah bimbingan pembina dan tanggung jawab kwartir; pertukaran pengalaman dan pendapat; serta pembiasaan hidup bersama, gotong royong, toleransi, dan setia kawan.</p>
<h2 id="jenjang">Jenjang penyelenggara dan jadwalnya</h2>
<div class="article-table" role="region" aria-labelledby="tabel-raimuna" tabindex="0">
<table>
<caption id="tabel-raimuna">Penyelenggara dan frekuensi Raimuna menurut Pt. 5.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Penyelenggara</th><th scope="col">Frekuensi dalam dokumen</th></tr></thead>
<tbody>
<tr><th scope="row">Nasional</th><td>Kwartir Nasional</td><td>Satu kali dalam empat tahun; memuat juga pesta karya dan kegiatan bakti</td></tr>
<tr><th scope="row">Daerah</th><td>Kwartir Daerah</td><td>Satu kali dalam tiga tahun</td></tr>
<tr><th scope="row">Cabang</th><td>Kwartir Cabang</td><td>Satu kali dalam dua tahun</td></tr>
<tr><th scope="row">Kecamatan</th><td>Koordinator Kecamatan</td><td>Satu kali dalam satu tahun</td></tr>
</tbody>
</table>
</div>
<p>Frekuensi ini adalah ketentuan tahun 1978. Jadwal kegiatan hari ini ditetapkan oleh kwartir masing-masing dan berubah mengikuti kebijakan serta anggaran, sehingga jangan menjadikan tabel ini sebagai kalender tetap.</p>
<h2 id="pelaksana">Siapa melaksanakan, siapa mendampingi</h2>
<p>Pelaksana Raimuna adalah Penegak dan Pandega, dengan Dewan Kerja Penegak dan Pandega sebagai inti dan koordinator. Para andalan, anggota majelis pembimbing, pelatih pembina, dan pembina bertindak sebagai pelindung, anggota kehormatan, penasihat, dan pendamping. Pelaksana disusun dalam panitia-panitia yang jumlah dan macamnya didasarkan pada efisiensi, efektivitas, kebutuhan, serta situasi. Panitia bertugas merencanakan, mengendalikan, dan mengevaluasi seluruh pelaksanaan termasuk dana, perlengkapan, alat, dan fasilitas, dan bertanggung jawab kepada kwartir atau koordinator kecamatan yang bersangkutan. Pimpinan perkemahan juga dipegang Penegak dan Pandega dan bertanggung jawab kepada ketua panitia pelaksana. Pembagian peran ini sejalan dengan pola among yang dibahas di <a href="/bacaan/sistem-among-pramuka">sistem among</a>: orang dewasa tut wuri handayani.</p>
<h2 id="kegiatan">Isi kegiatan</h2>
<p>Acara disusun dari delapan sumber nilai: filsafat Pancasila dan agama; jiwa perjuangan 1945; persahabatan dan kekeluargaan; perkembangan ekonomi, sosial, dan teknologi; seni budaya, kesehatan, kesejahteraan, dan kelestarian lingkungan hidup; keamanan dan ketertiban masyarakat; adat istiadat dan tata susila; serta kepemimpinan dan kewiraswastaan. Kegiatan disesuaikan dengan aspirasi pemuda-pemudi pada umumnya, minat dan kemampuan Penegak dan Pandega, dan kebutuhan masyarakat setempat. Dalam Raimuna harus ada kegiatan bakti masyarakat yang lingkupnya tidak lebih luas daripada Perkemahan Wirakarya (lihat <a href="/bacaan/wirakarya-juknis">Perkemahan Wirakarya</a>). Titik berat kegiatan adalah peningkatan kemantapan mental, fisik, pengetahuan, dan keterampilan. Pelaksanaannya menerapkan sistem among dan prinsip dasar metodik kepramukaan, serta diarahkan membina kepemimpinan dan kemampuan manajemen.</p>
<h2 id="peserta">Peserta dan syarat</h2>
<p>Peserta adalah Penegak dan Pandega putra maupun putri dari berbagai satuan yang diundang. Penyelenggara boleh mengundang Penegak dan Pandega dari gugus depan di luar negeri dan dari negara lain (kebijakannya diatur Kwarnas), serta pemuda-pemudi bukan anggota Gerakan Pramuka berusia 16 sampai 25 tahun sebagai peserta tamu. Jumlah peserta ditentukan oleh kebijakan penyelenggara, keadaan dan kemampuan sarana setempat, minat Penegak dan Pandega, dan kemampuan pengirim.</p>
<p>Syarat minimum peserta anggota: memenuhi SKU dan ketentuan panitia; izin orang tua atau wali; izin kepala sekolah atau atasan di tempat bekerja; surat keterangan sehat jasmani; surat keterangan dari gugus depan, koordinator kecamatan, atau kwartir; dan membayar uang peserta. Peserta tamu harus bersedia menaati tata tertib secara tertulis, mewakili sekolah atau perkumpulan yang tujuannya sejalan dengan Gerakan Pramuka, memiliki hobi atau pengalaman berkemah dan kegiatan pencinta alam, memenuhi syarat keterampilan panitia, membawa izin orang tua, izin sekolah atau atasan, keterangan sehat, surat dari pengurus sekolah atau perkumpulan, dan membayar iuran.</p>
<h2 id="organisasi">Pengorganisasian perkemahan</h2>
<p>Peserta dikelompokkan dalam satuan kecil beranggota paling sedikit 5 dan paling banyak 10 orang. Satuan yang lebih besar merupakan gabungan satuan kecil, tidak lebih dari enam. Perkemahan mengikuti prinsip perkemahan Pramuka, dengan tempat putra dan putri terpisah oleh daerah pemisah. Orang dewasa dan tokoh masyarakat yang berpartisipasi bertindak sebagai pendamping atau penasihat sesuai keahlian.</p>
<h2 id="biaya">Biaya, laporan, dan tanda</h2>
<p>Biaya diusahakan secara gotong royong oleh peserta, gugus depan, kwartir, dan majelis pembimbing, ditambah dana yang diusahakan panitia dari luar Gerakan Pramuka. Semua pemasukan dan pengeluaran dimuat dalam laporan pertanggungjawaban keuangan yang terbuka dan disampaikan dalam waktu satu bulan sesudah Raimuna selesai. Panitia juga menyusun laporan tertulis dari tahap pemikiran sampai penyelesaian. Lambang dan bendera Raimuna dibuat dengan memperhatikan ketentuan lambang Gerakan Pramuka. Tanda yang diperoleh peserta boleh dikenakan pada seragam selama Raimuna dan sampai satu bulan sesudahnya; untuk ketentuan yang lebih baru tentang masa pakai tanda kegiatan, lihat <a href="/bacaan/tanda-penghargaan-juknis">tanda penghargaan Gerakan Pramuka</a>.</p>
<h2 id="praktik">Apa yang masih relevan</h2>
<ul>
<li><strong>Kepemimpinan ada pada Penegak dan Pandega.</strong> Jika dewan kerja hanya menjadi penonton, itu menyimpang dari semangat dokumen.</li>
<li><strong>Kegiatan bakti adalah bagian wajib.</strong> Rancang bersama pemerintah desa atau kelurahan agar manfaatnya terasa.</li>
<li><strong>Keuangan terbuka.</strong> Siapkan laporan dalam sebulan dan bagikan ke semua pihak yang berkontribusi.</li>
<li><strong>Penilaian risiko.</strong> Dokumen 1978 belum memuat kebijakan manajemen risiko; padukan dengan <a href="/bacaan/manajemen-risiko-juknis">kebijakan manajemen risiko 2007</a> dan <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</li>
<li><strong>Peserta tamu.</strong> Gunakan syarat tertulis dan izin orang tua untuk peserta di bawah 18 tahun.</li>
</ul>
<p>Bagian praktik ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apa beda Raimuna dan Jambore?</h3>
<p>Menurut dokumen, Raimuna untuk Penegak dan Pandega dan Jambore untuk Penggalang. Dokumen Raimuna secara tegas menyebut nama itu dipilih sebagai pengganti kata Jambore bagi golongan Penegak dan Pandega. Lihat <a href="/bacaan/perkemahan-besar-penggalang-juknis">Jambore dan Perkemahan Besar Penggalang</a>.</p>
<h3>Apakah Raimuna masih memuat kegiatan bakti?</h3>
<p>Ya, dokumen mewajibkan kegiatan bakti di dalamnya, dengan cakupan tidak lebih luas daripada Perkemahan Wirakarya.</p>
<h3>Apakah dokumen 1978 masih berlaku?</h3>
<p>Berkasnya masih tercantum dalam daftar peraturan di situs Kwarnas. Karena usia dan perubahan ketentuan organisasi sesudahnya, tanyakan kepada kwartir Anda apakah ada petunjuk Raimuna yang lebih baru, misalnya pedoman panitia setiap Raimuna Nasional.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-13-KN-1978-Raimuna.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 13/KN/1978 tentang Petunjuk Penyelenggaraan Raimuna</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[2],
      tags: [{ id: "raimuna", name: "Raimuna" }, { id: "penegak", name: "Penegak" }, { id: "pandega", name: "Pandega" }, { id: "perkemahan", name: "perkemahan" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-wirakarya-juknis",
      slug: "perkemahan-wirakarya-75-persen-karya-bakti-menurut-juknis-22-1978",
      permalinkSlug: "wirakarya-juknis",
      title: "Perkemahan Wirakarya: 75 Persen Karya Bakti, 25 Persen Kepramukaan (Juknis 22/1978)",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Perkemahan Wirakarya (Keputusan Kwarnas 22/KN/1978): pengertian, sasaran, perbandingan kegiatan 75 banding 25, keterlibatan masyarakat, peserta, batas satu minggu, pembiayaan, laporan, dan tanda Tigor.",
      thumbnailUrl: "/images/bacaan/perkemahan-wirakarya-karya-bakti.jpg",
      thumbnailAlt: "Bedeng sayur, gerobak, sekop, tumpukan batu bata, dan ember di perkemahan dengan papan Wirakarya 75 persen karya bakti.",
      content: `<p>Dalam daftar kegiatan Penegak dan Pandega, Perkemahan Wirakarya menempati posisi yang tidak biasa: ia perkemahan, tetapi tenda hanyalah sarana. Isinya kerja nyata bersama masyarakat. Dokumen yang mengaturnya adalah Petunjuk Penyelenggaraan Perkemahan Wirakarya, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 022/KN/78 yang ditetapkan di Jakarta pada 16 Maret 1978. Saya membacanya langsung dari berkas resmi Kwarnas, lalu membandingkannya dengan ketentuan yang lebih baru tentang tanda penghargaan. Artikel ini merangkum isinya dan menyarankan cara membuat kegiatan serupa tetap bermakna pada masa kini.</p>
<figure><img src="/images/bacaan/perkemahan-wirakarya-karya-bakti.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Bedeng sayur, gerobak, sekop, tumpukan batu bata, dan ember di perkemahan dengan papan Wirakarya 75 persen karya bakti."><figcaption>Wirakarya: kemah dipakai untuk bekerja bersama warga, bukan sekadar menginap.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Perkemahan Wirakarya (PW) adalah pertemuan Pramuka berbentuk perkemahan bagi Penegak dan Pandega untuk berintegrasi dengan masyarakat dan ikut dalam pembangunan. Kegiatannya 75 persen karya bakti dan 25 persen kepramukaan, dan hasilnya harus dirasakan serta dijaga masyarakat.</p></aside>
<h2 id="alasan">Alasan dan pengertian</h2>
<p>Menurut bagian menimbang, karya bakti Penegak dan Pandega kepada masyarakat, baik perorangan maupun kelompok, adalah pendidikan kepramukaan yang membina rasa tanggung jawab terhadap masyarakat serta realisasi Tri Satya dan Dasa Darma. Untuk mendorong dan meningkatkan kegiatan itu sebagai partisipasi Pramuka dalam pembangunan, perlu wadah berbentuk Perkemahan Wirakarya. Pengertiannya: pertemuan Pramuka berbentuk perkemahan untuk Penegak dan Pandega dari berbagai satuan, untuk berintegrasi dengan masyarakat dan ikut serta dalam kegiatan pembangunan masyarakat sebagaimana tersirat dalam Tri Satya.</p>
<h2 id="sasaran">Tujuan, sasaran, dan fungsi</h2>
<p>Tujuannya membina mental, fisik, pengetahuan, pengalaman, dan keterampilan Penegak dan Pandega melalui kegiatan nyata yang hasilnya berguna bagi masyarakat. Enam sasaran dirinci: tambahan pengetahuan dan keterampilan untuk mengabdi; mental dan fisik yang lebih mantap untuk bergaul dengan masyarakat; rasa tanggung jawab yang lebih meyakinkan; sikap dan cara berpikir yang lebih matang menghadapi tantangan; pengalaman menyelenggarakan proyek sumbangsih yang positif dan produktif; serta kepemimpinan dan jiwa kewiraswastaan yang mampu menggerakkan partisipasi masyarakat. Fungsinya delapan, antara lain sarana darma bakti, sarana Gerakan Pramuka berintegrasi dengan masyarakat, sarana menerapkan keterampilan dari latihan satuan ke perbuatan nyata, pertukaran pendapat, dan pembinaan gotong royong.</p>
<h2 id="penyelenggara">Penyelenggara dan pelaksana</h2>
<div class="article-table" role="region" aria-labelledby="tabel-wirakarya" tabindex="0">
<table>
<caption id="tabel-wirakarya">Penyelenggara PW menurut Pt. 5.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Penyelenggara</th><th scope="col">Frekuensi dalam dokumen</th></tr></thead>
<tbody>
<tr><th scope="row">Nasional</th><td>Kwartir Nasional</td><td>Bila dianggap perlu</td></tr>
<tr><th scope="row">Daerah</th><td>Kwartir Daerah</td><td>Sedikitnya tiga tahun sekali</td></tr>
<tr><th scope="row">Cabang</th><td>Kwartir Cabang</td><td>Sedikitnya dua tahun sekali</td></tr>
<tr><th scope="row">Kecamatan</th><td>Koordinator Kecamatan</td><td>Sedikitnya satu tahun sekali</td></tr>
</tbody>
</table>
</div>
<p>Pelaksana adalah Penegak dan Pandega dengan Dewan Kerja sebagai inti. Berbeda dari Raimuna, badan pelaksana PW harus mengikutsertakan anggota masyarakat di luar Gerakan Pramuka, khususnya tenaga ahli dari bidang yang diperlukan, misalnya pertanian, bangunan, kesehatan, atau lingkungan. Pelaksana disusun dalam panitia dan bertanggung jawab kepada kwartir atau koordinator kecamatan yang bersangkutan.</p>
<h2 id="kegiatan">Rasio 75 banding 25</h2>
<p>Kegiatan PW bersifat kreatif, rekreatif, produktif, dan edukatif, dilaksanakan bagi kepentingan pembangunan masyarakat, dan bersumber pada nilai-nilai yang sama dengan Raimuna. Titik beratnya adalah karya bakti yang memberi ketenteraman, kesejahteraan, dan kebahagiaan masyarakat. Ketentuannya eksplisit: kegiatan PW adalah 75 persen karya bakti dan 25 persen kepramukaan. Selain itu, hasil karya bakti harus dirasakan masyarakat sebagai hasil gotong royong masyarakat dan Gerakan Pramuka, dan menjadi milik yang dijaga dan dipelihara masyarakat. Untuk itu PW dilaksanakan dengan mengikutsertakan masyarakat setempat. Pelaksanaannya menerapkan prinsip dasar metodik kepramukaan dan diarahkan membina kepemimpinan, kewiraswastaan, dan kemampuan manajemen.</p>
<h2 id="peserta">Peserta dan persyaratan</h2>
<p>Peserta PW nasional adalah Penegak dan Pandega dari daerah dan yang diundang; PW daerah, cabang, dan kecamatan mengikuti wilayahnya masing-masing ditambah undangan. Penyelenggara harus mengundang pemuda-pemudi bukan anggota Gerakan Pramuka berusia 16 sampai 25 tahun untuk ikut menjadi peserta dan mengikuti kegiatan bakti. Untuk PW daerah dan cabang dapat diundang Penegak dan Pandega dari gugus depan di luar negeri dan dari negara lain, dengan kebijakan yang diatur Kwarnas.</p>
<p>Syarat anggota: memenuhi syarat kecakapan atau keterampilan yang ditetapkan panitia, izin orang tua atau wali, izin kepala sekolah atau atasan, surat keterangan sehat jasmani, surat keterangan dari gugus depan, koordinator kecamatan, atau kwartir, dan membayar iuran. Peserta bukan anggota menyatakan kesediaan menaati tata tertib, memiliki hobi atau pengalaman berkemah, pencinta alam, dan bakti masyarakat, serta membawa izin, surat sehat, dan membayar iuran.</p>
<h2 id="pengorganisasian">Pengorganisasian dan batas waktu</h2>
<p>Peserta dikelompokkan dalam satuan kecil beranggota 5 sampai 10 orang; satuan besar terdiri atas paling banyak enam satuan kecil; satuan putra dan putri terpisah. Pimpinan PW dipegang Penegak dan Pandega. Perkemahan putra dan putri dipisahkan oleh daerah pemisah. Para andalan, anggota majelis pembimbing, pelatih pembina, pembina, tokoh masyarakat, dan tenaga ahli bertindak sebagai pendamping dan penasihat. Satu batasan penting terdapat di bagian lain-lain: setiap peserta tidak boleh mengikuti perkemahan lebih dari satu minggu. Penyelenggara juga menentukan nama, tema, dan moto sebagai pengarah kegiatan.</p>
<h2 id="biaya">Biaya, laporan, dan tanda</h2>
<p>Biaya memakai prinsip swadaya dan swasembada dengan semangat gotong royong, dipikul peserta (termasuk orang tua atau wali), gugus depan, kwartir, majelis pembimbing, serta sumber dari pemerintah dan masyarakat yang diusahakan panitia. Penggunaan dilakukan dengan hemat, mengingat daya guna dan tepat guna. Laporan pertanggungjawaban keuangan disampaikan terbuka kepada semua pihak dalam waktu satu bulan sesudah PW, dan sebelum disahkan diteliti oleh komisi verifikasi yang beranggotakan ahli keuangan atau akuntan. Laporan tertulis memuat 13 butir mulai dari pemikiran sampai saran perbaikan, dan dikirim ke kwartir, pihak pemberi bantuan, serta Kwarnas, kwarda, dan kwarcab. Tanda Bakti yang diterima peserta dikenakan pada seragam Pramuka. Ketentuan terbaru (Keputusan Kwarnas 175/2012) menyebut Tanda Ikut Serta Bakti Gotong Royong (Tigor) bagi yang aktif dalam PW dan membatasi pemakaian Tigor maksimal enam bulan sejak diserahkan. Rinciannya di <a href="/bacaan/tanda-penghargaan-juknis">tanda penghargaan Gerakan Pramuka</a>.</p>
<h2 id="praktik">Menyiapkan Wirakarya masa kini</h2>
<ul>
<li><strong>Mulai dari kebutuhan warga.</strong> Lakukan survei dengan perangkat desa atau kelurahan untuk menentukan proyek: saluran air, jembatan kecil, taman baca, bedeng sayur, atau pengelolaan sampah. Contoh proyek lingkungan ada di <a href="/bacaan/proyek-hijau-90-hari-pramuka">proyek hijau 90 hari</a>.</li>
<li><strong>Hitung rasio.</strong> Buat jadwal yang jujur: berapa jam kerja nyata dan berapa jam kegiatan kepramukaan, agar mendekati 75 banding 25.</li>
<li><strong>Libatkan warga dan ahli.</strong> Sesuai dokumen, ajak tenaga ahli masuk panitia, dan beri tahu warga bahwa hasilnya akan menjadi milik mereka.</li>
<li><strong>Rencanakan perawatan.</strong> Tentukan siapa yang memelihara hasil karya setelah perkemahan selesai.</li>
<li><strong>Keselamatan kerja.</strong> Dokumen 1978 tidak memuat prosedur keselamatan kerja; siapkan alat pelindung, pengawasan alat, dan penilaian risiko dengan <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>.</li>
</ul>
<p>Bagian ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apa beda Wirakarya dan Raimuna?</h3>
<p>Raimuna mengutamakan persaudaraan, kepemimpinan, dan pertukaran pengalaman dengan satu kegiatan bakti. Wirakarya menempatkan karya bakti sebagai inti (75 persen). Lihat <a href="/bacaan/raimuna-juknis">Raimuna</a>.</p>
<h3>Bolehkah perkemahan berlangsung lebih dari seminggu?</h3>
<p>Dokumen menyatakan tiap peserta tidak boleh mengikuti perkemahan lebih dari satu minggu.</p>
<h3>Apakah peserta non-Pramuka boleh ikut?</h3>
<p>Boleh, bahkan penyelenggara diminta mengundang pemuda usia 16 sampai 25 tahun, dengan syarat tertulis seperti izin orang tua dan kesediaan menaati tata tertib.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-22-KN-1978-PP-Perkemahan-Wirakarya.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 022/KN/78 tentang Petunjuk Penyelenggaraan Perkemahan Wirakarya</a>.</li>
<li><a href="https://pramuka.or.id/files/document/SK-175-2012-Jukran-Tanda-Penghargaan.pdf">Keputusan Kwarnas 175 Tahun 2012 tentang Petunjuk Penyelenggaraan Tanda Penghargaan Gerakan Pramuka</a> (untuk Tigor).</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[2],
      tags: [{ id: "wirakarya", name: "Wirakarya" }, { id: "karya-bakti", name: "karya bakti" }, { id: "penegak", name: "Penegak" }, { id: "pandega", name: "Pandega" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pertemuan-pramuka-juknis",
      slug: "pertemuan-pramuka-jenis-dan-aturan-penyelenggaraan-menurut-juknis-193-1998",
      permalinkSlug: "pertemuan-pramuka-juknis",
      title: "Pertemuan Pramuka: Jenis per Golongan dan Aturan Penyelenggaraan (Juknis 193/1998)",
      kind: "artikel",
      excerpt: "Ikhtisar Penyesuaian Petunjuk Penyelenggaraan Pertemuan Pramuka (Keputusan Kwarnas 193/1998): jenis pertemuan tiap golongan, pola kegiatan, perencanaan, tanggung jawab, laporan, dukungan administrasi, dan pertemuan dengan Pramuka negara lain.",
      thumbnailUrl: "/images/bacaan/pertemuan-pramuka-empat-golongan.jpg",
      thumbnailAlt: "Empat panji hijau, merah, kuning, dan coklat di padang rumput dengan papan Pertemuan empat golongan Pramuka.",
      content: `<p>Pesta Siaga, Jambore, Raimuna, Perkemahan Wirakarya, Lomba Tingkat: semuanya dikenal sebagai &ldquo;pertemuan Pramuka&rdquo;, dan ada dokumen payung yang mengatur semuanya. Dokumen itu adalah Penyesuaian Petunjuk Penyelenggaraan Pertemuan Pramuka, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 193 Tahun 1998, ditetapkan di Jakarta pada 21 Oktober 1998. Ia menyesuaikan petunjuk awal tahun 1976 (Keputusan 130/KN/76) dengan Rencana Strategik 1994 sampai 1999, dan menginstruksikan jajaran Gerakan Pramuka melaksanakan pertemuan Pramuka dalam upaya mencapai Pramuka Garuda. Saya membaca teks resminya dari situs Kwarnas. Artikel ini merangkum jenis dan aturan umum yang menjadi dasar kegiatan lain.</p>
<figure><img src="/images/bacaan/pertemuan-pramuka-empat-golongan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Empat panji hijau, merah, kuning, dan coklat di padang rumput dengan papan Pertemuan empat golongan Pramuka."><figcaption>Setiap golongan punya jenis pertemuannya sendiri, dengan sifat yang sesuai usianya.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pertemuan Pramuka adalah pertemuan sejumlah Pramuka dari beberapa satuan yang segolongan, berisi latihan bersama. Jenisnya berbeda untuk Siaga, Penggalang, Penegak, dan Pandega. Aturan umumnya mencakup perencanaan, panitia, pengawasan, penilaian, laporan, dan dukungan administrasi.</p></aside>
<h2 id="pengertian">Pengertian, sasaran, dan fungsi</h2>
<p>Pertemuan Pramuka adalah pertemuan antara sejumlah Pramuka dari beberapa satuan yang segolongan dan berisi acara latihan bersama; ia juga kegiatan anak didik yang dipilih sesuai keadaan, kepentingan, perkembangan, dan kemampuan mereka serta masyarakat setempat. Sasarannya agar pengalaman, pengetahuan, kecakapan, dan keterampilan meningkat; rasa kekeluargaan tumbuh di antara sesama Pramuka dan warga; dan keyakinan akan pentingnya ketertiban masyarakat dan perdamaian dunia bertambah. Fungsinya: mendorong latihan biasa di satuan, membuka hubungan integrasi dengan masyarakat, bertukar pengalaman, dan menilai kegiatan serta kecakapan yang dicapai.</p>
<h2 id="golongan">Jenis pertemuan tiap golongan</h2>
<p>Pertemuan diselenggarakan menurut golongan (Siaga, Penggalang, Penegak, Pandega) dan menurut jenis kelamin secara terpisah, dengan pengecualian pertemuan bersama putra-putri di bawah pengawasan pembina masing-masing. Bila berbentuk perkemahan, tempat putra dan putri harus terpisah dan berjauhan.</p>
<div class="article-table" role="region" aria-labelledby="tabel-pertemuan" tabindex="0">
<table>
<caption id="tabel-pertemuan">Macam pertemuan menurut golongan (Pasal 10 sampai 16).</caption>
<thead><tr><th scope="col">Golongan</th><th scope="col">Nama dan sifat</th><th scope="col">Contoh bentuk</th></tr></thead>
<tbody>
<tr><th scope="row">Siaga</th><td>Pesta Siaga: rekreatif, riang gembira, banyak gerak</td><td>Rekreasi, permainan bersama, pameran, pasar siaga, darmawisata, pesta seni budaya, perkemahan siang hari, pawai hias</td></tr>
<tr><th scope="row">Penggalang</th><td>Pesta Penggalang: rekreatif, kreatif, boleh berisi perlombaan sehat, bakti, dan pendidikan keagamaan</td><td>Latihan bersama, perkemahan, demonstrasi, pameran, karyawisata, api unggun, penjelajahan, kegiatan keagamaan, lomba tingkat, Jambore, Perkemahan Bakti</td></tr>
<tr><th scope="row">Penegak dan Pandega</th><td>Umumnya bersama; Pandega kadang sendiri untuk kegiatan khusus seperti penelitian atau kuliah kerja nyata</td><td>Perppanitera, seminar dan lokakarya, Pesta Karya (Takanas, Takada, Takacab, Takatan), Perkemahan Wirakarya, Musppanitera</td></tr>
</tbody>
</table>
</div>
<p>Contoh rancangan Pesta Siaga ada di <a href="/bacaan/pesta-siaga-rancangan-sehari">Pesta Siaga: rancangan sehari</a>, dan Jambore dibahas di <a href="/bacaan/perkemahan-besar-penggalang-juknis">Perkemahan Besar Penggalang</a>. Untuk Penegak dan Pandega, lihat <a href="/bacaan/raimuna-juknis">Raimuna</a> dan <a href="/bacaan/wirakarya-juknis">Perkemahan Wirakarya</a>. Dokumen menetapkan bahwa penyelenggaraan Perppanitera, pesta karya, dan PW tingkat nasional dijadikan satu acara kegiatan.</p>
<h2 id="pola">Pola kegiatan dan sistem among</h2>
<p>Kegiatan disusun sesuai bentuk pertemuan, keadaan dan kebutuhan anak serta masyarakat, perkembangan rohani dan jasmani, dan tema. Penyajiannya beraneka ragam, menarik, tidak menjemukan, menambah pengalaman, menumbuhkan rasa ikut serta, mempertebal percaya diri, memupuk persaudaraan dan kebangsaan, serta mempertebal kepercayaan kepada Tuhan. Sumber nilainya meliputi keagamaan, adat dan tata susila, Pancasila, sejarah perjuangan bangsa, seni budaya, kesehatan dan olahraga, kesejahteraan keluarga, perdamaian dunia, kewiraan, dan kewarganegaraan.</p>
<p>Pelaksanaannya banyak praktik dengan moto belajar sambil melakukan, belajar sambil mengajar, berbuat untuk belajar, belajar untuk mencari nafkah, mencari nafkah untuk hidup, dan hidup untuk berbakti. Sistem among mengharuskan pembina bersikap ing ngarsa sung tulada, ing madya bangun karsa, dan tut wuri handayani. Penekanannya berbeda per golongan: Siaga pada keteladanan di depan, Penggalang pada membangun kemauan di tengah, dan Penegak dan Pandega pada memberi kekuatan di belakang. Rujukan lengkap ada di <a href="/bacaan/sistem-among-pramuka">sistem among</a>.</p>
<h2 id="tanggung-jawab">Perencanaan dan tanggung jawab</h2>
<p>Rencana mencakup jenis pertemuan, tujuan, tempat dan waktu, susunan panitia, penerapan kerja, perincian acara, ketentuan peserta, perlengkapan dan perbekalan, rencana biaya, penelitian, pengawasan, dan penilaian. Panitia penyelenggara terdiri dari anggota dan bukan anggota Gerakan Pramuka. Tanggung jawab penyelenggaraan: pimpinan gugus depan untuk tingkat gugus depan; koordinator kecamatan atas nama kwarcab untuk tingkat kecamatan; kwarcab untuk cabang; kwarda untuk daerah; dan Kwarnas untuk nasional. Untuk Penegak dan Pandega, pemikiran sampai penyelesaian diserahkan sepenuhnya kepada Dewan Kerja yang bersangkutan dengan bimbingan dan tanggung jawab orang dewasa.</p>
<h2 id="pengawasan">Pengawasan, penilaian, dan laporan</h2>
<p>Pengawasan dilakukan tim yang ditunjuk kwartir. Penilaian dilakukan tim penilai dengan data dari panitia, peserta, dan pihak lain agar objektif, meliputi semua segi, dan hasilnya dipakai untuk pertemuan berikutnya. Kwartir dapat membentuk tim verifikasi keuangan. Laporan tertulis memuat 13 butir: pemikiran, perencanaan, persiapan, pelaksanaan, penyelesaian, kesulitan dan hambatan, hasil kegiatan, hasil penilaian, peserta dan pengaturannya, personalia panitia, pertanggungjawaban keuangan, kesimpulan, dan saran. Laporan dikirim ke kwartir, pihak pemberi bantuan, dan Kwarnas serta kwarda dan kwarcab untuk berbagi pengalaman.</p>
<h2 id="administrasi">Dukungan administrasi dan komunikasi</h2>
<p>Dukungan administrasi meliputi personel panitia, logistik (perlengkapan pribadi, satuan, tempat atau arena, acara, makanan), serta anggaran yang dipikul bersama oleh peserta dan orang tua, gugus depan dan majelis pembimbing, kwartir cabang, daerah, dan nasional beserta majelis pembimbing, serta sumber lain yang tidak mengikat. Semua pemasukan dan pengeluaran dilaporkan terbuka dalam surat edaran, dan sisa biaya diserahkan ke kwartir. Pengumuman dibedakan menjadi dua: ke dalam Gerakan Pramuka agar peserta punya waktu persiapan, dan publikasi ke masyarakat untuk memperoleh bantuan dan partisipasi. Untuk perhubungan, panitia mengupayakan angkutan gratis atau potongan biaya dan peminjaman peralatan telekomunikasi dari instansi terkait. Praktik publikasi masa kini dibahas di <a href="/bacaan/humas-juknis">hubungan masyarakat Gerakan Pramuka</a>.</p>
<h2 id="luar-negeri">Pertemuan dengan Pramuka negara lain</h2>
<p>Pertemuan Penggalang, Penegak, dan Pandega yang diselenggarakan Gerakan Pramuka dapat diikuti Pramuka negara lain, gugus depan asing resmi di Indonesia, dan mereka yang diundang. Sebaliknya, pertemuan yang diselenggarakan organisasi kepramukaan dunia atau negara lain dapat diikuti Pramuka Indonesia bila ada undangan, dengan syarat sesuai kemampuan. Kwartir membentuk panitia khusus untuk penerimaan atau pengiriman. Selain itu dikenal program kunjungan timbal balik: antar-Pramuka negara lain menjadi wewenang Kwarnas; antar-gugus depan dalam satu cabang dan antar-cabang dalam satu daerah menjadi wewenang kwartir cabang dan kwartir daerah dengan sepengetahuan tingkat di atasnya.</p>
<h2 id="praktik">Memakai dokumen ini untuk merancang kegiatan</h2>
<ul>
<li>Tentukan golongan, jenis pertemuan, dan tema lebih dulu; barulah susun acara.</li>
<li>Buat daftar 11 butir rencana sebagai daftar periksa panitia.</li>
<li>Pastikan peran orang dewasa sesuai golongan: lebih memandu pada Siaga, semakin mundur pada Penegak dan Pandega.</li>
<li>Pasang jadwal laporan dan verifikasi keuangan sejak awal.</li>
<li>Perhatikan keamanan dan perlindungan peserta dengan <a href="/bacaan/manajemen-risiko-juknis">kebijakan manajemen risiko</a>.</li>
</ul>
<p>Daftar di atas adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah dokumen ini masih berlaku?</h3>
<p>Keputusan ini masih tercantum dalam daftar peraturan Kwarnas, tetapi usianya lebih dari dua dekade. Beberapa istilah (misalnya Pesta Karya) jarang dipakai kini. Tanyakan kepada kwartir Anda tentang pedoman yang lebih baru untuk kegiatan tertentu.</p>
<h3>Apakah Pesta Penggalang boleh berupa lomba?</h3>
<p>Boleh sebagian, selama sehat dan sportif dan untuk mencapai tingkat kecakapan tertentu. Dokumen Perkemahan Besar Penggalang menegaskan bahwa Jambore bukan arena memperebutkan kejuaraan.</p>
<h3>Siapa memimpin pertemuan Penegak dan Pandega?</h3>
<p>Dewan Kerja Penegak dan Pandega dengan bimbingan dan tanggung jawab orang dewasa.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-193-1998-Penyesuaian-Juklak-Pertemuan-Pramuka.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 193 Tahun 1998 tentang Penyesuaian Petunjuk Penyelenggaraan Pertemuan Pramuka</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "pertemuan-pramuka", name: "pertemuan Pramuka" }, { id: "penyelenggaraan-kegiatan", name: "penyelenggaraan kegiatan" }, { id: "sistem-among", name: "sistem among" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }, { id: "kwartir", name: "kwartir" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-perkemahan-besar-penggalang-juknis",
      slug: "jambore-dan-perkemahan-besar-penggalang-menurut-juknis-132-1976",
      permalinkSlug: "perkemahan-besar-penggalang-juknis",
      title: "Jambore dan Perkemahan Besar Penggalang menurut Juknis 132/1976: Bukan Arena Kejuaraan",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Perkemahan Besar Penggalang (Keputusan Kwarnas 132/KN/76): tiga bentuk, tingkat Jambore, peserta, sifat non-kejuaraan, organisasi panitia, jadwal, sarana, aturan bendera, dan Ikut Serta Berjambore.",
      thumbnailUrl: "/images/bacaan/perkemahan-besar-penggalang-jambore.jpg",
      thumbnailAlt: "Barisan tenda, tiga tiang bendera dengan Merah Putih paling tinggi, rentang bendera segitiga, dan papan Jambore.",
      content: `<p>Jambore adalah kegiatan yang paling dikenal dari golongan Penggalang, tetapi banyak orang tidak tahu bahwa Jambore hanyalah salah satu dari tiga bentuk Perkemahan Besar Penggalang. Dokumen yang mengaturnya adalah Petunjuk Penyelenggaraan Perkemahan Besar Penggalang, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132/KN/76, ditetapkan di Jakarta pada 31 Desember 1976 oleh Ketua Kwarnas, Letjen TNI M. Sarbini. Dokumen ini mengacu pada Keputusan 130/KN/76 tentang Pertemuan Pramuka (yang disesuaikan pada 1998, lihat <a href="/bacaan/pertemuan-pramuka-juknis">ikhtisar pertemuan Pramuka</a>). Saya membacanya langsung dari berkas resmi Kwarnas. Naskahnya sudah tua, tetapi beberapa prinsipnya masih bernilai untuk perkemahan Penggalang: kegiatan harus mendidik, bukan memperebutkan juara.</p>
<figure><img src="/images/bacaan/perkemahan-besar-penggalang-jambore.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Barisan tenda, tiga tiang bendera dengan Merah Putih paling tinggi, rentang bendera segitiga, dan papan Jambore."><figcaption>Tata letak bendera dalam dokumen: Merah Putih lebih tinggi daripada bendera Gerakan Pramuka dan bendera perkemahan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Perkemahan Besar Penggalang berbentuk Jambore, Perkemahan Bakti Penggalang (PB), atau Perkemahan Bersama Penggalang. Kegiatannya rekreatif, kreatif, bakti, dan keagamaan, serta secara tegas bukan lomba tingkat dan bukan arena kejuaraan.</p></aside>
<h2 id="tiga-bentuk">Tiga bentuk perkemahan besar</h2>
<div class="article-table" role="region" aria-labelledby="tabel-bentuk-jambore" tabindex="0">
<table>
<caption id="tabel-bentuk-jambore">Bentuk Perkemahan Besar Penggalang menurut Pt. 9 sampai 11 dan Pt. 21.</caption>
<thead><tr><th scope="col">Bentuk</th><th scope="col">Ciri</th><th scope="col">Tingkat dan peserta</th></tr></thead>
<tbody>
<tr><th scope="row">Jambore</th><td>Dititikberatkan pada persaudaraan</td><td>Nasional, daerah, cabang, kecamatan; peserta dari wilayah itu dan yang diundang</td></tr>
<tr><th scope="row">Perkemahan Bakti Penggalang (PB)</th><td>Dititikberatkan pada bakti kepada masyarakat sesuai kemampuan anak</td><td>Hanya tingkat cabang dan kecamatan; tidak di tingkat daerah atau nasional</td></tr>
<tr><th scope="row">Perkemahan Bersama Penggalang</th><td>Diikuti beberapa gugus depan dalam satu desa atau desa berdekatan</td><td>Wewenang gugus depan; tidak di tingkat kecamatan ke atas</td></tr>
</tbody>
</table>
</div>
<h2 id="tujuan">Pengertian, sasaran, dan fungsi</h2>
<p>Perkemahan Besar Penggalang adalah pertemuan Pramuka berbentuk perkemahan antara Penggalang dari berbagai satuan, bersifat rekreatif, riang gembira, penuh persaudaraan, berisi kegiatan menarik dan kreatif serta bakti masyarakat dan keagamaan. Sasarannya empat: menumbuhkan cinta kepada Tuhan, persahabatan dan jiwa sosial, cinta alam dan bangsa serta kepercayaan diri, dan patriotisme. Fungsinya delapan, termasuk menambah pengalaman, melatih anak mengurus rumah tangga sendiri, memberi selingan untuk mempraktikkan kemampuan dari latihan satuan, bertukar pengalaman, menumbuhkan gotong royong, menilai kegiatan, mendapat hal baru, dan membuka hubungan dengan masyarakat. Dokumen juga menyebut perkemahan sebagai alat penilaian: apakah peraturan, rencana, dan petunjuk dapat dilaksanakan secara efisien. Penilaian perorangan dan satuan dimulai sejak keberangkatan dari pangkalan asal sampai pulang kembali.</p>
<h2 id="peserta">Peserta dan pengelompokan</h2>
<p>Syarat minimum peserta ditentukan penyelenggara: telah memenuhi syarat kecakapan umum tertentu, izin orang tua atau wali, izin kepala sekolah atau atasan, surat sehat, surat dari gugus depan atau kwartir, iuran perkemahan, kebijakan panitia sesuai kemampuan sarana, serta minat dan kemauan peserta dengan menghindari syarat berdasarkan kejuaraan. Penggalang dikelompokkan dalam regu, pasukan, dan satuan yang lebih besar, terpisah antara putra dan putri, didampingi pembina yang jumlahnya ditentukan penyelenggara. Dokumen tahun 1976 menyatakan kelompok putra didampingi pembina putra dan kelompok putri pembina putri; ketentuan perlindungan anggota yang berlaku sekarang perlu dibaca bersama, antara lain <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</p>
<h2 id="sifat">Bukan lomba tingkat, bukan kejuaraan</h2>
<p>Inilah ketentuan yang paling layak diingat. Perkemahan Besar Penggalang bukan lomba tingkat Penggalang dan bukan arena memperebutkan kejuaraan. Jika ada perlombaan sebagai salah satu acara, tujuannya sekadar memberi semangat agar peserta aktif, tanpa mengurangi sifat perkemahan, dan dilakukan sehat serta sportif. Pemberian tanda penghargaan dititikberatkan pada usaha dan keikutsertaan (nilai formal) dalam rangka pembinaan pribadi dan sistem beregu, tanpa mendasarkan pada hasil prestasi, dan tanda penghargaan maupun kenang-kenangan tidak dipakai menentukan kejuaraan. Bandingkan dengan <a href="/bacaan/lomba-tingkat-regu-penggalang">lomba tingkat regu Penggalang</a> yang memang berbentuk kompetisi.</p>
<h2 id="acara">Menyusun acara</h2>
<p>Acara disusun dengan tema, perkembangan jasmani dan rohani anak (tidak membosankan, tidak terlalu melelahkan, tidak mengambil alih kegiatan Siaga, Penegak, dan Pandega), serta keadaan tempat. Contohnya dalam dokumen: di pegunungan mendaki gunung; dekat danau atau laut membuat rakit, mendayung, dan berenang; dekat pertanian membersihkan parit dan menanam bibit; dekat hutan gundul melakukan penghijauan; dan di kota mengenal perkembangan teknologi modern. Metodenya belajar sambil bekerja, cerita sebagai pembungkus kegiatan, banyak gerak dan sedikit ceramah, kegiatan sederhana, serta demonstrasi, peninjauan, cerdas tangkas, dan tebak tepat. Penerapan masa kini ada di <a href="/bacaan/perjusa-perkemahan-jumat-sabtu">Perjusa</a> dan <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK penghijauan</a>.</p>
<h2 id="organisasi">Panitia dan pembagian tugas</h2>
<p>Untuk Jambore Nasional, Kwarnas membentuk Panitia Pusat (Panpus Jamnas); tuan rumah membentuk Panitia Penyelenggara (Panra) dan Pembina Perkemahan Induk (Binkemin) yang membawahi pembina perkemahan putri dan putra; kwarda dan kwarcab lain membentuk panitia pengirim yang menyeleksi, merencanakan perjalanan, dan mengusahakan dana. Panpus memberi petunjuk dan bantuan, Panra membangun sarana, memberi layanan logistik, menerima dan mengangkut peserta, serta menarik uang jambore, dan Binkemin bertanggung jawab atas acara dan pendaftaran. Untuk tingkat daerah, cabang, kecamatan, dan perkemahan bersama, anggota panitia diangkat oleh kwarda, kwarcab, koordinator kecamatan, atau pembina gugus depan yang bersangkutan. Anggota panitia boleh dari anggota Gerakan Pramuka maupun pejabat pemerintah, wakil swasta, dan tokoh masyarakat.</p>
<h2 id="jadwal">Jadwal dan pelaksanaan</h2>
<p>Frekuensi dalam dokumen: Jambore Nasional empat tahun sekali, daerah tiga tahun, cabang dua tahun, kecamatan setahun sekali, sedangkan PB dan Perkemahan Bersama menurut kebutuhan setempat. Waktu penyelenggaraan hendaknya tidak merugikan peserta dengan memperhatikan hari besar agama, hari besar nasional, libur sekolah, dan musim. Perkemahan harus berpindah-pindah tempat agar memberi pengalaman berbeda dan giliran bagi kwartir lain. Sarana pendukung yang disebut ada sebelas: bumi perkemahan, tempat ibadah, perlengkapan, bahan makanan dan air minum, mandi cuci kakus, pengangkutan dan komunikasi, kesehatan, keamanan, penerangan, kebutuhan sehari-hari, dan lain-lain. Tata tertib perkemahan wajib disusun.</p>
<h2 id="bendera">Aturan bendera dan tanda</h2>
<p>Bendera perkemahan tidak boleh lebih besar daripada bendera Gerakan Pramuka di kwartir atau gugus depan penyelenggara, dipasang berdampingan dengan bendera Gerakan Pramuka dan Merah Putih, setinggi bendera Gerakan Pramuka dan di sebelah kirinya dari sisi pembina upacara. Bendera Merah Putih harus lebih tinggi daripada bendera Gerakan Pramuka dan bendera perkemahan. Tanda penghargaan dan kenang-kenangan hanya dipakai pada seragam selama perkemahan dan paling lama satu bulan sesudahnya. Dokumen juga menganjurkan lagu perkemahan dan lencana sesuai lambang.</p>
<h2 id="join-in">Ikut Serta Berjambore</h2>
<p>Ketika ada Jambore Internasional atau Nasional, kwartir daerah dapat menyelenggarakan Jambore Daerah dengan acara yang disamakan, khusus bagi Penggalang yang tidak bisa mengikuti. Pola yang sama berlaku turun: Jambore Cabang mengikuti Jambore Daerah, dan Jambore Kecamatan mengikuti Jambore Cabang. Kwartir hendaknya mengumumkan macam kegiatannya seluas-luasnya. Dokumen juga mengatur Jambore Nasional yang dapat diikuti anggota gugus depan luar negeri dan Pramuka negara lain yang diundang, sedangkan keikutsertaan di Jambore luar negeri memerlukan undangan dan persetujuan Kwarnas.</p>
<h2 id="laporan">Penilaian, laporan, dan dana</h2>
<p>Tim pengawas dan penilai ditunjuk kwartir, mengambil data dari panitia, peserta, dan pihak lain, dan hasilnya dipakai menyempurnakan perkemahan berikutnya. Laporan tertulis memuat 13 butir dan dikirim ke kwartir, pemberi bantuan, serta Kwarnas, kwarda, dan kwarcab. Dana dipikul bersama peserta dan orang tua, gugus depan dan majelis pembimbing, kwartir, serta sumber tidak mengikat dari pemerintah, swasta, dan masyarakat, dengan laporan keuangan yang terbuka. Panitia juga menyiapkan latihan khusus untuk pembina tentang administrasi, logistik, kesehatan, dan komunikasi.</p>
<h2 id="praktik">Yang bisa dipakai gugus depan</h2>
<ul>
<li>Jadikan tema dan cerita sebagai pembungkus kegiatan, bukan lomba beruntun.</li>
<li>Buat sistem tanda keikutsertaan yang adil agar semua regu merasa dihargai.</li>
<li>Susun acara dengan memanfaatkan lingkungan sekitar, misalnya penghijauan atau pembersihan parit.</li>
<li>Siapkan daftar sebelas sarana dan penilaian risiko sebelum berangkat.</li>
<li>Pastikan pengaturan bendera mengikuti tata upacara yang berlaku sekarang.</li>
</ul>
<p>Daftar ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Jambore sama dengan Perkemahan Bakti?</h3>
<p>Tidak. Jambore menitikberatkan persaudaraan, sedangkan Perkemahan Bakti Penggalang menitikberatkan bakti kepada masyarakat dan hanya berlaku tingkat cabang dan kecamatan.</p>
<h3>Mengapa Jambore tidak boleh jadi arena juara?</h3>
<p>Menurut dokumen, sifatnya pendidikan dan pembinaan sistem beregu, bukan pencarian prestasi, sehingga penghargaan diberikan atas usaha dan keikutsertaan.</p>
<h3>Apakah petunjuk ini masih dipakai?</h3>
<p>Dokumen masih tercantum dalam daftar peraturan Kwarnas. Karena usianya hampir setengah abad, gunakan sebagai rujukan prinsip dan periksa pedoman terbaru panitia Jambore.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-132-1976-Perkemahan-Besar-Penggalang.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 132/KN/76 tentang Petunjuk Penyelenggaraan Perkemahan Besar Penggalang</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[2],
      tags: [{ id: "jambore", name: "Jambore" }, { id: "penggalang", name: "Penggalang" }, { id: "perkemahan", name: "perkemahan" }, { id: "perkemahan-bakti", name: "Perkemahan Bakti" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-tanda-penghargaan-juknis",
      slug: "tanda-penghargaan-gerakan-pramuka-lencana-syarat-dan-tata-cara-juknis-175-2012",
      permalinkSlug: "tanda-penghargaan-juknis",
      title: "Tanda Penghargaan Gerakan Pramuka: Lencana, Syarat, dan Tata Cara Pemakaian (Juknis 175/2012)",
      kind: "artikel",
      excerpt: "Panduan membaca Petunjuk Penyelenggaraan Tanda Penghargaan Gerakan Pramuka (Keputusan Kwarnas 175/2012): kelompok dan macam, syarat penerima tiap lencana, wewenang, pemakaian di seragam, masa berlaku, dan pencabutan.",
      thumbnailUrl: "/images/bacaan/tanda-penghargaan-lencana-gerakan-pramuka.jpg",
      thumbnailAlt: "Papan beludru hijau dengan enam lencana emas bergantung pada pita warna-warni dan plakat Tanda Penghargaan.",
      content: `<p>Lencana di seragam Pramuka dewasa dan anggota muda bukan sekadar hiasan. Setiap pita warna dan bentuk lencana punya syarat dan wewenang pemberian yang tertulis. Dokumennya adalah Petunjuk Penyelenggaraan Tanda Penghargaan Gerakan Pramuka, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 175 Tahun 2012, ditetapkan di Jakarta pada 21 Desember 2012 oleh Ketua Kwarnas Prof. DR. Dr. H. Azrul Azwar, MPH. Keputusan ini mencabut Keputusan 184.A Tahun 2008. Saya membacanya langsung dari berkas buku petunjuk di situs Kwarnas. Artikel ini merangkum isi pokoknya, sebagai pelengkap penjelasan <a href="/bacaan/tanda-pengenal-pramuka-jenis-fungsi-cara-memahami">tanda pengenal Pramuka</a> dan <a href="/bacaan/sistem-tanda-kecakapan-pramuka">sistem tanda kecakapan</a>.</p>
<figure><img src="/images/bacaan/tanda-penghargaan-lencana-gerakan-pramuka.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan beludru hijau dengan enam lencana emas bergantung pada pita warna-warni dan plakat Tanda Penghargaan."><figcaption>Setiap lencana punya warna pita dan syarat penerima sendiri.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Tanda penghargaan diberikan atas perilaku luhur, kesetiaan, keaktifan, jasa, dan keberanian, kepada anggota muda, anggota dewasa, dan orang dewasa di luar Gerakan Pramuka. Pengusulan dan pemberian mengikuti wewenang berjenjang, dan pemakaian di seragam diatur urutannya.</p></aside>
<h2 id="tujuan">Tujuan, maksud, dan fungsi</h2>
<p>Tujuannya meningkatkan prestasi dan pengabdian anggota, meningkatkan kerja dan darma bakti bagi perkembangan kepramukaan, dan memotivasi keteladanan. Maksudnya menghargai kesetiaan, keaktifan, jasa, prestasi kerja, dan darma bakti, serta menanamkan kebanggaan yang mendorong penerima meningkatkan jasanya. Fungsinya ganda: alat pendidikan (menanamkan tanggung jawab dan memotivasi orang lain berbuat kebajikan), dan tanda bahwa Gerakan Pramuka menghargai sumbangan penerimanya.</p>
<h2 id="kelompok">Lima kelompok tanda yang boleh dikenakan</h2>
<ol>
<li>Tanda Penghargaan Gerakan Pramuka (untuk anggota muda, anggota dewasa, dan orang dewasa di luar Gerakan Pramuka).</li>
<li>Tanda kehormatan dari Negara dan Pemerintah Republik Indonesia, seperti Bintang Mahaputera dan Lencana Karya Satya.</li>
<li>Tanda kehormatan dari negara lain yang tidak bertentangan dengan kebijakan Pemerintah dan Kwarnas serta peraturan perundang-undangan.</li>
<li>Tanda penghargaan dari WOSM atau organisasi kepramukaan negara lain, misalnya Bronze Wolf Award, Chairman&rsquo;s Award, dan Pingat Semangat Padi.</li>
<li>Tanda penghargaan dari organisasi atau badan lain, misalnya donor darah Palang Merah Indonesia dan KONI.</li>
</ol>
<h2 id="macam">Macam tanda penghargaan Gerakan Pramuka</h2>
<div class="article-table" role="region" aria-labelledby="tabel-lencana" tabindex="0">
<table>
<caption id="tabel-lencana">Syarat ringkas tiap tanda penghargaan menurut Bab V.</caption>
<thead><tr><th scope="col">Tanda</th><th scope="col">Untuk</th><th scope="col">Syarat inti</th></tr></thead>
<tbody>
<tr><th scope="row">Tanda Penghargaan Kegiatan (Tiska dan Tigor)</th><td>Anggota muda</td><td>Memenuhi syarat panitia dan aktif bertanggung jawab; Tiska untuk kegiatan seperti Pesta Siaga, Jambore, Lomba Tingkat, Raimuna; Tigor untuk Perkemahan Wirakarya</td></tr>
<tr><th scope="row">Bintang Tahunan</th><td>Anggota muda</td><td>Sudah dilantik (Siaga Mula, Penggalang Ramu, Penegak Bantara, atau Pandega), setia dan patuh selama satu tahun penuh, berlatih, dan berusaha menepati janji dan darma</td></tr>
<tr><th scope="row">Lencana Pancawarsa</th><td>Anggota dewasa</td><td>Dikukuhkan memegang jabatan, tekun, meningkatkan peserta didik, belajar, dan menaati Tri Satya dan Dasa Darma; per lima tahun hingga 50 tahun atau lebih (Utama)</td></tr>
<tr><th scope="row">Lencana Karya Bakti</th><td>Anggota (Penegak, Pandega, dan dewasa)</td><td>Terlibat langsung dalam penanggulangan bencana nasional, minimal 14 hari berturut-turut di wilayah bencana</td></tr>
<tr><th scope="row">Lencana Wiratama</th><td>Anggota</td><td>Keberanian menyelamatkan orang lain secara spontan meski berbahaya, atau mempertahankan kebaikan dan kebenaran yang bermanfaat</td></tr>
<tr><th scope="row">Lencana Teladan</th><td>Anggota muda</td><td>Sudah mencapai tingkat Pramuka Garuda, bersikap utama dan menjadi contoh, serta berprestasi baik dalam pendidikan formal</td></tr>
<tr><th scope="row">Lencana Satyawira</th><td>Orang dewasa di luar Gerakan Pramuka</td><td>Berjasa bagi kepramukaan: tiga tingkat Utama, Madya, Pratama menurut kedudukan pimpinan, pengurus, atau penggiat organisasi</td></tr>
<tr><th scope="row">Lencana Darma Bakti</th><td>Dalam dan luar Gerakan Pramuka</td><td>Menyumbang tenaga, pikiran, dana, atau fasilitas, atau masa bakti minimal 15 tahun atau telah menerima Pancawarsa III</td></tr>
<tr><th scope="row">Lencana Melati</th><td>Dalam dan luar Gerakan Pramuka</td><td>Jasa lebih besar; anggota aktif sedikitnya 20 tahun atau telah menerima Darma Bakti</td></tr>
<tr><th scope="row">Lencana Tunas Kencana</th><td>Dalam dan luar Gerakan Pramuka</td><td>Jasa sangat besar; tertinggi; untuk non-anggota dinilai oleh Musyawarah Nasional</td></tr>
</tbody>
</table>
</div>
<p>Lencana Pancawarsa berjenjang dari I (5 tahun) sampai IX (45 tahun) dan Utama (50 tahun atau lebih). Lencana Satyawira diberikan melalui rekomendasi Rapat Pimpinan Kwarnas atau Majelis Pembimbing Nasional dan diputuskan Ketua Kwarnas dengan piagam dan upacara khusus. Presiden sebagai Ketua Majelis Pembimbing Nasional berhak menerima Lencana Tunas Kencana, dan kepala negara sahabat dapat menerimanya atas usul Ketua Mabinas.</p>
<h2 id="urutan">Urutan tingkat tanda</h2>
<p>Untuk menentukan letak di seragam, tingkat tertinggi sampai terendah bagi anggota dewasa adalah Tunas Kencana, Melati, Darma Bakti, Wiratama, Karya Bakti, Satyawira, dan Pancawarsa. Bagi anggota muda: Teladan, Wiratama, Karya Bakti, Bintang Tahunan, lalu Tanda Penghargaan Kegiatan.</p>
<h2 id="wewenang">Wewenang pengusulan dan pemberian</h2>
<p>Pengusul Tanda Kegiatan adalah pembina yang bersangkutan melalui panitia. Bintang Tahunan dan Pancawarsa diusulkan pembina gugus depan atau kwartir. Lencana Satyawira, Karya Bakti, Wiratama, Teladan, Darma Bakti, dan Melati diusulkan kwartir yang bersangkutan, sedangkan Tunas Kencana diusulkan Kwartir Nasional. Pemberian dan pencabutan: Tanda Kegiatan oleh pembina melalui panitia; Bintang Tahunan oleh pembina gugus depan; Pancawarsa oleh Kwarda atau Kwarnas; lencana lain oleh Kwartir Nasional; Tunas Kencana oleh Majelis Pembimbing Nasional atau Ketua Kwarnas atas nama Musyawarah Nasional.</p>
<p>Tata cara: pengusul membuat permintaan tertulis dengan persetujuan ketua kwartir, disertai bukti keikutsertaan untuk tanda kegiatan, bukti satu tahun aktif untuk Bintang Tahunan, dan formulir Tanda Penghargaan Orang Dewasa (TPOD) untuk lencana lain. TPOD dilengkapi riwayat hidup, riwayat pendidikan umum dan kepramukaan, data perilaku atau jasa dengan bukti, dan persetujuan kwartir. Dewan kehormatan meneliti dan memberi pertimbangan untuk menerima, menolak, atau menunda. Pemberian disertai surat keterangan untuk tanda kegiatan dan Bintang Tahunan, serta piagam untuk lencana. Penganugerahan dilakukan dalam upacara: tanda kegiatan saat penutupan kegiatan, Bintang Tahunan pada pembukaan atau penutupan latihan atau ulang tahun gugus depan, dan lencana pada Hari Proklamasi, Hari Pramuka, atau hari besar lain. Kwartir wajib mencatat tanggal dan macam tanda yang diberikan.</p>
<h2 id="pemakaian">Cara memakai di seragam</h2>
<ul>
<li>Tanda Kegiatan dan Bintang Tahunan dipakai di atas saku kanan di atas tanda WOSM (seragam putra). Jika punya lebih dari satu Bintang Tahunan, yang dikenakan adalah yang tertinggi; tanda kegiatan dipakai di atas Bintang Tahunan.</li>
<li>Lencana pita gantung (Pancawarsa, Satyawira Pratama, Karya Bakti, Wiratama, Darma Bakti) dipakai di atas saku kiri pada seragam upacara, berjajar dari kanan ke kiri maksimum enam, lalu jajaran baru di atasnya. Seragam harian memakai tanda harian, maksimum tiga per jajaran.</li>
<li>Lencana pita kalung (Tunas Kencana, Melati, Satyawira Utama dan Madya) dikalungkan di leher pada seragam upacara; bila lebih dari satu, yang tertinggi dikenakan.</li>
<li>Tanda dari pihak lain: lencana Gerakan Pramuka paling bawah, di atasnya lencana kepramukaan dunia dan negara lain, lalu lencana dari negara RI dan negara lain.</li>
</ul>
<h2 id="masa">Masa berlaku</h2>
<p>Tiska dan Tigor hanya berlaku dan boleh dikenakan maksimal enam bulan sejak diserahkan. Bintang Tahunan berlaku sampai pemilik menerima Bintang Tahunan berikutnya pada golongan yang sama. Dari Pancawarsa dikenakan tiga yang terakhir diterima. Tanda lain tidak mempunyai batas waktu kecuali dicabut. Ketentuan enam bulan ini lebih ketat daripada petunjuk Raimuna 1978 yang menyebut sebulan (<a href="/bacaan/raimuna-juknis">Raimuna</a>), sehingga gunakan ketentuan 2012 untuk tanda yang tercakup.</p>
<h2 id="pencabutan">Pencabutan</h2>
<p>Pencabutan hanya dilakukan pemegang wewenang bila penerima melanggar Kode Kehormatan Pramuka dan atau dinilai tidak lagi memenuhi persyaratan. Pengusul membuat laporan tertulis melalui dan dengan persetujuan ketua kwartir dengan bukti dan keterangan saksi, pemegang wewenang meminta pertimbangan dewan kehormatan, lalu mencabut dengan surat keputusan dan kwartir mencatat dalam buku. Pengadaan: tanda kegiatan oleh kwartir penyelenggara, Bintang Tahunan oleh kwartir yang bersangkutan, Pancawarsa I sampai IX oleh kwartir daerah, dan lencana lain oleh Kwartir Nasional.</p>
<h2 id="praktik">Untuk pembina dan pengurus gugus depan</h2>
<ul>
<li>Catat tanggal pelantikan dan kehadiran agar Bintang Tahunan dapat dibuktikan.</li>
<li>Kumpulkan data masa bakti anggota dewasa sehingga Pancawarsa tidak terlewat; lihat <a href="/bacaan/anggota-dewasa-gerakan-pramuka">anggota dewasa Gerakan Pramuka</a>.</li>
<li>Jangan memakai tanda yang masa berlakunya sudah lewat.</li>
<li>Dokumentasikan jasa dengan bukti saat mengusulkan lencana, termasuk foto yang dibuat dengan <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto</a>.</li>
</ul>
<p>Saran ini adalah catatan redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apa beda Tiska dan Tigor?</h3>
<p>Tiska untuk keikutsertaan aktif dalam kegiatan seperti Pesta Siaga, Jambore, Lomba Tingkat, dan Raimuna; Tigor untuk keaktifan di <a href="/bacaan/wirakarya-juknis">Perkemahan Wirakarya</a>.</p>
<h3>Apakah warna alas Bintang Tahunan sama untuk semua golongan?</h3>
<p>Tidak: hijau untuk Siaga, merah untuk Penggalang, kuning untuk Penegak, dan coklat untuk Pandega.</p>
<h3>Siapa menilai usulan lencana?</h3>
<p>Dewan kehormatan meneliti dan memberi pertimbangan kepada pemegang wewenang, yang memutuskan menerima, menolak, atau menunda.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-175-2012-Jukran-Tanda-Penghargaan.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 175 Tahun 2012 tentang Petunjuk Penyelenggaraan Tanda Penghargaan Gerakan Pramuka</a>, Lampiran I dan II.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa pembaruan petunjuk kwartir sebelum mengusulkan atau mengenakan tanda.</em></p>`,
      category: categories[1],
      tags: [{ id: "tanda-penghargaan", name: "tanda penghargaan" }, { id: "lencana", name: "lencana" }, { id: "bintang-tahunan", name: "Bintang Tahunan" }, { id: "seragam", name: "seragam" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-upacara-juknis",
      slug: "upacara-dalam-gerakan-pramuka-menurut-juknis-178-1979-barisan-petugas-dan-jenis",
      permalinkSlug: "upacara-juknis",
      title: "Upacara dalam Gerakan Pramuka (Juknis 178/1979): Bentuk Barisan, Petugas, dan Enam Jenis Upacara",
      kind: "artikel",
      excerpt: "Ringkasan Petunjuk Penyelenggaraan Upacara di dalam Gerakan Pramuka (Keputusan Kwarnas 178/1979): tujuan, bentuk barisan tiap golongan, petugas, urutan pengibaran, upacara pelantikan dan kenaikan tingkat, serta catatan penerapan masa kini.",
      thumbnailUrl: "/images/bacaan/upacara-tiga-bentuk-barisan.jpg",
      thumbnailAlt: "Tiga formasi kerucut di padang rumput: lingkaran, setengah lingkaran, dan garis lurus, dengan tiang bendera Merah Putih di belakang papan Upacara.",
      content: `<p>Setiap latihan Pramuka dibuka dan ditutup dengan upacara, tetapi jarang ada yang bertanya mengapa Siaga berbaris melingkar, Penggalang berbentuk setengah lingkaran, dan Penegak berbaris lurus. Jawabannya ada di Petunjuk Penyelenggaraan Upacara di dalam Gerakan Pramuka, Keputusan Kwartir Nasional Gerakan Pramuka Nomor 178 Tahun 1979, yang ditetapkan di Jakarta pada 27 Oktober 1979 oleh Ketua Kwarnas Letjen TNI (Purn) Mashudi. Saya membacanya langsung dari berkas resmi di situs Kwarnas. Naskahnya berusia lebih dari empat dekade, tetapi logika pendidikan di baliknya masih berguna bagi pembina yang ingin upacara tidak sekadar rutinitas.</p>
<figure><img src="/images/bacaan/upacara-tiga-bentuk-barisan.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga formasi kerucut di padang rumput: lingkaran, setengah lingkaran, dan garis lurus, dengan tiang bendera Merah Putih di belakang papan Upacara."><figcaption>Bentuk barisan menyesuaikan perkembangan jiwa: melingkar untuk Siaga, angkare untuk Penggalang, bersaf untuk Penegak dan Pandega.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Upacara adalah alat pendidikan untuk melatih disiplin, tenggang rasa, tanggung jawab, kesadaran nasional, dan ketakwaan. Setiap upacara wajib memuat pengibaran Merah Putih, pembacaan Pancasila, pembacaan Kode Kehormatan, dan doa, dengan bentuk barisan yang disesuaikan golongan.</p></aside>
<h2 id="tujuan">Mengapa upacara diatur</h2>
<p>Bagian menimbang menyebut dua alasan: upacara adalah alat pendidikan untuk membiasakan tertib dan menanamkan cinta tanah air, disiplin, gotong royong, tanggung jawab, dan takwa; dan upacara dalam Gerakan Pramuka belum diatur seragam sehingga belum berfungsi optimal. Karena itu petunjuk ini bertujuan menertibkan, melancarkan, dan mengembangkan pelaksanaan upacara sehingga tercapai keseragaman. Sasarannya tujuh: cinta tanah air, bangsa, dan agama; tanggung jawab dan disiplin pribadi; tertib dalam hidup sehari-hari; jiwa gotong royong dan percaya kepada orang lain; dapat memimpin dan dipimpin; dapat melaksanakan upacara dengan khidmat dan tertib; serta meningkatnya ketakwaan.</p>
<h2 id="barisan">Bentuk barisan tiap golongan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-barisan" tabindex="0">
<table>
<caption id="tabel-barisan">Bentuk barisan upacara menurut Pt. 7 dan kode kehormatan yang dibacakan.</caption>
<thead><tr><th scope="col">Golongan</th><th scope="col">Bentuk barisan</th><th scope="col">Alasan dalam dokumen</th><th scope="col">Kode kehormatan</th></tr></thead>
<tbody>
<tr><th scope="row">Siaga</th><td>Lingkaran</td><td>Perhatian dan perkembangan jiwa masih terpusat pada orang tua atau pembina</td><td>Dwidarma</td></tr>
<tr><th scope="row">Penggalang</th><td>Angkare</td><td>Perhatian dan perkembangan jiwa mulai terbuka</td><td>Dasadarma</td></tr>
<tr><th scope="row">Penegak dan Pandega</th><td>Bersaf</td><td>Perhatian dan perkembangan jiwa sudah terbuka luas</td><td>Dasadarma</td></tr>
</tbody>
</table>
</div>
<p>Bila peserta terdiri atas dua golongan atau lebih, bentuk barisan ditentukan pimpinan atau pengatur upacara sesuai keadaan setempat. Pada pembacaan Dwidarma dan Dasadarma peserta tidak memberi hormat; penghormatan dilakukan saat mengucapkan Dwisatya atau Trisatya. Doa dilakukan dengan menundukkan kepala, dan seluruh rangkaian dilaksanakan dengan khidmat. Perbedaan kode kehormatan per golongan dijelaskan di <a href="/bacaan/kode-kehormatan-pramuka-per-golongan">kode kehormatan Pramuka per golongan</a>.</p>
<h2 id="unsur-wajib">Empat unsur wajib dan enam jenis upacara</h2>
<p>Setiap upacara dalam Gerakan Pramuka harus memuat pengibaran Sang Merah Putih, pembacaan Pancasila, pembacaan Kode Kehormatan Pramuka, dan doa. Untuk upacara di luar Gerakan Pramuka, pelaksanaan mengikuti ketentuan penyelenggaranya. Jenis upacara ada enam: upacara umum, pembukaan atau penutupan latihan, pelantikan, kenaikan tingkat, pindah golongan, dan meninggalkan ambalan atau racana. Tempatnya boleh di dalam ruangan atau lapangan.</p>
<h2 id="petugas">Siapa bertugas apa</h2>
<ul>
<li><strong>Pembina Upacara</strong> menerima penghormatan, mengesahkan dan boleh mengubah rencana acara sesuai situasi, serta dapat melimpahkan wewenang kepada pemimpin upacara.</li>
<li><strong>Pemimpin Upacara</strong> memimpin penghormatan kepada pembina upacara, menjaga ketertiban peserta, dan bertanggung jawab kepada pembina upacara.</li>
<li><strong>Pengatur Upacara (protokol)</strong> menyusun rencana, mengendalikan jalannya upacara, dan mengajukan rencana untuk disahkan.</li>
<li><strong>Pembawa Acara</strong> membaca acara dan, dalam keadaan terpaksa, mengambil kebijakan dengan persetujuan pengatur.</li>
<li><strong>Pengibar Bendera</strong> mengibarkan dan menurunkan Merah Putih sesuai ketentuan, dan petugas lain mengerjakan sisa tugas seperti pembaca Dasadarma atau pemimpin lagu.</li>
</ul>
<h2 id="pengibaran">Urutan pengibaran dan penurunan</h2>
<p>Dokumen memuat 15 langkah pengibaran: pasukan disiapkan pemimpin upacara; pembina menempati tempat; penghormatan kepada pembina; laporan siap dimulai; petugas mengikatkan bendera dan menyatakan &ldquo;Bendera siap&rdquo;; aba-aba hormat sampai bendera tiba di puncak (boleh diiringi Indonesia Raya); aba-aba tegak; petugas mundur tiga langkah dan memberi hormat; mengheningkan cipta dan berdoa; pembacaan Pancasila; amanat pembina; laporan selesai; penghormatan kepada pembina; pembina meninggalkan tempat; dan pembubaran. Penurunan bendera mengikuti pola serupa, dan bendera dilipat serta dibawa ke tempat semula tanpa balik kanan. Untuk berkabung, bendera dinaikkan lebih dulu ke puncak lalu diturunkan sampai setengah tiang, dan penurunannya juga melalui puncak tiang. Saat laporan, pemimpin upacara menghormat sebelum melapor di awal, tetapi pada laporan penutup langsung melapor lalu memberi hormat. Mengheningkan cipta dilakukan dengan topi tetap dipakai, dan jika ada aubade, lagu dinyanyikan setelah pembina berada di mimbar lain.</p>
<h2 id="siaga">Upacara di perindukan Siaga</h2>
<p>Barung terbaik diminta menyiapkan perlengkapan dan memimpin upacara pembukaan. Pemimpin upacara memanggil anggota membentuk lingkaran besar mengelilingi standar bendera; pembina siaga dijemput dan berdiri di tengah. Pembina membaca Pancasila yang ditirukan anggota, pemimpin upacara membaca Dwidarma, lalu ada pengumuman dan doa. Pelantikan Calon Siaga menjadi Siaga Mula dilakukan setelah upacara pembukaan pada hari latihan biasa: ada tanya jawab syarat kecakapan umum, Dwisatya dituntun pembina sambil memegang Merah Putih, penyematan tanda dengan nasihat, lalu ucapan selamat. Pindah ke golongan Penggalang dilakukan pada usia 11 tahun, dan pembina menjelaskan bahwa perpindahan itu bukan karena kecakapan tetapi karena usia.</p>
<h2 id="penggalang">Upacara di pasukan Penggalang</h2>
<p>Pratama memeriksa kerapian anggota, mengumpulkan regu dalam angkare, mengecek petugas upacara, menjemput pembina, lalu menyerahkan pasukan setelah memimpin penghormatan. Regu petugas menyiapkan perlengkapan, dan regu petugas upacara latihan berikutnya diumumkan saat penutupan. Dalam pelantikan Penggalang Ramu, calon secara sukarela mengucapkan Trisatya dengan tangan kanan memegang ujung Sang Merah Putih yang ditempelkan di dada kiri, sementara anggota pasukan menghormat. Kenaikan tingkat ke Rakit atau Terap diulang dengan Trisatya serta pelepasan tanda lama dan penyematan tanda baru. Pindah ke Penegak dilakukan pada usia 16 tahun, juga dengan penjelasan bahwa alasannya usia dan perkembangan jiwa. Peserta dapat menyiapkan upacara ini bersama <a href="/bacaan/perjusa-perkemahan-jumat-sabtu">Perjusa</a> atau <a href="/bacaan/penggalang-garuda">jalur Penggalang Garuda</a>.</p>
<h2 id="penegak">Upacara di ambalan Penegak dan Racana Pandega</h2>
<p>Di ambalan, Sangga Kerja menyiapkan perlengkapan, Pradana mengumpulkan anggota bersaf, pemimpin sangga melapor, dan pembina dijemput. Pembina atau pembina upacara membaca Pancasila. Penutupan memuat renungan atau sandi ambalan. Jenis upacara khusus ambalan ada sembilan: pembukaan, penutupan, penerimaan tamu, penerimaan calon, pelantikan, kenaikan tingkat, pemberian TKK, pindah ke racana, dan pelepasan. Penerimaan calon dilakukan dengan tanya jawab tentang keadaan pribadi tamu, lalu ambalan bermusyawarah. Pelantikan Calon Penegak menjadi Bantara tidak boleh dihadiri calon penegak lain; calon diantar pendamping kanan dan kiri, pembina meminta penjelasan tentang watak dan kecakapannya, dan setelah Trisatya, calon menyematkan sendiri tanda Bantara. Pelepasan Penegak yang akan terjun ke masyarakat dilakukan informal di luar pertemuan rutin, ditutup dengan ramah tamah dan rantai persaudaraan. Upacara di Racana Pandega mengikuti aspirasi Pandega atas dasar ketentuan ambalan. Jalur lengkapnya ada di <a href="/bacaan/peta-perjalanan-penegak-pandega">peta perjalanan Penegak dan Pandega</a>.</p>
<h2 id="variasi">Keanekaragaman yang dibolehkan</h2>
<p>Dokumen mendorong pembina membuat variasi agar anggota tidak bosan, asalkan tidak mengurangi prinsip yang tercantum dan tetap menjaga kekhidmatan. Upacara yang tidak diatur diserahkan kepada kebijaksanaan pembina. Prinsip ini bisa dipakai untuk upacara tematik, misalnya peringatan Hari Pramuka, sambil tetap memuat empat unsur wajib.</p>
<h2 id="praktik">Catatan penerapan masa kini</h2>
<ul>
<li>Dokumen 1979 memakai sebutan lama seperti Dwidarma dan Dasadarma; rujuk teks Satya dan Darma yang berlaku saat ini di <a href="/bacaan/kode-kehormatan-metode-belajar-kepramukaan-uu-12-2010">kode kehormatan menurut UU 12/2010</a>.</li>
<li>Aturan seragam upacara dan tata penghormatan terkini dibahas di <a href="/bacaan/pakaian-seragam-pramuka-aturan">pakaian seragam Pramuka</a>; periksa pula tata upacara bendera yang ditetapkan pemerintah.</li>
<li>Gunakan pelantikan dan kenaikan tingkat sebagai momen pendidikan, bukan hanya seremoni: tanya jawab SKU di depan teman dipakai untuk memastikan anak benar-benar memahami.</li>
<li>Rancang peran petugas bergilir agar semua regu atau sangga mendapat kesempatan memimpin.</li>
</ul>
<p>Daftar di atas adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Mengapa Siaga berbaris melingkar?</h3>
<p>Menurut dokumen, perhatian dan perkembangan jiwa Siaga masih terpusat pada orang tua atau pembina, sehingga lingkaran dengan pembina di tengah dianggap sesuai.</p>
<h3>Apakah peserta memberi hormat saat membaca Dasadarma?</h3>
<p>Tidak. Menurut dokumen, penghormatan dilakukan pada saat pengucapan Dwisatya atau Trisatya.</p>
<h3>Apakah dokumen ini masih berlaku?</h3>
<p>Berkasnya masih tercantum dalam daftar peraturan Kwarnas. Karena usianya, periksa pedoman terbaru dari kwartir Anda, terutama untuk istilah dan seragam.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-178-1979-Upacara-dalam-Gerakan-Pramuka.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 178 Tahun 1979 tentang Petunjuk Penyelenggaraan Upacara di dalam Gerakan Pramuka</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[1],
      tags: [{ id: "upacara", name: "upacara" }, { id: "barisan", name: "barisan" }, { id: "pelantikan", name: "pelantikan" }, { id: "sistem-among", name: "sistem among" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-penomoran-gudep-juknis",
      slug: "sistem-penomoran-kwartir-dan-gugus-depan-menurut-juknis-50-2003-cara-membaca-nomor",
      permalinkSlug: "penomoran-gudep-juknis",
      title: "Sistem Penomoran Kwartir dan Gugus Depan (SK 50/2003): Cara Membaca dan Menetapkan Nomor Gudep",
      kind: "artikel",
      excerpt: "Penjelasan Keputusan Kwarnas 50/2003 tentang Sistem Penomoran Kwartir dan Gugusdepan: panjang digit tiap tingkat, siapa yang menetapkan, ganjil untuk putra dan genap untuk putri, nomor gudep di luar negeri, pemekaran, dan penggunaan di lengan seragam.",
      thumbnailUrl: "/images/bacaan/penomoran-kwartir-gudep-rantai-nomor.jpg",
      thumbnailAlt: "Empat papan petunjuk bernomor 09, 0912, 091204, dan 04-017 pada tiang yang makin tinggi, dengan tiang bendera dan tenda di belakangnya.",
      content: `<p>Pernahkah Anda memperhatikan deretan angka pada lengan kanan seragam Pramuka, di bawah nomor kwartir cabang? Angka itu bukan hiasan: ia adalah alamat gugus depan yang disusun menurut sistem tertentu. Aturannya tertulis dalam Keputusan Kwartir Nasional Gerakan Pramuka Nomor 50 Tahun 2003 tentang Sistem Penomoran Kwartir dan Gugusdepan, ditandatangani Ketua Kwarnas H. A. Rivai Harahap (lampiran bertanggal 29 Mei 2003). Saya membaca teks resminya dari situs Kwarnas. Artikel ini menjelaskan cara membaca dan menetapkan nomor, dan di mana aturan lama berbeda dari keadaan sekarang.</p>
<figure><img src="/images/bacaan/penomoran-kwartir-gudep-rantai-nomor.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Empat papan petunjuk bernomor 09, 0912, 091204, dan 04-017 pada tiang yang makin tinggi, dengan tiang bendera dan tenda di belakangnya."><figcaption>Nomor menjadi makin panjang ke bawah: kwarda, kwarcab, kwarran, lalu gugus depan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Kwarda dua digit, kwarcab empat digit, kwarran enam digit, dan gudep lima digit (dua digit kwarran, garis pemisah, tiga digit urut). Gudep putra bernomor ganjil dan putri genap. Nomor dipakai dalam perekaman data, surat-menyurat, dan atribut lengan.</p></aside>
<h2 id="latar">Latar belakang</h2>
<p>Keputusan ini lahir karena pemekaran kwarda dan kwarcab telah mengubah jumlah dan komposisi nomor kode kwartir, dan agar tertib administrasi tercapai. Ia mencabut ketentuan penomoran gudep dalam Keputusan 44/1998 (lampiran II, bab III, butir 3) dan ketentuan di Keputusan 5/1989 tentang Tanda Satuan (bab IV, butir 11), serta memberi masa transisi satu tahun bagi kwartir dan gugus depan. Dasarnya mencakup AD/ART, Keputusan 187/1983 tentang pokok sistem administrasi umum, Keputusan 5/1989, dan Keputusan 44/1998.</p>
<h2 id="struktur">Struktur nomor tiap tingkat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-nomor" tabindex="0">
<table>
<caption id="tabel-nomor">Panjang dan komposisi nomor kode menurut Bab II dan III.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Digit</th><th scope="col">Susunan</th><th scope="col">Contoh ilustrasi</th></tr></thead>
<tbody>
<tr><th scope="row">Kwartir Daerah</th><td>2</td><td>Urutan yang ditetapkan Kwarnas</td><td>09</td></tr>
<tr><th scope="row">Kwartir Cabang</th><td>4</td><td>Kode kwarda + dua digit urutan kwarcab</td><td>0912</td></tr>
<tr><th scope="row">Kwartir Ranting</th><td>6</td><td>Kode kwarda + kode kwarcab + dua digit urutan kwarran</td><td>091204</td></tr>
<tr><th scope="row">Gugus depan</th><td>5</td><td>Dua digit nomor kwarran, garis pemisah, tiga digit urutan gudep dalam kecamatan</td><td>04-017</td></tr>
</tbody>
</table>
</div>
<p>Contoh pada kolom terakhir adalah ilustrasi redaksi untuk membantu membaca, bukan nomor kwartir sebenarnya. Dalam contoh itu, 09 adalah kwarda, 12 kwarcab di dalamnya, 04 kwarran di dalamnya, dan 017 gugus depan dalam kecamatan tersebut.</p>
<h2 id="wewenang">Siapa menetapkan nomor</h2>
<ul>
<li>Kwarnas menetapkan nomor kwarda dan nomor gugus depan Gerakan Pramuka di luar negeri.</li>
<li>Kwarda menetapkan nomor kwarcab dalam wilayahnya.</li>
<li>Kwarcab menetapkan nomor kwarran dan nomor gugus depan dalam wilayahnya.</li>
</ul>
<p>Pembagian ini mengikuti jenjang organisasi yang dijelaskan di <a href="/bacaan/struktur-organisasi-gerakan-pramuka-gugus-depan-kwartir">struktur organisasi gugus depan dan kwartir</a> dan <a href="/bacaan/kwartir-melayani-gugus-depan">kwartir melayani gugus depan</a>.</p>
<h2 id="ganjil-genap">Ganjil untuk putra, genap untuk putri</h2>
<p>Nomor kode untuk gugus depan putra dan putri dibedakan: nomor ganjil untuk gudep putra, dan nomor genap untuk gudep putri. Karena itu satu sekolah yang memiliki gudep putra dan putri akan memegang dua nomor yang berurutan atau berbeda satu, tergantung urutan penetapan kwarcab. Ketentuan putra dan putri terpisah ini sejalan dengan ketentuan dasar gugus depan; lihat pula <a href="/bacaan/gudep-perguruan-tinggi">gugus depan di kampus</a> yang masih mengikuti pola satu gudep putra dan satu putri.</p>
<h2 id="luar-negeri">Gugus depan di luar negeri</h2>
<p>Gugus depan di perwakilan RI di luar negeri dibina langsung Kwarnas. Nomornya tiga digit: satu digit kode wilayah dan dua digit nomor urut dalam benua. Kode wilayah dalam dokumen: 1 Afrika, 2 Arab, 3 Asia-Pasifik, 4 Eurasia, 5 Eropa, dan 6 Amerika. Untuk atribut lengan baju kanan, dipakai lima digit: dua digit nomor kode Kwarnas, garis pemisah, dan tiga digit nomor gudep.</p>
<h2 id="pemekaran">Saat terjadi pemekaran</h2>
<p>Jika kwarda dibentuk lewat pemekaran, nomornya ditetapkan Kwarnas; kwarda lama dan baru lalu menata nomor kwarcab dalam wilayah masing-masing. Jika kwarcab dimekarkan, nomor kwarcab baru ditetapkan kwarda, dan kwarcab menata nomor kwarran dan gudep dalam jajarannya. Prinsipnya: yang menetapkan selalu pihak satu tingkat di atas.</p>
<h2 id="penggunaan">Untuk apa nomor dipakai</h2>
<p>Nomor kode secara keseluruhan dipakai dalam semua perekaman data tentang kwartir dan satuan. Nomor kode kwartir juga dipakai dalam penomoran surat-menyurat sesuai sistem administrasi kwartir. Nomor gudep lima digit dipakai sebagai atribut identifikasi satuan pada lengan baju kanan, di bawah nomor kwarcab. Atribut lain dijelaskan di <a href="/bacaan/tanda-pengenal-pramuka-jenis-fungsi-cara-memahami">tanda pengenal Pramuka</a> dan <a href="/bacaan/atribut-gerakan-pramuka-lambang-bendera-panji-himne-seragam-uu">atribut Gerakan Pramuka</a>.</p>
<h2 id="daftar">Daftar kode kwarda tahun 2003</h2>
<p>Lampiran memuat 31 kode, dari 00 untuk Kwarnas, 01 Nanggroe Aceh Darussalam, 02 Sumatera Utara, 03 Sumatera Barat, 04 Riau, 05 Sumatera Selatan, 06 Jambi, 07 Bengkulu, 08 Lampung, 09 Jawa Barat, 10 DKI Jakarta, 11 Jawa Tengah, 12 DI Yogyakarta, 13 Jawa Timur, 14 Kalimantan Barat, 15 Kalimantan Tengah, 16 Kalimantan Selatan, 17 Kalimantan Timur, 18 Sulawesi Utara, 19 Sulawesi Tengah, 20 Sulawesi Tenggara, 21 Sulawesi Selatan, 22 Bali, 23 Nusa Tenggara Barat, 24 Nusa Tenggara Timur, 25 Maluku, 26 Papua, 27 Banten, 28 Gorontalo, 29 Bangka Belitung, sampai 30 Maluku Utara. Daftar ini adalah keadaan tahun 2003. Provinsi baru yang terbentuk sesudahnya tidak ada dalam daftar, sehingga kode kwarda terbaru perlu dicek ke Kwarnas atau kwarda setempat.</p>
<h2 id="praktik">Praktik bagi pengurus gudep</h2>
<ul>
<li>Pastikan nomor gudep yang tertera di surat keputusan pengesahan sama dengan yang dipakai pada atribut dan formulir pendataan.</li>
<li>Saat mengisi data keanggotaan, tulis nomor lengkap dengan garis pemisah agar tidak tertukar dengan gudep sekecamatan.</li>
<li>Kalau gudep pindah wilayah kecamatan atau kwarcab dimekarkan, tanyakan apakah nomor perlu ditata ulang.</li>
<li>Simpan arsip nomor di buku induk; lihat <a href="/bacaan/administrasi-gugus-depan-buku-dan-dokumen-wajib">administrasi gugus depan</a>.</li>
</ul>
<p>Daftar ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="contoh-baca">Latihan membaca nomor</h2>
<p>Bayangkan sebuah surat dari kwartir bernomor kode 091204. Dua digit pertama (09) menunjukkan kwarda, dua digit berikutnya (12) kwarcab di dalam kwarda itu, dan dua digit terakhir (04) kwarran di dalam kwarcab itu. Gugus depan di kwarran tersebut kemudian diberi nomor 04 diikuti garis pemisah dan tiga digit urutan, misalnya 04-017 untuk gudep putra dan 04-018 untuk gudep putri. Dengan begitu, hanya dengan melihat lengan baju, orang dapat mengetahui bahwa pemakainya berasal dari gugus depan tertentu di kwarran tertentu. Ini juga membantu pendataan: dua gudep di kwarcab berbeda boleh sama-sama memakai nomor 04-017 karena yang membedakan adalah nomor kwarcab di atasnya. Contoh ini hanyalah ilustrasi redaksi untuk memudahkan pemahaman aturan, bukan data kwartir sebenarnya.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Mengapa gudep putra selalu ganjil?</h3>
<p>Itu ketentuan pasal 2: nomor ganjil untuk gudep putra dan genap untuk putri, agar jenis gugus depan terbaca dari nomornya.</p>
<h3>Siapa yang berhak mengubah nomor gudep?</h3>
<p>Kwarcab, karena nomor kwarran dan gudep ditetapkan kwarcab untuk wilayahnya.</p>
<h3>Apakah aturan 2003 masih dipakai?</h3>
<p>Keputusan ini masih tercantum dalam daftar peraturan Kwarnas. Karena ada pemekaran dan kebijakan administrasi yang lebih baru, konfirmasikan format terkini ke kwarcab Anda.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-050-2003-Jukran-Sistem-Penomoran-Kwartir-dan-Gudep.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 50 Tahun 2003 tentang Sistem Penomoran Kwartir dan Gugusdepan</a>, Lampiran I dan daftar nomor kode kwartir.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Contoh nomor adalah ilustrasi redaksi. Periksa ke kwartir untuk nomor resmi.</em></p>`,
      category: categories[6],
      tags: [{ id: "penomoran-gudep", name: "penomoran gudep" }, { id: "kwartir", name: "kwartir" }, { id: "administrasi", name: "administrasi" }, { id: "atribut", name: "atribut seragam" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-ppbn-juknis",
      slug: "pendidikan-pendahuluan-bela-negara-dalam-gerakan-pramuka-menurut-pedoman-28-1996",
      permalinkSlug: "ppbn-pramuka-juknis",
      title: "Pendidikan Pendahuluan Bela Negara dalam Gerakan Pramuka (Pedoman 28/1996): Peran, Materi, dan Contoh Kegiatan",
      kind: "artikel",
      excerpt: "Ringkasan Pedoman Pelaksanaan PPBN dalam Gerakan Pramuka (Keputusan Kwarnas 28/1996): pengertian, enam ciri sasaran, lima peran anggota, materi, metode, contoh kegiatan per golongan, serta catatan bahwa kemampuan awal bela negara tidak bersifat militer.",
      thumbnailUrl: "/images/bacaan/ppbn-halang-rintang-bela-negara.jpg",
      thumbnailAlt: "Lintasan halang rintang dengan simpai berwarna, kerucut slalom, tali pembatas, tiang Merah Putih, dan papan Bela Negara.",
      content: `<p>Istilah bela negara sering terdengar tegas, bahkan militeristik, padahal dokumen resmi Kwartir Nasional tentangnya menegaskan hal sebaliknya: kemampuan awal bela negara bagi Pramuka bersifat psikis dan jasmani, &ldquo;tidak bersifat latihan kemiliteran&rdquo;. Dokumen itu adalah Pedoman Pelaksanaan Pendidikan Pendahuluan Bela Negara (PPBN) dalam Gerakan Pramuka, Keputusan Kwartir Nasional Nomor 028 Tahun 1996, ditetapkan di Jakarta pada 26 Februari 1996 oleh Ketua Kwarnas Letjen TNI (Purn) H. Himawan Soetanto. Saya membacanya langsung dari berkas resmi Kwarnas. Naskahnya mencerminkan konteks 1990-an, sehingga beberapa rujukannya sudah usang; tetapi struktur gagasannya tentang peran, materi, dan evaluasi masih relevan sebagai kerangka program kepramukaan.</p>
<figure><img src="/images/bacaan/ppbn-halang-rintang-bela-negara.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Lintasan halang rintang dengan simpai berwarna, kerucut slalom, tali pembatas, tiang Merah Putih, dan papan Bela Negara."><figcaption>Kemampuan awal bela negara dilatihkan lewat ketangkasan, disiplin, dan kerja sama, bukan latihan militer.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> PPBN tidak menambah materi baru, melainkan meningkatkan intensitas dan kesadaran dalam kegiatan kepramukaan yang sudah ada. Ciri hasilnya: cinta tanah air, sadar berbangsa dan bernegara, yakin akan Pancasila, rela berkorban, dan memiliki kemampuan awal bela negara.</p></aside>
<h2 id="dasar">Dasar dan pengertian</h2>
<p>Dokumen mengacu pada UU 20/1982 jo UU 1/1988 tentang pertahanan keamanan negara, UU 2/1989 tentang Sistem Pendidikan Nasional, serta keputusan bersama Kwarnas dengan Menteri Pertahanan Keamanan tahun 1986 dan 1988. PPBN didefinisikan sebagai pendidikan dasar bela negara untuk menumbuhkan kecintaan pada tanah air, kesadaran berbangsa dan bernegara, keyakinan akan kesaktian Pancasila, kerelaan berkorban, serta kemampuan awal bela negara. PPBN dalam Gerakan Pramuka disebut sebagai salah satu pelaksanaan PPBN di lingkungan pendidikan luar sekolah. Beberapa peraturan yang disebut (UU 20/1982, UU 2/1989, dan penataran P-4) telah digantikan atau dicabut sesudah 1996, sehingga pedoman ini perlu dibaca bersama rujukan hukum terbaru.</p>
<h2 id="ciri">Enam ciri sasaran</h2>
<ol>
<li><strong>Cinta tanah air:</strong> mengenal dan mencintai wilayah nasional sehingga waspada dan siap membelanya.</li>
<li><strong>Sadar berbangsa Indonesia:</strong> membina kerukunan dan persatuan, mencintai budaya bangsa, dan mengutamakan kepentingan bangsa di atas pribadi, keluarga, dan golongan.</li>
<li><strong>Sadar bernegara Indonesia:</strong> menghormati Merah Putih, Indonesia Raya, lambang Garuda Pancasila, kepala negara, dan menaati peraturan.</li>
<li><strong>Yakin akan kesaktian Pancasila</strong> sebagai ideologi negara.</li>
<li><strong>Rela berkorban</strong> waktu, tenaga, pikiran, dan harta untuk kepentingan umum.</li>
<li><strong>Kemampuan awal bela negara:</strong> secara psikis disiplin, ulet, kerja keras, tahan uji, pantang menyerah; secara jasmani sehat dan terampil, tanpa latihan kemiliteran.</li>
</ol>
<h2 id="peran">Lima peran anggota Gerakan Pramuka</h2>
<div class="article-table" role="region" aria-labelledby="tabel-peran-ppbn" tabindex="0">
<table>
<caption id="tabel-peran-ppbn">Peran anggota dalam PPBN menurut Bab III dan contoh dari dokumen.</caption>
<thead><tr><th scope="col">Peran</th><th scope="col">Contoh kegiatan dalam dokumen</th></tr></thead>
<tbody>
<tr><th scope="row">Motivator</th><td>Mengajak melihat keindahan alam, mempelajari struktur pemerintah dan pahlawan nasional, menyanyikan lagu daerah, kegiatan bakti, latihan disiplin dan halang rintang</td></tr>
<tr><th scope="row">Inovator</th><td>Lomba melukis, mengarang, mencipta lagu dan tarian, merancang permainan, hasta karya, kaligrafi</td></tr>
<tr><th scope="row">Penyuluh</th><td>Memberi penyuluhan formal atau lewat obrolan dan tulisan, disesuaikan momentum seperti Hari Proklamasi, Hari Pendidikan, Hari Lingkungan Hidup</td></tr>
<tr><th scope="row">Pemberi contoh</th><td>Pelajar yang tekun, pembina yang jujur dan disiplin, anggota dewasa yang bertanggung jawab di tempat kerja</td></tr>
<tr><th scope="row">Penggerak masyarakat</th><td>Pelestarian alam, mendukung program pemerintah, bakti sosial, Perkemahan Wirakarya, menumbuhkan disiplin dan kewiraswastaan</td></tr>
</tbody>
</table>
</div>
<h2 id="materi">Materi tanpa menambah beban</h2>
<p>Dokumen menegaskan materi PPBN pada dasarnya sudah termasuk materi pendidikan kepramukaan, hanya intensitasnya berbeda; karena itu PPBN disampaikan terintegrasi. Peningkatan dilakukan dengan mematangkan perencanaan dan memantapkan pelaksanaan, bukan menambah beban. Lima kelompok materi dirinci: ketakwaan (diambil dari ajaran agama masing-masing), kecintaan pada tanah air (wawasan nusantara, sejarah dan budaya, kesenian, bela diri tradisional seperti pencak silat, bahasa Indonesia, permainan tradisional, kegiatan bakti, kerajinan, masakan daerah, tanaman obat), kesadaran berbangsa dan bernegara (UUD, hukum, lingkungan, narkoba, lambang negara, upacara adat), keyakinan akan Pancasila, dan kerelaan berkorban lewat pertolongan pada kecelakaan atau bencana serta bumbung kemanusiaan. Kemampuan awal bela negara secara jasmani dilatihkan lewat olahraga, halang rintang, gladi tangguh, latihan indera, kegiatan perkemahan, baris-berbaris, tata upacara, penjelajahan, PPPK, SAR, siskamling, kegiatan air, dan pemadam kebakaran.</p>
<h2 id="metode">Metode</h2>
<p>Metode pokok: edukatif, persuasif (mengajak, bukan memaksa), pragmatis, dan andragogi untuk orang dewasa (dengan dasar bahwa orang dewasa mau belajar bila perlu, sudah punya pengalaman, dan tidak mau digurui). Bagi peserta didik dipakai prinsip dasar dan metode kepramukaan: kesukarelaan, kode kehormatan, sistem beregu, tanda kecakapan, satuan putra dan putri terpisah, penyesuaian perkembangan, kegiatan menarik yang mendidik (cerita pembungkus, nyanyian, variasi), swadaya, dan keprasahajaan. Metode latihan lain: lomba tanpa merugikan orang lain, pangkalan, bermain peran, peragaan, kerja kelompok, dan sistem among. Penjelasan sistem among ada di <a href="/bacaan/sistem-among-pramuka">sistem among</a>.</p>
<h2 id="contoh">Contoh kegiatan dari dokumen</h2>
<ul>
<li><strong>Siaga:</strong> permainan menyusun dan mewarnai gambar Garuda Pancasila secara lomba barung; membuat pesawat kertas; permainan salam dan jabat tangan.</li>
<li><strong>Penggalang:</strong> menyanyikan dan menjelaskan lagu daerah (didahului latihan Indonesia Raya dari bait I sampai III); lomba memasak nasi, sayur, lauk, dan minuman; menanam tanaman buah.</li>
<li><strong>Penegak:</strong> karya tulis tentang pengamalan Pancasila; mengelola tanaman produktif bersama ahli; kunjungan ke museum daerah.</li>
</ul>
<p>Beberapa contoh ini beririsan dengan kegiatan masa kini: kunjungan museum dibahas di <a href="/bacaan/jelajah-sejarah-cagar-budaya">jelajah sejarah cagar budaya</a>, penanaman di <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK penghijauan</a>, dan bakti di <a href="/bacaan/wirakarya-juknis">Perkemahan Wirakarya</a>.</p>
<h2 id="evaluasi">Pengawasan dan evaluasi</h2>
<p>Pengawasan berarti memantau, menyelia, dan menilai, &ldquo;bukan mencari kesalahan&rdquo;. Tolok ukur keberhasilan untuk pembina: teladan yang baik, menaati aturan, mendidik ke arah baik, meningkatkan persatuan, dan hidup sederhana; untuk anggota: sukarela, saling membantu, menjaga persatuan dan kebersihan, disiplin, dan meningkatkan pengetahuan. Evaluasi memakai angket tanpa identitas, cerdas cermat, karya tulis, dan pengamatan pembina. Laporan tertulis mencatat keberhasilan dan hambatan.</p>
<h2 id="catatan">Catatan kritis untuk pembina</h2>
<ul>
<li>Dokumen memuat dua versi usia Penegak dan Pandega (16 sampai 20 dan 21 sampai 25 pada definisi; 16 sampai 21 dan 22 sampai 25 pada bab pola). Keputusan Kwarnas 64/1997 menegaskan penggolongan 7 sampai 10, 11 sampai 15, 16 sampai 20, dan 21 sampai 25 tahun.</li>
<li>Contoh yang memakai P-4 dan Klompencapir tidak berlaku lagi; ganti dengan nilai Pancasila dan program desa masa kini.</li>
<li>Pastikan latihan fisik aman: lihat <a href="/bacaan/manajemen-risiko-juknis">manajemen risiko</a> dan <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</li>
</ul>
<p>Catatan ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah PPBN berarti latihan militer?</h3>
<p>Tidak. Dokumen menyatakan kemampuan awal bela negara secara fisik tidak bersifat latihan kemiliteran dan lebih diutamakan pada pembentukan sikap dan watak.</p>
<h3>Perlukah membuat mata pelajaran PPBN baru di gugus depan?</h3>
<p>Tidak. Pedoman meminta PPBN diintegrasikan ke latihan yang sudah ada dengan meningkatkan intensitasnya.</p>
<h3>Siapa pembinanya?</h3>
<p>Subyek pembinaan adalah pembina, pelatih, dan anggota dewasa, terutama yang pernah mengikuti penataran PPBN, sedangkan obyek pembinaan mencakup semua anggota.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-028-1996-Pedoman-PPBN.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 028 Tahun 1996 tentang Pedoman Pelaksanaan Pendidikan Pendahuluan Bela Negara dalam Gerakan Pramuka</a>.</li>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-064-1997-Penggolongan-Pesdik-Berdasarkan-Usia.pdf">Keputusan Kwarnas 64 Tahun 1997 tentang Penggolongan Peserta Didik Berdasarkan Usia</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "bela-negara", name: "bela negara" }, { id: "ppbn", name: "PPBN" }, { id: "pancasila", name: "Pancasila" }, { id: "halang-rintang", name: "halang rintang" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pelestarian-lingkungan-juknis",
      slug: "pramuka-peduli-pelestarian-lingkungan-hidup-juknis-107-2017-tujuh-m-dan-enam-gerakan-aksi",
      permalinkSlug: "pelestarian-lingkungan-juknis",
      title: "Pramuka Peduli Pelestarian Lingkungan Hidup (Juknis 107/2017): Tujuh M, KAASP, dan Enam Gerakan Aksi",
      kind: "artikel",
      excerpt: "Panduan membaca Juknis Pramuka Peduli Pelestarian Lingkungan Hidup (Keputusan Kwarnas 107/2017): prinsip 7M, kerangka KAASP, pelatihan tematik tiap golongan, enam fokus gerakan aksi, indikator, monitoring, dan TKK Lingkungan Hidup.",
      thumbnailUrl: "/images/bacaan/pelestarian-lingkungan-pilah-sampah-bibit.jpg",
      thumbnailAlt: "Tiga tempat sampah terpilah hijau, kuning, dan biru, komposter, tong air hujan, bedeng sayur, bibit dalam pot, dan penyiram di bawah papan Lingkungan.",
      content: `<p>Banyak gugus depan sudah menanam pohon atau memilah sampah, tetapi jarang punya kerangka yang jelas: apa yang dilatihkan pada Siaga dan apa pada Pandega, bagaimana mengukur hasil, dan apa bedanya pelatihan dengan aksi. Kerangka itu tersedia dalam Petunjuk Teknis Pramuka Peduli Pelestarian Lingkungan Hidup, Keputusan Kwartir Nasional Nomor 107 Tahun 2017, yang ditetapkan di Jakarta pada 31 Maret 2017 oleh Ketua Kwarnas Dr. Adhyaksa Dault, S.H., M.Si. Saya membaca buku petunjuk itu langsung dari situs Kwarnas. Artikel ini merangkum isinya dan menyambungkannya dengan panduan program lingkungan lain di Pramuka.net, seperti <a href="/bacaan/gudep-ramah-lingkungan">gugus depan ramah lingkungan</a> dan <a href="/bacaan/aksi-lingkungan-pramuka">aksi lingkungan Pramuka</a>.</p>
<figure><img src="/images/bacaan/pelestarian-lingkungan-pilah-sampah-bibit.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Tiga tempat sampah terpilah hijau, kuning, dan biru, komposter, tong air hujan, bedeng sayur, bibit dalam pot, dan penyiram di bawah papan Lingkungan."><figcaption>Pelatihan dan aksi saling melengkapi: pilah sampah, kompos, tanam bibit, hemat air.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Program ini menekankan pendidikan lingkungan hidup yang memadukan pengetahuan, kepedulian, sikap, keterampilan, dan partisipasi (KAASP), dijalankan lewat pelatihan tematik per golongan dan gerakan aksi dalam enam fokus, dengan prinsip 7M, partisipatif, dan berkelanjutan.</p></aside>
<h2 id="latar">Latar dan tujuan</h2>
<p>Konsiderans menyebut penyusutan lahan hutan akibat pertumbuhan penduduk dan potensi besar Gerakan Pramuka untuk menjaga, memelihara, dan mengelola lingkungan. Pendahuluan menggambarkan kerusakan daratan, pesisir, dan laut: pencemaran tanah dan sungai, kesulitan air bersih, hilangnya mangrove, abrasi, pemboman terumbu karang, dan perubahan iklim. Tujuannya memberi pedoman bagi kwartir dan satuan dalam pendidikan lingkungan hidup dan gerakan aksi. Dasar hukumnya antara lain UU 12/2010 tentang Gerakan Pramuka, UU 32/2009 tentang perlindungan dan pengelolaan lingkungan hidup, UU 18/2008 tentang pengelolaan sampah, UU 41/1999 tentang kehutanan, dan UU 5/1990 tentang konservasi keanekaragaman hayati. Dokumen juga memuat glosarium panjang, dari ekosistem, konservasi, bank sampah, hingga bioenergi dan mikrohidro.</p>
<h2 id="prinsip">Prinsip 7M, partisipatif, dan berkelanjutan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-7m" tabindex="0">
<table>
<caption id="tabel-7m">Tujuh prinsip dalam Bab II.</caption>
<thead><tr><th scope="col">Prinsip</th><th scope="col">Maknanya</th></tr></thead>
<tbody>
<tr><th scope="row">Mudah</th><td>Praktis dilakukan siapa saja dan kapan saja, menyertakan masyarakat</td></tr>
<tr><th scope="row">Mendidik</th><td>Mengandung pendidikan nyata, termasuk keterampilan dasar hidup</td></tr>
<tr><th scope="row">Manfaat</th><td>Manfaat langsung terasa bagi masyarakat dan Pramuka</td></tr>
<tr><th scope="row">Murah</th><td>Memakai media dan barang yang ada dengan biaya serendah mungkin</td></tr>
<tr><th scope="row">Massal</th><td>Melibatkan masyarakat luas dengan asas gotong royong</td></tr>
<tr><th scope="row">Mitra kerja</th><td>Melibatkan pemerintah, swasta, dan organisasi untuk dukungan teknis dan finansial</td></tr>
<tr><th scope="row">Media massa</th><td>Melibatkan media untuk menyebarkan informasi dan meningkatkan kepedulian</td></tr>
</tbody>
</table>
</div>
<p>Selain itu program harus partisipatif (seluruh elemen Gerakan Pramuka aktif) dan berkelanjutan (terencana dan terus-menerus). Strateginya mengutamakan swadana dan swakelola di gugus depan, kwartir, dewan kerja, saka, dan komunitas Pramuka; memperkuat kapasitas lewat pelatihan; membangun kemitraan; dan memberi dukungan konsultasi, konsolidasi, pendampingan, dan supervisi. Prinsip mitra dan media sejalan dengan <a href="/bacaan/humas-juknis">hubungan masyarakat Gerakan Pramuka</a>.</p>
<h2 id="kaasp">Kerangka KAASP</h2>
<p>Pendidikan lingkungan hidup (PLH) dalam dokumen memadukan pengetahuan (<em>knowledge</em>), kesadaran (<em>awareness</em>), sikap (<em>attitude</em>), keterampilan (<em>skill</em>), dan partisipasi (<em>participation</em>). Tabel penjelasannya menekankan bahwa tanpa perubahan sikap dari dalam diri, pengetahuan dan keahlian tidak berarti banyak, dan bahwa gerakan individu saja tidak cukup sehingga harus ada dorongan melibatkan semua pihak. Kerangka ini berguna sebagai daftar periksa saat merancang sesi: apakah ada bagian yang membangkitkan rasa ingin tahu, memberi informasi, mengubah kebiasaan, melatih keterampilan, dan mengajak orang lain bergerak?</p>
<h2 id="pelatihan">Pelatihan tematik per golongan</h2>
<p>Pelatihan diintegrasikan dalam latihan mingguan atau latihan khusus untuk mencapai TKU dan TKK serta pengetahuan lingkungan. Enam tema: air, sampah, energi, pangan, keanekaragaman hayati, dan kesehatan serta sanitasi. Contoh pada tiap golongan:</p>
<ul>
<li><strong>Siaga:</strong> mematikan keran saat tidak dipakai, menampung air kumur, memakai air bekas untuk menyiram, membawa tempat makan dan minum sendiri, membuat kompos dengan komposter yang tersedia, daur ulang sederhana tanpa alat tajam, mengenal makanan lokal, serta cuci tangan yang baik.</li>
<li><strong>Penggalang:</strong> membuat lubang resapan biopori, kompos sistem takakura, daur ulang dengan menganyam, menghitung penggunaan listrik, mengenali makanan berbahaya (misalnya uji boraks dengan kertas kunyit), pembibitan mangrove dan sayur, serta bioindikator invertebrata untuk kualitas air sungai.</li>
<li><strong>Penegak:</strong> penampungan air hujan, kompos cair, daur ulang skala usaha kecil, bank sampah, audit energi gugus depan, briket dari sampah pertanian, memilih produk ramah lingkungan, proyek wisata edukasi, pencegahan kebakaran hutan dengan sekat bakar, dan terasering lahan gundul.</li>
<li><strong>Pandega:</strong> proyek percontohan bersama masyarakat seperti embung dan penampung air hujan di daerah kering, menginisiasi bank sampah di dekat gudep atau sanggar, dan penyelamatan satwa atau tanaman langka.</li>
<li><strong>Anggota dewasa:</strong> pelatihan konsep dan metode PLH, konservasi air dan limbah, sistem 3R, bank sampah, biota pesisir, mitigasi dan adaptasi perubahan iklim (panel surya, bioenergi, mikrohidro), pengendalian kebakaran hutan, ekowisata, dan pengetahuan lokal.</li>
</ul>
<p>Bandingkan dengan SKK dan TKK di <a href="/bacaan/skk-penghijauan-siaga-sampai-pandega">SKK penghijauan Siaga sampai Pandega</a>.</p>
<h2 id="aksi">Enam fokus gerakan aksi</h2>
<p>Aksi adalah tindakan nyata yang berulang, bukan acara sekali. Enam fokusnya: (1) konservasi, mencakup keanekaragaman hayati, tanah dan air, rehabilitasi lahan kritis, dan kawasan lindung; (2) pengendalian pencemaran air, pesisir, lahan (misalnya mengumpulkan minyak jelantah), dan udara (bersepeda atau jalan kaki); (3) mitigasi dan adaptasi perubahan iklim, termasuk car free day, hemat energi, transportasi hijau, dan kampung iklim; (4) sanitasi dan higienis, seperti cuci tangan, memberantas jentik, dan bebas rokok (lihat <a href="/bacaan/pramuka-anti-tembakau">Gerakan Pramuka Anti Tembakau</a>); (5) ketahanan pangan, seperti makan buah dan pangan lokal serta pertanian organik; dan (6) konsumsi berkelanjutan, termasuk fesyen ramah lingkungan dan waktu luang yang sehat. Contoh aksi di lapangan ada di <a href="/bacaan/proyek-hijau-90-hari-pramuka">proyek hijau 90 hari</a>.</p>
<h2 id="mekanisme">Mekanisme, indikator, dan anggaran</h2>
<p>Mekanisme mengikuti tahapan umum: perencanaan (peserta, materi, tempat, anggaran), pelaksanaan (administrasi, persiapan, jadwal, upacara pembukaan dan penutupan), dan pelaporan kepada instansi terkait. Indikator keberhasilan antara lain pendidikan lingkungan masuk ke rencana kerja kwartir, adanya pelatihan dan kegiatan tematik di tingkat kwartir, saka, dan gudep, tersedianya fasilitator, keterlibatan di tingkat nasional hingga internasional, serta pencapaian TKK Lingkungan Hidup kualifikasi Purwa, Madya, dan Utama. Dana berasal dari swadaya melalui bumbung kemanusiaan, anggaran kwartir, pemerintah, swasta, dan kerja sama tidak mengikat.</p>
<h2 id="monitoring">Pelaporan, monitoring, dan evaluasi</h2>
<p>Setiap kegiatan dilaporkan ke kwartir di atasnya dengan foto pendukung dan tembusan kepada pihak terkait; laporan keuangan terpisah. Monitoring dilakukan periodik, minimal tiga bulan sekali. Evaluasi mencakup proses (perencanaan, pelaksanaan, pengendalian), hasil (termasuk faktor pendukung dan penghambat), dan dampak terhadap citra Gerakan Pramuka. Untuk foto, ingat <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto</a> sebelum dipublikasikan. Atribut kegiatan (topi, kaos, slayer, lencana) boleh dibuat asal tidak bertentangan dengan ketentuan seragam; penghargaan dapat berupa Tiska, Tigor, atau piagam.</p>
<h2 id="praktik">Memulai di gugus depan</h2>
<ul>
<li>Pilih satu tema dari enam, misalnya sampah, dan tetapkan target tiga bulan.</li>
<li>Catat kondisi awal (misalnya berat sampah per latihan) agar dampak terukur.</li>
<li>Libatkan mitra dan orang tua sesuai prinsip massal dan mitra kerja.</li>
<li>Pasang keamanan: sarung tangan, alat pelindung, dan pengawasan saat kerja lapangan; lihat <a href="/bacaan/sembilan-sisi-penilaian-risiko-kegiatan-pramuka">sembilan sisi penilaian risiko</a>.</li>
<li>Arahkan hasil ke TKK Lingkungan Hidup sehingga ada pengakuan bagi anggota.</li>
</ul>
<p>Daftar ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apa beda pelatihan dan aksi?</h3>
<p>Pelatihan mengembangkan kemampuan; aksi adalah tindakan nyata langsung untuk memperbaiki, melindungi, dan mengelola lingkungan, dan sebaiknya rutin.</p>
<h3>Apakah Siaga boleh mendaur ulang dengan gunting?</h3>
<p>Dokumen menyebut pelatihan daur ulang Siaga tanpa alat tajam seperti gunting, pisau, atau alat jahit.</p>
<h3>Seberapa sering monitoring?</h3>
<p>Minimal tiga bulan sekali secara periodik.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-107-2017-Juknis-Pramuka-Peduli-Pelestarian-Lingkungan-Hidup.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 107 Tahun 2017 tentang Petunjuk Teknis Pramuka Peduli Pelestarian Lingkungan Hidup</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[3],
      tags: [{ id: "pelestarian-lingkungan", name: "pelestarian lingkungan" }, { id: "pendidikan-lingkungan", name: "pendidikan lingkungan" }, { id: "pramuka-peduli", name: "Pramuka Peduli" }, { id: "bank-sampah", name: "bank sampah" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-gudep-tergiat-juknis",
      slug: "penilaian-kwartir-dan-gugus-depan-tergiat-menurut-juknis-55-1984-bobot-dan-tata-cara",
      permalinkSlug: "gudep-tergiat-juknis",
      title: "Penilaian Kwartir dan Gugus Depan Tergiat (Juknis 55/1984): Bobot Nilai, Tata Cara, dan Umbul-umbul",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Penilaian Kwartir/Gugusdepan Gerakan Pramuka Tergiat (Keputusan Kwarnas 55/1984): tingkat penilaian, kriteria, kegiatan yang dinilai, bobot angka, tim penilai, dan pelajaran untuk pengelolaan gugus depan masa kini.",
      thumbnailUrl: "/images/bacaan/gudep-tergiat-podium-umbul-umbul.jpg",
      thumbnailAlt: "Podium bernomor satu, dua, dan tiga dengan tiga umbul-umbul emas, perak, dan perunggu di bawah rentang bendera segitiga saat senja.",
      content: `<p>Siapa yang berhak disebut gugus depan tergiat, dan bagaimana menentukannya secara adil? Pertanyaan ini dijawab Kwartir Nasional lewat Petunjuk Penyelenggaraan Penilaian Kwartir/Gugusdepan Gerakan Pramuka Tergiat, Keputusan Nomor 055 Tahun 1984, ditetapkan di Jakarta pada 28 April 1984 oleh Ketua Kwarnas Letjen TNI (Purn) Mashudi. Saya membacanya langsung dari berkas resmi Kwarnas. Dokumen ini lebih tua dari sebagian besar anggota yang kini aktif, dan telah disusul petunjuk lain yang tercantum dalam daftar peraturan (Keputusan 179/2013, yang tidak saya baca). Tetapi sistem bobotnya menarik sebagai contoh bagaimana organisasi menilai mutu pembinaan dengan cara yang terukur.</p>
<figure><img src="/images/bacaan/gudep-tergiat-podium-umbul-umbul.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Podium bernomor satu, dua, dan tiga dengan tiga umbul-umbul emas, perak, dan perunggu di bawah rentang bendera segitiga saat senja."><figcaption>Tergiat I, II, dan III: penghargaan umbul-umbul dan piagam bagi kwartir dan gugus depan berprestasi.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Penilaian dilakukan berjenjang, dimulai dari gugus depan: gudep dinilai kwarran, kwarran dinilai kwarcab, kwarcab dinilai kwarda, dan kwarda dinilai kwarnas. Penilaian memakai data laporan, bobot angka per kegiatan, persentase pencapaian anggota, dan penilaian kualitatif untuk administrasi.</p></aside>
<h2 id="tujuan">Tujuan dan penghargaan</h2>
<p>Dokumen bertujuan memberi dorongan agar kwartir dan gugus depan meningkatkan semangat, kemampuan, dan prestasi kerja demi mutu peserta didik, dengan memberikan tanda penghargaan kepada kwartir atau gugus depan tergiat I, II, dan III di tiap jajaran. Bentuknya umbul-umbul dan piagam Gerakan Pramuka untuk peringkat I, serta piagam untuk peringkat II dan III. Pemberian disertai surat keputusan kwartir yang menilai. Kwarnas memberi penghargaan kepada kwarda tergiat pada akhir masa bakti, saat Musyawarah Nasional; kwarda memberi penghargaan kepada kwarcab tergiat setiap tahun pada peringatan Hari Pramuka; penghargaan bagi kwarran dan gugus depan diatur kwarda dan kwarcab masing-masing.</p>
<h2 id="jenjang">Siapa menilai siapa</h2>
<div class="article-table" role="region" aria-labelledby="tabel-jenjang-nilai" tabindex="0">
<table>
<caption id="tabel-jenjang-nilai">Jenjang penilaian menurut Pt. 8.</caption>
<thead><tr><th scope="col">Yang dinilai</th><th scope="col">Penilai</th><th scope="col">Keterangan</th></tr></thead>
<tbody>
<tr><th scope="row">Gugus depan</th><td>Kwarran, lalu Kwarcab untuk tingkat cabang</td><td>Kwarran mengajukan gudep yang mencapai nilai tergiat I, II, dan III</td></tr>
<tr><th scope="row">Kwartir ranting</th><td>Kwarcab</td><td>Menetapkan kwarran tergiat I, II, dan III</td></tr>
<tr><th scope="row">Kwartir cabang</th><td>Kwarda</td><td>Menetapkan kwarcab tergiat I, II, dan III</td></tr>
<tr><th scope="row">Kwartir daerah</th><td>Kwarnas</td><td>Hasil diumumkan di Musyawarah Nasional</td></tr>
</tbody>
</table>
</div>
<p>Dokumen menegaskan prinsip bahwa penilaian pertama-tama ditujukan kepada gugus depan: jika gugus depan baik, kwartir di atasnya dapat dinilai baik. Hal ini sejalan dengan peran kwartir yang dibahas di <a href="/bacaan/kwartir-melayani-gugus-depan">kwartir melayani gugus depan</a>.</p>
<h2 id="sasaran">Sasaran dan kriteria dasar</h2>
<p>Sasaran penilaian: pelaksanaan kegiatan dan prestasi kerja dalam bidang teknik kepramukaan termasuk pendidikan; bidang kegiatan operasional termasuk saka dan hubungan masyarakat; bidang administrasi, keuangan, dan usaha; pengembangan keanggotaan dan potensi termasuk pendataan; hubungan kerja dengan majelis pembimbing; serta swadaya pembangunan dan pemeliharaan sarana fisik. Prestasi kwartir dinilai dari pembinaan organisasi, pengelolaan, perkembangan gugus depan dalam jumlah dan mutu, serta jumlah dan mutu pembina dan pelatih. Prestasi gugus depan dinilai dari pelaksanaan petunjuk gugus depan, terutama pencapaian TKK wajib dan Pramuka Garuda. Pendidikan moral Pancasila dinilai lebih pada pembentukan sikap dan perilaku melalui TKK, bukan sekadar pengetahuan. Setiap kwartir dan gugus depan harus mampu menyusun program kerja tahunan dan melaksanakan kerja sama dengan instansi pemerintah dan badan lain. Kegiatan yang dibiayai kwartir tertentu tetapi dilaksanakan jajaran di bawahnya dihitung untuk kwartir yang memiliki program dan dananya.</p>
<h2 id="kegiatan-gudep">Kegiatan gugus depan yang dinilai</h2>
<ol>
<li>Musyawarah gugus depan (setahun sekali)</li>
<li>Pesta Siaga</li>
<li>Perkemahan S, G, T, dan D</li>
<li>Lomba Tingkat Regu Penggalang</li>
<li>Gladian Pimpinan Regu</li>
<li>Kegiatan keluar: wisata ke museum dan benda bersejarah, pengembaraan, napak tilas</li>
<li>Peringatan hari besar nasional dan agama</li>
<li>Kegiatan bersama gugus depan lain dan anjangsana</li>
<li>Kegiatan menabung</li>
</ol>
<p>Perkembangan gudep dinilai dari pencapaian SKU dan TKU, SKK dan TKK, serta Pramuka Garuda, ditambah ketertiban administrasi umum dan keuangan serta keberhasilan usaha dana. Beberapa kegiatan ini punya panduan di Pramuka.net: <a href="/bacaan/pesta-siaga-rancangan-sehari">Pesta Siaga</a>, <a href="/bacaan/lomba-tingkat-regu-penggalang">lomba tingkat</a>, <a href="/bacaan/penggalang-garuda">Penggalang Garuda</a>, dan <a href="/bacaan/jelajah-sejarah-cagar-budaya">jelajah sejarah</a>.</p>
<h2 id="bobot">Sistem bobot nilai</h2>
<p>Ada tiga macam bobot. Pertama, bobot per kegiatan: kegiatan yang hanya sekali selama masa bakti (musyawarah, Musppanitera, Jambore, Raimuna, PW, Lomba Tingkat) bernilai 100; kegiatan yang bisa lebih dari sekali (Dianpinru, Dianpinsat, Pesta Siaga, Karang Pamitran, LPK, kursus) bernilai 50; kegiatan yang sering dilakukan (peringatan hari besar, kegiatan ke luar, kegiatan bersama gudep lain) bernilai 10; kegiatan gudep seperti perkemahan S/G/T/D dan bakti masyarakat bernilai 25. Frekuensi mengalikan bobot, misalnya tiga kali dinilai tiga kali bobot, dan kegiatan yang tidak dilaksanakan bernilai nol. Kedua, bobot persentase: pencapaian SKU, TKK wajib, Pramuka Garuda, dan menabung dinilai persentase anggota yang mencapai dibanding jumlah Siaga, Penggalang, Penegak, dan Pandega, sehingga 50 persen bernilai 50; pembinaan saka dinilai dari persentase anggota saka terhadap Penegak dan Pandega. Ketiga, bobot kualitatif sebagai pelengkap untuk pembinaan organisasi, pengelolaan, administrasi, keuangan, swadaya sarana, usaha, dan kemampuan menyusun program kerja: baik 80, cukup 70, sedang 60, dan kurang 50.</p>
<h2 id="tata-cara">Tata cara dan tim penilai</h2>
<p>Penilaian dilakukan setiap tahun berdasarkan laporan pendataan keanggotaan dan potensi, laporan pendidikan dan kegiatan, serta laporan pelaksanaan program kerja tahunan. Dokumen menyebut sejumlah formulir pendataan (model 01/PP untuk gugus depan, model 02 A dan B untuk kwartir, model 01/Diklat dan 02/GP untuk laporan kursus dan kegiatan, dan model 05 untuk administrasi personal). Laporan harus nyata, lengkap, dan tepat waktu. Kwarran meneliti dan menyusun peringkat gudep dari nomor 1 sampai terakhir, lalu kwarcab menentukan gudep dan kwarran tergiat, dan seterusnya sampai Kwarnas. Tim penilai dibentuk di tingkat nasional, daerah, dan cabang oleh Kwarnas, kwarda, dan kwarcab, dan beranggotakan unsur teknik kepramukaan, kegiatan operasional, administrasi dan usaha, baik andalan maupun staf. Pelaksanaan kegiatan yang dinilai dimulai pada April 1984, dan penilaian hasil dimulai pada akhir Maret 1985.</p>
<h2 id="pelajaran">Pelajaran untuk pengelolaan gugus depan</h2>
<ul>
<li><strong>Ukuran jelas mengubah perilaku.</strong> Karena kegiatan dihitung frekuensi dan persentase pencapaian anggotanya, gudep terdorong mencatat dan menuntaskan SKU dan TKK, bukan hanya mengadakan acara.</li>
<li><strong>Kualitas ikut dinilai.</strong> Dokumen meminta pendidikan moral dinilai dari sikap, bukan hafalan, dan administrasi dinilai kualitatif.</li>
<li><strong>Relasi dengan majelis pembimbing dihitung.</strong> Ini selaras dengan <a href="/bacaan/majelis-pembimbing-pramuka-mabigus-mabinas">peran majelis pembimbing</a>.</li>
<li><strong>Data adalah dasar.</strong> Pendataan rutin menjadi syarat; lihat <a href="/bacaan/administrasi-gugus-depan-buku-dan-dokumen-wajib">administrasi gugus depan</a>.</li>
<li><strong>Penghargaan perlu transparan.</strong> Aturan pemberian dan pencabutan penghargaan masa kini ada di <a href="/bacaan/tanda-penghargaan-juknis">tanda penghargaan Gerakan Pramuka</a>.</li>
</ul>
<p>Poin pelajaran adalah saran redaksi, bukan isi keputusan Kwarnas. Hati-hati menjadikan bobot 1984 sebagai patokan baku sekarang: beberapa kegiatan yang disebut (misalnya Musppanitera) jarang dipakai, dan metode penilaian modern dapat berbeda.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Siapa pertama kali dinilai?</h3>
<p>Gugus depan, oleh kwarran. Hasilnya menjadi dasar bagi penilaian tingkat di atasnya.</p>
<h3>Apa hadiah untuk tergiat I?</h3>
<p>Umbul-umbul dan piagam Gerakan Pramuka; peringkat II dan III menerima piagam.</p>
<h3>Apakah dokumen ini masih dipakai?</h3>
<p>Dokumen 1984 masih ada dalam daftar peraturan Kwarnas, bersama Keputusan 179/2013 tentang penilaian kwartir dan gudep tergiat. Karena itu, minta versi terbaru dari kwarcab Anda sebelum memakai angka bobotnya.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Jukran-Penilaian-Kwartir-Gudep-Tergiat.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 055 Tahun 1984 tentang Petunjuk Penyelenggaraan Penilaian Kwartir/Gugusdepan Gerakan Pramuka Tergiat</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "gudep-tergiat", name: "gudep tergiat" }, { id: "penilaian-gudep", name: "penilaian gudep" }, { id: "kwartir", name: "kwartir" }, { id: "penghargaan", name: "penghargaan" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pengawasan-juknis",
      slug: "pengawasan-gerakan-pramuka-menurut-juklak-65-1997-tahap-kertas-kerja-dan-laporan",
      permalinkSlug: "pengawasan-juknis",
      title: "Pengawasan Gerakan Pramuka (Juklak 65/1997): Persiapan, Kertas Kerja, Temuan, dan Laporan",
      kind: "artikel",
      excerpt: "Ringkasan Petunjuk Pelaksanaan Pengawasan Gerakan Pramuka (Keputusan Kwarnas 65/1997): etika petugas, lima tahap tata kerja, kertas kerja dan kertas data temuan, batas waktu laporan, tindak lanjut, dan cara meminjamnya untuk pemeriksaan internal gugus depan.",
      thumbnailUrl: "/images/bacaan/pengawasan-daftar-periksa-kwartir.jpg",
      thumbnailAlt: "Papan Daftar Periksa dengan enam kotak tercentang dan dua belum, di belakang meja berisi buku catatan dan kaca pembesar.",
      content: `<p>Kata &ldquo;pengawasan&rdquo; sering terdengar menakutkan, seolah-olah hanya mencari kesalahan. Dokumen Kwartir Nasional yang mengaturnya justru menekankan tata cara, etika, dan tindak lanjut. Dokumen itu adalah Petunjuk Pelaksanaan Pengawasan Gerakan Pramuka, Keputusan Kwartir Nasional Nomor 65 Tahun 1997, ditetapkan di Jakarta pada 23 April 1997 oleh Ketua Kwarnas H. Himawan Soetanto, sebagai penjabaran operasional dari Petunjuk Penyelenggaraan Pengawasan (Keputusan 12/1997). Saya membacanya langsung dari berkas resmi Kwarnas. Artikel ini merangkum alur kerjanya dan menunjukkan bagian yang masih berguna bagi pengurus gugus depan yang ingin tertib dalam memeriksa program dan keuangan sendiri.</p>
<figure><img src="/images/bacaan/pengawasan-daftar-periksa-kwartir.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan Daftar Periksa dengan enam kotak tercentang dan dua belum, di belakang meja berisi buku catatan dan kaca pembesar."><figcaption>Pengawasan yang baik berjalan dengan daftar periksa: dari persiapan sampai laporan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pengawasan dan pemeriksaan berjalan dalam lima tahap: persiapan, pelaksanaan, pelaporan, tindak lanjut, dan evaluasi. Temuan harus berbasis bukti, ditanggapi pihak yang diperiksa, dan ditindaklanjuti. Petugas terikat Satya dan Darma Pramuka.</p></aside>
<h2 id="latar">Latar dan pengertian</h2>
<p>Dokumen menimbang bahwa petunjuk penyelenggaraan pengawasan perlu dijabarkan menjadi petunjuk yang operasional agar persiapan dan pelaksanaan kegiatan pengawasan lebih cermat dan tertib secara teknis maupun administratif. Pengawasan dipandang sebagai fungsi manajemen yang setara dengan perencanaan, pengorganisasian, dan pelaksanaan, karena pengelolaan tenaga, sarana, dan dana pendidikan hanya bisa tertib bila keempat fungsi seimbang. Dalam pengertian dokumen, pengawasan adalah suatu sistem dan verifikasi adalah subsistemnya: pengawasan melakukan pemeriksaan umum atas aspek program, tenaga, dana, dan sarana di pusat dan daerah, sedangkan verifikasi memeriksa aspek keuangan. Pengawasan fungsional pusat dijalankan Biro Pengawasan; pada kwartir cabang bersifat sampel, aspek keuangan di daerah dibatasi pada pemantauan dana bantuan pemerintah yang disalurkan lewat Kwarnas, dan kegiatan nasional yang berlangsung di daerah, misalnya Perkemahan Wirakarya atau kegiatan saka, ikut diperiksa. Pengawasan daerah memeriksa seluruh jajaran di daerah atas nama ketua kwartir daerah, dan keduanya berkoordinasi.</p>
<h2 id="etika">Etika petugas</h2>
<p>Bab etika singkat tetapi tegas: etika adalah kumpulan nilai atau norma moral yang menjadi pegangan, dan Gerakan Pramuka sudah memiliki kode kehormatan yang menjadi pegangan setiap anggota. Karena itu Tri Satya dan Dasa Darma menjadi landasan petugas pengawasan dan pemeriksaan. Artinya, kejujuran, kesopanan, dan tanggung jawab menjadi bagian dari prosedur, bukan tambahan. Tema ini sejalan dengan <a href="/bacaan/kode-kehormatan-pramuka-per-golongan">kode kehormatan Pramuka per golongan</a>.</p>
<h2 id="persiapan">Tahap persiapan</h2>
<ol>
<li><strong>Menentukan sasaran, ruang lingkup, dan lokasi.</strong> Sasaran adalah unit kerja dan kegiatan; ruang lingkup adalah fungsi manajemen yang diperiksa dan aspek tenaga, dana, sarana; lokasi adalah tempat unit kerja atau kegiatan.</li>
<li><strong>Membentuk tim.</strong> Pengawasan fungsional selalu dilakukan oleh tim, minimal ketua, sekretaris, dan anggota, dengan jumlah disesuaikan sasaran untuk menghindari pemborosan.</li>
<li><strong>Menyusun Program Kerja Pemeriksaan (PKP)</strong> yang memuat sasaran unit, kegiatan, petugas, dan jadwal, sebagai alat pengendali agar pemeriksaan tidak melebar.</li>
<li><strong>Mengumpulkan dan menelaah data, informasi, dan peraturan:</strong> organisasi, program unit, laporan, kebijakan pimpinan, dan keputusan kwartir. Hasilnya menjadi tolok ukur dan melahirkan daftar pertanyaan atau <em>check list</em>.</li>
<li><strong>Menentukan waktu</strong> dengan memperhatikan hari efektif (hindari hari libur) dan lama pemeriksaan agar tidak kurang atau berlebih.</li>
<li><strong>Rapat akhir persiapan</strong> untuk memeriksa ulang PKP, peraturan pendukung, data, instrumen, dan surat tugas pimpinan.</li>
</ol>
<h2 id="pelaksanaan">Tahap pelaksanaan</h2>
<div class="article-table" role="region" aria-labelledby="tabel-pelaksanaan-wasrik" tabindex="0">
<table>
<caption id="tabel-pelaksanaan-wasrik">Langkah pelaksanaan menurut butir 9.</caption>
<thead><tr><th scope="col">Langkah</th><th scope="col">Isi pokok</th></tr></thead>
<tbody>
<tr><th scope="row">Temu awal</th><td>Menyerahkan salinan surat tugas, menyampaikan maksud dan jadwal, meminta penjelasan kebijakan pimpinan unit dan keadaan sosial budaya setempat; dipandang sebagai tata krama masuk ke tempat orang lain</td></tr>
<tr><th scope="row">Pemeriksaan</th><td>Wawancara, observasi lokasi, dan pemeriksaan dokumen; menilai ketaatan pada peraturan; mengumpulkan bukti yang cukup, memenuhi syarat, dan relevan (pernyataan, foto, berita acara, dokumen)</td></tr>
<tr><th scope="row">Kertas Kerja Pemeriksaan (KKP)</th><td>Dokumentasi pemeriksaan yang teliti, lengkap, jelas, ringkas, mudah dibaca, dan hanya memuat hal yang relevan</td></tr>
<tr><th scope="row">Kertas Data Temuan (KDT)</th><td>Memuat penyimpangan, bukti, kesimpulan, rekomendasi, tanggapan unit diperiksa; ditandatangani pemeriksa dan pimpinan unit</td></tr>
<tr><th scope="row">Penelaahan temuan</th><td>Tim mengkaji ulang bukti dan relevansi aturan sebelum KDT dikonfirmasikan</td></tr>
<tr><th scope="row">Temu akhir</th><td>Melaporkan temuan dan hal positif, meminta tanggapan, dan berterima kasih atas kerja sama</td></tr>
</tbody>
</table>
</div>
<p>Perhatikan dua hal yang jarang ditemukan di praktik sehari-hari. Pertama, hal-hal positif ikut dilaporkan pada temu akhir. Kedua, KDT tidak berhenti pada tuduhan: ia mensyaratkan bukti, kesimpulan, saran, dan tanggapan pihak yang diperiksa, sehingga penilaian tidak sepihak.</p>
<h2 id="pelaporan">Pelaporan</h2>
<p>Laporan Hasil Pemeriksaan (LHP) dibuat tertulis oleh ketua tim, bersumber dari KKP dan KDT, dengan kalimat sederhana, memuat temuan, kesimpulan, dan saran, serta ditulis wajar berdasarkan fakta, bukan anggapan. LHP disampaikan Biro Pengawasan kepada Ketua Kwarnas melalui sekretaris jenderal dengan tembusan kepada andalan urusan pengawasan dan unit yang relevan. Batas waktu: laporan lisan paling lambat satu hari setelah petugas tiba kembali di tempat kerja, dan laporan tertulis paling lambat tujuh hari. Dokumentasinya satu salinan disimpan Biro Pengawasan bersama KKP, semua KDT, dan bukti fisik.</p>
<h2 id="tindak-lanjut">Tindak lanjut dan evaluasi</h2>
<p>Dokumen menyatakan tujuan pengawasan hanya tercapai bila laporan ditindaklanjuti. Temuan wajib ditindaklanjuti pimpinan unit sesuai rekomendasi. Pemantauan dilakukan dengan meneliti laporan unit, meneliti jurnal hasil pengawasan dalam periode tertentu, dan memeriksa langsung ke unit saat program monitoring, serta dengan mengingatkan kembali rekomendasi yang belum dijalankan. Rapat evaluasi tim setelah pekerjaan selesai menilai pelaksanaan PKP, instrumen yang dipakai, kendala petugas, dan kesan unit yang diperiksa, sebagai bahan memperbaiki PKP dan instrumen berikutnya. Dokumen menutup dengan catatan bahwa petunjuk teknis pengawasan akan menyusul.</p>
<h2 id="gudep">Menerapkannya di gugus depan</h2>
<p>Dokumen ini ditujukan bagi petugas pengawas kwartir, bukan pembina gugus depan. Namun alurnya dapat dipinjam untuk pemeriksaan internal, misalnya sebelum musyawarah atau pelaporan kepada majelis pembimbing. Saran redaksi:</p>
<ul>
<li>Tunjuk tim kecil tiga orang: ketua, sekretaris, anggota, dan tentukan sasaran (misalnya keuangan kas gugus depan atau pencapaian SKU).</li>
<li>Susun daftar periksa dari aturan yang berlaku, antara lain <a href="/bacaan/administrasi-gugus-depan-buku-dan-dokumen-wajib">buku dan dokumen wajib gugus depan</a> dan <a href="/bacaan/keuangan-dan-kekayaan-gerakan-pramuka-ad-art">ketentuan keuangan</a>.</li>
<li>Kumpulkan bukti (kuitansi, daftar hadir, foto yang aman menurut <a href="/bacaan/cek-foto-kegiatan-pramuka">tiga cek foto</a>) dan catat dalam lembar ringkas.</li>
<li>Minta tanggapan pengurus sebelum menyimpulkan.</li>
<li>Buat laporan singkat dengan temuan, saran, dan penanggung jawab tindak lanjut, lalu cek kembali dalam sebulan.</li>
</ul>
<p>Pemeriksaan internal ini adalah ilustrasi redaksi, bukan kewajiban dari keputusan Kwarnas. Hubungkan dengan <a href="/bacaan/manajemen-risiko-juknis">manajemen risiko</a> agar temuan memengaruhi perencanaan, dan lihat <a href="/bacaan/gudep-tergiat-juknis">penilaian gugus depan tergiat</a> untuk contoh sistem nilai.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apa beda pengawasan dan verifikasi?</h3>
<p>Menurut dokumen, pengawasan adalah sistem yang memeriksa program, tenaga, dana, dan sarana; verifikasi adalah subsistem yang memeriksa aspek keuangan.</p>
<h3>Seberapa cepat laporan harus dibuat?</h3>
<p>Lisan paling lambat sehari dan tertulis paling lambat tujuh hari setelah petugas kembali.</p>
<h3>Apakah dokumen ini masih berlaku?</h3>
<p>Berkasnya masih tercantum dalam daftar peraturan Kwarnas. Karena struktur organisasi telah berubah (misalnya Badan Pemeriksa Keuangan di setiap tingkat), tanyakan kepada kwartir pedoman pengawasan terbaru.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-065-1997-Pengawasan-Gerakan-Pramuka.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 65 Tahun 1997 tentang Petunjuk Pelaksanaan Pengawasan Gerakan Pramuka</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "pengawasan", name: "pengawasan" }, { id: "pemeriksaan", name: "pemeriksaan" }, { id: "kwartir", name: "kwartir" }, { id: "akuntabilitas", name: "akuntabilitas" }, { id: "jukran-kwarnas", name: "Juklak Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pokok-organisasi-juknis",
      slug: "pokok-pokok-organisasi-gerakan-pramuka-menurut-juknis-220-2007-struktur-musyawarah-garis-hubungan",
      permalinkSlug: "pokok-organisasi-juknis",
      title: "Pokok-Pokok Organisasi Gerakan Pramuka (SK 220/2007): Struktur, Musyawarah, dan Garis Hubungan",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Penyelenggaraan Pokok-Pokok Organisasi Gerakan Pramuka (Keputusan Kwarnas 220/2007): tugas pokok, struktur lima tingkat, badan kelengkapan kwartir, susunan pembina gudep, masa musyawarah, dan empat garis hubungan.",
      thumbnailUrl: "/images/bacaan/pokok-organisasi-struktur-berjenjang.jpg",
      thumbnailAlt: "Papan struktur berjenjang lima kotak berwarna dari Kwarnas sampai Gugus Depan dengan keterangan masa musyawarah lima dan tiga tahun.",
      content: `<p>Setiap pengurus kwartir dan pembina gugus depan perlu memahami peta organisasinya sendiri: siapa membina siapa, kapan musyawarah diadakan, siapa yang memilih ketua, dan lewat jalur mana laporan mengalir. Peta itu diringkas dalam Petunjuk Penyelenggaraan Pokok-Pokok Organisasi Gerakan Pramuka, Keputusan Kwartir Nasional Nomor 220 Tahun 2007, ditetapkan di Jakarta pada 23 November 2007 oleh Ketua Kwarnas Prof. DR. Dr. H. Azrul Azwar, MPH, yang mencabut Keputusan 182/2006. Saya membacanya langsung dari berkas resmi di situs Kwarnas. Dokumen ini lahir sebelum UU 12/2010 dan perubahan AD/ART sesudahnya; karena itu artikel ini menandai bagian yang perlu dicek dengan ketentuan terbaru seperti <a href="/bacaan/struktur-organisasi-gerakan-pramuka-ad-art-2023">struktur organisasi menurut AD/ART 2023</a>.</p>
<figure><img src="/images/bacaan/pokok-organisasi-struktur-berjenjang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan struktur berjenjang lima kotak berwarna dari Kwarnas sampai Gugus Depan dengan keterangan masa musyawarah lima dan tiga tahun."><figcaption>Lima tingkat organisasi dengan musyawarah lima tahun untuk kwartir tinggi dan tiga tahun untuk ranting dan gugus depan.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Gerakan Pramuka dijalankan oleh kwartir (nasional, daerah, cabang, ranting) dan oleh gugus depan serta saka di pangkalan peserta didik. Majelis pembimbing ada di tiap tingkat, musyawarah menjadi lembaga tertinggi, dan hubungan antarpihak diatur dalam empat garis.</p></aside>
<h2 id="pengertian">Pengertian kunci</h2>
<p>Dokumen mendefinisikan kepanduan, kepramukaan, Gerakan Pramuka, kaum muda (7 sampai 25 tahun), Prinsip Dasar dan Metode Kepramukaan, kode kehormatan, kwartir, musyawarah, dan satuan: perindukan, pasukan, ambalan, dan racana masing-masing paling banyak 40 orang. Golongan usia: Siaga 7 sampai 10 tahun, Penggalang 11 sampai 15, Penegak 16 sampai 20, dan Pandega 21 sampai 25 tahun. Kwartir adalah pengurus Gerakan Pramuka di tiap tingkat wilayah pemerintahan dari pusat sampai daerah, dan gugus depan adalah kesatuan organik terdepan sebagai wadah penghimpun anggota. Rincian golongan lebih lanjut dibahas di <a href="/bacaan/golongan-pramuka-siaga-penggalang-penegak-pandega">golongan Pramuka</a>.</p>
<h2 id="tugas">Tugas pokok dan fungsi</h2>
<p>Tugas pokok: menyelenggarakan kepramukaan bagi kaum muda untuk menumbuhkan tunas bangsa yang lebih baik, bertanggung jawab, mampu membina dan mengisi kemerdekaan, serta membangun dunia yang lebih baik. Pelaksanaannya di tingkat nasional oleh Kwarnas, provinsi oleh Kwarda, kabupaten atau kota oleh Kwarcab, kecamatan oleh Kwarran, dan di wilayah serta pangkalan peserta didik oleh gugus depan dan saka. Fungsinya sebagai lembaga pendidikan nonformal di luar sekolah dan keluarga yang berlandaskan sistem among dan menerapkan prinsip dasar, metode kepramukaan, dan motto.</p>
<h2 id="struktur">Struktur organisasi</h2>
<p>Struktur mencakup majelis pembimbing, badan pemeriksa keuangan, kwartir (pimpinan, pimpinan harian, bidang termasuk andalan urusan), koordinator gugus depan, gugus depan dan saka, serta badan kelengkapan kwartir: dewan kehormatan, lembaga pendidikan kader, dewan kerja Penegak dan Pandega, pimpinan saka, pembantu andalan, badan usaha, dan satuan kegiatan; semuanya didukung staf kwartir.</p>
<div class="article-table" role="region" aria-labelledby="tabel-pokok-org" tabindex="0">
<table>
<caption id="tabel-pokok-org">Pengurus, musyawarah, dan ketua majelis pembimbing tiap tingkat.</caption>
<thead><tr><th scope="col">Tingkat</th><th scope="col">Musyawarah</th><th scope="col">Ketua Majelis Pembimbing</th><th scope="col">Pengesahan pengurus</th></tr></thead>
<tbody>
<tr><th scope="row">Nasional</th><td>Munas, 5 tahun</td><td>Presiden</td><td>Dikukuhkan Mabinas, masa bakti 5 tahun</td></tr>
<tr><th scope="row">Daerah</th><td>Musda, 5 tahun</td><td>Gubernur</td><td>SK Ketua Kwarnas, 5 tahun</td></tr>
<tr><th scope="row">Cabang</th><td>Mucab, 5 tahun</td><td>Bupati atau Wali Kota</td><td>SK Ketua Kwarda, 5 tahun</td></tr>
<tr><th scope="row">Ranting</th><td>Musran, 3 tahun</td><td>Camat</td><td>SK Ketua Kwarcab, 3 tahun</td></tr>
<tr><th scope="row">Gugus depan</th><td>Mugus, 3 tahun</td><td>Dipilih dari anggota Mabigus</td><td>Pembina gudep mengelola kolektif, masa bakti 3 tahun, bertanggung jawab kepada Mugus</td></tr>
</tbody>
</table>
</div>
<p>Ketua kwartir ditetapkan musyawarah dan dilantik ketua presidium pimpinan musyawarah; pengurus dibentuk lewat tim formatur. Ketua Majelis Pembimbing Saka dijabat pejabat lembaga atau instansi terkait. Peran majelis dijelaskan di <a href="/bacaan/majelis-pembimbing-pramuka-mabigus-mabinas">majelis pembimbing</a>. Badan Pemeriksa Keuangan dibentuk musyawarah, independen, minimal tiga orang dari unsur majelis pembimbing, kwartir, dan kwartir jajaran bawahnya, ditambah staf yang menguasai keuangan, dengan bantuan akuntan publik.</p>
<h2 id="gudep">Gugus depan, koordinator, dan pembina</h2>
<ul>
<li>Gugus depan adalah pangkalan peserta didik; anggota putra dan putri dihimpun dalam gudep terpisah yang berdiri sendiri; anggota penyandang disabilitas dapat membentuk gudep tersendiri.</li>
<li>Gugus depan lengkap terdiri atas satu perindukan Siaga, satu pasukan Penggalang, satu ambalan Penegak, dan satu racana Pandega.</li>
<li>Gudep di satu desa atau kelurahan dikoordinasikan Koordinator Gudep yang dipilih dari para ketua gudep dalam musyawarah ranting untuk masa bakti 3 tahun dan secara ex-officio menjadi andalan ranting.</li>
<li>Gudep dikelola kolektif oleh Pembina Gudep: ketua dibantu pembina satuan dan pembantu pembina satuan, masa bakti 3 tahun.</li>
<li>Susunan pembina: Siaga satu pembina dan tiga pembantu per perindukan; Penggalang satu pembina dan dua pembantu per pasukan; Penegak satu pembina dan satu pembantu per ambalan; Pandega satu pembina per racana.</li>
</ul>
<p>Ketentuan gugus depan di kampus dibahas di <a href="/bacaan/gudep-perguruan-tinggi">gugus depan di kampus</a>, dan penomorannya di <a href="/bacaan/penomoran-gudep-juknis">penomoran kwartir dan gugus depan</a>.</p>
<h2 id="kelengkapan">Badan kelengkapan kwartir</h2>
<p>Dewan Kehormatan menilai sikap dan perilaku anggota terkait pelanggaran kode kehormatan dan menilai jasa untuk tanda penghargaan (lihat <a href="/bacaan/tanda-penghargaan-juknis">tanda penghargaan</a>). Lembaga Pendidikan Kader (Lemdika) menyelenggarakan pendidikan kader lewat kursus dan pelatihan serta pendataan. Dewan Kerja Penegak dan Pandega membantu menggerakkan, merencanakan kegiatan, dan menyelenggarakan musyawarah Penegak dan Pandega (lihat <a href="/bacaan/dewan-kerja-pramuka-dkr-dkc-dkd-dkn">dewan kerja Pramuka</a>). Pimpinan saka memberi bimbingan moril, material, finansial, organisatoris, dan teknis serta menyalurkan petunjuk teknis dari tingkat nasional ke ranting. Badan usaha kwartir memanfaatkan sarana untuk mencari dana, dan satuan kegiatan dibentuk sesuai situasi setempat untuk bakti masyarakat dan penyaluran minat. Kwartir ranting tidak membentuk bidang.</p>
<h2 id="tugas-pengurus">Tugas pengurus kwartir</h2>
<p>Pola tugasnya serupa di tiap tingkat: memimpin Gerakan Pramuka selama masa bakti; melaksanakan AD/ART dan keputusan musyawarah serta kwartir di atasnya; membina kwartir di bawahnya, gugus depan, dan saka; bekerja sama dengan majelis pembimbing, instansi pemerintah, swasta, dan organisasi masyarakat; melaporkan perkembangan ke tingkat di atas dengan tembusan; menyampaikan laporan pertanggungjawaban kepada musyawarah; dan membuat laporan tahunan termasuk keuangan untuk majelis pembimbing dan rapat kerja. Pembina gudep bertugas memimpin gudep, meningkatkan jumlah dan mutu anggota, mengembangkan organisasi, perlengkapan, dan keuangan, menyelenggarakan pendidikan kepramukaan, memimpin pembina satuan, dan bekerja sama dengan majelis pembimbing, orang tua, dan tokoh masyarakat.</p>
<h2 id="garis">Empat garis hubungan</h2>
<ol>
<li><strong>Garis bimbingan dan bantuan:</strong> dari Presiden, gubernur, bupati atau wali kota, camat, dan tokoh masyarakat selaku ketua majelis pembimbing kepada kwartir dan gugus depan pada tingkatnya.</li>
<li><strong>Garis pembinaan dan pengendalian:</strong> Kwarnas ke Kwarda, Kwarda ke Kwarcab, Kwarcab ke Kwarran, Kwarran ke koordinator gudep, gudep, dan saka.</li>
<li><strong>Garis bimbingan teknis:</strong> pimpinan saka dari tingkat nasional ke daerah, cabang, ranting, lalu ke pamong saka, serta koordinator gudep ke gudep.</li>
<li><strong>Garis perwakilan:</strong> kwartir dan majelis pembimbing, serta pembina gudep dan mabigus, mengirim wakil ke musyawarah.</li>
</ol>
<p>Struktur ini membantu menjawab pertanyaan praktis, misalnya ke mana mengirim laporan tahunan gudep (koordinator gudep, kwartir ranting, tembusan kwartir cabang) dan siapa yang memberi petunjuk teknis saka. Untuk gambaran tugas kwartir cabang secara rinci lihat <a href="/bacaan/kwarcab-juknis">organisasi dan tata kerja kwartir cabang</a>.</p>
<h2 id="catatan">Catatan penting</h2>
<ul>
<li>Struktur dan istilah dalam dokumen 2007 telah mengalami penyesuaian pasca UU 12/2010 dan AD/ART terbaru; periksa naskah AD/ART yang berlaku.</li>
<li>Dokumen menetapkan Kepala Negara sebagai Pramuka Utama dan Presiden sebagai Ketua Mabinas.</li>
<li>Masa bakti dan penyebutan badan dapat berbeda di AD/ART terbaru, misalnya tentang dewan kehormatan dan badan pemeriksa keuangan.</li>
</ul>
<p>Catatan ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Siapa memilih Koordinator Gudep?</h3>
<p>Para ketua gudep dalam musyawarah ranting, untuk masa bakti 3 tahun, dan statusnya ex-officio sebagai andalan ranting.</p>
<h3>Berapa kali musyawarah diadakan?</h3>
<p>Munas, Musda, dan Mucab sekali dalam lima tahun; Musran dan Musyawarah Gugus Depan sekali dalam tiga tahun.</p>
<h3>Apakah kwartir ranting punya bidang?</h3>
<p>Tidak. Dokumen menyatakan kwarran tidak membentuk bidang dan hanya membentuk andalan ranting urusan.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-220-2007-Pokok-Pokok-Organisasi-Gerakan-Pramuka.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 220 Tahun 2007 tentang Petunjuk Penyelenggaraan Pokok-Pokok Organisasi Gerakan Pramuka</a>, Lampiran I dan II.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa AD/ART dan petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "organisasi", name: "organisasi" }, { id: "struktur-organisasi", name: "struktur organisasi" }, { id: "musyawarah", name: "musyawarah" }, { id: "kwartir", name: "kwartir" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-pembina-adi-juknis",
      slug: "kecakapan-pembina-pramuka-adi-menurut-juklak-019-1996-menulis-buku-lulus-ujian-dan-pelantikan",
      permalinkSlug: "pembina-adi-juknis",
      title: "Kecakapan Pembina Pramuka Adi (Juklak 019/1996): Menulis Buku, Pendampingan, Ujian, dan Pelantikan",
      kind: "artikel",
      excerpt: "Ringkasan Petunjuk Pelaksanaan Kecakapan Pembina Pramuka Adi (Keputusan Kwarnas 019/1996): tujuan, peserta dan syarat, prosedur tiga topik, waktu enam sampai dua belas bulan, panjang tulisan, tim penguji, dan catatan penerapannya.",
      thumbnailUrl: "/images/bacaan/pembina-adi-menulis-buku.jpg",
      thumbnailAlt: "Meja tulis di padang rumput dengan tumpukan buku berwarna, buku terbuka, buku catatan, lentera, dan papan Pembina Adi menulis buku.",
      content: `<p>Banyak pembina belajar dari kursus, tetapi jalur lain yang jarang diketahui adalah menulis buku. Gerakan Pramuka pernah menetapkan jenjang kecakapan bagi pembina yang berhasil menulis buku untuk memperkaya pustaka Gerakan: Kecakapan Pembina Pramuka Adi. Aturannya ada dalam Petunjuk Pelaksanaan Kecakapan Pembina Pramuka Adi, Keputusan Kwartir Nasional Nomor 019 Tahun 1996. Salinan yang saya baca dari situs Kwarnas memuat dua tanggal: lembar keputusan bertanggal 13 Januari 1997 dan lampiran bertanggal Jakarta, 31 Januari 1996; keduanya ditandatangani Ketua Kwarnas H. Himawan Soetanto. Saya mencatat perbedaan ini apa adanya. Artikel ini merangkum isi dokumen dan menyarankan bagaimana semangatnya bisa dipakai oleh pembina masa kini.</p>
<figure><img src="/images/bacaan/pembina-adi-menulis-buku.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Meja tulis di padang rumput dengan tumpukan buku berwarna, buku terbuka, buku catatan, lentera, dan papan Pembina Adi menulis buku."><figcaption>Kecakapan Pembina Adi diraih lewat penulisan buku yang dibimbing dan diuji.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Pembina Pramuka Adi adalah pembina yang berhasil menulis buku, lulus ujian tim penguji, dan dilantik Kwartir Nasional. Ia bukan jenjang kursus formal, melainkan jenjang kecakapan. Tulisan minimal 100 halaman kwarto atau 5.000 kata, dengan pendampingan 6 sampai 12 bulan.</p></aside>
<h2 id="latar">Latar dan tujuan</h2>
<p>Dokumen menimbang bahwa Gerakan Pramuka perlu mendorong pembina dan pelatih pembina untuk meningkatkan kemampuan, keterampilan, dan pengetahuan, dan bahwa peningkatan itu berdampak positif bagi mutu peserta didik. Untuk menghargai kemahiran anggota dewasa, ditetapkanlah Kecakapan Pembina Pramuka Adi. Pendahuluan menyebut berbagai cara belajar: mengikuti kursus, pertemuan ilmiah, dan kegiatan khas kepramukaan; membaca buku dan majalah; serta menulis buku, gagasan, dan pengalaman lapangan. Penulisan yang diawali pengamatan sederhana, analisis, dan pencarian solusi terbaik diharapkan menjadi acuan bagi pembina lain.</p>
<p>Sasarannya memberi kesempatan menuangkan kemampuan, gagasan, pengetahuan, dan pengalaman dalam tulisan, serta menanamkan budaya membaca, mengumpulkan bahan dan data, lalu menulis naskah bermutu. Tujuannya meningkatkan mutu anggota dewasa, memberi penghargaan atas usaha meningkatkan diri, dan mengisi koleksi pustaka Gerakan Pramuka.</p>
<h2 id="pengertian">Apa itu Pembina Pramuka Adi</h2>
<p>Pembina Pramuka Adi adalah pembina yang telah mencapai suatu kecakapan lewat penulisan buku, dinyatakan lulus oleh tim penguji, dan dilantik Kwartir Nasional. Dokumen menegaskan bahwa kecakapan ini bukan jenjang kursus formal, melainkan jenjang kecakapan bagi pembina. Dengan kata lain, ia berada di luar jalur kursus pembina mahir dan lanjutan yang dibahas di <a href="/program/kursus-pembina">program kursus pembina</a>.</p>
<h2 id="peserta">Peserta dan syarat</h2>
<div class="article-table" role="region" aria-labelledby="tabel-adi" tabindex="0">
<table>
<caption id="tabel-adi">Peserta, syarat, dan kewajiban menurut Bab III.</caption>
<thead><tr><th scope="col">Aspek</th><th scope="col">Ketentuan</th></tr></thead>
<tbody>
<tr><th scope="row">Peserta</th><td>Pembina Mahir yang masih aktif di gugus depan; pelatih pembina yang masih aktif; anggota dewasa lain yang pernah menjadi pembina gudep dan pernah dilantik sebagai Pembina Mahir</td></tr>
<tr><th scope="row">Syarat</th><td>Pernah dilantik Pembina Mahir; mengajukan permohonan; mengisi formulir; melunasi biaya pendampingan per semester; membayar uang ujian setelah tulisan dinyatakan layak diuji; bersedia menulis dengan bimbingan tim</td></tr>
<tr><th scope="row">Kewajiban setelah lulus</th><td>Menyerahkan satu eksemplar buku siap cetak kepada Kwarnas; mengamalkan atau menyebarluaskan hasil tulisannya</td></tr>
</tbody>
</table>
</div>
<h2 id="prosedur">Prosedur penulisan</h2>
<ol>
<li>Peserta mengajukan tiga topik dan tiga judul disertai kerangka bahasan singkat.</li>
<li>Tim memilih satu topik dan judul sebagai tulisan yang disetujui.</li>
<li>Selama penulisan, peserta mendapat bimbingan, pengarahan, dan konsultasi dari pendamping yang ditunjuk.</li>
<li>Waktu penulisan dengan bimbingan 6 sampai 12 bulan; lebih dari 12 bulan dianggap tidak berhasil, dan peserta boleh mendaftar kembali dengan prosedur yang sama.</li>
<li>Hasil tulisan diajukan ke tim penguji setelah mendapat persetujuan pendamping untuk menentukan jadwal ujian.</li>
</ol>
<h2 id="teknik">Teknik penulisan</h2>
<p>Tulisan disajikan secara populer tanpa meninggalkan segi ilmiah agar mudah dipahami semua tingkatan anggota. Isi minimal: pendahuluan (latar belakang, alasan memilih topik, tujuan), tinjauan (data, bahan banding, faktor penghambat dan penunjang), materi (pembahasan, analisis, gagasan), dan penutup (kesimpulan, saran, dan daftar pustaka). Panjang minimal 100 halaman kertas kwarto dengan spasi satu setengah, atau sekitar 5.000 kata. Peserta boleh memakai pedoman penulisan yang lazim di masyarakat bila disetujui pendamping.</p>
<h2 id="tim">Tim pendamping dan penguji</h2>
<p>Kwarnas membentuk satu Tim Pendamping dan Penguji lewat keputusan, dengan penasihat, ketua, ketua harian, sekretaris, dan anggota yang dijabat andalan serta pembantu andalan nasional, dibantu staf kwartir. Tugasnya menyelenggarakan kegiatan penulisan, mendampingi peserta, menguji, mengajukan hasil ujian kepada Ketua Kwarnas, dan menetapkan kriteria, bobot, dan penilaian dalam aturan tersendiri. Pada ujian, dua pertiga anggota tim wajib hadir. Keputusan berhasil atau tidak ditentukan oleh lebih dari setengah jumlah penguji. Tulisan siap cetak diserahkan ke Kwarnas untuk disahkan, lalu sertifikat dan atribut diserahkan dalam pelantikan oleh Ketua Kwarnas atau andalan yang ditunjuk. Tim dapat membatasi jumlah peserta per tahun demi menjaga mutu.</p>
<h2 id="relevansi">Mengapa gagasan ini masih berguna</h2>
<p>Dokumen 1996 lahir sebelum era blog dan media sosial, tetapi logikanya sederhana: pembina yang menulis akan lebih teliti mengamati, menganalisis, dan membagikan pengalaman. Saran redaksi untuk pembina masa kini, di luar ketentuan dokumen:</p>
<ul>
<li>Mulai dengan catatan refleksi setiap selesai latihan: apa yang berhasil, apa yang gagal, dan alasannya.</li>
<li>Kumpulkan catatan itu menjadi tema, misalnya melatih pemimpin regu atau mengelola kegiatan, seperti yang dicontohkan di <a href="/bacaan/melatih-pemimpin-regu-penggalang">melatih pemimpin regu Penggalang</a>.</li>
<li>Bagikan di forum pertemuan pembina, misalnya <a href="/bacaan/temu-pembina-pasar-belajar">temu pembina</a>, atau di media lokal (<a href="/bacaan/kwartir-dan-media-lokal">kwartir dan media lokal</a>).</li>
<li>Pastikan foto dan data anak dalam tulisan aman; lihat <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</li>
<li>Tanyakan kepada kwartir apakah jalur kecakapan Pembina Adi masih dibuka; dokumen ini berasal dari 1996 dan tidak ada jaminan masih diselenggarakan.</li>
</ul>
<p>Daftar di atas adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="contoh-topik">Contoh pemilihan topik</h2>
<p>Dokumen meminta tiga usulan topik beserta kerangka singkat, tetapi tidak memberi contoh judul. Sebagai gambaran redaksi, topik yang kuat biasanya lahir dari masalah nyata yang berulang di gugus depan: bagaimana mempertahankan anggota Penggalang yang pindah ke Penegak, bagaimana menyusun program latihan yang memanfaatkan lingkungan sekitar sekolah, atau bagaimana mengelola dana gugus depan secara transparan. Setiap usulan sebaiknya memuat pertanyaan inti, data apa yang akan dikumpulkan (misalnya daftar hadir tiga tahun terakhir), dan siapa pembaca yang dituju. Dengan begitu, tim yang memilih satu dari tiga topik dapat menilai mana yang paling bermanfaat bagi Gerakan dan paling realistis diselesaikan dalam batas dua belas bulan. Contoh ini hanya ilustrasi redaksi untuk menjelaskan cara berpikirnya, bukan daftar topik resmi.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Apakah Pembina Adi sama dengan Pembina Mahir?</h3>
<p>Tidak. Pembina Mahir diperoleh lewat kursus; Pembina Adi adalah jenjang kecakapan lewat penulisan buku dan syaratnya sudah dilantik sebagai Pembina Mahir.</p>
<h3>Berapa lama batas menulis?</h3>
<p>Enam sampai dua belas bulan dengan pendampingan; melewati dua belas bulan dianggap tidak berhasil.</p>
<h3>Apakah jalur ini masih ada?</h3>
<p>Dokumen masih tercantum dalam daftar peraturan Kwarnas, tetapi pelaksanaan terkini perlu dikonfirmasi kepada Kwarnas.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-019-1996-Juklak-Kecakapan-Pembina-Pramuka-Adi.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 019 Tahun 1996 tentang Petunjuk Pelaksanaan Kecakapan Pembina Pramuka Adi</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "pembina-adi", name: "Pembina Adi" }, { id: "kecakapan-pembina", name: "kecakapan pembina" }, { id: "menulis", name: "menulis" }, { id: "anggota-dewasa", name: "anggota dewasa" }, { id: "jukran-kwarnas", name: "Juklak Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-korps-pelatih-juknis",
      slug: "korps-pelatih-pembina-pramuka-menurut-juknis-102-2008-surat-pengangkatan-dan-surat-hak-latih",
      permalinkSlug: "korps-pelatih-juknis",
      title: "Korps Pelatih Pembina Pramuka (Juknis 102/2008): Pengurus, Surat Pengangkatan, dan Surat Hak Latih",
      kind: "artikel",
      excerpt: "Isi Petunjuk Penyelenggaraan Korps Pelatih (Keputusan Kwarnas 102/2008): tujuan, fungsi, struktur di Lemdika, syarat pengurus dan anggota, Surat Pengangkatan Pelatih, Surat Hak Latih berlaku lima tahun, dan kesejahteraan pelatih.",
      thumbnailUrl: "/images/bacaan/korps-pelatih-kelas-lemdika.jpg",
      thumbnailAlt: "Papan tulis Rencana Semester dengan lima bangku peserta menghadapnya dan tiga panji berwarna di samping tenda.",
      content: `<p>Setiap kursus pembina digerakkan oleh orang yang jarang disorot: para pelatih. Dokumen Kwartir Nasional menyebut mereka &ldquo;jantung Gerakan Pramuka&rdquo; karena dari merekalah lahir kader organisasi, kader pendidikan, dan kader bangsa. Untuk membina mereka dibentuk Korps Pelatih, yang aturannya tertuang dalam Petunjuk Penyelenggaraan Korps Pelatih, Keputusan Kwartir Nasional Nomor 102 Tahun 2008, ditetapkan di Jakarta pada 21 Mei 2008 oleh Ketua Kwarnas Prof. DR. dr. H. Azrul Azwar, MPH. Keputusan ini mencabut Keputusan 169/1996. Saya membacanya langsung dari berkas resmi Kwarnas. Artikel ini merangkum isinya sebagai pelengkap panduan <a href="/program/kursus-pembina">kursus pembina</a> dan <a href="/bacaan/anggota-dewasa-gerakan-pramuka">anggota dewasa Gerakan Pramuka</a>.</p>
<figure><img src="/images/bacaan/korps-pelatih-kelas-lemdika.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Papan tulis Rencana Semester dengan lima bangku peserta menghadapnya dan tiga panji berwarna di samping tenda."><figcaption>Pelatih menyiapkan kelas, materi, dan kualitas kader di Lemdika.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Korps Pelatih adalah ikatan persaudaraan Pelatih Pembina Pramuka yang berpangkalan di Lemdika. Pelatih diangkat kwartir cabang lewat Surat Pengangkatan Pelatih dan mendapat Surat Hak Latih berupa kartu yang berlaku lima tahun dengan peninjauan setiap tahun.</p></aside>
<h2 id="latar">Latar dan tujuan</h2>
<p>Konsiderans menyebut perlunya peningkatan jumlah dan mutu anggota dewasa secara signifikan sebanding dengan jumlah peserta didik, lembaga pendidikan kader di tingkat nasional, daerah, dan cabang yang dilengkapi pelatih berstandar mutu, serta wadah untuk membina kemampuan dan jiwa korsa pelatih. Maksud pembentukan Korps Pelatih adalah menjadikan Lemdika sebagai wadah orang cerdas dan berkemampuan (<em>center of excellence</em>) yang memajukan Gerakan Pramuka lewat pendidikan kader. Tujuannya meningkatkan kualitas pelatih, kesiapsiagaan tim, dan jiwa korsa yang menjaga nama baik dan kehormatannya, sebagai narasumber, nara karya, dan nara teladan. Semboyan persaudaraannya &ldquo;silih asah, silih asih, dan silih asuh&rdquo;.</p>
<h2 id="istilah">Istilah penting</h2>
<ul>
<li><strong>Pelatih Pembina Pramuka</strong> adalah Pembina Mahir yang aktif di gugus depannya, memiliki kualifikasi pelatih, lulus kursus pelatih, dan disahkan lewat Surat Pengangkatan Pelatih oleh kwartir cabangnya.</li>
<li><strong>Surat Pengangkatan Pelatih (SPL)</strong> adalah surat keputusan kwarcab tentang pengangkatan pelatih.</li>
<li><strong>Surat Hak Latih (SHL)</strong> adalah tanda kewenangan melatih yang dikeluarkan kwarcab berdasarkan SPL, berbentuk kartu tanda pelatih.</li>
<li><strong>Lemdika</strong> adalah badan pelaksana pendidikan di tingkat nasional, daerah, dan cabang.</li>
<li><strong>Kader Gerakan Pramuka</strong> mencakup pembina, pelatih, pamong dan instruktur saka, andalan, dewan kerja, majelis pembimbing, anggota dewasa muda, dan anggota muda.</li>
</ul>
<h2 id="fungsi">Fungsi Korps Pelatih</h2>
<p>Korps Pelatih berfungsi sebagai kelengkapan Lemdika untuk meningkatkan jumlah dan mutu kader; perangkat kerja Lemdika menyelenggarakan pendidikan dan pelatihan bagi anggota Gerakan Pramuka, khususnya anggota dewasa; penebar inovasi dan sumber informasi, data, dan bahan pelatihan; sumber daya peneliti dan pengembang pendidikan latihan kepramukaan dan profesional; pembina jiwa korsa; dan pembina kesejahteraan anggotanya.</p>
<h2 id="struktur">Struktur dan pengurus</h2>
<div class="article-table" role="region" aria-labelledby="tabel-korps" tabindex="0">
<table>
<caption id="tabel-korps">Ketentuan pengurus dan tim pelatih menurut Bab III.</caption>
<thead><tr><th scope="col">Hal</th><th scope="col">Ketentuan</th></tr></thead>
<tbody>
<tr><th scope="row">Kedudukan</th><td>Di Lemdika; kwartir nasional, daerah, dan cabang masing-masing memiliki Korps Pelatih</td></tr>
<tr><th scope="row">Pengurus</th><td>Ketua ex-officio Kepala Lemdika, wakil ketua, sekretaris, dan anggota; paling banyak 17 orang, pria dan wanita, mencakup semua golongan kemahiran</td></tr>
<tr><th scope="row">Syarat pengurus</th><td>Anggota Korps Pelatih cabang yang memiliki SPL dan SHL; aktif sebagai pelatih minimal 3 tahun; izin kwartir; lulus Kursus Pelatih Lanjutan (KPL)</td></tr>
<tr><th scope="row">Pemilihan</th><td>Dipilih Kalemdika dari anggota di wilayah kerja, lalu disarankan kepada kwartir untuk diangkat, dengan pertimbangan saran senior dan kwartir terkait</td></tr>
<tr><th scope="row">Masa bakti</th><td>Menyesuaikan masa bakti kwartir; pada pertengahan masa bakti, setengah pengurus sangat dianjurkan diganti</td></tr>
<tr><th scope="row">Berhenti</th><td>Meninggal, mengundurkan diri, atau melanggar kode etik pelatih</td></tr>
</tbody>
</table>
</div>
<p>Pengurus membantu Kalemdika memikirkan pembinaan pelatih dan pengelolaan pendidikan anggota dewasa serta dewasa muda, dan bertanggung jawab kepada Kalemdika. Tim Pelatih adalah anggota korps berkualifikasi yang ditugaskan pada kegiatan tertentu, dengan masa bakti mengikuti kegiatan. Tim cabang dipilih dari pelatih cabang terbaik; tim daerah dari pelatih cabang dan daerah terbaik; dan tim nasional dari pelatih cabang, daerah, dan nasional terbaik.</p>
<h2 id="keanggotaan">Keanggotaan</h2>
<p>Semua pelatih otomatis menjadi anggota Korps Pelatih yang tergabung di Lemdika masing-masing. Pelatih yang aktif di wilayah kwarcab dan masih memegang SHL adalah anggota korps cabang itu. Syaratnya Pembina Mahir yang lulus kursus pelatih dan aktif membina satuan, serta diangkat kwarcab dengan surat keputusan. Pengangkatan dan pemberhentian dilakukan dengan memberi atau mencabut SPL dan SHL. Keanggotaan berakhir bila meninggal, atas usul lebih dari separuh pengurus, atas permintaan kwarcab asal, atau atas permintaan sendiri.</p>
<h2 id="spl-shl">SPL dan SHL</h2>
<p>SPL adalah dasar kewenangan: pemegangnya berwenang menjalankan tugas pelatih di kwarcabnya. Pengangkatan dan pemberhentian dinyatakan dengan surat keputusan kwarcab berdasarkan saran Kalemdika atau ketua pengurus korps. SHL berbentuk kartu tanda pelatih yang berfungsi sebagai tanda anggota korps. Syaratnya Pembina Mahir aktif yang lulus kursus pelatih serta dinilai layak dari segi sikap, kepribadian, pengetahuan, dan keterampilan oleh Kalemdika. SHL tidak berlaku lagi lewat surat keputusan pencabutan SPL. Masa berlaku SHL lima tahun, dan setiap tahun diadakan peninjauan kembali. Kaitan dengan pembina mahir dapat dibaca di <a href="/bacaan/guru-jadi-pembina-pramuka">guru jadi pembina Pramuka</a>.</p>
<h2 id="kesejahteraan">Kesejahteraan pelatih</h2>
<p>Untuk menarik minat dan memotivasi pelatih, kwartir diminta memberi kesempatan mengembangkan potensi dan menerapkan teknologi baru, menghargai kecakapan, prestasi, dan kesetiaan, menciptakan suasana persaudaraan dan kebersamaan, serta memperhatikan peningkatan kehidupan sosial ekonomi pelatih. Poin terakhir ini menarik karena menegaskan bahwa kebutuhan pelatih sebagai manusia dewasa, termasuk kesejahteraannya, menjadi tanggung jawab organisasi.</p>
<h2 id="relevansi">Pelajaran untuk kwartir dan pelatih</h2>
<ul>
<li>Dokumentasikan SPL dan SHL dengan tertib agar kewenangan melatih jelas dan dapat dipertanggungjawabkan.</li>
<li>Terapkan peninjauan tahunan: nilai kembali aktivitas, sikap, dan mutu pelatih sebelum SHL diperpanjang.</li>
<li>Bergilirkan pengurus korps untuk regenerasi, seperti anjuran pergantian setengah pengurus di tengah masa bakti.</li>
<li>Bangun jiwa korsa lewat pertemuan rutin berbagi bahan dan pengalaman; lihat contoh pertemuan pembina di <a href="/bacaan/temu-pembina-pasar-belajar">temu pembina</a>.</li>
<li>Perhatikan perlindungan peserta kursus; pelatih juga perlu memahami <a href="/bacaan/safe-from-harm-pramuka">Safe From Harm</a>.</li>
</ul>
<p>Daftar ini adalah saran redaksi, bukan isi keputusan Kwarnas. Sistem diklat Kwarnas telah beberapa kali diperbarui sesudah 2008, sehingga istilah seperti KPL atau Lemdika perlu dicocokkan dengan peraturan terbaru.</p>
<h2 id="alur-pengangkatan">Alur pengangkatan seorang pelatih</h2>
<p>Jika dirangkai, jalurnya kira-kira begini: seorang pembina menyelesaikan kursus pembina mahir dan aktif membina gugus depan; ia mengikuti kursus pelatih dan dinilai layak oleh Kalemdika dari segi sikap, kepribadian, pengetahuan, dan keterampilan; kwarcab menerbitkan Surat Pengangkatan Pelatih lalu Surat Hak Latih dalam bentuk kartu; ia otomatis menjadi anggota Korps Pelatih cabang; dan setelah aktif sedikitnya tiga tahun serta lulus kursus pelatih lanjutan, ia memenuhi syarat dipilih sebagai pengurus korps. Setiap tahun hak latihnya ditinjau, dan lima tahun kemudian SHL perlu diperbarui. Urutan ini adalah rangkuman redaksi dari beberapa pasal dokumen untuk memudahkan pembaca membayangkan alurnya, bukan ketentuan tambahan.</p>

<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Siapa yang mengeluarkan Surat Hak Latih?</h3>
<p>Kwartir cabang, berdasarkan surat keputusan pengangkatan pelatih.</p>
<h3>Berapa lama SHL berlaku?</h3>
<p>Lima tahun, dengan peninjauan kembali setiap tahun.</p>
<h3>Siapa ketua Korps Pelatih?</h3>
<p>Kepala Lemdika setempat secara ex-officio.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/SK-102-2008-Jukran-Korps-Pelatih.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 102 Tahun 2008 tentang Petunjuk Penyelenggaraan Korps Pelatih</a>.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "korps-pelatih", name: "Korps Pelatih" }, { id: "pelatih-pembina", name: "pelatih pembina" }, { id: "lemdika", name: "Lemdika" }, { id: "diklat", name: "diklat" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      createdAt: "2026-12-08",
      publishedAt: "2026-12-08",
      id: "redaksi-kwarcab-juknis",
      slug: "organisasi-dan-tata-kerja-kwartir-cabang-menurut-juknis-223-2007-bidang-rapat-dan-pemekaran",
      permalinkSlug: "kwarcab-juknis",
      title: "Organisasi dan Tata Kerja Kwartir Cabang (SK 223/2007): Lima Bidang, Rapat, dan Pemekaran",
      kind: "artikel",
      excerpt: "Penjelasan Petunjuk Penyelenggaraan Organisasi dan Tata Kerja Kwartir Cabang (Keputusan Kwarnas 223/2007): tugas pokok, lima bidang andalan, badan kelengkapan, jenis rapat, musyawarah, hubungan kerja, dan syarat kwarcab baru.",
      thumbnailUrl: "/images/bacaan/kwarcab-kantor-lima-bidang.jpg",
      thumbnailAlt: "Kantor kayu beratap merah dengan lima panji berwarna di depannya, papan Kwarcab lima bidang, dan tiang bendera Merah Putih.",
      content: `<p>Kwartir cabang adalah simpul terpenting antara gugus depan dan organisasi di atasnya: di sinilah pelantikan, kursus, dana, dan data bertemu. Dokumen yang menjelaskan cara kerjanya adalah Petunjuk Penyelenggaraan Organisasi dan Tata Kerja Kwartir Cabang Gerakan Pramuka, Keputusan Kwartir Nasional Nomor 223 Tahun 2007, ditetapkan di Jakarta pada 26 November 2007 oleh Ketua Kwarnas Prof. DR. Dr. H. Azrul Azwar, MPH, yang mencabut Keputusan 184/2006. Saya membacanya langsung dari berkas resmi Kwarnas. Artikel ini merangkum isinya bersama catatan penggunaan, sebagai kelanjutan <a href="/bacaan/pokok-organisasi-juknis">pokok-pokok organisasi</a> dan <a href="/bacaan/kwartir-melayani-gugus-depan">kwartir melayani gugus depan</a>.</p>
<figure><img src="/images/bacaan/kwarcab-kantor-lima-bidang.jpg" width="1200" height="630" loading="lazy" decoding="async" alt="Kantor kayu beratap merah dengan lima panji berwarna di depannya, papan Kwarcab lima bidang, dan tiang bendera Merah Putih."><figcaption>Lima bidang andalan cabang: Binamuda, Binawasa, Organisasi dan Hukum, Keuangan dan Usaha, serta Abdimas dan Humas.</figcaption></figure>
<aside class="article-note" aria-label="Ringkasan"><p><strong>Intinya:</strong> Kwarcab adalah lembaga kepemimpinan kolektif di tingkat kabupaten atau kota, bertanggung jawab kepada Musyawarah Cabang. Kerjanya dibagi dalam lima bidang yang diketuai wakil ketua, dibantu badan kelengkapan dan staf.</p></aside>
<h2 id="tugas">Tugas pokok dan fungsi</h2>
<p>Kwarcab memimpin dan mengendalikan organisasi dan kegiatan Gerakan Pramuka di kabupaten atau kota. Sepuluh tugasnya: memimpin Gerakan Pramuka di wilayahnya; melaksanakan AD/ART dan keputusan musyawarah dan kwartir di atasnya; membina kwartir ranting, gugus depan, dan saka; bekerja sama dengan majelis pembimbing cabang; bekerja sama dengan instansi pemerintah, swasta, dan organisasi masyarakat; melapor kepada kwarda dengan tembusan Kwarnas; menyampaikan laporan pertanggungjawaban kepada Mucab; membuat laporan tahunan dan keuangan untuk mabicab dan rapat kerja cabang; mengomunikasikan misi dan program lewat media; dan mengoordinasikan kegiatan pengabdian masyarakat. Fungsinya mencakup perencanaan dan pengelolaan informasi, pengembangan pendidikan kepramukaan, pengelolaan kegiatan, pengelolaan personel, logistik, keuangan, usaha dana dan aset, hubungan dengan lembaga luar, serta pengawasan efisiensi dan efektivitas program.</p>
<h2 id="organisasi">Susunan organisasi</h2>
<p>Kwarcab bersifat kolektif, terdiri atas andalan cabang (anggota dewasa putra dan putri) untuk masa bakti lima tahun: ketua, wakil ketua, sekretaris, dan anggota. Ketua dan wakil ketua Dewan Kerja Cabang secara ex-officio menjadi andalan cabang. Wakil ketua mengetuai bidang sesuai keahliannya, dan bidang boleh digabung sesuai kebutuhan.</p>
<div class="article-table" role="region" aria-labelledby="tabel-bidang-kwarcab" tabindex="0">
<table>
<caption id="tabel-bidang-kwarcab">Lima bidang dan andalan urusan yang dicontohkan dokumen.</caption>
<thead><tr><th scope="col">Bidang</th><th scope="col">Fungsi utama</th><th scope="col">Andalan urusan (contoh)</th></tr></thead>
<tbody>
<tr><th scope="row">Pembinaan Anggota Muda (Binamuda)</th><td>Merumuskan kebijakan pendidikan kepramukaan anggota muda; merencanakan dan mengawasi Temu Giat Pramuka; memantapkan teknik kepramukaan</td><td>Pembinaan Siaga, Penggalang, Penegak dan Pandega putra dan putri; Pramuka Luar Biasa; Satuan Karya</td></tr>
<tr><th scope="row">Pembinaan Anggota Dewasa (Binawasa)</th><td>Kebijakan pembinaan anggota dewasa; perencanaan dan pemantauan pendidikan dan pelatihan; kegiatan anggota dewasa</td><td>Rohani; pembinaan anggota dewasa putra dan putri</td></tr>
<tr><th scope="row">Organisasi dan Hukum</th><td>Kebijakan organisasi dan hukum; penelitian dan pengembangan; pengawasan Renja dan Progja; kebutuhan perangkat kerja staf</td><td>Organisasi dan hukum; perencanaan, penelitian, dan pengembangan</td></tr>
<tr><th scope="row">Keuangan, Usaha, Sarana, dan Prasarana</th><td>Kebijakan keuangan, usaha dana, sarana; pembinaan unit usaha; pemantauan dana bantuan Kwarnas</td><td>Keuangan; usaha; sarana dan prasarana</td></tr>
<tr><th scope="row">Pengabdian Masyarakat dan Humas</th><td>Kebijakan abdimas dan humas; informasi dan publikasi; pemantauan kegiatan bakti; media dan dokumentasi</td><td>Pengabdian masyarakat; humas</td></tr>
</tbody>
</table>
</div>
<p>Contoh fungsi humas dapat dibandingkan dengan <a href="/bacaan/humas-juknis">hubungan masyarakat Gerakan Pramuka</a>.</p>
<h2 id="peran">Tugas ketua, wakil, dan sekretaris</h2>
<p>Ketua memimpin dan mengendalikan pelaksanaan tugas, menentukan kebijakan pelaksanaan keputusan Mucab serta pendidikan dan kegiatan sesuai Rencana Kerja dan Program Kerja, dan menjadi pembina hubungan dengan lembaga pemerintah dan swadaya masyarakat. Wakil ketua membantu dan mewakili ketua, mengetuai bidang, dan merumuskan kebijakan. Sekretaris menyelenggarakan pembinaan organisasi, ketatalaksanaan, dan administrasi, sebagai penyaji gagasan, koordinator penyusunan program, serta pembina dan pengendali fungsi staf. Andalan urusan merencanakan, mengawasi, dan melaksanakan program sesuai urusannya dan bertanggung jawab secara kolektif kepada ketua melalui wakil ketua bidang.</p>
<h2 id="kelengkapan">Badan kelengkapan dan staf</h2>
<ul>
<li><strong>Dewan Kehormatan Cabang:</strong> menilai pelanggaran kode kehormatan dan jasa untuk tanda penghargaan.</li>
<li><strong>Lemdikacab:</strong> menyelenggarakan, mengkaji, dan mengoordinasikan pendidikan dan pelatihan serta mengembangkan perpustakaan; kepalanya ahli pendidikan kepramukaan dan berkedudukan sebagai andalan cabang.</li>
<li><strong>Dewan Kerja Cabang (DKC):</strong> pelaksana kebijakan kegiatan Penegak dan Pandega termasuk saka, penggerak, dan persemaian kader pimpinan (lihat <a href="/bacaan/dewan-kerja-pramuka-dkr-dkc-dkd-dkn">dewan kerja</a>).</li>
<li><strong>Pimpinan Saka cabang:</strong> perencana, pembina, dan pelapor kegiatan saka (lihat <a href="/bacaan/satuan-karya-pramuka-saka-ad-art-2023">satuan karya Pramuka</a>).</li>
<li><strong>Badan Usaha Kwarcab dan satuan kegiatan:</strong> mencari dana dan menyalurkan minat dan bakti masyarakat.</li>
<li><strong>Staf kwarcab:</strong> karyawan imbalan yang dipimpin sekretaris dan dikoordinasikan kepala sekretariat, dengan seksi yang sejajar bidang.</li>
</ul>
<p>Badan Pemeriksa Keuangan Cabang dibentuk Musyawarah Cabang: minimal tiga orang dari unsur mabicab, kwarcab, dan kwarran, ditambah staf berkompetensi keuangan, dan dapat mengangkat konsultan keuangan.</p>
<h2 id="rapat">Jenis rapat dan musyawarah</h2>
<ul>
<li><strong>Rapat Paripurna Andalan:</strong> minimal dua kali setahun untuk menentukan kebijakan.</li>
<li><strong>Rapat Kerja Cabang (Rakercab):</strong> setahun sekali; peserta semua andalan dan unsur mabicab serta utusan ranting maksimal lima orang; membahas laporan program tahun lalu dan rencana tahun depan.</li>
<li><strong>Sidang Paripurna DKC:</strong> minimal setahun sekali, diusahakan berdekatan dengan Rakercab.</li>
<li><strong>Rapat Pimpinan:</strong> minimal sekali sebulan.</li>
<li><strong>Rapat Bidang, Staf (mingguan), dan Kelembagaan:</strong> sesuai kebutuhan atau mingguan untuk staf.</li>
<li><strong>Musyawarah Cabang:</strong> lima tahun sekali; peserta utusan cabang tujuh orang (termasuk ketua DKC dan wakil mabicab) dan utusan tiap ranting tujuh orang; ada Mucab Luar Biasa bila mendesak.</li>
<li><strong>Musppanitera Cabang:</strong> diadakan DKC sebelum Mucab untuk pertanggungjawaban dan pembentukan pengurus baru.</li>
</ul>
<h2 id="hubungan">Hubungan kerja</h2>
<p>Kwarcab bekerja erat dengan mabicab, yang menjadi saluran timbal balik dengan instansi pemerintah dan masyarakat (lihat <a href="/bacaan/majelis-pembimbing-pramuka-mabigus-mabinas">majelis pembimbing</a>). Andalan cabang berwenang meneliti, menelaah, dan menyarankan, tetapi keputusan diambil rapat kwarcab atau rapat paripurna; kebijakan menjadi tanggung jawab kolektif dan keluar menjadi tanggung jawab ketua. Surat ditandatangani pejabat yang ditunjuk ketua, sedangkan keputusan ditandatangani ketua. Kerja sama dengan instansi diatur lewat keputusan atau piagam kerja sama.</p>
<h2 id="pemekaran">Pemekaran kwarcab</h2>
<p>Kwarcab baru mengikuti terbentuknya kabupaten atau kota baru. Pengurusnya ditetapkan Musyawarah Cabang yang diselenggarakan atau difasilitasi kwarcab induk, dilaporkan ke kwarda dengan tembusan Kwarnas. Selama belum terbentuk, pembinaan tetap tugas kwarcab induk. Dalam dua tahun, kwarcab baru mengupayakan kantor tetap, Pembina Mahir minimal seperempat jumlah gudep, dan pelatih minimal lima orang. Pembina mahir dan pelatih ini terkait dengan <a href="/bacaan/korps-pelatih-juknis">Korps Pelatih</a>.</p>
<h2 id="praktik">Catatan untuk gugus depan</h2>
<ul>
<li>Hubungi andalan urusan yang tepat: Binamuda untuk kegiatan, Binawasa untuk kursus pembina, Keuangan untuk bantuan.</li>
<li>Hadiri Rakercab lewat utusan ranting; pastikan masukan gudep sampai ke rapat.</li>
<li>Siapkan laporan sesuai alur ranting ke cabang, lihat <a href="/bacaan/pokok-organisasi-juknis">pokok-pokok organisasi</a>.</li>
<li>Dokumen 2007 mendahului UU 12/2010; cek struktur terbaru di <a href="/bacaan/struktur-organisasi-gerakan-pramuka-ad-art-2023">struktur organisasi menurut AD/ART 2023</a>.</li>
</ul>
<p>Daftar ini adalah saran redaksi, bukan isi keputusan Kwarnas.</p>
<h2 id="faq">Pertanyaan yang sering diajukan</h2>
<h3>Berapa bidang di kwarcab?</h3>
<p>Lima, yang boleh digabung sesuai kebutuhan: Binamuda, Binawasa, Organisasi dan Hukum, Keuangan Usaha Sarana dan Prasarana, serta Abdimas dan Humas.</p>
<h3>Berapa lama masa bakti kwarcab?</h3>
<p>Lima tahun, dengan Musyawarah Cabang pada akhir masa bakti.</p>
<h3>Siapa memutuskan kebijakan kwarcab?</h3>
<p>Rapat kwarcab atau rapat paripurna andalan; andalan secara individu memberi saran.</p>
<h2 id="sumber">Sumber dan bacaan lanjutan</h2>
<ul>
<li><a href="https://pramuka.or.id/files/document/Salinan-SK-223-2007-Jukran-Kwarcab.pdf">Keputusan Kwartir Nasional Gerakan Pramuka Nomor 223 Tahun 2007 tentang Petunjuk Penyelenggaraan Organisasi dan Tata Kerja Kwartir Cabang Gerakan Pramuka</a>, Lampiran I dan II.</li>
<li><a href="https://pramuka.or.id/peraturan">Daftar peraturan Kwartir Nasional</a>.</li>
</ul>
<p><em>Disusun oleh Redaksi Pramuka.net. Periksa AD/ART dan petunjuk kwartir yang terbaru untuk ketentuan yang mengikat.</em></p>`,
      category: categories[6],
      tags: [{ id: "kwartir-cabang", name: "kwartir cabang" }, { id: "organisasi", name: "organisasi" }, { id: "tata-kerja", name: "tata kerja" }, { id: "andalan", name: "andalan" }, { id: "jukran-kwarnas", name: "Juknis Kwarnas" }],
      isEditorPick: false,
    },
    ...getUUArticles(categories),
  ];
}
