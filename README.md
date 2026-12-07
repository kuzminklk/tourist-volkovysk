## About

### Description

“Tourist Volkovysk” — a non-commercial social tourism portal and interactive historical map of Volkovysk and the Volkovysk District (Grodno Region, Belarus). Twelve regional landmarks — from Neolithic flint mines near Krasnoselsky and the 10th-century Swedish Hill citadel to Gothic and Baroque churches, gentry manors, and the Shaulichy Memorial — are presented across three languages with GPS coordinates, local photography, and curated routes.

The visual language is a warm **Chalk & Pine Cartographic Atlas**: chalkstone paper (`#F6F2EA`), deep Grodno pine (`#16231F`), Krasnoselsky mineral teal (`#1A6B72`), and Gothic red brick (`#9E4731`), paired with `Cormorant Garamond` display headings, `Manrope` body copy, and `JetBrains Mono` coordinate stamps.

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: `next-intl` 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Interactive Map: Leaflet (`leaflet`) with OpenStreetMap raster tiles (overridable via `NEXT_PUBLIC_MAP_TILE_URL`) and custom SVG/HTML markers  
Styling: Hand-written CSS Modules, CSS custom properties, design tokens  
Typography: Cormorant Garamond, Manrope, JetBrains Mono (`next/font/google`)  
Images: Local responsive WebP (`1200w`, `640w`) and JPEG (`1200w`) renditions optimized with Python + Pillow  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom `scripts/check-i18n.mjs` parity script  
Deployment: Vercel (`tourist-volkovysk`, team `kuzminklk-projects`)  
Version control: Git, GitHub

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design/image-credits.md](docs/design/image-credits.md) — photography sources and Creative Commons licenses
- [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md) — GitHub and Vercel deployment runbook

## State

### Path

Developed using Antigravity with Gemini 4 Neon (High, Orchestrator).

1. Gathered authentic local stories, landmarks, and contacts from the Volkovysk District Tourist Information Center (`@visit_volkovysk` / `volk-travel.by`)
2. Collected and locally optimized 13 sets of regional photographs and generated brand icons plus per-locale Open Graph cards
3. Built the trilingual Next.js 16 + `next-intl` 4 App Router architecture (`ru`, `be`, `en`)
4. Implemented the Chalk & Pine design system, responsive header/footer shell, and accessible place cards
5. Built the interactive Leaflet map explorer with category filters, route polyline overlays, and GPS coordinate tools
6. Implemented all localized pages (Home, Map, Places catalog, 12 Place detail pages, Routes, About, 404) plus sitemap, robots, and manifest
7. Documented specifications, architecture decisions, and deployment runbooks; verified builds and unit tests

### Pages

| Route                     | Contents                                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `/{locale}`               | Home: editorial hero, embedded interactive map, featured landmarks, 3 curated routes, regional stories, visitor guide & TIC card |
| `/{locale}/map`           | Full-viewport interactive Leaflet map explorer with category and route query support                                             |
| `/{locale}/places`        | Filterable and searchable catalog of all 12 historical and natural landmarks                                                     |
| `/{locale}/places/{slug}` | Detailed landmark story, safety notice (where applicable), highlights, tips, mini map, GPS tools, and nearest neighbors          |
| `/{locale}/routes`        | Step-by-step itineraries for the 3 regional routes with map links                                                                |
| `/{locale}/about`         | Non-commercial social mission, Volkovysk TIC acknowledgment, image credits, and Digital Belarus / author credits                 |

### To-dos

- Add automated Playwright end-to-end and visual regression checks for the interactive map
- Expand the place catalog with additional villages (Mscibava, Izabelin, Repla, Subochy) as verified photography is collected
- Add downloadable GPX tracks for the three curated regional routes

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

### Build

```bash
pnpm build        # production build, all locales and 36 place detail routes pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + vitest unit tests
pnpm format       # write Prettier formatting
```

### Images

1. Fetch and optimize regional photography into `public/images/places/` by `python3 scripts/fetch-and-optimize-images.py`
2. Regenerate favicons, app icons, and localized OG cards by `python3 scripts/generate-brand-assets.py`

### Visit

Production: [https://tourist-volkovysk.vercel.app](https://tourist-volkovysk.vercel.app)

Built within [Digital Belarus](https://digital-belarus.vercel.app/) by [Daniel Kuzmin](https://kuzminklk.vercel.app/about).
