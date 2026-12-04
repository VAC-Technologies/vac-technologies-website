CREATE TABLE IF NOT EXISTS project_inquiries (
  id UUID PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  project_type VARCHAR(80) NOT NULL,
  budget_timeline VARCHAR(100) NOT NULL,
  details TEXT NOT NULL,
  source_page VARCHAR(120) NOT NULL DEFAULT '/',
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_inquiries_created_at
  ON project_inquiries (created_at DESC);
