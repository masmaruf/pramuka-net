/**
 * Sumber gambar sampul.
 * - Sampul Materi bawaan (`/images/covers/cover-*.jpg`, 1280 px) punya varian WebP 480/640/960/1280 px;
 *   `staticCoverSet` mengembalikan `src` + `srcSet` untuk elemen `<img>` responsif. Berkas JPG asli
 *   tetap dipakai untuk metadata sosial (Open Graph).
 * - Sampul Bacaan dari API (`/api/articles/<slug>/cover`): `cardCover` menambahkan `?u=kartu`;
 *   server mengirim thumbnail 640 px bila ada dan gambar penuh bila belum.
 */
const apiCover = /^(\/api\/articles\/[a-z0-9-]+\/cover)$/;
const staticCover = /^(\/images\/covers\/cover-[a-z0-9-]+?)\.jpg$/;
const staticWidths = [480, 640, 960, 1280] as const;

export function staticCoverSet(src: string): { src: string; srcSet: string } | null {
  const base = staticCover.exec(src)?.[1];
  if (!base) return null;
  return {
    src: `${base}-960.webp`,
    srcSet: staticWidths.map((width) => `${base}-${width}.webp ${width}w`).join(", "),
  };
}

/** Sampul kartu untuk sumber yang bukan sampul Materi statis; `full` mengembalikan sumber apa adanya. */
export function cardCover(src: string, full = false): string {
  if (full) return src;
  return src.replace(apiCover, "$1?u=kartu");
}
