-- 0009_events.sql
-- Event komunitas (Media Partner): kiriman event Pramuka se-Indonesia yang
-- lewat moderasi seperti kontribusi artikel. Tabel sendiri (bukan reuse
-- contributions): event butuh tanggal/jam, lokasi, penyelenggara, kontak,
-- dan tautan medsos — bentuk yang tidak cocok dengan CHECK contributions
-- (kategori c1-c8 wajib, word_count >= 50, kind materi/berita/artikel/
-- bacaan-ringan). Poster disimpan sebagai data URL, pola yang sama dengan
-- cover_data kontribusi (maks. 512 KB, JPG/PNG/WebP).
CREATE TABLE events (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  author_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  organizer TEXT NOT NULL,
  event_date TEXT NOT NULL,
  event_time TEXT,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  poster_data TEXT,
  contact_name TEXT NOT NULL,
  contact_value TEXT NOT NULL,
  social_links TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu','diterima','ditolak')),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
  created_at TEXT NOT NULL,
  published_at TEXT,
  deleted_at TEXT,
  CHECK ((status = 'diterima') = (published_at IS NOT NULL)),
  CHECK (deleted_at IS NULL OR status = 'ditolak')
);

CREATE INDEX events_moderation_cursor ON events (created_at DESC, id DESC) WHERE deleted_at IS NULL;
CREATE INDEX events_public_cursor ON events (event_date ASC, id ASC) WHERE status = 'diterima' AND deleted_at IS NULL;

-- Notifikasi keputusan event: lebarkan CHECK type notifications
-- (rebuild tabel, pola yang sama dengan 0006 untuk contributions).
-- Trigger contributions_notify_decision harus dicabut dulu: ia menulis ke
-- notifications, dan DROP TABLE notifications gagal selama trigger itu ada.
DROP TRIGGER IF EXISTS contributions_notify_decision;

CREATE TABLE notifications_v2 (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('article_accepted','article_rejected','event_accepted','event_rejected','badge_earned','points_earned')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  read_at TEXT
);

INSERT INTO notifications_v2 (id, user_id, type, title, message, created_at, read_at)
SELECT id, user_id, type, title, message, created_at, read_at FROM notifications;

DROP TABLE notifications;
ALTER TABLE notifications_v2 RENAME TO notifications;

CREATE INDEX notifications_user ON notifications(user_id, created_at DESC, id DESC);
CREATE INDEX notifications_unread ON notifications(user_id) WHERE read_at IS NULL;

-- Pasang ulang trigger notifikasi artikel (definisi sama seperti 0006).
CREATE TRIGGER contributions_notify_decision
AFTER UPDATE OF status ON contributions
WHEN NEW.deleted_at IS NULL AND NEW.status != OLD.status AND NEW.status IN ('diterima','ditolak')
BEGIN
  INSERT INTO notifications (id, user_id, type, title, message, created_at)
  VALUES (
    lower(hex(randomblob(16))),
    NEW.author_id,
    CASE NEW.status WHEN 'diterima' THEN 'article_accepted' ELSE 'article_rejected' END,
    CASE
      WHEN NEW.status = 'diterima' THEN 'Artikel Diterima!'
      WHEN OLD.status = 'diterima' THEN 'Artikel Ditarik dari Publikasi'
      ELSE 'Artikel Ditolak'
    END,
    CASE
      WHEN NEW.status = 'diterima' THEN '“' || NEW.title || '” telah diterima dan diterbitkan.'
      WHEN OLD.status = 'diterima' THEN '“' || NEW.title || '” telah ditarik dari publikasi oleh moderator.'
      ELSE '“' || NEW.title || '” belum memenuhi kriteria. Silakan revisi dan kirim ulang.'
    END,
    strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  );
END;

-- Notifikasi keputusan moderasi event untuk pengirimnya.
CREATE TRIGGER events_notify_decision
AFTER UPDATE OF status ON events
WHEN NEW.deleted_at IS NULL AND NEW.status != OLD.status AND NEW.status IN ('diterima','ditolak')
BEGIN
  INSERT INTO notifications (id, user_id, type, title, message, created_at)
  VALUES (
    lower(hex(randomblob(16))),
    NEW.author_id,
    CASE NEW.status WHEN 'diterima' THEN 'event_accepted' ELSE 'event_rejected' END,
    CASE
      WHEN NEW.status = 'diterima' THEN 'Event Diterima!'
      WHEN OLD.status = 'diterima' THEN 'Event Ditarik dari Publikasi'
      ELSE 'Event Ditolak'
    END,
    CASE
      WHEN NEW.status = 'diterima' THEN '“' || NEW.title || '” telah diterima dan diterbitkan di halaman Event.'
      WHEN OLD.status = 'diterima' THEN '“' || NEW.title || '” telah ditarik dari publikasi oleh moderator.'
      ELSE '“' || NEW.title || '” belum memenuhi kriteria. Silakan revisi dan kirim ulang.'
    END,
    strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  );
END;
