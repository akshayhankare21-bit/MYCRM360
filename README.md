# MYCRM360.in — marketing website

React + Vite single-page site for **MYCRM360.in**, hosted on Cloudflare Pages.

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
src/styles.css             all styling (Hanken Grotesk; deep sea #0a2540, sky #8fd3ff, pink #ff5c8a)
src/theme.js               shared links (WhatsApp, trial, login)
src/components/
  Top.jsx                  nav, mobile menu, hero with dashboard mock-up, stats strip
  Product.jsx              "a day with myCRM360" timeline + tabbed product tour
  Spotlights.jsx           Test Prep (exam switcher), Parent App (phone mock-up), modules grid
  Pricing.jsx              plans, intro SMS offer + Razorpay checkout (talks to https://pay.mycrm360.in)
  Bottom.jsx               before/after, about, FAQ, final CTA, footer, payment toast
  Icon.jsx                 line icons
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
