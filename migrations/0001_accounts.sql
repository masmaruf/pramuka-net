CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'contributor', 'moderator', 'admin')),
  golongan TEXT CHECK (golongan IN ('Siaga', 'Penggalang', 'Penegak', 'Pandega')),
  gudep TEXT,
  bio TEXT,
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  recovery_code_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE auth_attempts (
  key TEXT PRIMARY KEY NOT NULL,
  attempts INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX auth_attempts_expiry ON auth_attempts (expires_at);

CREATE TABLE registration_invites (
  code_hash TEXT PRIMARY KEY NOT NULL CHECK (length(code_hash) = 64),
  username TEXT NOT NULL COLLATE NOCASE,
  expires_at INTEGER NOT NULL,
  used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at INTEGER
);
