# 0005. Editorial atlas design system

## Context

Regional tourism portals often resemble generic travel templates or cluttered municipal directories. Volkovysk has a distinct geological and architectural palette (chalk cliffs, turquoise quarry water, pine forests, red-brick Gothic churches) that merits a museum-grade editorial presentation inspired by the **CANTO** art-portfolio grammar.

## Decision

Adopt the **Chalk & Pine Archival Atlas** visual system using hand-written CSS Modules and custom properties (`src/styles/tokens.css`):

- **Zero-radius architectural geometry**: `0px` corners on cards, photographic plates, inputs, map frames, and buttons, using crisp 1px hairlines and generous negative space, with the circular hero CTA (`.btn-circle`) as the sole intentional geometric counterpoint.
- **Typography**: `Prata` for monumental uppercase display titles, `Cormorant Garamond` (normal and italic) for Roman section numerals, italic accent clauses, plate numbers, and captions, `Golos Text` for clean editorial body copy and wide-tracked micro-labels, and `JetBrains Mono` strictly for GPS coordinates and cartographic data.
- **Chalk & Pine tokens**: chalkstone paper (`#F5F1E9`), warm chalk recess (`#ECE6DA`), pine-ink deep exhibition rooms (`#111916`), Krasnoselsky mineral teal (`#155E63` / `#49B2B8` on dark), and Hniezna Gothic brick (`#8E3D2A`), overlaid with a subtle deterministic chalk-paper grain (`public/brand/grain.png`).

## Alternatives

- Utility CSS framework or generic component library — heavier CSS payload and generic rounded-card visual identity.

## Consequences

The site presents regional monuments like a curated museum monograph with high reading contrast, zero runtime CSS overhead, and unified visual framing across all pages and Open Graph cards.
