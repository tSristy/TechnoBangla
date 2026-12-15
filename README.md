# TechnoBangla

Marketing website for TechnoBangla — enterprise IT solutions, cloud infrastructure, custom software and managed cybersecurity.

Built with **Vite + React (JavaScript/JSX)**, **Tailwind CSS v4**, **React Router**, **Motion** (animations) and **lucide-react** icons.

Animations live in `src/components/motion.jsx` (Reveal, Stagger, CountUp, Marquee, ScrollProgress, PageTransition) and automatically turn off for visitors who enable "reduce motion" in their OS.

## Editing content

**All text, prices, portfolio projects, contact details and translations live in [`src/content/`](src/content/README.md).**
No backend is needed: forms open WhatsApp (or email) with the visitor's details pre-filled.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

## Project structure

```
public/               # logo, images, robots.txt + sitemap.xml (generated on build)
scripts/              # generate-sitemap.mjs
src/
  content/            # ✏️ EDIT HERE — site text, solutions & pricing, portfolio, case studies, EN/BN text
  lib/                # i18n (language), pricing, contact (WhatsApp/email), router helpers
  components/         # Navbar, Footer, QuoteDrawer, SolutionCard, WhatsAppButton, Screenshot, motion…
  pages/              # Home, Solutions, SolutionDetail, Portfolio, PortfolioDetail, CaseStudies, About, Contact
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/solutions` | Solutions catalog |
| `/solutions/:slug` | Solution detail |
| `/portfolio` | Portfolio |
| `/portfolio/:slug` | Project detail |
| `/case-studies` | Case studies (only when content exists) |
| `/case-studies/:slug` | Case study detail |
| `/about` | About |
| `/contact` | Contact |

## Deploying

This is a single-page app using browser history routing, so the host must serve `index.html` for every unknown path:

- **Netlify:** add `public/_redirects` containing `/*  /index.html  200`
- **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Apache / Nginx:** use a fallback rule to `/index.html`
