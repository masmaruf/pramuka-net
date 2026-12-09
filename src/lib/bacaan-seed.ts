import { getBacaanAwal } from "./bacaan-awal";
import { categories } from "./data";

/**
 * Naskah Bacaan redaksi (sekitar 1,1 MB). HANYA untuk modul server (beranda dan sitemap saat
 * build). Jangan diimpor dari komponen klien atau dari `data.ts`: bundel klien yang memuatnya
 * menambah ratusan KB JavaScript di setiap halaman (dijaga oleh tes ekspor).
 */
export const bacaanAwal = getBacaanAwal(categories);
