import type { BacaanKind } from "./article-kind";
import type { Article, Category } from "./types";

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
      thumbnailUrl: "/images/bacaan/peran-regu.jpg",
      thumbnailAlt: "Empat anggota Pramuka bekerja sama menyusun menara kertas.",
      content: `<p>Empat anggota berdiri di sekitar meja, tetapi orang yang sama memegang alat, memberi arahan, dan menjawab pertanyaan pembina. Regu mungkin menyelesaikan tugas dengan cepat. Namun, saat orang itu absen, belum tentu anggota lain tahu cara memulai. Pembagian peran yang baik mengejar dua hal sekaligus: tugas selesai dan setiap anggota mendapat kesempatan belajar.</p>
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
      thumbnailUrl: "/images/bacaan/cek-foto.jpg",
      thumbnailAlt: "Ponsel menampilkan foto kegiatan Pramuka yang sedang ditinjau.",
      content: `<p>Foto regu bisa jadi kenangan yang baik tanpa harus membuka identitas atau lokasi setiap pesertanya. Luangkan waktu untuk tiga cek ini sebelum mengunggah.</p>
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
      thumbnailUrl: "/images/bacaan/gugus-depan-kwartir.jpg",
      thumbnailAlt: "Pangkalan Pramuka dan penanda wilayah menggambarkan perbedaan gugus depan dan kwartir.",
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
      thumbnailUrl: "/images/bacaan/hujan-di-teras.jpg",
      thumbnailAlt: "Peta yang digambar saat latihan Pramuka di teras sekolah ketika hujan.",
      content: `<p><em>Cerita fiksi.</em> Lani sudah menggambar lintasan permainan di buku tulisnya. Ketika hujan turun, pembina mengajak semua masuk ke ruang kelas. Dari jendela, Lani melihat genangan menutupi tanda kapur yang tadi ia buat.</p>
<p>“Kita mulai dari peta saja,” kata Dita. Ia membalik kertas lintasan dan menggambar kotak-kotak. Tiap orang diminta menambah satu tempat di sekolah yang biasanya luput diperhatikan. Ada rak dengan buku pinjaman, bangku tempat penjaga beristirahat, dan lapangan kecil yang jarang dipakai.</p>
<p>Tak semua orang memilih tempat yang sama. Ketika sebuah bangku digambar dua kali, Dita membiarkannya. “Yang satu buat berteduh,” katanya, “yang satu buat ngobrol.” Lani menyadari bahwa ia sudah hafal denah sekolah, tetapi belum tentu tahu bagaimana teman-temannya menggunakan tempat yang sama.</p>
<p>Lani ingin segera membuat aturan permainan baru. Namun, ia menunggu sampai Ari selesai menggambar. Di sudut petanya ada teras yang tidak pernah ia pikirkan.</p>
<blockquote><p>“Di sini enak buat menunggu adikku pulang,” kata Ari.</p></blockquote>
<p>Lani menoleh ke pintu kelas. Dari sana, teras itu tampak biasa saja: tiang, ubin, dan satu bangku. Bagi Ari, yang penting justru tempat mereka bisa menunggu bersama.</p>
<p>Minggu berikutnya, lintasan lama dipakai lagi. Lani menambahkan satu pertanyaan di pos terakhir: “Tempat mana yang paling ingin kamu tunjukkan pada teman baru?” Kali ini, ia membawa kertas kosong lebih banyak.</p>`,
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
      thumbnailUrl: "/images/bacaan/aksi-lingkungan.jpg",
      thumbnailAlt: "Botol pakai ulang di titik isi ulang air saat kegiatan Pramuka.",
      content: `<p>Selesai latihan, regu melihat gelas sekali pakai tertinggal di meja tempat minum. Mengumpulkannya memang perlu, tetapi masalah yang sama mungkin muncul minggu depan. Aksi lingkungan bisa dimulai dengan mencari tahu mengapa sampah itu muncul, lalu mencoba perubahan kecil yang bisa dilakukan berulang.</p>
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
<p>Angka itu bukan vonis; tanyakan apakah tempat isi ulangnya sulit ditemukan atau pesan pengingatnya terlewat. Perbaiki satu hal lalu amati sekali lagi. Ukuran keberhasilan bukan foto kegiatan, melainkan kebiasaan yang dapat diteruskan regu.</p>`,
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
      thumbnailUrl: "/images/bacaan/buku-saku-regu.jpg",
      thumbnailAlt: "Buku saku regu terbuka dengan pensil dan catatan singkat.",
      content: `<p>Sebelum bubar, buka satu halaman baru di buku saku regu. Tiga baris ini cukup untuk membantu kalian melanjutkan latihan minggu depan.</p>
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
      thumbnailUrl: "/images/bacaan/kenalkan-bacaan.jpg",
      thumbnailAlt: "Bacaan terbuka dengan kompas dan ilustrasi tenda Pramuka.",
      content: `<p>Kanal Bacaan Pramuka memberi ruang untuk tulisan yang lebih luas daripada panduan keterampilan. Liputan merekam apa yang terjadi, artikel membantu pembaca memahami sebuah topik, dan bacaan ringan memberi ruang untuk cerita atau tip singkat. Panduan keterampilan dan bahan belajar tetap ada di <a href="/artikel">menu Materi</a>.</p>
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
      thumbnailUrl: "/images/bacaan/cerita-latihan.jpg",
      thumbnailAlt: "Anggota Pramuka mencatat proses pendirian tenda untuk cerita latihan.",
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
<p>Setelah latihan, ajukan satu pertanyaan kepada peserta: “Apa yang akan kamu lakukan berbeda lain kali?” Dengarkan jawabannya sebelum menyimpulkan sendiri. Mintalah izin sebelum mengutip. Akhiri tulisan dengan satu pelajaran yang bisa dicoba regu lain pada pertemuan berikutnya.</p>`,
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
<ol>
<li><strong>Keringkan sebelum menyimpan.</strong> Jika tenda dilipat saat basah, buka kembali sesampainya di rumah. Angin-anginkan sampai kain dan lipatannya kering.</li>
<li><strong>Hitung komponen saat membereskan.</strong> Cocokkan jumlah pasak, tali, dan tiang dengan daftar perlengkapan regu. Lap kotoran, lalu laporkan bagian yang hilang atau rusak.</li>
<li><strong>Catat kondisi di tas tenda.</strong> Tulis tanggal pemeriksaan dan pekerjaan yang belum selesai. Regu berikutnya tidak harus menebak apakah tenda siap dipakai.</li>
</ol>
<aside class="article-note" aria-label="Contoh catatan regu"><p><strong>Contoh catatan:</strong> “Tenda sudah kering. Kurang satu pasak. Rani mengecek pasak cadangan sebelum latihan Sabtu.” Simpan catatan di tempat yang mudah ditemukan saat perlengkapan dipinjam.</p></aside>`,
      thumbnailUrl: "/images/bacaan/rawat-tenda.jpg",
      thumbnailAlt: "Tenda diangin-anginkan dengan pasak dan tali ditata terpisah.",
      category: categories[2],
      tags: [{ id: "tenda", name: "tenda" }],
      isEditorPick: false,
    },
  ];
}
