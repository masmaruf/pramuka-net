/**
 * Sumber gambar sampul untuk kartu dan thumbnail kecil.
 * - Sampul Bacaan dari API (`/api/articles/<slug>/cover`): tambahkan `?u=kartu`; server
 *   mengirim thumbnail 640 px bila ada dan gambar penuh bila belum.
 * - Sampul Materi bawaan (`/images/covers/cover-*.jpg`, 1280 px): varian `-640.jpg`.
 * Sampul besar (`full`, mis. hero yang dimuat lebih dulu) dan sumber lain dikembalikan apa adanya.
 */
const apiCover = /^(\/api\/articles\/[a-z0-9-]+\/cover)$/;
const staticCover = /^(\/images\/covers\/cover-[a-z0-9-]+?)\.jpg$/;

export function cardCover(src: string, full = false): string {
  if (full) return src;
  return src.replace(apiCover, "$1?u=kartu").replace(staticCover, "$1-640.jpg");
}
