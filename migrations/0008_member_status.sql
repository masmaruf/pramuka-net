-- Pengelolaan member: status keanggotaan (aktif/nonaktif).
-- Model membership paling sederhana: status keanggotaan di sini +
-- role yang sudah ada (member/contributor/moderator/admin) sebagai
-- tingkatan member. Tidak ada paket berbayar.
ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT 'aktif'
  CHECK (status IN ('aktif', 'nonaktif'));

CREATE INDEX users_status ON users(status);
