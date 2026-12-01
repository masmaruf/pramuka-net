-- 0005 is reserved by the Google OAuth preview migration.
-- SQLite requires a table rebuild to widen the kind CHECK constraint.
CREATE TABLE contributions_v2 (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  author_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  category_id TEXT NOT NULL CHECK (category_id IN ('c1','c2','c3','c4','c5','c6','c7','c8')),
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  word_count INTEGER NOT NULL CHECK (word_count >= 50),
  cover_data TEXT,
  tags TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('materi','berita','artikel','bacaan-ringan')),
  status TEXT NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu','diterima','ditolak')),
  editor_pick INTEGER NOT NULL DEFAULT 0 CHECK (editor_pick IN (0,1)),
  version INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
  created_at TEXT NOT NULL,
  published_at TEXT,
  deleted_at TEXT,
  CHECK ((status = 'diterima') = (published_at IS NOT NULL)),
  CHECK (status = 'diterima' OR editor_pick = 0),
  CHECK (deleted_at IS NULL OR status = 'ditolak')
);

INSERT INTO contributions_v2 (id, slug, author_id, title, category_id, excerpt, content,
  word_count, cover_data, tags, kind, status, editor_pick, version, created_at, published_at, deleted_at)
SELECT id, slug, author_id, title, category_id, excerpt, content, word_count, cover_data,
  tags, kind, status, editor_pick, version, created_at, published_at, deleted_at FROM contributions;

DROP TABLE contributions;
ALTER TABLE contributions_v2 RENAME TO contributions;

CREATE INDEX contributions_author_created ON contributions (author_id, created_at DESC, id DESC);
CREATE INDEX contributions_moderation_cursor ON contributions (created_at DESC, id DESC) WHERE deleted_at IS NULL;
CREATE INDEX contributions_catalog_cursor ON contributions (created_at DESC, id DESC) WHERE status = 'diterima' AND deleted_at IS NULL;
CREATE INDEX contributions_bacaan_cursor ON contributions (published_at DESC, id DESC)
  WHERE status = 'diterima' AND deleted_at IS NULL AND kind != 'materi';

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
