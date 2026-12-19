# mycrm360.in — marketing website

React + Vite single-page site for **myCRM360**, hosted on Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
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
index.html                 SEO meta tags
public/                    favicon, robots.txt, sitemap.xml, legal pages (copied as-is to dist/)
src/theme.js               colours + shared links (WhatsApp, trial, login)
src/components/
  Nav.jsx                  top bar + mobile menu
  Hero.jsx
  ProblemSolution.jsx      problem cards + core feature cards
  TestPrep.jsx             JEE / NEET / MHT-CET / Board paper generator section
  ParentApp.jsx            white-label parent app section
  Modules.jsx              admissions, fees, payroll, academics, behaviour, reports
  Pricing.jsx              plans + Razorpay checkout (talks to https://pay.mycrm360.in)
  Sections.jsx             stats, SMS offer, results, about, final CTA, footer, payment toast
```

## Payments — check before going live

`src/components/Pricing.jsx` keeps the exact payment flow of the previous live site.

- One-time payments charge the displayed price + 18% GST (create-order → verify).
- **Auto-renew (annual toggle + checkbox)** uses the Razorpay plan IDs in `RZP_PLAN_IDS`. The button label
  shows `AUTORENEW_DISPLAY` (Starter ₹799, Growth ₹1,399, Enterprise ₹3,999), which **does not match the
  displayed plan prices** (Growth ₹2,499, Enterprise ₹6,999). Confirm the amounts on those Razorpay plans and
  update either the plans or the labels.
- The Razorpay checkout logo points to `https://mycrm360.in/favicon.ico`, which does not exist. Upload one, or
  change it to `/favicon.svg`.

## History

The original source of the live site was not in this repo (only an April 2026 build zip). This source was
rebuilt in December 2026 from the live production bundle, with the same content, styling and payment logic,
plus the new Test Prep, Parent App and Modules sections.
