ALTER TABLE users ADD COLUMN google_subject TEXT;

CREATE UNIQUE INDEX users_google_subject ON users (google_subject) WHERE google_subject IS NOT NULL;

CREATE TABLE google_oauth_attempts (
  token_hash TEXT PRIMARY KEY NOT NULL CHECK (length(token_hash) = 64),
  state_hash TEXT NOT NULL CHECK (length(state_hash) = 64),
  verifier TEXT NOT NULL,
  intent TEXT NOT NULL CHECK (intent IN ('login', 'register', 'link')),
  session_hash TEXT CHECK (length(session_hash) = 64),
  expires_at INTEGER NOT NULL,
  origin TEXT NOT NULL,
  CHECK ((intent = 'link') = (session_hash IS NOT NULL))
);

CREATE INDEX google_oauth_attempts_expiry ON google_oauth_attempts (expires_at);

CREATE TABLE google_signups (
  token_hash TEXT PRIMARY KEY NOT NULL CHECK (length(token_hash) = 64),
  subject TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  origin TEXT NOT NULL
);

CREATE INDEX google_signups_expiry ON google_signups (expires_at);
