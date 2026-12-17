# HerStore by Zagle — landing page (MVP)

Static site: plain HTML, CSS and GSAP (bundled in `/vendor`, no build step).

## Structure
```
index.html        page markup and copy
styles.css        all styles
main.js           GSAP + ScrollTrigger animations
vendor/           gsap.min.js, ScrollTrigger.min.js (v3.15.1)
assets/img/       founder portrait, POS image, SDG icons
assets/favicon.svg
vercel.json       clean URLs + long caching for assets
```

## Run locally
```
npx serve .
```
(or `python3 -m http.server 3000`, then open http://localhost:3000)

## Deploy to Vercel
**Option A — CLI**
```
npm i -g vercel
vercel          # first deploy (preview)
vercel --prod   # production
```
Framework preset: **Other**. Build command: none. Output directory: `.` (root).

**Option B — GitHub**
Push this folder to a GitHub repo, then in Vercel: Add New → Project → import the repo → Framework preset "Other" → Deploy.

## Before going live — replace these
- `[DEADLINE]`, `[ANNOUNCEMENT DATE]` (apply section) and `[FREE PERIOD]` (first FAQ) in `index.html`
- `https://forms.gle/REPLACE_WITH_YOUR_FORM` — your application form link
- Courier logos: Pathao, Steadfast and RedX use letter badges (`.int-mono`). Swap in their real SVG logos if you have permission to use them.

## Notes
- Animations respect the visitor's "reduce motion" setting and the page is fully readable if JavaScript is off.
- Starter plan details come from zagle.ai/pricing (December 2026). Update `index.html` if the plan changes.
