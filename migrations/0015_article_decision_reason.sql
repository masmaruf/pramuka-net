ALTER TABLE contributions ADD COLUMN decision_reason TEXT;

DROP TRIGGER contributions_notify_decision;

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
      ELSE '“' || NEW.title || '” tidak tayang. ' || COALESCE(NEW.decision_reason || ' ', '') || 'Untuk mengajukan keberatan, buka Hubungi Kami.'
    END,
    strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  );
END;
