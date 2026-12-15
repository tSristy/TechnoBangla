# ✏️ Website content — edit here only

Everything you'd normally want to change lives in this folder. You don't need to touch any other code.

| File | What's inside |
| --- | --- |
| `site.js` | Company name, phone, email, address, social links, **WhatsApp number**, how forms are sent (WhatsApp or email), SEO/domain, home-page text, stats, client names, ERP modules, About page text |
| `solutions.js` | All solutions, **pricing (one-time setup + monthly support)**, sizes (Startup / Growth / Enterprise), the comparison table, which solutions show on the home page (`showOnHome: true`), demo button and screenshots |
| `portfolio.js` | Portfolio projects: text, cover image, screenshots, live link |
| `caseStudies.js` | Case studies — empty for now; add one and the page + menu link appear automatically. A template is at the top of the file |
| `translations.js` | Every button, label and heading in English and Bangla |

## Quick recipes

**Change a price** → `solutions.js`, find the solution, edit `pricing.setup` / `pricing.monthly`.
Prices are for the *Startup* size; Growth and Enterprise are multiplied by the `factor` in `PRICING.sizes`.

**Hide all prices** → `solutions.js` → `PRICING.showPrices: false`.

**Show a different solution on the home page** → set `showOnHome: true` on it (and `false` on another).

**Add screenshots** → copy images into `public/images/...`, then list them, e.g.
`screenshots: ['/images/erp/dashboard.png', '/images/erp/invoice.png']`
(solution `demo.screenshots`, or portfolio `cover` / `screenshots`).

**Replace a client name with a logo** → `site.js` → `HOME.clients` → `{ name: 'Charu Ceramic', logo: '/images/clients/charu.png' }`.

**Bangla text** → any text can be `{ en: '...', bn: '...' }`. If `bn` is missing, English is shown.

After editing, run `npm run dev` to preview, or `npm run build` to publish.
