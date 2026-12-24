export interface AffiliateProduct {
  id: string;
  name: string;
  imageUrl: string | null;
  priceIdr: number | null;
  priceCheckedAt: string | null;
  affiliateUrl: string;
  categoryId: string;
}

/**
 * Kartu produk afiliasi di halaman /rekomendasi.
 * Diekstrak dari halaman rekomendasi supaya bisa ditampilkan di Storybook
 * memakai komponen yang sama persis dengan yang tayang.
 * Catatan: kartu di bawah artikel dibangun terpisah di
 * functions/_shared/affiliate.js (templat sisi server), jadi tidak ikut
 * ter-cover Storybook.
 */
export function AffiliateProductCard({ product }: { product: AffiliateProduct }) {
  return (
    <a
      href={product.affiliateUrl}
      rel="sponsored nofollow noopener"
      target="_blank"
      className="group flex flex-col overflow-hidden rounded-xl border border-brand-line bg-card text-card-foreground no-underline dark:border-border"
    >
      {product.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          width={400}
          height={400}
          className="aspect-square w-full bg-brand-tint object-cover"
        />
      )}
      <span className="flex flex-1 flex-col gap-1.5 p-3">
        <span className="line-clamp-2 text-sm leading-snug font-semibold">{product.name}</span>
        {product.priceIdr !== null && (
          <span className="font-bold text-brand-deep dark:text-primary">Rp{product.priceIdr.toLocaleString("id-ID")}</span>
        )}
        {product.priceCheckedAt && (
          <span className="text-xs text-muted-foreground">
            Harga dicek {new Date(`${product.priceCheckedAt}T00:00:00+07:00`).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" })}
          </span>
        )}
        <span className="mt-auto flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-brand-shopee px-3 py-2 text-center text-sm font-semibold text-brand-ink group-hover:bg-brand-shopee-strong group-hover:text-white">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 7h15l-1.5 9h-12z" />
            <path d="M6 7L5 3H2" />
            <circle cx="9" cy="20" r="1.6" />
            <circle cx="18" cy="20" r="1.6" />
          </svg>
          Cek harga di Shopee
        </span>
      </span>
    </a>
  );
}
