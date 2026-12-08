# Visual language

## Problem

Tourism sites often feel cluttered with stock widgets or rounded-card templates that fail to convey a region's geological and architectural dignity.

## Goal / non-goals

- Goal: Establish a museum-grade, CANTO-inspired archival atlas aesthetic rooted in Volkovysk's chalk cliffs, turquoise quarries, pine forests, and red-brick Gothic heritage.
- Not in scope: Dark-mode toggle or third-party CSS frameworks.

## Behavior

- **Palette**: warm limestone chalkstone (`#F5F1E9`), warm chalk gallery recess (`#ECE6DA`), archival card stock (`#FAF7F1`), deep Grodno pine-ink exhibition rooms (`#111916`), Krasnoselsky mineral teal (`#155E63` / `#49B2B8` on dark), Hniezna Gothic brick (`#8E3D2A`), and cartographic brass (`#8C6625`).
- **Geometry**: pure `0px` architectural corners, 1px hairline borders, mat-framed photographic plates with dark caption plinths, and an intentional circular hero CTA (`.btn-circle`).
- **Typography**: `Prata` for monumental uppercase display titles, `Cormorant Garamond` (normal & italic) for Roman section numerals (`I`–`V`), italic heading accents, catalogue indices, and captions, `Golos Text` for editorial copy and wide-tracked uppercase micro-labels, and `JetBrains Mono` strictly for coordinates and distances.
- **Texture**: subtle deterministic paper-grain overlay (`Grain.tsx` using `public/brand/grain.png`, `opacity: 0.032`).
- **Brand emblem**: zero-radius `WolfCompassMark` combining Volkovysk's heraldic wolf crest with a compass ring.
- **Accessibility & motion**: WCAG AA contrast, visible `:focus-visible` outlines, skip link, full-name desktop dropdown & mobile drawer language switcher, and `prefers-reduced-motion` safeguards.

## Design notes

- Design tokens live in `src/styles/tokens.css`, base resets in `src/styles/base.css`, shared utility classes in `src/styles/primitives.css`, and editorial section headers in `src/components/ui/SectionHeading.tsx`.

## Acceptance criteria

- All components reference CSS custom properties rather than ad-hoc hex values where tokens exist.
- Reduced-motion media query disables smooth scroll and transitions when requested.
