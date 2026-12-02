import { getBacaanAwal } from "./bacaan-awal";
import { isBacaanKind } from "./article-kind";
import type { Article, Badge, Category, Golongan } from "./types";

export const categories: Category[] = [
  { id: "c1", name: "Sejarah & Budaya", slug: "sejarah-budaya" },
  { id: "c2", name: "Pengetahuan Dasar", slug: "pengetahuan-dasar" },
  { id: "c3", name: "Kemping & Petualangan", slug: "kemping-petualangan" },
  { id: "c4", name: "Lingkungan Hidup", slug: "lingkungan-hidup" },
  { id: "c5", name: "Teknologi Pramuka", slug: "teknologi-pramuka" },
  { id: "c6", name: "Pertolongan Pertama", slug: "pertolongan-pertama" },
  { id: "c7", name: "Umum", slug: "umum" },
  { id: "c8", name: "Internasional", slug: "internasional" },
];

export const bacaanAwal = getBacaanAwal(categories);

export const badges: Badge[] = [
  {
    id: "b1",
    name: "Penulis Perdana",
    description: "Artikel pertama berhasil diterbitkan",
    icon: "pencil",
    requirement: "Terbitkan artikel pertamamu dan raih emblem penghargaan",
  },
  {
    id: "b2",
    name: "Api Semangat",
    description: "Menulis 3 artikel dalam sebulan",
    icon: "flame",
    requirement:
      "Tulis 3 artikel dalam satu bulan untuk membuktikan semangat kontribusimu",
  },
  {
    id: "b3",
    name: "Tinta Emas",
    description: "Menerbitkan 5 artikel berkualitas",
    icon: "award",
    requirement:
      "Capai 5 artikel diterbitkan dan jadilah kontributor andalan",
  },
  {
    id: "b4",
    name: "Raih Badge",
    description: "Artikel mendapatkan 100 likes",
    icon: "heart",
    requirement: "Dapatkan 100 likes pada satu artikel terbaikmu",
  },
  {
    id: "b5",
    name: "Elang Agung",
    description: "Kontributor aktif di 3 kategori berbeda",
    icon: "eagle",
    requirement:
      "Tulis artikel di 3 kategori berbeda untuk memperluas wawasan",
  },
  {
    id: "b6",
    name: "Serigala Penjelajah",
    description: "Anggota aktif selama 6 bulan",
    icon: "compass",
    requirement: "Pencapaian tertinggi kontributor",
  },
  {
    id: "b7",
    name: "Pembaca Pertama",
    description: "Menyelesaikan 1 materi pembelajaran",
    icon: "book",
    requirement: "Tandai 1 materi sebagai selesai dibaca",
  },
  {
    id: "b8",
    name: "Penjelajah Materi",
    description: "Menyelesaikan 5 materi pembelajaran",
    icon: "compass",
    requirement: "Tandai 5 materi sebagai selesai dibaca",
  },
  {
    id: "b9",
    name: "Duta Wawasan",
    description: "Menyelesaikan materi Sejarah dan WOSM",
    icon: "globe",
    requirement: "Selesaikan materi Sejarah Gerakan Pramuka dan WOSM",
  },
  {
    id: "b10",
    name: "Penolong Siaga",
    description: "Menyelesaikan materi Pertolongan Pertama",
    icon: "heart",
    requirement: "Selesaikan materi Pertolongan Pertama (PPGD)",
  },
];

export const articles: Article[] = [
  {
    id: "a1",
    title: "Teknik Membuat Api Unggun yang Aman di Alam Bebas",
    slug: "teknik-membuat-api-unggun",
    kind: "materi",
    thumbnailUrl: "/images/covers/cover-api-unggun.jpg",
    excerpt:
      "Panduan lengkap menyalakan dan menjaga api unggun dengan teknik yang benar agar tetap aman selama berkemah.",
    content: `
<h2 id="pendahuluan">Pendahuluan</h2>

<p>Api unggun merupakan salah satu keterampilan dasar yang wajib dikuasai oleh setiap anggota Pramuka. Selain untuk memasak dan menghangatkan badan, api unggun juga menjadi simbol kebersamaan dan semangat kepanduan.</p>

<h2 id="persiapan">Persiapan</h2>

<p>Sebelum menyalakan api unggun, pastikan kamu telah mempersiapkan:</p>

<ol>
  <li><strong>Lokasi yang aman</strong> - Pilih area terbuka yang jauh dari pohon dan semak kering</li>
  <li><strong>Bahan bakar</strong> - Kumpulkan ranting kering, daun kering, dan kayu dalam tiga ukuran</li>
  <li><strong>Alat penyala</strong> - Korek api tahan air atau firesteel</li>
  <li><strong>Air/pasir</strong> - Untuk memadamkan api saat selesai</li>
</ol>

<h2 id="teknik-menyalakan">Teknik Menyalakan</h2>

<h3>Metode Teepee (Tenda Indian)</h3>

<p>Metode ini adalah yang paling populer dan mudah dipelajari:</p>

<ol>
  <li>Buat gundukan kecil dari rumput kering atau serutan kayu sebagai tinder</li>
  <li>Susun ranting-ranting kecil membentuk kerucut di sekitar tinder</li>
  <li>Nyalakan tinder dari sisi yang terlindung angin</li>
  <li>Tambahkan ranting yang lebih besar secara bertahap</li>
</ol>

<h3>Metode Log Cabin</h3>

<p>Metode ini menghasilkan api yang lebih stabil dan tahan lama:</p>

<ol>
  <li>Letakkan dua batang kayu besar secara paralel</li>
  <li>Susun dua batang lagi secara tegak lurus di atasnya</li>
  <li>Ulangi hingga membentuk struktur seperti cabin</li>
  <li>Isi bagian tengah dengan tinder dan ranting kecil</li>
</ol>

<h2 id="keamanan">Keamanan</h2>

<ul>
  <li>Jangan pernah tinggalkan api tanpa pengawasan</li>
  <li>Padamkan api sepenuhnya sebelum meninggalkan lokasi</li>
  <li>Siram dengan air dan aduk abu hingga benar-benar dingin</li>
  <li>Patuhi peraturan kawasan tentang penggunaan api terbuka</li>
</ul>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Menguasai teknik membuat api unggun bukan hanya tentang keterampilan survival, tetapi juga tentang tanggung jawab terhadap alam. Seorang Pramuka sejati selalu menjaga kelestarian lingkungan di manapun berada.</p>
    `.trim(),
    category: categories[2],
    tags: [
      { id: "t1", name: "api unggun" },
      { id: "t2", name: "kemah" },
      { id: "t3", name: "survival" },
      { id: "t4", name: "keamanan" },
    ],
    author: {
      id: "u1",
      name: "Raka Nugraha",
      username: "raka_pramuka",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: true,
    views: 1240,
    golongan: ["Penggalang", "Penegak"],

    createdAt: "2024-12-10",
    publishedAt: "2024-12-12",
  },
  {
    id: "a2",
    title: "Sejarah Gerakan Pramuka Indonesia: Dari Masa ke Masa",
    slug: "sejarah-gerakan-pramuka-indonesia",
    kind: "materi",
    excerpt:
      "Telusuri perjalanan panjang Gerakan Pramuka Indonesia sejak pendiriannya hingga menjadi organisasi kepanduan terbesar di Asia.",
    content: `
<h2 id="awal-mula-kepanduan-di-indonesia">Awal Mula Kepanduan di Indonesia</h2>

<p>Gerakan kepanduan di Indonesia tidak bisa dilepaskan dari sejarah perjuangan kemerdekaan bangsa. Semangat kepanduan yang dibawa oleh Baden-Powell dari Inggris, diadaptasi oleh para pemuda Indonesia sebagai wadah pembentukan karakter dan semangat nasionalisme.</p>

<h2 id="masa-pra-kemerdekaan">Masa Pra-Kemerdekaan</h2>

<p>Pada tahun 1912, organisasi kepanduan pertama di Indonesia bernama <strong>Nederlandsche Padvinders Organisatie (NPO)</strong> didirikan oleh pemerintah Hindia Belanda. Namun, para pemuda pribumi kemudian mendirikan organisasi kepanduan sendiri:</p>

<ul>
  <li><strong>Jong Java Padvinderij</strong> (1916)</li>
  <li><strong>Hizbul Wathan</strong> (1918) - oleh Muhammadiyah</li>
  <li><strong>Scouting Islam Indonesia</strong> (1920)</li>
  <li><strong>Kepanduan Bangsa Indonesia</strong> (1931)</li>
</ul>

<h2 id="lahirnya-gerakan-pramuka">Lahirnya Gerakan Pramuka</h2>

<p>Pada tanggal <strong>14 Agustus 1961</strong>, Presiden Soekarno mengeluarkan Keputusan Presiden No. 238 Tahun 1961 yang menetapkan Gerakan Pramuka sebagai satu-satunya organisasi kepanduan di Indonesia. Tanggal ini kemudian diperingati sebagai <strong>Hari Pramuka</strong>.</p>

<h2 id="perkembangan-modern">Perkembangan Modern</h2>

<p>Saat ini, Gerakan Pramuka Indonesia memiliki lebih dari 21 juta anggota, menjadikannya organisasi kepanduan terbesar di Asia dan salah satu yang terbesar di dunia. Struktur keanggotaan terdiri dari:</p>

<ol>
  <li><strong>Siaga</strong> (7-10 tahun)</li>
  <li><strong>Penggalang</strong> (11-15 tahun)</li>
  <li><strong>Penegak</strong> (16-20 tahun)</li>
  <li><strong>Pandega</strong> (21-25 tahun)</li>
</ol>

<h2 id="dasa-darma-pramuka">Dasa Darma Pramuka</h2>

<p>Setiap anggota Pramuka berpegang pada Dasa Darma:</p>

<ol>
  <li>Takwa kepada Tuhan Yang Maha Esa</li>
  <li>Cinta alam dan kasih sayang sesama manusia</li>
  <li>Patriot yang sopan dan kesatria</li>
  <li>Patuh dan suka bermusyawarah</li>
  <li>Rela menolong dan tabah</li>
  <li>Rajin, terampil, dan gembira</li>
  <li>Hemat, cermat, dan bersahaja</li>
  <li>Disiplin, berani, dan setia</li>
  <li>Bertanggung jawab dan dapat dipercaya</li>
  <li>Suci dalam pikiran, perkataan, dan perbuatan</li>
</ol>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Gerakan Pramuka telah menjadi bagian integral dari pembentukan karakter generasi muda Indonesia selama lebih dari enam dekade. Semangat Satya dan Darma Pramuka terus relevan dalam membentuk pemuda yang berkarakter, bertanggung jawab, dan cinta tanah air.</p>
    `.trim(),
    category: categories[0],
    tags: [
      { id: "t5", name: "sejarah" },
      { id: "t6", name: "pramuka" },
      { id: "t7", name: "indonesia" },
      { id: "t8", name: "kepanduan" },
    ],
    author: {
      id: "u2",
      name: "Siti Rahayu",
      username: "siti_pandu",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: true,
    views: 2150,
    golongan: ["Siaga", "Penggalang", "Penegak", "Pandega"],

    createdAt: "2024-12-05",
    publishedAt: "2024-12-08",
  },
  {
    id: "a3",
    title: "Morse Code untuk Pramuka Pemula: Belajar Sandi dengan Mudah",
    slug: "morse-code-pramuka-pemula",
    kind: "materi",
    thumbnailUrl: "/images/covers/cover-morse.jpg",
    excerpt:
      "Belajar sandi Morse dari dasar dengan metode yang menyenangkan dan mudah diingat, cocok untuk Penggalang.",
    content: `
<h2 id="apa-itu-sandi-morse">Apa Itu Sandi Morse?</h2>

<p>Sandi Morse adalah sistem komunikasi yang menggunakan kombinasi titik (.) dan garis (-) untuk merepresentasikan huruf dan angka. Dikembangkan oleh Samuel Morse pada tahun 1830-an, sandi ini masih menjadi keterampilan penting dalam kepanduan.</p>

<h2 id="huruf-dasar">Huruf Dasar</h2>

<div class="article-table" role="region" aria-labelledby="alfabet-morse" tabindex="0">
  <table>
    <caption id="alfabet-morse">Alfabet Morse A–Z</caption>
    <thead>
      <tr><th scope="col">Huruf</th><th scope="col">Morse</th><th scope="col">Huruf</th><th scope="col">Morse</th></tr>
    </thead>
    <tbody>
      <tr><td>A</td><td><code>.-</code></td><td>N</td><td><code>-.</code></td></tr>
      <tr><td>B</td><td><code>-...</code></td><td>O</td><td><code>---</code></td></tr>
      <tr><td>C</td><td><code>-.-.</code></td><td>P</td><td><code>.--.</code></td></tr>
      <tr><td>D</td><td><code>-..</code></td><td>Q</td><td><code>--.-</code></td></tr>
      <tr><td>E</td><td><code>.</code></td><td>R</td><td><code>.-.</code></td></tr>
      <tr><td>F</td><td><code>..-.</code></td><td>S</td><td><code>...</code></td></tr>
      <tr><td>G</td><td><code>--.</code></td><td>T</td><td><code>-</code></td></tr>
      <tr><td>H</td><td><code>....</code></td><td>U</td><td><code>..-</code></td></tr>
      <tr><td>I</td><td><code>..</code></td><td>V</td><td><code>...-</code></td></tr>
      <tr><td>J</td><td><code>.---</code></td><td>W</td><td><code>.--</code></td></tr>
      <tr><td>K</td><td><code>-.-</code></td><td>X</td><td><code>-..-</code></td></tr>
      <tr><td>L</td><td><code>.-..</code></td><td>Y</td><td><code>-.--</code></td></tr>
      <tr><td>M</td><td><code>--</code></td><td>Z</td><td><code>--..</code></td></tr>
    </tbody>
  </table>
</div>

<h2 id="tips-menghafal">Tips Menghafal</h2>

<h3>Metode Kata Kunci</h3>
<p>Gunakan kata-kata yang membantu mengingat pola:</p>

<ul>
  <li><strong>A (.-)</strong> = "a-LONG" (pendek-panjang)</li>
  <li><strong>B (-...)</strong> = "BOOT-le-leg-ged" (panjang-pendek-pendek-pendek)</li>
  <li><strong>S (...)</strong> = "si-si-si" (tiga pendek)</li>
  <li><strong>O (---)</strong> = "OOO-OOO-OOO" (tiga panjang)</li>
  <li><strong>SOS (...---...)</strong> = sinyal darurat universal</li>
</ul>

<h2 id="praktek-di-lapangan">Praktek di Lapangan</h2>

<p>Sandi Morse dapat dipraktekkan menggunakan berbagai media:</p>
<ul>
  <li><strong>Senter</strong> - nyala pendek untuk titik, nyala panjang untuk garis</li>
  <li><strong>Peluit</strong> - tiup pendek untuk titik, tiup panjang untuk garis</li>
  <li><strong>Bendera semaphore</strong> - kombinasikan dengan sandi bendera</li>
</ul>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Menguasai sandi Morse bukan hanya keterampilan kepanduan, tetapi juga melatih konsentrasi dan ketajaman pikiran. Latihan rutin akan membuat kamu semakin mahir!</p>
    `.trim(),
    category: categories[1],
    tags: [
      { id: "t9", name: "morse" },
      { id: "t10", name: "sandi" },
      { id: "t11", name: "komunikasi" },
      { id: "t12", name: "penggalang" },
    ],
    author: {
      id: "u3",
      name: "Dimas Pratama",
      username: "dimas_scout",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: false,
    views: 890,
    golongan: ["Penggalang"],

    createdAt: "2024-12-01",
    publishedAt: "2024-12-03",
  },
  {
    id: "a4",
    title: "WOSM dan Peran Pramuka di Kancah Internasional",
    slug: "wosm-peran-pramuka-internasional",
    kind: "materi",
    excerpt:
      "Mengenal lebih dalam tentang World Organization of the Scout Movement dan kontribusi Pramuka Indonesia di tingkat global.",
    content: `
<h2 id="apa-itu-wosm">Apa Itu WOSM?</h2>

<p><strong>World Organization of the Scout Movement (WOSM)</strong> adalah organisasi kepanduan dunia yang menaungi lebih dari 170 organisasi kepanduan nasional dengan total lebih dari 57 juta anggota. Didirikan pada tahun 1920, WOSM bertujuan untuk mempromosikan persatuan dan pemahaman antar bangsa melalui gerakan kepanduan.</p>

<h2 id="indonesia-dalam-wosm">Indonesia dalam WOSM</h2>

<p>Gerakan Pramuka Indonesia resmi menjadi anggota WOSM sejak tahun 1953. Sebagai salah satu organisasi kepanduan terbesar di dunia, Indonesia memiliki peran signifikan dalam:</p>

<ul>
  <li><strong>World Scout Jamboree</strong> - Indonesia rutin mengirimkan kontingen</li>
  <li><strong>Asia-Pacific Regional Scout Conference</strong> - Berpartisipasi aktif dalam pengambilan keputusan regional</li>
  <li><strong>Rover Moot</strong> - Ajang pertemuan Pandega tingkat dunia</li>
</ul>

<h2 id="kegiatan-internasional">Kegiatan Internasional</h2>

<h3>World Scout Jamboree</h3>
<p>Jambore Dunia diadakan setiap 4 tahun sekali. Indonesia pernah mengirimkan ribuan kontingen dan bahkan pernah menjadi tuan rumah kegiatan kepanduan regional.</p>

<h3>Messengers of Peace</h3>
<p>Program global WOSM yang mengajak Pramuka di seluruh dunia untuk berkontribusi dalam perdamaian dan pembangunan berkelanjutan melalui proyek komunitas.</p>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Keterlibatan Pramuka Indonesia di kancah internasional menunjukkan bahwa semangat kepanduan melampaui batas negara. Melalui WOSM, Pramuka Indonesia terus berkontribusi dalam membangun generasi muda yang berwawasan global.</p>
    `.trim(),
    category: categories[7],
    tags: [
      { id: "t13", name: "WOSM" },
      { id: "t14", name: "internasional" },
      { id: "t15", name: "global" },
      { id: "t16", name: "kepanduan" },
    ],
    author: {
      id: "u4",
      name: "Putri Andini",
      username: "putri_pramuka",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: false,
    views: 650,
    golongan: ["Penegak", "Pandega"],

    createdAt: "2024-11-28",
    publishedAt: "2024-12-01",
  },
  {
    id: "a5",
    title: "Pertolongan Pertama: Skill Wajib Setiap Pramuka",
    slug: "pertolongan-pertama-skill-pramuka",
    kind: "materi",
    thumbnailUrl: "/images/covers/cover-pertolongan-pertama.jpg",
    excerpt:
      "Menguasai PPGD (Pertolongan Pertama Gawat Darurat) adalah bekal penting yang harus dimiliki setiap anggota Pramuka.",
    content: `
<h2 id="pentingnya-pertolongan-pertama">Pentingnya Pertolongan Pertama</h2>

<p>Setiap anggota Pramuka diharapkan mampu memberikan pertolongan pertama pada kecelakaan (P3K). Keterampilan ini bukan hanya berguna saat kegiatan di alam bebas, tetapi juga dalam kehidupan sehari-hari.</p>

<h2 id="prinsip-dasar-ppgd">Prinsip Dasar PPGD</h2>

<h3>DRABCD</h3>
<ol>
  <li><strong>D</strong>anger - Pastikan area aman</li>
  <li><strong>R</strong>esponse - Cek respon korban</li>
  <li><strong>A</strong>irway - Buka jalan napas</li>
  <li><strong>B</strong>reathing - Periksa pernapasan</li>
  <li><strong>C</strong>PR - Lakukan resusitasi jika perlu</li>
  <li><strong>D</strong>efibrillation - Gunakan AED jika tersedia</li>
</ol>

<h2 id="penanganan-luka-umum">Penanganan Luka Umum</h2>

<h3>Luka Sayat</h3>
<ol>
  <li>Cuci tangan sebelum menangani luka</li>
  <li>Bersihkan luka dengan air mengalir</li>
  <li>Tekan luka dengan kain bersih untuk menghentikan pendarahan</li>
  <li>Tutup dengan perban steril</li>
</ol>

<h3>Luka Bakar</h3>
<ol>
  <li>Alirkan air dingin selama 10-20 menit</li>
  <li>Jangan pecahkan gelembung</li>
  <li>Tutup dengan perban longgar</li>
  <li>Segera bawa ke fasilitas kesehatan jika parah</li>
</ol>

<h3>Keseleo</h3>
<p>Gunakan metode <strong>RICE</strong>:</p>
<ul>
  <li><strong>R</strong>est - Istirahatkan bagian yang cedera</li>
  <li><strong>I</strong>ce - Kompres es selama 15-20 menit</li>
  <li><strong>C</strong>ompression - Balut dengan elastic bandage</li>
  <li><strong>E</strong>levation - Tinggikan bagian yang cedera</li>
</ul>

<h2 id="kotak-p3k-standar-pramuka">Kotak P3K Standar Pramuka</h2>

<p>Setiap regu wajib membawa kotak P3K berisi:</p>
<ul>
  <li>Perban gulung dan plester</li>
  <li>Kasa steril</li>
  <li>Antiseptik (betadine/alkohol)</li>
  <li>Gunting dan pinset</li>
  <li>Obat pribadi</li>
  <li>Sarung tangan lateks</li>
</ul>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Keterampilan pertolongan pertama bisa menyelamatkan nyawa. Berlatihlah secara rutin dan pastikan selalu membawa kotak P3K saat kegiatan kepanduan.</p>
    `.trim(),
    category: categories[5],
    tags: [
      { id: "t17", name: "PPGD" },
      { id: "t18", name: "pertolongan pertama" },
      { id: "t19", name: "medis" },
      { id: "t20", name: "survival" },
    ],
    author: {
      id: "u2",
      name: "Siti Rahayu",
      username: "siti_pandu",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: true,
    views: 1780,
    golongan: ["Penggalang", "Penegak", "Pandega"],

    createdAt: "2024-12-08",
    publishedAt: "2024-12-10",
  },
  {
    id: "a6",
    title: "Mendirikan Tenda Dome dalam 10 Menit: Tips & Trik",
    slug: "mendirikan-tenda-dome-10-menit",
    kind: "materi",
    thumbnailUrl: "/images/covers/cover-tenda-dome.jpg",
    excerpt:
      "Teknik efisien mendirikan tenda dome sendirian dengan langkah-langkah yang sudah teruji di lapangan.",
    content: `
<h2 id="persiapan">Persiapan</h2>

<p>Sebelum mendirikan tenda, pastikan:</p>
<ul>
  <li>Area datar dan bersih dari batu tajam</li>
  <li>Arah pintu tenda tidak menghadap angin</li>
  <li>Tanah tidak berada di cekungan (menghindari genangan air hujan)</li>
</ul>

<h2 id="langkah-langkah">Langkah-langkah</h2>

<h3>1. Bentangkan Tenda (1 menit)</h3>
<p>Keluarkan tenda dari tas dan bentangkan di atas tanah. Pastikan bagian bawah (flysheet) menghadap ke bawah.</p>

<h3>2. Pasang Tiang (3 menit)</h3>
<ul>
  <li>Rangkai tiang-tiang fiber hingga terbentuk lengkungan</li>
  <li>Silangkan dua tiang utama membentuk huruf X</li>
  <li>Masukkan tiang ke dalam sleeve atau kaitkan ke klip</li>
</ul>

<h3>3. Dirikan Tenda (2 menit)</h3>
<ul>
  <li>Angkat tiang secara bersamaan hingga tenda berdiri</li>
  <li>Kaitkan ujung tiang ke grommet di setiap sudut</li>
  <li>Pastikan tenda terbentang dengan baik</li>
</ul>

<h3>4. Pasang Rainfly (2 menit)</h3>
<ul>
  <li>Lemparkan rainfly di atas tenda</li>
  <li>Kaitkan ke setiap sudut dan kencangkan tali</li>
  <li>Pastikan ventilasi tetap terbuka</li>
</ul>

<h3>5. Pasang Pasak (2 menit)</h3>
<ul>
  <li>Tancapkan pasak di setiap sudut dengan sudut 45 derajat</li>
  <li>Kencangkan guy rope untuk stabilitas ekstra</li>
  <li>Pastikan tenda tidak mudah terbang tertiup angin</li>
</ul>

<h2 id="tips-pro">Tips Pro</h2>

<ul>
  <li><strong>Latihan di rumah</strong> sebelum ke lapangan</li>
  <li><strong>Beri nomor</strong> pada tiang untuk memudahkan perakitan</li>
  <li><strong>Gunakan footprint</strong> untuk melindungi alas tenda</li>
  <li><strong>Simpan dengan rapi</strong> agar tidak ada bagian yang tertinggal</li>
</ul>

<h2 id="kesimpulan">Kesimpulan</h2>

<p>Dengan latihan rutin, mendirikan tenda dome bisa dilakukan dalam waktu kurang dari 10 menit, bahkan sendirian. Kuncinya adalah persiapan dan mengenal setiap komponen tenda.</p>
    `.trim(),
    category: categories[2],
    tags: [
      { id: "t21", name: "tenda" },
      { id: "t22", name: "kemping" },
      { id: "t23", name: "peralatan" },
      { id: "t24", name: "tips" },
    ],
    author: {
      id: "u1",
      name: "Raka Nugraha",
      username: "raka_pramuka",
      avatarUrl: undefined,
    },
    status: "diterima",
    isEditorPick: false,
    views: 920,
    golongan: ["Penggalang", "Penegak"],

    createdAt: "2024-12-12",
    publishedAt: "2024-12-14",
  },
  ...bacaanAwal,
];

/**
 * Gabungkan artikel statis dan artikel dari DB: bila slug sama (artikel
 * redaksi yang sudah dimigrasikan), versi DB menang supaya edit admin
 * langsung terlihat di feed dan artikel terkait.
 */
export function mergeArticles(staticList: Article[], dbList: Article[]): Article[] {
  const bySlug = new Map<string, Article>();
  for (const article of staticList) bySlug.set(article.slug, article);
  for (const article of dbList) bySlug.set(article.slug, article);
  return [...bySlug.values()];
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category.slug === categorySlug);
}

export function getEditorPicks(): Article[] {
  return articles.filter((a) => a.isEditorPick);
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.name.toLowerCase().includes(q))
  );
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  username: string;
  points: number;
  articles: number;
  badges: string[];
}

export interface Program {
  slug: string;
  title: string;
  subtitle: string;
  desc: string;
  detail: string[];
  categorySlugs: string[];
  golongan: Golongan[];
}

export const programs: Program[] = [
  {
    slug: "sku",
    title: "SKU",
    subtitle: "Syarat Kecakapan Umum",
    desc: "Jenjang kecakapan wajib untuk Siaga, Penggalang, Penegak, dan Pandega.",
    detail: [
      "Syarat Kecakapan Umum (SKU) adalah syarat kecakapan wajib yang harus dipenuhi setiap anggota Pramuka pada tiap golongan. SKU menjadi syarat pelantikan dan kenaikan tingkat, dari Siaga Mula sampai Pandega Garuda.",
      "Setiap golongan punya butir SKU sendiri yang disesuaikan dengan usia dan perkembangan anggotanya: Siaga berlatih lewat permainan dan kebiasaan baik, Penggalang menguasai sandi, tali-temali, dan kemah, Penegak memimpin ambalan dan berkarya, sedangkan Pandega mengabdi dan menyiapkan diri menjadi pembina.",
      "Pelajari materi SKU per golongan di bawah ini, lalu praktikkan bersama regu atau ambalanmu pada latihan mingguan.",
    ],
    categorySlugs: [],
    golongan: ["Siaga", "Penggalang", "Penegak", "Pandega"],
  },
  {
    slug: "skk",
    title: "SKK",
    subtitle: "Syarat Kecakapan Khusus",
    desc: "Tanda Kecakapan Khusus sesuai minat, bakat, dan keahlianmu.",
    detail: [
      "Syarat Kecakapan Khusus (SKK) adalah syarat kecakapan pilihan yang diambil sesuai minat, bakat, dan keahlian anggota. Setiap SKK yang dipenuhi berhak atas Tanda Kecakapan Khusus (TKK) yang dikenakan pada seragam.",
      "TKK punya tiga tingkat: Purwa, Madya, dan Utama. Anggota boleh menempuh SKK dari berbagai bidang — misalnya pertolongan pertama, teknologi, pertanian, seni, sampai olahraga — selama memenuhi syarat dan diuji oleh pembina.",
      "Pilih bidang yang paling kamu minati, pelajari materinya, dan buktikan lewat praktik di lapangan.",
    ],
    categorySlugs: ["teknologi-pramuka", "pertolongan-pertama", "kemping-petualangan"],
    golongan: ["Siaga", "Penggalang", "Penegak", "Pandega"],
  },
  {
    slug: "kursus-pembina",
    title: "Kursus Pembina",
    subtitle: "KMD, KML, hingga KPD",
    desc: "Jenjang kursus Pembina Pramuka Mahir Dasar sampai Pelatih.",
    detail: [
      "Pembina Pramuka menempuh jenjang kursus berurutan: Kursus Pembina Pramuka Mahir Dasar (KMD), Kursus Pembina Pramuka Mahir Lanjutan (KML), lalu Kursus Pelatih Pembina Pramuka (KPD) bagi yang akan melatih para pembina.",
      "Setiap jenjang membekali pembina dengan pengetahuan pengelolaan gugus depan, metode kepramukaan, dan keterampilan membina sesuai golongan yang diampu — Siaga, Penggalang, Penegak, atau Pandega.",
      "Materi di halaman ini membantu calon pembina mempersiapkan diri sebelum mengikuti kursus resmi yang diselenggarakan kwartir.",
    ],
    categorySlugs: [],
    golongan: ["Penegak", "Pandega"],
  },
  {
    slug: "jambore-kemah",
    title: "Jambore & Kemah",
    subtitle: "Kegiatan besar",
    desc: "Perkemahan, jambore, dan pertemuan besar Pramuka di semua tingkat.",
    detail: [
      "Jambore adalah pertemuan besar Pramuka yang diselenggarakan secara berkala — dari tingkat ranting, cabang, daerah, nasional, sampai Jambore Dunia. Di sinilah anggota dari berbagai gugus depan bertemu, bertukar pengalaman, dan berlomba dalam keterampilan kepramukaan.",
      "Perkemahan (kemah) adalah kegiatan inti Pramuka: mendirikan tenda, memasak, menjaga api unggun, dan hidup mandiri di alam. Persiapan yang baik — mulai dari perlengkapan sampai penguasaan teknik dasar — menentukan kenyamanan dan keamanan selama berkemah.",
      "Pelajari teknik berkemah dan persiapan jambore lewat materi di bawah ini sebelum berangkat ke lapangan.",
    ],
    categorySlugs: ["kemping-petualangan"],
    golongan: ["Siaga", "Penggalang", "Penegak", "Pandega"],
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((p) => p.slug === slug);
}

export function getArticlesByGolongan(golongan: Golongan): Article[] {
  return articles.filter((a) => a.golongan?.includes(golongan));
}

export function getMateri(): Article[] {
  return articles.filter((a) => !isBacaanKind(a.kind));
}
