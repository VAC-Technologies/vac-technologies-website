import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import type { InquiryInput, StoredInquiry } from "./inquiry-schema";

const LOCAL_STORE_DIR = path.join(process.cwd(), ".data");
const LOCAL_STORE_FILE = path.join(LOCAL_STORE_DIR, "inquiries.json");

declare global {
  var __vacPgPool: Pool | undefined;
  var __vacSchemaReady: Promise<void> | undefined;
}

export class DatabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConfigError";
  }
}

function getDatabaseUrl(): string | undefined {
  const url = process.env.DATABASE_URL?.trim();
  return url ? url : undefined;
}

function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
}

function getPool(): Pool {
  const connectionString = getDatabaseUrl();
  if (!connectionString) {
    throw new DatabaseConfigError(
      "DATABASE_URL is not configured. Connect a PostgreSQL database (such as Neon or Supabase) in your environment variables."
    );
  }

  if (!globalThis.__vacPgPool) {
    const needsSsl =
      !/localhost|127\.0\.0\.1/i.test(connectionString) &&
      !/sslmode=disable/i.test(connectionString);

    globalThis.__vacPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 8_000,
      ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    });
  }

  return globalThis.__vacPgPool;
}

async function ensurePostgresSchema(): Promise<void> {
  if (!globalThis.__vacSchemaReady) {
    const pool = getPool();
    globalThis.__vacSchemaReady = (async () => {
      await pool.query(`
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
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_project_inquiries_created_at
        ON project_inquiries (created_at DESC);
      `);
    })().catch((err) => {
      globalThis.__vacSchemaReady = undefined;
      throw err;
    });
  }

  await globalThis.__vacSchemaReady;
}

async function readLocalInquiries(): Promise<StoredInquiry[]> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeLocalInquiries(items: StoredInquiry[]): Promise<void> {
  await fs.mkdir(LOCAL_STORE_DIR, { recursive: true });
  await fs.writeFile(LOCAL_STORE_FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function checkStorageHealth(): Promise<{
  storage: "postgresql" | "local-dev-file";
}> {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    if (isProductionRuntime()) {
      throw new DatabaseConfigError(
        "DATABASE_URL is not configured in production."
      );
    }
    await fs.mkdir(LOCAL_STORE_DIR, { recursive: true });
    return { storage: "local-dev-file" };
  }

  const pool = getPool();
  await ensurePostgresSchema();
  await pool.query("SELECT 1");
  return { storage: "postgresql" };
}

export async function createInquiry(
  input: InquiryInput,
  sourcePage = "/"
): Promise<{ inquiry: StoredInquiry; storage: "postgresql" | "local-dev-file" }> {
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    if (isProductionRuntime()) {
      throw new DatabaseConfigError(
        "DATABASE_URL is not configured. Add your PostgreSQL DATABASE_URL in Vercel Environment Variables."
      );
    }

    const record: StoredInquiry = {
      id,
      name: input.name,
      email: input.email,
      projectType: input.projectType,
      budgetTimeline: input.budgetTimeline,
      details: input.details,
      sourcePage,
      status: "new",
      createdAt,
    };

    const existing = await readLocalInquiries();
    existing.unshift(record);
    await writeLocalInquiries(existing);
    return { inquiry: record, storage: "local-dev-file" };
  }

  const pool = getPool();
  await ensurePostgresSchema();

  const result = await pool.query<{
    id: string;
    name: string;
    email: string;
    project_type: string;
    budget_timeline: string;
    details: string;
    source_page: string;
    status: string;
    created_at: Date;
  }>(
    `
      INSERT INTO project_inquiries (
        id, name, email, project_type, budget_timeline, details, source_page, status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, 'new')
      RETURNING id, name, email, project_type, budget_timeline, details, source_page, status, created_at
    `,
    [
      id,
      input.name,
      input.email,
      input.projectType,
      input.budgetTimeline,
      input.details,
      sourcePage,
    ]
  );

  const row = result.rows[0];
  return {
    storage: "postgresql",
    inquiry: {
      id: row.id,
      name: row.name,
      email: row.email,
      projectType: row.project_type,
      budgetTimeline: row.budget_timeline,
      details: row.details,
      sourcePage: row.source_page,
      status: row.status,
      createdAt: row.created_at.toISOString(),
    },
  };
}

export async function listInquiries(
  limit = 50
): Promise<{ inquiries: StoredInquiry[]; storage: "postgresql" | "local-dev-file" }> {
  const safeLimit = Math.max(1, Math.min(100, limit));
  const dbUrl = getDatabaseUrl();

  if (!dbUrl) {
    if (isProductionRuntime()) {
      throw new DatabaseConfigError(
        "DATABASE_URL is not configured in production."
      );
    }
    const items = await readLocalInquiries();
    return {
      storage: "local-dev-file",
      inquiries: items.slice(0, safeLimit),
    };
  }

  const pool = getPool();
  await ensurePostgresSchema();

  const result = await pool.query<{
    id: string;
    name: string;
    email: string;
    project_type: string;
    budget_timeline: string;
    details: string;
    source_page: string;
    status: string;
    created_at: Date;
  }>(
    `
      SELECT id, name, email, project_type, budget_timeline, details, source_page, status, created_at
      FROM project_inquiries
      ORDER BY created_at DESC
      LIMIT $1
    `,
    [safeLimit]
  );

  return {
    storage: "postgresql",
    inquiries: result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      projectType: row.project_type,
      budgetTimeline: row.budget_timeline,
      details: row.details,
      sourcePage: row.source_page,
      status: row.status,
      createdAt: row.created_at.toISOString(),
    })),
  };
}
