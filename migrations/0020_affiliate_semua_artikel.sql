-- Pengaturan produk afiliasi: tampil di bawah SEMUA artikel, bukan hanya
-- artikel kategorinya. Produk lama default 0 = perilaku sebelumnya.
ALTER TABLE affiliate_products
  ADD COLUMN show_on_all_articles INTEGER NOT NULL DEFAULT 0
  CHECK (show_on_all_articles IN (0, 1));

CREATE INDEX IF NOT EXISTS affiliate_products_all_articles
  ON affiliate_products (sort_order ASC, created_at DESC)
  WHERE is_active = 1 AND show_on_all_articles = 1;
