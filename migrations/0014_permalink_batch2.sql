-- Permalink kanonis Bacaan (/bacaan/<permalink_slug>) untuk 5 artikel
-- kontribusi batch 2. Mengikuti pola migrasi 0012.
-- Slug internal (kontribusi-...-uuid) tetap menjadi identitas aktivitas
-- (like/progres/bookmark) dan sampul; hanya URL publik yang berubah.

UPDATE contributions SET permalink_slug = 'revitalisasi-saka-kompetensi-lulusan-pendidikan-saka' WHERE id = 'kontribusi-9cf4aa2a-f61f-440b-ba6c-e5d7fc0f0bf3';
UPDATE contributions SET permalink_slug = 'revitalisasi-saka-tata-cara-mendirikan-pangkalan-saka' WHERE id = 'kontribusi-701582f2-052f-4cee-bd9b-0ab6854f2bc4';
UPDATE contributions SET permalink_slug = 'revitalisasi-saka-pengelolaan-pangkalan-saka' WHERE id = 'kontribusi-00a31b86-0291-4339-9ba5-ed2f6919b3d5';
UPDATE contributions SET permalink_slug = 'messengers-of-peace-duta-perdamaian-pramuka-dunia' WHERE id = 'kontribusi-1ee95637-df50-438d-829e-d3ac22436e4b';
UPDATE contributions SET permalink_slug = 'sembilan-sisi-penilaian-risiko-kegiatan-pramuka' WHERE id = 'kontribusi-7db8c8ae-7135-4105-b661-a86e202b6a82';
