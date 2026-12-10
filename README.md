# expats.exzellent.co

Standalone subdomain app for internationals moving to Germany, with a separate **For Employers** view.
React 18 + Tailwind 3 + lucide-react, bundled into **one self-contained `dist/index.html`** (works as a Claude Artifact or on any static host).

## Build and preview

```
npm install
npm run build        # -> dist/index.html
npm run serve        # http://localhost:5260
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which builds and publishes `dist/` to GitHub Pages on **https://expats.exzellent.co** (GoDaddy DNS: CNAME `expats` → `exzellent.github.io`).

## Brand

Colours and type follow the main site (`exzellent11` → `public/chrome/tokens.css`): violet `#813EEB`, deep violet `#5B21B6`, gold `#F0C442`, orange `#FF7A29`, green `#10B981`, page `#F2F3FA`, ink `#0B0E1E`, night navy `#04050A` / `#0F1220`. Poppins 400–700 is self-hosted (inlined by `build.mjs`), so the page makes no calls to Google. All tokens sit at the top of `src/styles.css`.

## Structure

- `src/data/content.js`: all copy and data (wizard, checklists, cities, routes, pricing, events). Yearly figures live in `FIGURES`.
- `src/lib/plan.js`: turns the 5 Co-Pilot answers into ordered steps, dependencies and a time range.
- `src/lib/storage.js`: localStorage (`exz-expats:v1:*`), copy and mailto helpers.
- `src/components/`: Header, Hero + CoPilot, PlanView + Pillars, Checklists, Tools (Quick-Check, city snapshot), Studio (CV compare + readiness), Community, Employers (route comparator + pricing), Modals (booking, join), Footer.

## Rules kept

- No main-site EdTech header, credits, launch-offer popups or "Experts" teacher marketplace.
- Language Lab (`https://www.exzellent.co/language.html`) is linked only where a plan or checklist says Workplace German is needed.
- Candidates never pay; not a law firm; no visa guarantees.

## Still to decide

- Booking and community forms only **prepare** an email to expats@exzellent.co (mailto + copy). Wire them to a real inbox or form backend.
- Events in Community are a sample monthly rhythm; journey stories are illustrative and fictional. Replace with real dates and real members (with consent).
- Pricing shows no amounts ("Fixed fee", "Monthly"). Add real prices if wanted.
- Figures checked 10 Dec 2026: Blue Card from 1 Jan 2027 €53,100 / €48,108.60; Opportunity Card funds €1,091/month (2026 rate); Deutschlandticket €63 (€66.80 from Jan 2027); ZAB €200; fast-track €411. Update `FIGURES` each January.
- City costs are rough rounded estimates.
