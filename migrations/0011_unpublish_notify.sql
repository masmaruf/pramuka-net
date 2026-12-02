-- Notifikasi saat artikel/event yang sudah terbit dibatalkan terbitnya
-- (diterima -> menunggu). Sebelumnya kedua trigger hanya meliput
-- perubahan status ke diterima/ditolak, sehingga "Batal Terbit" dari
-- panel admin berjalan diam-diam tanpa kabar ke penulis.
-- Tipe notifikasi memakai 'article_rejected'/'event_rejected' yang sudah
-- ada (tidak perlu rebuild tabel notifications): judul dan pesan
-- "Ditarik dari Publikasi" sudah ditangani cabang OLD.status = 'diterima'.

DROP TRIGGER IF EXISTS contributions_notify_decision;

CREATE TRIGGER contributions_notify_decision
AFTER UPDATE OF status ON contributions
WHEN NEW.deleted_at IS NULL AND NEW.status != OLD.status
  AND (NEW.status IN ('diterima','ditolak') OR (OLD.status = 'diterima' AND NEW.status = 'menunggu'))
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

DROP TRIGGER IF EXISTS events_notify_decision;

CREATE TRIGGER events_notify_decision
AFTER UPDATE OF status ON events
WHEN NEW.deleted_at IS NULL AND NEW.status != OLD.status
  AND (NEW.status IN ('diterima','ditolak') OR (OLD.status = 'diterima' AND NEW.status = 'menunggu'))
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
