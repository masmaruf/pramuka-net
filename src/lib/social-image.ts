/**
 * Gambar berbagi bawaan (Open Graph/Twitter). Halaman yang mengisi `openGraph`
 * atau `twitter` sendiri menimpa seluruh objek bawaan layout (merge dangkal),
 * jadi tiap halaman harus menyertakan gambar ini secara eksplisit.
 * Berkas 1200x630 dan sekitar 140 KB; sampul asli 650 KB melebihi batas
 * yang biasanya diambil pratinjau WhatsApp.
 */
export const socialImage = {
  url: "/images/og/pramuka-net.jpg",
  width: 1200,
  height: 630,
  alt: "Lima Pramuka duduk melingkar di sekitar api unggun",
};
