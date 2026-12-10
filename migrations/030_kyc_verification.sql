CREATE TABLE member_kyc_submissions (
  user_id BIGINT PRIMARY KEY REFERENCES records(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending','Approved','Rejected')),
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT '',
  id_type TEXT NOT NULL CHECK(id_type IN ('CTZ','Licence','Passport','NID')),
  id_number TEXT NOT NULL,
  admin_message TEXT NOT NULL DEFAULT '',
  reviewed_by TEXT NOT NULL DEFAULT '',
  reviewed_at TIMESTAMPTZ,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  version INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX member_kyc_status_idx ON member_kyc_submissions(status, updated_at DESC);

CREATE TABLE member_kyc_documents (
  id UUID PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES records(id) ON DELETE CASCADE,
  slot TEXT NOT NULL CHECK(slot IN ('front','back')),
  name TEXT NOT NULL,
  mime_type TEXT NOT NULL CHECK(mime_type IN ('image/jpeg','image/png','image/webp','image/gif')),
  content BYTEA NOT NULL CHECK(octet_length(content) BETWEEN 1 AND 2097152),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, slot)
);
