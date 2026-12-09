/**
 * Metadata tampilan untuk delapan topik Bacaan. Kelas Tailwind ditulis utuh
 * (bukan dirakit) supaya ikut terbaca pemindai kelas saat build. Warna isian
 * badge memakai teks putih dengan kontras minimal 4,5:1 di tema terang maupun gelap.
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
    badge: "bg-amber-800",
    soft: "bg-amber-50 dark:bg-amber-950/40",
    tile: "from-amber-700 to-amber-900",
    blurb: "Akar gerakan",
    description:
      "Sejarah Gerakan Pramuka, tokoh, dan tradisi yang membentuknya, dari kepanduan awal sampai dasar hukum yang berlaku sekarang.",
  },
  "pengetahuan-dasar": {
    badge: "bg-blue-700",
    soft: "bg-blue-50 dark:bg-blue-950/40",
    tile: "from-blue-600 to-blue-900",
    blurb: "Bekal pokok",
    description:
      "Pengetahuan dasar kepramukaan: Dasa Darma, Tri Satya, SKU, SKK, dan aturan pokok yang perlu dipahami anggota dan pembina.",
  },
  "kemping-petualangan": {
    badge: "bg-emerald-700",
    soft: "bg-emerald-50 dark:bg-emerald-950/40",
    tile: "from-emerald-600 to-emerald-900",
    blurb: "Di alam terbuka",
    description:
      "Panduan kemah, jelajah, dan kegiatan alam terbuka: persiapan, perlengkapan, keselamatan, dan rancangan kegiatan yang bisa dicoba.",
  },
  "lingkungan-hidup": {
    badge: "bg-lime-800",
    soft: "bg-lime-50 dark:bg-lime-950/40",
    tile: "from-lime-700 to-lime-900",
    blurb: "Peduli bumi",
    description:
      "Kegiatan peduli lingkungan untuk gugus depan: proyek hijau, pengelolaan sampah, dan pelestarian alam yang terukur.",
  },
  "teknologi-pramuka": {
    badge: "bg-violet-700",
    soft: "bg-violet-50 dark:bg-violet-950/40",
    tile: "from-violet-600 to-violet-900",
    blurb: "Cakap digital",
    description:
      "Teknologi dalam kepramukaan: keamanan digital, memakai AI dengan bijak, dokumentasi kegiatan, dan alat bantu pembina.",
  },
  "pertolongan-pertama": {
    badge: "bg-red-700",
    soft: "bg-red-50 dark:bg-red-950/40",
    tile: "from-red-600 to-red-900",
    blurb: "Siap menolong",
    description:
      "Pertolongan pertama dan keselamatan kegiatan. Bacaan ini bukan pengganti pelatihan bersertifikat atau tenaga kesehatan.",
  },
  umum: {
    badge: "bg-slate-700",
    soft: "bg-slate-100 dark:bg-slate-900/60",
    tile: "from-slate-600 to-slate-900",
    blurb: "Beragam topik",
    description:
      "Tulisan umum seputar kepramukaan: organisasi, pembinaan, kegiatan satuan, dan pengalaman dari lapangan.",
  },
  internasional: {
    badge: "bg-sky-700",
    soft: "bg-sky-50 dark:bg-sky-950/40",
    tile: "from-sky-600 to-sky-900",
    blurb: "Kepanduan dunia",
    description:
      "Kepanduan dunia: WOSM, Jambore Dunia, JOTA-JOTI, dan perbandingan praktik Pramuka dengan negara lain.",
  },
};

const fallback: TopicTone = topics.umum;

export function topicTone(slug: string): TopicTone {
  return topics[slug] ?? fallback;
}

export function topicHref(slug: string) {
  return `/topik/${slug}`;
}
