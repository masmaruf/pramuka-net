import type { Article, Category } from "./types";

const editorial = {
  author: { id: "redaksi", name: "Redaksi Pramuka.net", username: "redaksi" },
  status: "diterima",
  views: 0,
  createdAt: "2026-12-01",
  publishedAt: "2026-12-01",
} as const;

export function getBacaanAwal(categories: Category[]): Article[] {
  return [
    {
      ...editorial,
      id: "redaksi-kanal-bacaan",
      slug: "kenalkan-kanal-bacaan-pramuka",
      title: "Kenalkan, Kanal Bacaan Pramuka",
      kind: "berita",
      excerpt: "Pramuka.net membuka ruang untuk kabar kegiatan, artikel, dan bacaan ringan dari komunitas Pramuka.",
      content: `<p>Kanal Bacaan Pramuka kini memisahkan liputan, artikel, dan cerita ringan dari katalog Materi. Pilih Berita untuk mengikuti kabar kegiatan, Artikel untuk membaca ulasan atau wawancara, dan Bacaan Ringan untuk menikmati tip singkat dan cerita sehari-hari. Panduan keterampilan dan bahan belajar tetap ada di menu Materi.</p>
<p>Punya cerita dari gugus depan? Saat menulis liputan, cantumkan waktu, lokasi, dan penyelenggara. Jelaskan apa yang terjadi dan apa yang dipelajari peserta. Pastikan foto dan kutipan yang kamu kirim boleh dipublikasikan, terutama jika melibatkan anak.</p>
<p>Gunakan menu Kirim Tulisan untuk mengirim karya. Tulisan komunitas tampil setelah ditinjau moderator.</p>`,
      category: categories[6],
      tags: [{ id: "komunitas", name: "komunitas" }],
      isEditorPick: false,
    },
    {
      ...editorial,
      id: "redaksi-cerita-latihan",
      slug: "menceritakan-latihan-pramuka-tanpa-sekadar-absen",
      title: "Menulis Cerita Latihan yang Tidak Sekadar Daftar Kegiatan",
      kind: "artikel",
      excerpt: "Mulai dari satu momen kecil, lalu tunjukkan apa yang berubah bagi regu setelah latihan.",
      content: `<p>Catatan latihan kerap dimulai dengan daftar kegiatan: apel, permainan, lalu penutupan. Daftar itu berguna untuk arsip. Untuk pembaca yang tidak hadir, pilih satu momen yang memperlihatkan bagaimana regu belajar atau bekerja sama.</p>
<p>Misalnya, saat latihan tenda, dua orang menarik tali ke arah berbeda sehingga tenda miring. Jangan berhenti pada kalimat “regu mengalami kesulitan”. Ceritakan apa yang mereka lihat, siapa yang mengusulkan perubahan, dan bagaimana mereka tahu percobaan berikutnya lebih baik. Tandai contoh sebagai ilustrasi jika bukan kejadian nyata.</p>
<p>Setelah latihan, ajukan satu pertanyaan kepada peserta: “Apa yang akan kamu lakukan berbeda lain kali?” Dengarkan jawabannya sebelum menyimpulkan sendiri. Mintalah izin sebelum mengutip. Akhiri tulisan dengan satu pelajaran yang bisa dicoba regu lain pada pertemuan berikutnya.</p>`,
      category: categories[6],
      tags: [{ id: "komunitas", name: "komunitas" }, { id: "menulis", name: "menulis" }],
      isEditorPick: true,
    },
    {
      ...editorial,
      id: "redaksi-tenda-pulang",
      slug: "tiga-kebiasaan-merawat-tenda-sepulang-kemah",
      title: "Tiga Kebiasaan Merawat Tenda Sepulang Kemah",
      kind: "bacaan-ringan",
      excerpt: "Tenda yang pulang dalam keadaan baik membuat regu berikutnya bisa langsung berangkat dengan tenang.",
      content: `<ol><li><strong>Keringkan sebelum menyimpan.</strong> Jika tenda dilipat saat basah, buka kembali sesampainya di rumah. Angin-anginkan sampai kain dan lipatannya kering.</li>
<li><strong>Hitung komponen saat membereskan.</strong> Cocokkan jumlah pasak, tali, dan tiang dengan daftar perlengkapan regu. Lap kotoran, lalu laporkan bagian yang hilang atau rusak.</li>
<li><strong>Catat kondisi di tas tenda.</strong> Tulis tanggal pemeriksaan dan pekerjaan yang belum selesai. Regu berikutnya tidak harus menebak apakah tenda siap dipakai.</li></ol>`,
      thumbnailUrl: "/images/covers/cover-tenda-dome.jpg",
      category: categories[2],
      tags: [{ id: "tenda", name: "tenda" }],
      isEditorPick: false,
    },
  ];
}
