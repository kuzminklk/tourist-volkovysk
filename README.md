## About

### Description

“Tourist Volkovysk” — a non-commercial social tourism portal and interactive historical atlas of Volkovysk and the Volkovysk District (Grodno Region, Belarus). Twenty curated historical and natural landmarks — from Neolithic flint mines, the 10th-century Swedish Hill citadel, and Zamkavy Les old-growth oak-hornbeam reserve to defensive Gothic churches, river valleys, gentry manors, and the Shaulichy Memorial — are presented across three languages with GPS coordinates, local photography, and four curated routes.

The visual language pairs a **CANTO-inspired archival gallery grammar** (zero-radius hairline framing, Roman-numeral editorial sections, monumental uppercase `Prata` display titles, italic `Cormorant Garamond` indices and captions, circular hero CTA, full-bleed dark exhibition bands, and deterministic paper grain) with a regional **Chalk & Pine** palette: warm chalkstone (`#F5F1E9`), deep Grodno pine-ink (`#111916`), Krasnoselsky mineral teal (`#155E63`), and Hniezna Gothic brick (`#8E3D2A`).

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: `next-intl` 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Interactive Map: Google Maps JavaScript API (`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, custom Chalk & Pine styles + multi-stop Directions links) with automatic keyless OpenStreetMap (`leaflet`) fallback  
Styling: Hand-written CSS Modules, CSS custom properties, zero-radius archival design tokens  
Typography: Prata, Cormorant Garamond, Golos Text, JetBrains Mono (`next/font/google`)  
Images: Local responsive WebP (`1800w` hero, `1200w`, `640w`) and JPEG (`1800w` hero, `1200w`) renditions optimized with Python + Pillow  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom `scripts/check-i18n.mjs` parity script  
Deployment: Vercel (`tourist-volkovysk`, team `kuzminklk-projects`)  
Version control: Git, GitHub

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design/image-credits.md](docs/design/image-credits.md) — photography sources and Creative Commons licenses
- [docs/ops/google-maps-setup.md](docs/ops/google-maps-setup.md) — configuring `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` locally and on Vercel
- [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md) — GitHub and Vercel deployment runbook

## State

### Path

Initial build developed using Antigravity with Gemini 4 Neon (High, Orchestrator); expanded atlas, Google Maps engine, and CANTO editorial redesign developed using Antigravity with Gemini 4 Neon (Extra High).

1. Gathered authentic local stories, landmarks, and contacts from the Volkovysk District Tourist Information Center (`@visit_volkovysk` / `volk-travel.by`)
2. Collected and locally optimized 21 sets of regional photographs (aerial hero panorama + 20 verified landmarks) and generated brand icons, paper grain tile, and localized Open Graph cards
3. Built the trilingual Next.js 16 + `next-intl` 4 App Router architecture (`ru`, `be`, `en`) with full-name language switcher in desktop dropdown and mobile drawer
4. Integrated the Google Maps JavaScript API (`NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`) with custom Chalk & Pine map styling, multi-stop Google Maps Directions links, and transparent keyless OpenStreetMap (Leaflet) fallback
5. Redesigned the visual system in a CANTO-inspired zero-radius archival atlas grammar (`Prata`, `Cormorant Garamond`, `Golos Text`, `JetBrains Mono`)
6. Implemented all localized pages (Home, Map, Places catalog, 20 Place detail pages × 3 locales, 4 Routes, About, 404) plus sitemap, robots, and manifest
7. Documented specifications, architecture decisions, Google Maps setup, and deployment runbooks; verified builds and unit tests

### Pages

| Route                     | Contents                                                                                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/{locale}`               | Home: monumental CANTO hero, aerial hero plate, embedded interactive map, 8 featured plates, 4 routes in dark exhibition room, chronicles & visitor guide |
| `/{locale}/map`           | Full-viewport interactive Google Maps / OpenStreetMap explorer with category filters, route overlays, and multi-stop Google Maps route export             |
| `/{locale}/places`        | Filterable and searchable archival catalogue of all 20 historical and natural landmarks                                                                   |
| `/{locale}/places/{slug}` | Detailed landmark essay, safety notice (where applicable), highlights, tips, mini map, GPS tools, Google Maps & OSM links, and nearest neighbors          |
| `/{locale}/routes`        | Step-by-step itineraries for 4 regional routes (Volkovysk Walk, Nature Loop, Sacred Ring, Grand District Loop) with interactive map & Google Maps links   |
| `/{locale}/about`         | Non-commercial social mission, Volkovysk TIC acknowledgment, image credits, and Digital Belarus / author credits                                          |

### To-dos

- Add automated Playwright end-to-end and visual regression checks for the interactive map
- Add downloadable GPX tracks for the four curated regional routes
- Add seasonal audio-guide scripts for the Volkovysk Historic Walk

## Usage

### Clone

Clone the codebase via `git clone https://github.com/kuzminklk/tourist-volkovysk`

### Requirements

Node.js 24+, pnpm 11+, Python 3.10+ with Pillow (only required when regenerating images or OG assets).

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 -> redirects to /ru
```

To enable Google Maps tiles locally instead of the default keyless OpenStreetMap fallback, add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to `.env.local` (see [docs/ops/google-maps-setup.md](docs/ops/google-maps-setup.md)).

### Build

```bash
pnpm build        # production build, all locales and 60 place detail routes pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + vitest unit tests
pnpm format       # write Prettier formatting
```

### Images

1. Fetch and optimize regional photography into `public/images/places/` by `python3 scripts/fetch-and-optimize-images.py`
2. Regenerate favicons, app icons, paper grain tile, and localized OG cards by `python3 scripts/generate-brand-assets.py`

### Visit

Production: [https://tourist-volkovysk.vercel.app](https://tourist-volkovysk.vercel.app)

Built within [Digital Belarus](https://digital-belarus.vercel.app/) by [Daniel Kuzmin](https://kuzminklk.vercel.app/about).
