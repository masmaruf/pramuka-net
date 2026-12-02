-- Google Sign-In: tautkan akun Google ke pengguna.
-- Pengguna Google dibuat dengan kredensial kata sandi acak (kolom
-- password_* tetap NOT NULL) dan golongan NULL sampai dilengkapi di profil.
ALTER TABLE users ADD COLUMN google_sub TEXT;
ALTER TABLE users ADD COLUMN email TEXT;

CREATE UNIQUE INDEX users_google_sub_unique ON users(google_sub) WHERE google_sub IS NOT NULL;
CREATE UNIQUE INDEX users_email_unique ON users(email) WHERE email IS NOT NULL;
