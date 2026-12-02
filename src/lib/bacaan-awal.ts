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
  ];
}
