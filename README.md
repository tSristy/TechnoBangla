# TechnoBangla

Marketing website for TechnoBangla — enterprise IT solutions, cloud infrastructure, custom software and managed cybersecurity.

Built with **Vite + React (JavaScript/JSX)**, **Tailwind CSS v4**, **React Router**, **Motion** (animations) and **lucide-react** icons.

Animations live in `src/components/motion.jsx` (Reveal, Stagger, CountUp, Marquee, ScrollProgress, PageTransition) and automatically turn off for visitors who enable "reduce motion" in their OS.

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
public/
  logo.png            # site logo + favicon
  images/             # hero and case-study photos
src/
  main.jsx            # entry point
  App.jsx             # routes + shared quote/pricing state
  index.css           # Tailwind import + font theme
  data/solutions.js   # solutions catalog, case studies, company info, pricing helpers
  lib/router.jsx      # AppLink + ScrollToTop helpers on top of React Router
  components/         # Navbar, Footer, QuoteDrawer, SolutionCard, motion helpers, ...
  pages/              # Home, Solutions, SolutionDetail, CaseStudies, CaseStudyDetail, About, Contact
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/solutions` | Solutions catalog |
| `/solutions/:slug` | Solution detail |
| `/case-studies` | Case studies |
| `/case-studies/:slug` | Case study detail |
| `/about` | About |
| `/contact` | Contact |

## Deploying

This is a single-page app using browser history routing, so the host must serve `index.html` for every unknown path:

- **Netlify:** add `public/_redirects` containing `/*  /index.html  200`
- **Vercel:** add `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Apache / Nginx:** use a fallback rule to `/index.html`
