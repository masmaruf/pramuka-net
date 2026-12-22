import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArticleCard } from "./article-card";
import type { Article } from "@/lib/types";

// Data contoh untuk Storybook — bukan artikel asli.
const contoh: Article = {
  id: "contoh-artikel-1",
  title: "Contoh: Persiapan Perkemahan untuk Pembina",
  slug: "contoh-persiapan-perkemahan",
  excerpt:
    "Contoh ringkasan artikel: hal-hal yang perlu disiapkan pembina sebelum perkemahan, dari survei lokasi sampai pembagian regu.",
  content: "Contoh isi artikel untuk Storybook. ".repeat(80),
  thumbnailUrl: "/images/covers/cover-api-unggun.jpg",
  category: { id: "c3", name: "Kemping & Petualangan", slug: "kemping-petualangan" },
  tags: [],
  author: { id: "contoh-penulis", name: "Redaksi Pramuka.net", username: "redaksi" },
  status: "diterima",
  isEditorPick: false,
  views: 1234,
  golongan: ["Penggalang"],
  createdAt: "2026-12-17T00:00:00+07:00",
  publishedAt: "2026-12-17T00:00:00+07:00",
};

const meta = {
  title: "Artikel/Kartu Artikel",
  component: ArticleCard,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Biasa: Story = {
  args: { article: contoh },
};

export const JudulPanjang: Story = {
  args: {
    article: {
      ...contoh,
      id: "contoh-artikel-2",
      title:
        "Contoh Judul Sangat Panjang: Panduan Lengkap Menyiapkan Perkemahan Sabtu–Minggu untuk Penggalang Beserta Daftar Alat, Jadwal Kegiatan, dan Pembagian Tugas Regu",
      isEditorPick: true,
    },
  },
};

export const TanpaSampul: Story = {
  args: {
    article: { ...contoh, id: "contoh-artikel-3", thumbnailUrl: undefined, views: 0 },
  },
};
