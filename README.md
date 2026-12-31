# MYCRM360.in — marketing website

React + Vite site for **MYCRM360.in**, hosted on Cloudflare Pages. Every page is written out as ready-made HTML at build
time, so search engines can read it without running scripts.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/, with one HTML file per page and sitemap.xml
npm run preview    # serves dist/ on http://localhost:4173
```

## Deploy (Cloudflare Pages)

Build command: `npm run build` · Output directory: `dist`

Direct upload with Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name <your-pages-project> --branch preview   # preview URL
npx wrangler pages deploy dist --project-name <your-pages-project> --branch main      # production
```

## Structure

```
index.html                 page template; the build fills in <!--head--> and <!--app-->
scripts/prerender.mjs      writes each page's HTML and sitemap.xml after the Vite builds
src/routes.jsx             every page: address, title, description
src/content/features.js    text of the English feature pages
src/content/marathi.js     the Marathi page (/mr/…); same layout, own form text in formText.js
src/content/plans.js       plan names and prices
src/leads.js               the demo/trial form: what it asks for, where it is sent
src/theme.js               shared links (form, WhatsApp, login)
src/pages/                 Home, Feature (one layout for all feature pages), Start (/start/, the form page)
src/components/            page sections, LeadForm, Pricing with Razorpay checkout
public/                    favicon, robots.txt, 404 page, legal pages (copied as-is to dist/)
```

**New page:** add it to `src/content/features.js` (or `src/routes.jsx`). The footer, the links between pages and the
sitemap follow. Only describe what the CRM does today.

**Page in another language:** give both pages each other's address in `translation`, and the new one a `lang`. The build then
adds the language links search engines need, and stops if the two don't match.

`public/og.png` is the picture shown when a link is shared (1200 × 630).

## Demo and trial form

Every demo, trial and plan button opens `/start/?for=<interest>`. The form posts to the CRM
(`https://api.mycrm360.in/api/public/leads`) and the lead appears under **Super admin → Website Leads**. If the CRM can't be
reached, the visitor is offered WhatsApp with their details filled in. To test against another CRM, build with
`VITE_CRM_API=http://localhost:4000`.

Deploy the CRM backend that has this route **before** the website, or every visitor gets the WhatsApp fallback.

## Payments

Razorpay checkout in `src/components/Pricing.jsx` takes **monthly** payments for Starter and Growth through
`https://pay.mycrm360.in`: the displayed price + 18% GST.

Annual and auto-renew buyers go to the form for now. Before offering those online again, confirm the amounts and the Razorpay
plans behind them. The earlier code is in git history (commit b7549a9).

## History

The original source of the live site was not in this repo (only an April 2026 build zip). This source was
rebuilt in December 2026 from the live production bundle, with the same content, styling and payment logic,
plus the new Test Prep, Parent App and Modules sections.
