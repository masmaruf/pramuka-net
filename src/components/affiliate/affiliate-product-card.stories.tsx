import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AffiliateProductCard, type AffiliateProduct } from "./affiliate-product-card";

// Data contoh untuk Storybook — bukan produk asli dan tidak menyentuh basis data.
const contoh: AffiliateProduct = {
  id: "contoh-1",
  name: "Contoh: Kemeja Lapangan Lengan Panjang Quick Dry — CANTALA",
  imageUrl: "/images/covers/cover-tenda-dome.jpg",
  priceIdr: 189650,
  priceCheckedAt: "2026-12-17",
  affiliateUrl: "https://s.shopee.co.id/",
  categoryId: "c3",
};

const meta = {
  title: "Afiliasi/Kartu Produk",
  component: AffiliateProductCard,
  decorators: [
    (Story) => (
      <div className="w-56">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AffiliateProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bergambar: Story = {
  args: { product: contoh },
};

export const TanpaGambar: Story = {
  args: { product: { ...contoh, id: "contoh-2", imageUrl: null } },
};

export const NamaSangatPanjang: Story = {
  args: {
    product: {
      ...contoh,
      id: "contoh-3",
      name: "Contoh: Celana Panjang Cargo Gunung Outdoor Lifestyle Quick Dry Reguler Fit untuk Pria dan Wanita Segala Ukuran — ARGENTA Edisi Terbatas",
      priceIdr: 194750,
    },
  },
};

export const TanpaHarga: Story = {
  args: {
    product: { ...contoh, id: "contoh-4", priceIdr: null, priceCheckedAt: null },
  },
};
