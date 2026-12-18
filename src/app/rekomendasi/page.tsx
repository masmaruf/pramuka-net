"use client";

import { useEffect, useState } from "react";
import { categories } from "@/lib/data";

interface AffiliateProduct {
  id: string;
  name: string;
  imageUrl: string | null;
  priceIdr: number | null;
  priceCheckedAt: string | null;
  affiliateUrl: string;
  categoryId: string;
}

export default function RekomendasiPage() {
  const [products, setProducts] = useState<AffiliateProduct[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/affiliate/public", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { products: [] }))
      .then((result) => { if (!cancelled) setProducts(result.products ?? []); })
      .catch(() => { if (!cancelled) setProducts([]); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Rekomendasi Perlengkapan</h1>
      <p className="mt-2 max-w-[65ch] text-muted-foreground">
        Perlengkapan Pramuka pilihan redaksi. Tautan di halaman ini adalah tautan
        afiliasi Shopee; harga dapat berubah, jadi periksa harga terakhir di
        Shopee sebelum membeli.
      </p>

      {products === null && <p role="status" className="mt-8">Memuat rekomendasi…</p>}
      {products !== null && products.length === 0 && (
        <p className="mt-8 rounded-lg border p-6 text-center text-muted-foreground">
          Belum ada rekomendasi perlengkapan saat ini.
        </p>
      )}
      {products !== null && products.length > 0 && (
        <div className="mt-8 space-y-10">
          {categories.map((category) => {
            const items = products.filter((product) => product.categoryId === category.id);
            if (!items.length) return null;
            return (
              <section key={category.id} aria-label={category.name}>
                <h2 className="mb-4 text-xl font-bold text-[#005A55]">{category.name}</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {items.map((product) => (
                    <a
                      key={product.id}
                      href={product.affiliateUrl}
                      rel="sponsored nofollow noopener"
                      target="_blank"
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#cfe8e5] bg-card text-card-foreground no-underline"
                    >
                      {product.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                          width={400}
                          height={400}
                          className="aspect-square w-full bg-[#DAF7F4] object-cover"
                        />
                      )}
                      <span className="flex flex-1 flex-col gap-1.5 p-3">
                        <span className="line-clamp-2 text-sm leading-snug font-semibold">{product.name}</span>
                        {product.priceIdr !== null && (
                          <span className="font-bold text-[#005A55]">Rp{product.priceIdr.toLocaleString("id-ID")}</span>
                        )}
                        {product.priceCheckedAt && (
                          <span className="text-xs text-muted-foreground">
                            Harga dicek {new Date(`${product.priceCheckedAt}T00:00:00+07:00`).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" })}
                          </span>
                        )}
                        <span className="mt-auto flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-[#EE4D2D] px-3 py-2 text-center text-sm font-semibold text-white group-hover:bg-[#D73211]">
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
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
