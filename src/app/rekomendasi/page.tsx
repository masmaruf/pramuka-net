"use client";

import { useEffect, useState } from "react";
import { categories } from "@/lib/data";
import {
  AffiliateProductCard,
  type AffiliateProduct,
} from "@/components/affiliate/affiliate-product-card";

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
                <h2 className="mb-4 text-xl font-bold text-brand-deep dark:text-primary">{category.name}</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {items.map((product) => (
                    <AffiliateProductCard key={product.id} product={product} />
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
