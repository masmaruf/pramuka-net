-- 0019_indeks_kinerja.sql: dua indeks parsial untuk kueri baca yang sering berjalan.
-- Hanya menambah indeks: tidak mengubah data, skema kolom, atau perilaku. Aman dijalankan ulang.
--
-- Latar: di setiap baris contributions, kolom status, deleted_at, published_at, kind, dan
-- permalink_slug tersimpan SETELAH content dan cover_data (data URL base64, ratusan KB).
-- Memeriksa kolom-kolom itu lewat tabel memaksa SQLite melewati rantai halaman overflow
-- sampul untuk tiap baris. Syarat "terbit" ada di klausa WHERE indeks di bawah, sehingga
-- kueri cukup membaca indeks. Uji lokal (1.000 baris, sampul 145 KB): jumlah tulisan
-- penulis turun dari ~5,9 ms ke ~0,05 ms; rencana kueri lain tidak berubah.

-- 1) Jumlah tulisan penulis di kotak penulis (functions/_shared/article-page.js, setiap
--    halaman artikel) serta daftar dan jumlah di /penulis/<username> (author-page.js).
CREATE INDEX IF NOT EXISTS contributions_author_published
  ON contributions (author_id, published_at DESC, id DESC)
  WHERE status = 'diterima' AND deleted_at IS NULL;

-- 2) Daftar Materi komunitas (GET /api/articles?kanal=materi) yang dipanggil di /artikel dan
--    di setiap halaman Materi statis (bagian "Materi Terkait"). Tanpa indeks ini kueri
--    memindai semua tulisan terbit untuk memeriksa kolom kind.
CREATE INDEX IF NOT EXISTS contributions_materi_catalog
  ON contributions (created_at DESC, id DESC)
  WHERE status = 'diterima' AND deleted_at IS NULL AND kind = 'materi';
