/**
 * Aturan deteksi judul bagian pada artikel teks biasa — dipakai
 * PlainTextBody (src/components/article/static-article.tsx) dan daftar isi
 * di sana. Aturan yang sama (duplikat) ada di
 * functions/_shared/public-content.js untuk pembaca /baca — ubah keduanya
 * bila aturan berubah.
 *
 * Blok dianggap judul bila: bukan blok pertama artikel, tepat satu baris,
 * panjang 3-70 karakter, tidak diawali penanda daftar/tautan/"Baca juga",
 * tidak berakhiran tanda baca akhir kalimat, dan tidak mengandung tahun
 * (4 digit). Tervalidasi ke 41 artikel teks biasa di D1 (4 Des 2026):
 * 237 judul terdeteksi, 0 false positive berbahaya.
 */
export function isPlainHeading(text: string): boolean {
  if (text.length < 3 || text.length > 70) return false;
  if (/^(•\s|[-*]\s|>\s|https?:\/\/|Baca juga|Sumber:)/.test(text)) return false;
  if (/[.?!…:;,]$/.test(text)) return false;
  if (/\d{4}/.test(text)) return false;
  return true;
}

export function plainHeadingId(text: string, used: Set<string>): string {
  const base =
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "bagian";
  let id = base;
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

export function extractPlainHeadings(content: string): { id: string; title: string }[] {
  const used = new Set<string>();
  const headings: { id: string; title: string }[] = [];
  let firstBlock = true;
  for (const block of content.split(/\n[^\S\n]*\n(?:[^\S\n]*\n)*/)) {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;
    const isFirst = firstBlock;
    firstBlock = false;
    if (lines.length === 1 && !isFirst && isPlainHeading(lines[0])) {
      headings.push({ id: plainHeadingId(lines[0], used), title: lines[0] });
    }
  }
  return headings;
}
