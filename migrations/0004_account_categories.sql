ALTER TABLE users ADD COLUMN kategori_lain TEXT
  CHECK (kategori_lain IS NULL OR (
    golongan IS NULL AND kategori_lain IN ('Pembina', 'Pelatih', 'Anggota Dewasa', 'Umum')
  ));
