import { escapeHtml } from "./public-content.js";

// Kartu produk afiliasi Shopee di bawah artikel.
// Keadaan kosong wajib: tanpa produk aktif, fungsi ini mengembalikan
// untai kosong sehingga halaman artikel persis seperti sebelumnya.

export function formatRupiah(value) {
  if (value === null || value === undefined) return null;
  return `Rp${Number(value).toLocaleString("id-ID")}`;
}

export function affiliateImageHref(row) {
  if (row.has_image) return `/api/affiliate/${encodeURIComponent(row.id)}/image`;
  return row.image_url || null;
}

export async function activeAffiliateProducts(db, categoryId, limit = 4) {
  try {
    const { results } = await db.prepare(`
      SELECT id, name, image_url, image_data IS NOT NULL AS has_image,
        price_idr, price_checked_at, affiliate_url, category_id
      FROM affiliate_products
      WHERE is_active = 1 AND category_id = ?
      ORDER BY sort_order ASC, created_at DESC
      LIMIT ?
    `).bind(categoryId, limit).all();
    return results;
  } catch {
    // Tabel belum ada (mis. lingkungan pratinjau): jangan ganggu artikel.
    return [];
  }
}

const affiliateStyle = `<style>
.aff-section{margin-top:2.5rem;border-top:2px solid #007C74;padding-top:1.5rem}
.aff-title{font-size:1.25rem;font-weight:700;color:#005A55;margin:0 0 .25rem}
.aff-note{font-size:.8125rem;color:#5b6b6a;margin:0 0 1rem}
.aff-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:1rem}
.aff-card{display:flex;flex-direction:column;border:1px solid #cfe8e5;border-radius:.75rem;overflow:hidden;background:#fff;text-decoration:none;color:inherit}
.aff-card img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#DAF7F4}
.aff-body{display:flex;flex:1;flex-direction:column;gap:.375rem;padding:.75rem}
.aff-name{font-size:.875rem;font-weight:600;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.aff-price{font-size:1rem;font-weight:700;color:#005A55}
.aff-checked{font-size:.75rem;color:#5b6b6a}
.aff-cta{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:.375rem;min-height:2.75rem;box-sizing:border-box;text-align:center;background:#EE4D2D;color:#fff;font-size:.8125rem;font-weight:600;border-radius:.5rem;padding:.5rem .75rem}
.aff-cta svg{width:1rem;height:1rem;flex:none}
.aff-card:hover .aff-cta{background:#D73211}
@media (max-width:480px){.aff-grid{grid-template-columns:repeat(2,1fr);gap:.75rem}}
</style>`;

export function affiliateSectionHtml(products) {
  if (!products.length) return "";
  const cards = products.map((row) => {
    const image = affiliateImageHref(row);
    const price = formatRupiah(row.price_idr);
    const checked = row.price_checked_at
      ? `<span class="aff-checked">Harga dicek ${escapeHtml(new Date(`${row.price_checked_at}T00:00:00+07:00`).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }))}</span>`
      : "";
    return `<a class="aff-card" href="${escapeHtml(row.affiliate_url)}" rel="sponsored nofollow noopener" target="_blank">
${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(row.name)}" loading="lazy" width="400" height="400">` : ""}
<span class="aff-body"><span class="aff-name">${escapeHtml(row.name)}</span>
${price ? `<span class="aff-price">${escapeHtml(price)}</span>` : ""}
${checked}
<span class="aff-cta"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 3H2"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>Cek harga di Shopee</span></span></a>`;
  }).join("\n");
  return `<section class="aff-section" aria-label="Rekomendasi perlengkapan">
${affiliateStyle}
<h2 class="aff-title">Rekomendasi Perlengkapan</h2>
<p class="aff-note">Tautan di bawah ini adalah tautan afiliasi Shopee. Harga dapat berubah; periksa harga terakhir di Shopee sebelum membeli.</p>
<div class="aff-grid">
${cards}
</div>
</section>`;
}
