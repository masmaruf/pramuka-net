-- 0017_cover_thumb.sql: thumbnail sampul 640 px (data URI JPEG) untuk kartu Bacaan.
-- NULL berarti belum ada: GET /api/articles/<slug>/cover?u=kartu jatuh ke cover_data.
-- Setiap pernyataan yang mengubah atau menghapus cover_data wajib ikut mengosongkan kolom ini.
ALTER TABLE contributions ADD COLUMN thumb_data TEXT;
