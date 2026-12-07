-- 0016_agenda_resmi.sql: tiga agenda terverifikasi dari sumber resmi (WOSM, Kwarnas).
-- Diterbitkan 2026-12-07 atas nama akun sistem 'redaksi'. Idempotent: tiap baris
-- memakai INSERT ... WHERE NOT EXISTS; menjalankan ulang tidak menimpa suntingan moderator.
-- Hanya agenda dengan tanggal pasti yang dimuat (kolom event_date wajib). Rencana nasional
-- 2027 tanpa tanggal (LT V Penggalang, Pitaran Pelatih) menunggu edaran Kwarnas.

-- Akun penulis sistem: sama dengan scripts/import-bacaan-redaksi.mjs; tidak ada yang dilakukan
-- bila akunnya sudah ada.
INSERT INTO users (id, username, name, role, golongan, gudep, bio, password_salt, password_hash, recovery_code_hash, created_at, google_sub, email, status)
SELECT 'redaksi', 'redaksi', 'Redaksi Pramuka.net', 'contributor', NULL, NULL, NULL, 'c92ab39da97e2c9bc56e22663c89c778f9c17588ab5a572350a33abe461e492c', 'e39b4e3800e81841bc7fa71afd011dae226395d7e1ff0fae1b2b5fa8ae7b5021', '30a1c002fad24c7fdd59b3072ae422c91b7d5bda23a3a811dc6b8615cec03f06', '2026-12-01T00:00:00.000Z', NULL, NULL, 'aktif'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE id = 'redaksi');

INSERT INTO events (id, slug, author_id, title, organizer, event_date, event_time, location, description, poster_data, contact_name, contact_value, social_links, status, version, created_at, published_at, deleted_at)
SELECT 'event-654fefea-8c8c-5dc1-b073-8240671dbb16', 'event-26th-world-scout-jamboree-polandia-2027-654fefea-8c8c-5dc1-b073-8240671dbb16', 'redaksi', '26th World Scout Jamboree Polandia 2027 (Jambore Dunia ke-26)', 'WOSM dan Związek Harcerstwa Polskiego (ZHP); kontingen Indonesia dikoordinasi Kwarnas', '2027-07-30', NULL, 'Gdańsk, Polandia (30 Juli – 8 Agustus 2027)', 'Jambore Pramuka sedunia ke-26 berlangsung 30 Juli sampai 8 Agustus 2027 di Gdańsk, Polandia. Jadwal resmi panitia: kedatangan tim layanan internasional (IST) 27–28 Juli, kedatangan kontingen 29 Juli, upacara pembukaan 30 Juli, perayaan 120 tahun Kepanduan 1 Agustus, upacara penutupan 8 Agustus, dan kepulangan peserta 9 Agustus.

Kontingen Gerakan Pramuka Indonesia: Kwarnas menerbitkan Edaran III Nomor 0739-00-J tertanggal 8 September 2026. Pendaftaran lewat formulir s.id/wsj2027. Kuota terbatas; penetapan peserta mengikuti prinsip first come first served berdasarkan pembayaran deposit, kelengkapan administrasi, dan rekomendasi Kwarda. Syarat dalam edaran antara lain: anggota aktif berlatih dengan KTA Nasional dan akun AyoPramuka, lahir 31 Juli 2009 sampai 30 Juli 2013, paspor berlaku minimal enam bulan sebelum berangkat, serta izin tertulis orang tua atau wali dan kepala sekolah. Biaya dan batas waktu pembayaran tercantum di edaran.

Catatan: situs panitia dunia menyebut rentang lahir peserta 30 Juli 2009 sampai 30 Juli 2013, berbeda satu hari dengan edaran Kwarnas. Untuk pendaftaran lewat Indonesia, ikuti edaran Kwarnas.

Entri dikurasi Redaksi Pramuka.net dari sumber resmi yang ditautkan; diperiksa 7 Desember 2026. Periksa pengumuman resmi sebelum mendaftar atau berangkat.', NULL, 'Kwarnas Gerakan Pramuka (Jambore Dunia)', 'Formulir pendaftaran: s.id/wsj2027', '[{"label":"Situs resmi Jambore Dunia 2027","url":"https://www.jamboree2027.org/stories/jamboree-dates/"},{"label":"Edaran III Kwarnas (Warta Pramuka)","url":"https://pramuka.id/pendaftaran-ke-polandia-masih-dibuka-kwarnas-resmi-umumkan-edaran-iii-jambore-dunia"},{"label":"Formulir pendaftaran Kwarnas","url":"http://s.id/wsj2027"}]', 'diterima', 1, '2026-12-07T00:00:00.000Z', '2026-12-07T00:00:00.000Z', NULL
WHERE NOT EXISTS (SELECT 1 FROM events WHERE slug = 'event-26th-world-scout-jamboree-polandia-2027-654fefea-8c8c-5dc1-b073-8240671dbb16');

INSERT INTO events (id, slug, author_id, title, organizer, event_date, event_time, location, description, poster_data, contact_name, contact_value, social_links, status, version, created_at, published_at, deleted_at)
SELECT 'event-9b24471e-ef57-549b-88b5-b06774126292', 'event-jota-joti-2027-9b24471e-ef57-549b-88b5-b06774126292', 'redaksi', 'JOTA-JOTI 2027: Jamboree on the Air dan Jamboree on the Internet', 'WOSM (World Scouting)', '2027-10-15', NULL, 'Daring dan siaran radio, dapat diikuti dari mana saja (15–17 Oktober 2027)', 'JOTA-JOTI adalah acara kepanduan digital dan radio terbesar di dunia. Menurut situs resminya, edisi berikutnya berlangsung 15–17 Oktober 2027. Peserta dapat bertemu Pramuka dari berbagai negara lewat ruang obrolan yang dimoderasi, panggilan video antargugus depan, dan aktivitas di peta kegiatan. Tantangan yang diselesaikan dapat disimpan sebagai lencana digital di ScoutPass.

Untuk mengikuti kabar pendaftaran, buat atau masuk ke akun scout.org. Untuk gugus depan: rencanakan bersama pembina dan pastikan anak serta remaja ikut dengan pendampingan dan tanpa membagikan data pribadi. Lihat artikel Bacaan Pramuka.net "Aman di Dunia Maya: Lima Aturan S.M.A.R.T. untuk Pramuka".

Entri dikurasi Redaksi Pramuka.net dari sumber resmi yang ditautkan; diperiksa 7 Desember 2026. Periksa pengumuman resmi sebelum mendaftar atau berangkat.', NULL, 'JOTA-JOTI (WOSM)', 'https://jotajoti.info', '[{"label":"Situs resmi JOTA-JOTI","url":"https://jotajoti.info/"}]', 'diterima', 1, '2026-12-07T00:00:00.000Z', '2026-12-07T00:00:00.000Z', NULL
WHERE NOT EXISTS (SELECT 1 FROM events WHERE slug = 'event-jota-joti-2027-9b24471e-ef57-549b-88b5-b06774126292');

INSERT INTO events (id, slug, author_id, title, organizer, event_date, event_time, location, description, poster_data, contact_name, contact_value, social_links, status, version, created_at, published_at, deleted_at)
SELECT 'event-1a837279-1fe2-5667-8b66-9ddb02ad2080', 'event-peringatan-hari-pramuka-ke-66-1a837279-1fe2-5667-8b66-9ddb02ad2080', 'redaksi', 'Peringatan Hari Pramuka ke-66', 'Gerakan Pramuka (Kwartir Nasional, kwartir daerah, dan gugus depan)', '2027-08-14', NULL, 'Seluruh Indonesia; upacara dan kegiatan diatur kwartir dan gugus depan masing-masing', 'Hari Pramuka diperingati setiap 14 Agustus. Pada 14 Agustus 1961 Gerakan Pramuka diperkenalkan secara resmi kepada masyarakat dalam upacara di halaman Istana Negara, ditandai penyerahan Panji Gerakan Pramuka dari Presiden Soekarno kepada Sri Sultan Hamengku Buwono IX. Menurut Kwarnas, Gerakan Pramuka berusia 60 tahun pada 14 Agustus 2021, sehingga 14 Agustus 2027 adalah peringatan ke-66.

Yang tercantum di sini hanya tanggal peringatan tahunan. Redaksi belum menemukan pengumuman resmi tema, lokasi, atau rangkaian acara nasional 2027; bentuk kegiatan di daerah ditetapkan kwartir dan gugus depan masing-masing. Pantau pramuka.or.id dan pramuka.id.

Entri dikurasi Redaksi Pramuka.net dari sumber resmi yang ditautkan; diperiksa 7 Desember 2026. Periksa pengumuman resmi sebelum mendaftar atau berangkat.', NULL, 'Kwartir Nasional Gerakan Pramuka', 'https://pramuka.or.id', '[{"label":"Sejarah Hari Pramuka (Kwarnas)","url":"https://pramuka.or.id/60-tahun-gerakan-pramuka"},{"label":"Warta Pramuka (Kwarnas)","url":"https://pramuka.id/"}]', 'diterima', 1, '2026-12-07T00:00:00.000Z', '2026-12-07T00:00:00.000Z', NULL
WHERE NOT EXISTS (SELECT 1 FROM events WHERE slug = 'event-peringatan-hari-pramuka-ke-66-1a837279-1fe2-5667-8b66-9ddb02ad2080');
