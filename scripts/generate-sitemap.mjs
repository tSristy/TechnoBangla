// Builds public/sitemap.xml and public/robots.txt from the content files.
// Runs automatically before `npm run build`.
import fs from 'fs';
import { SEO } from '../src/content/site.js';
import { SOLUTIONS } from '../src/content/solutions.js';
import { PORTFOLIO } from '../src/content/portfolio.js';
import { CASE_STUDIES } from '../src/content/caseStudies.js';

const base = SEO.siteUrl.replace(/\/$/, '');
const paths = [
  '/',
  '/solutions',
  ...SOLUTIONS.map((s) => `/solutions/${s.slug}`),
  '/portfolio',
  ...PORTFOLIO.map((p) => `/portfolio/${p.slug}`),
  ...(CASE_STUDIES.length ? ['/case-studies', ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`)] : []),
  '/about',
  '/contact',
];

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

fs.writeFileSync('public/sitemap.xml', xml);
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`sitemap.xml: ${paths.length} pages`);
