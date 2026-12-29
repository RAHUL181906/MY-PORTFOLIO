# Rahul Sheelam — Data Analyst Portfolio

Personal portfolio for **Rahul Sheelam**, Computer Science Engineering graduate (2026) targeting entry-level **Data Analyst** roles.

## Tech Stack

- **Next.js 16** (App Router, Server Components, `next/font/google`)
- **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS 4** (`@tailwindcss/postcss`, CSS-first `@theme` tokens)
- **Framer Motion 12**
- **Lucide React**
- **Vercel** (zero-config deployment with `vercel.json`)

## Key Highlights

- **Interactive Two-Page Power BI Showcase (`#analytics-lab`)**: Mirrors the *Sales Overview* and *Customer Insights* report layout with live **Year, Quarter, Region, and Category** slicers, Top 10 Customers preview, and the exact documented **258 overall vs. 260 regional sum** distinct-count validation audit. Preview numbers are transparently labeled *Demo Preview Data* while preserving verified resume insights (`Electronics` top category, `South` top region).
- **Interactive Image Morphing Preview**: Live triangulation & affine interpolation slider (`α = 0.00 → 1.00`) illustrating the Python + OpenCV mini project.
- **Filterable Case-Study Grid & Detail Modal**: All 4 resume projects with complete bullet points and tooling.
- **Dedicated Printable Resume Route (`/resume`)**: ATS-friendly resume view with browser Print / Save PDF support (`@media print` rules).
- **Contact Hub**: One-click copy for email & phone plus a pre-filled email composer (works statically on Vercel with zero backend setup).

## Getting Started

> Requires **Node.js 20+ (LTS)** installed locally.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Type Check

```bash
npm run typecheck
npm run build
npm run start
```

> Note: `dev` and `build` pass `--webpack` to avoid a local Windows loopback IPC block (`EACCES 127.0.0.1`) encountered with Turbopack on Node.js 26. This builds and deploys identically on Vercel.

## Deploy to Vercel

1. Push this repository to GitHub (e.g., `github.com/RAHUL181906`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects **Next.js** and uses `vercel.json` — click **Deploy**.

## Data Source

All personal information, projects, education, and certifications live in a single source of truth: [`src/data/resume.ts`](src/data/resume.ts).
