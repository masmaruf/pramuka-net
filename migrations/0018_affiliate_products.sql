-- Produk afiliasi Shopee yang diinput manual oleh admin.
-- Gambar mengikuti pola sampul artikel: data URL base64 di D1
-- (image_data), dengan image_url sebagai cadangan tautan luar.
CREATE TABLE IF NOT EXISTS affiliate_products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_data TEXT,
  image_url TEXT,
  price_idr INTEGER CHECK (price_idr IS NULL OR price_idr >= 0),
  price_checked_at TEXT,
  affiliate_url TEXT NOT NULL,
  category_id TEXT NOT NULL CHECK (category_id IN ('c1','c2','c3','c4','c5','c6','c7','c8')),
  is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS affiliate_products_public
  ON affiliate_products (category_id, sort_order ASC, created_at DESC)
  WHERE is_active = 1;
