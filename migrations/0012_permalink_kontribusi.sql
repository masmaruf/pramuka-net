-- Permalink kanonis Bacaan (/bacaan/<permalink_slug>) untuk 5 artikel
-- kontribusi komunitas pertama. Mengikuti pola migrasi 0010 (redaksi).
-- Slug internal (kontribusi-...-uuid) tetap menjadi identitas aktivitas
-- (like/progres/bookmark) dan sampul; hanya URL publik yang berubah.
-- 0012 (bukan 0011): 0011 dipakai branch fix/crud-wizard-2026-12-02.

UPDATE contributions SET permalink_slug = 'bakti-sosial-tepat-sasaran-menentukan-penerima' WHERE id = 'kontribusi-833889ea-8444-49dc-a2ee-4f04cd52d478';
UPDATE contributions SET permalink_slug = 'enam-langkah-penerapan-manajemen-risiko-alam-terbuka' WHERE id = 'kontribusi-66635571-2349-4b10-ad0e-b1593883bd27';
UPDATE contributions SET permalink_slug = 'kebun-regu-pramuka-pot-lahan-kecil' WHERE id = 'kontribusi-c6b8085a-9e94-4138-9b33-b04b0618720f';
UPDATE contributions SET permalink_slug = 'patrimonito-lencana-warisan-dunia-wosm-unesco' WHERE id = 'kontribusi-fae9698c-f416-44e5-b754-16dfdd05a605';
UPDATE contributions SET permalink_slug = 'revitalisasi-saka-tujuan-pembinaan-anggota-saka' WHERE id = 'kontribusi-8bc47c44-d1ef-4825-8cd7-a99000440d67';
