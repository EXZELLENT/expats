# expats.exzellent.co

Standalone subdomain app for internationals moving to Germany, with a separate **For Employers** view.
React 18 + Tailwind 3 + lucide-react. `dist/index.html` holds the whole app (JS, CSS and fonts inlined). Next to it: `photos/` (WebP), `globe.js` (three.js globe, loaded only when its section scrolls near) and `reach.json` (visitor numbers for the globe).

## Build and preview

```
npm install
npm run build        # -> dist/ (index.html, photos/, globe.js, reach.json)
npm run serve        # http://localhost:5260
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which builds and publishes `dist/` to GitHub Pages on **https://expats.exzellent.co** (GoDaddy DNS: CNAME `expats` → `exzellent.github.io`).

### Visitor globe (real numbers only)

The globe shows where visitors come from, per country, over the last 12 months. `scripts/reach.mjs` runs in the deploy workflow (on every push and once a day) and writes `dist/reach.json`. It needs **one** of these, set in GitHub → EXZELLENT/expats → Settings → Secrets and variables → Actions:

- Google Analytics 4: secrets `GA4_PROPERTY_ID` and `GA4_SERVICE_ACCOUNT` (the service account's JSON key; add the account as Viewer on the property).
- Plausible: secret `PLAUSIBLE_API_KEY` (Stats API key); optional variable `PLAUSIBLE_SITE_ID` (default `exzellent.co`).

Without either, the globe shows common routes into Germany with no numbers. Countries with fewer than 3 visitors are left out. Numbers are never scaled or padded.

The page loads Plausible (cookieless, `data-domain="exzellent.co"`, as on www and Sprachwerk) on the live domain only. Form sends count as the events "Booking request" and "Community join"; add them as goals in Plausible to see them.

### Forms

Booking and community forms send through Web3Forms (same access key and inbox as Sprach Café), subjects start with `[Expats]`. If sending fails, the visitor can still send by email or copy the request.

## Brand

Colours and type follow the main site (`exzellent11` → `public/chrome/tokens.css`): violet `#813EEB`, deep violet `#5B21B6`, gold `#F0C442`, orange `#FF7A29`, green `#10B981`, page `#F2F3FA`, ink `#0B0E1E`, night navy `#04050A` / `#0F1220`. Poppins 400–700 is self-hosted (inlined by `build.mjs`), so the page makes no calls to Google. All tokens sit at the top of `src/styles.css`.

## Structure

- `src/data/content.js`: all copy and data (wizard, checklists, cities, routes, pricing, events, greetings, hero slides). Yearly figures live in `FIGURES`.
- `src/data/photos.js` + `src/photos/`: photos from Wikimedia Commons (CC0 / CC BY / CC BY-SA), credited in the footer and on the photos. Keep the credits if you swap files.
- `src/data/geo.js`: generated land dots and country centres (`node scripts/geo-data.mjs`, Natural Earth, public domain).
- `src/globe/scene.js`: the three.js globe (built to `dist/globe.js`).
- `src/lib/plan.js`: turns the 5 Co-Pilot answers into ordered steps, dependencies and a time range.
- `src/lib/storage.js`: localStorage (`exz-expats:v1:*`), copy and mailto helpers.
- `src/components/`: Header, Hero + CoPilot, PlanView + Pillars, Checklists, Tools (Quick-Check, city snapshot), Studio (CV compare + readiness), Community, Employers (route comparator + pricing), Modals (booking, join), Reach (globe), Photo, Footer.

## Rules kept

- No main-site EdTech header, credits, launch-offer popups or "Experts" teacher marketplace.
- Language Lab (`https://www.exzellent.co/language.html`) is linked only where a plan or checklist says Workplace German is needed.
- Candidates never pay; not a law firm; no visa guarantees.

## Still to decide

- Connect GA4 or Plausible for the globe (see above).
- Privacy policy on www.exzellent.co should mention this subdomain's processors: GitHub Pages (hosting), Web3Forms (forms), Plausible (analytics).
- Events in Community are a sample monthly rhythm; journey stories are illustrative and fictional. Replace with real dates and real members (with consent).
- Pricing shows no amounts ("Fixed fee", "Monthly"). Add real prices if wanted.
- Figures checked 10 Dec 2026: Blue Card from 1 Jan 2027 €53,100 / €48,108.60; Opportunity Card funds €1,091/month (2026 rate); Deutschlandticket €63 (€66.80 from Jan 2027); ZAB €200; fast-track €411. Update `FIGURES` each January.
- City costs are rough rounded estimates.
