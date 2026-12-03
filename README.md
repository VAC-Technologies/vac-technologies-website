# VAC Technologies Website

Official company website for **VAC Technologies** — Software Development and Product Innovation Company based in Karnataka, India.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**, configured for zero-config static deployment on **Vercel** and **Render**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Static Export

```bash
npm run lint
npm run build
```

The static site bundle is generated in `out/` (configured via `output: "export"` in `next.config.ts`), ready for **Vercel** or **Render** (via `render.yaml`).
