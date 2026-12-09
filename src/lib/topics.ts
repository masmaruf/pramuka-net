/**
 * Metadata tampilan untuk delapan topik Bacaan. Kelas Tailwind ditulis utuh
 * (bukan dirakit) supaya ikut terbaca pemindai kelas saat build. Warnanya token `--topic-<slug>` di
 * globals.css (kecerahan seragam, teks putih >= 6,4:1 di tema terang maupun gelap).
 */
export interface TopicTone {
  /** Latar badge terisi (teks putih). */
  badge: string;
  /** Latar lembut untuk blok per topik; teksnya tetap warna foreground. */
  soft: string;
  /** Gradasi ubin topik (teks putih). */
  tile: string;
  /** Deskripsi singkat untuk banner halaman topik dan meta description. */
  description: string;
  /** Kalimat pembuka pendek untuk ubin. */
  blurb: string;
}

const topics: Record<string, TopicTone> = {
  "sejarah-budaya": {
    badge: "bg-topic-sejarah-budaya",
    soft: "bg-topic-sejarah-budaya/10 dark:bg-topic-sejarah-budaya/25",
    tile: "bg-topic-sejarah-budaya bg-linear-to-br from-white/10 to-black/30",
    blurb: "Akar gerakan",
    description:
      "Sejarah dan tradisi Gerakan Pramuka, pelestarian cagar budaya, serta kecakapan seni dan budaya yang bisa dipelajari di gugus depan.",
  },
  "pengetahuan-dasar": {
    badge: "bg-topic-pengetahuan-dasar",
    soft: "bg-topic-pengetahuan-dasar/10 dark:bg-topic-pengetahuan-dasar/25",
    tile: "bg-topic-pengetahuan-dasar bg-linear-to-br from-white/10 to-black/30",
    blurb: "Bekal pokok",
    description:
      "Bekal pokok kepramukaan: SKU dan SKK, syarat kecakapan, tanda penghargaan, serta juknis Kwarnas yang perlu dipahami anggota dan pembina.",
  },
  "kemping-petualangan": {
    badge: "bg-topic-kemping-petualangan",
    soft: "bg-topic-kemping-petualangan/10 dark:bg-topic-kemping-petualangan/25",
    tile: "bg-topic-kemping-petualangan bg-linear-to-br from-white/10 to-black/30",
    blurb: "Di alam terbuka",
    description:
      "Panduan perkemahan dan kegiatan alam terbuka: Jambore, Raimuna, Wirakarya, Perjusa, Pesta Siaga, lomba regu, serta persiapan dan keselamatannya.",
  },
  "lingkungan-hidup": {
    badge: "bg-topic-lingkungan-hidup",
    soft: "bg-topic-lingkungan-hidup/10 dark:bg-topic-lingkungan-hidup/25",
    tile: "bg-topic-lingkungan-hidup bg-linear-to-br from-white/10 to-black/30",
    blurb: "Peduli bumi",
    description:
      "Kegiatan peduli lingkungan untuk gugus depan: proyek hijau yang terukur, gugus depan ramah lingkungan, penghijauan, dan merawat hewan serta tanaman.",
  },
  "teknologi-pramuka": {
    badge: "bg-topic-teknologi-pramuka",
    soft: "bg-topic-teknologi-pramuka/10 dark:bg-topic-teknologi-pramuka/25",
    tile: "bg-topic-teknologi-pramuka bg-linear-to-br from-white/10 to-black/30",
    blurb: "Cakap digital",
    description:
      "Pramuka di era digital: memakai AI dengan bijak, humas dan media, etika foto anak, serta kecakapan komunikasi dan dirgantara dalam SKK.",
  },
  "pertolongan-pertama": {
    badge: "bg-topic-pertolongan-pertama",
    soft: "bg-topic-pertolongan-pertama/10 dark:bg-topic-pertolongan-pertama/25",
    tile: "bg-topic-pertolongan-pertama bg-linear-to-br from-white/10 to-black/30",
    blurb: "Siap menolong",
    description:
      "Pertolongan pertama dan keselamatan kegiatan: luka bakar, gigitan ular, kebakaran, dan PPPK. Bukan pengganti pelatihan bersertifikat atau tenaga kesehatan.",
  },
  umum: {
    badge: "bg-topic-umum",
    soft: "bg-topic-umum/10 dark:bg-topic-umum/25",
    tile: "bg-topic-umum bg-linear-to-br from-white/10 to-black/30",
    blurb: "Beragam topik",
    description:
      "Organisasi dan pembinaan Gerakan Pramuka: kwartir, korps pelatih, gugus depan kampus, penilaian gugus depan tergiat, dan pengalaman dari lapangan.",
  },
  internasional: {
    badge: "bg-topic-internasional",
    soft: "bg-topic-internasional/10 dark:bg-topic-internasional/25",
    tile: "bg-topic-internasional bg-linear-to-br from-white/10 to-black/30",
    blurb: "Kepanduan dunia",
    description:
      "Kepanduan dunia: inisiatif pendidikan WOSM, Duta Perdamaian Pramuka, kesehatan mental remaja, dan lencana warisan dunia Patrimonito.",
  },
};

const fallback: TopicTone = topics.umum;

export function topicTone(slug: string): TopicTone {
  return topics[slug] ?? fallback;
}

export function topicHref(slug: string) {
  return `/topik/${slug}`;
}
