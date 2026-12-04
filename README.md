# VAC Technologies Website

Official company website and inquiry backend for **VAC Technologies** — Software Development and Product Innovation Company based in Karnataka, India.

**Live Website:** https://vac-technologies-website-qwk4.vercel.app/

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, **Zod**, and **PostgreSQL (`pg`)**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Without `DATABASE_URL` set locally, inquiries fall back to `.data/inquiries.json` (gitignored); with `DATABASE_URL` set, inquiries write directly to PostgreSQL.

## Backend API & Database

- **Schema:** [db/schema.sql](db/schema.sql) (`project_inquiries` table — also auto-initialized on first request)
- **`POST /api/inquiries`:** Validates inquiry payloads with Zod (`src/lib/inquiry-schema.ts`), checks honeypot spam protection, persists to PostgreSQL, and optionally emails `vac.technologies.01@gmail.com` when `RESEND_API_KEY` is set.
- **`GET /api/inquiries`:** Lists stored inquiries (requires `x-admin-key` or `Authorization: Bearer <ADMIN_API_KEY>` in production).
- **`GET /api/health`:** Verifies API and database connectivity.

### Required Vercel Environment Variables

Add these in **Vercel Project → Settings → Environment Variables** (or attach **Neon Postgres** from the Vercel Marketplace, which automatically sets `DATABASE_URL`):

- `DATABASE_URL`: PostgreSQL connection string
- `ADMIN_API_KEY`: Secret token to authenticate `GET /api/inquiries`
- `RESEND_API_KEY` *(optional)*: Resend API key for instant email alerts on new inquiries

## Production Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## CI/CD & Vercel Deployment

GitHub Actions (`.github/workflows/ci-cd.yml`) runs `tsc --noEmit`, `eslint`, and `next build` on every push and pull request to `main`. Vercel automatically builds and deploys full-stack Next.js routes and frontend pages on push to `main`.
