# VAC Technologies Website

Official company website for **VAC Technologies** — Software Development and Product Innovation Company based in Karnataka, India.

**Live Website:** https://vac-technologies-website-qwk4.vercel.app/

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**, configured for zero-config static deployment on **Vercel** and **Render**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Static Export

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The static site bundle is generated in `out/` (configured via `output: "export"` in `next.config.ts`).

## CI/CD & Vercel Deployment

This repository includes a GitHub Actions pipeline at `.github/workflows/ci-cd.yml` and Vercel configuration in `vercel.json`:

1. **Automated CI (runs on every push & PR to `main`):**
   - TypeScript check (`npx tsc --noEmit`)
   - ESLint (`npm run lint`)
   - Static production build (`npm run build`)
2. **Vercel CD (choose either option):**
   - **Option A — Vercel Git Integration (Recommended, zero secrets):** Import `VAC-Technologies/vac-technologies-website` in the Vercel dashboard. Every push to `main` deploys to production and PRs receive preview URLs automatically.
   - **Option B — CI-Gated GitHub Actions Deploy:** Add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` to **Settings → Secrets and variables → Actions** in GitHub so `.github/workflows/ci-cd.yml` deploys preview/production builds only after CI passes.
