-- Permalink kanonis Bacaan (/bacaan/<permalinkSlug>) untuk artikel redaksi
-- yang dimigrasikan dari hardcode ke tabel contributions.
-- slug internal tetap menjadi identitas aktivitas (like/progres/bookmark),
-- sedangkan permalink_slug menjadi identitas URL publik artikel redaksi.
-- Artikel komunitas tidak memakai kolom ini (NULL).
ALTER TABLE contributions ADD COLUMN permalink_slug TEXT;

CREATE UNIQUE INDEX contributions_permalink_slug_unique
  ON contributions(permalink_slug) WHERE permalink_slug IS NOT NULL;
