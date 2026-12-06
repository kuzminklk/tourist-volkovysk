# Visual language

## Problem

Tourism sites often feel cluttered with stock widgets or generic templates that fail to convey a region's geological and architectural character.

## Goal / non-goals

- Goal: Establish a calm, editorial cartographic atlas aesthetic inspired by Volkovysk's chalk cliffs, pine forests, and red-brick Gothic heritage.
- Not in scope: Dark-mode toggle or third-party CSS frameworks.

## Behavior

- **Palette**: warm archival chalkstone paper (`#F6F2EA`), elevated surface (`#ECE6DA`), card paper (`#FBF8F2`), deep Grodno pine (`#16231F`), mineral chalk-water teal (`#1A6B72`), and Gothic red brick (`#9E4731`).
- **Typography**: `Cormorant Garamond` for editorial headings, `Manrope` for crisp body copy, and `JetBrains Mono` for coordinates, years, and distance badges.
- **Brand emblem**: `WolfCompassMark` combines a minimal heraldic wolf silhouette (referencing Volkovysk's historic seal) with a compass ring.
- **Accessibility & motion**: WCAG AA contrast, visible `:focus-visible` outlines, skip link, and `prefers-reduced-motion` safeguards.

## Design notes

- Design tokens are centralized in `src/styles/tokens.css`, base resets in `src/styles/base.css`, and shared utility classes in `src/styles/primitives.css`.

## Acceptance criteria

- All components reference CSS custom properties rather than ad-hoc hex values where tokens exist.
- Reduced-motion media query disables smooth scroll and transitions when requested.
