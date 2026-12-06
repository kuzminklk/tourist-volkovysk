# 0001. Next.js 16 and next-intl 4

## Context

Tourist Volkovysk requires fast static pre-rendering across Russian, Belarusian, and English routes with localized metadata, clean URLs (`/ru`, `/be`, `/en`), and smooth client-side map interactions.

## Decision

Use Next.js 16 (App Router) with `next-intl` 4, `localePrefix: 'always'`, default locale `ru`, and Next.js 16's `src/proxy.ts` middleware convention.

## Alternatives

- Plain static HTML without a build step — duplicates markup across 3 languages × 17 routes and makes catalogue parity checks brittle.
- Client-side translation toggle only — breaks per-locale SEO, canonical URLs, `hreflang` tags, and localized Open Graph sharing.

## Consequences

All 56 pages pre-render cleanly at build time (`pnpm build`), every locale receives dedicated metadata and Open Graph previews, and `next-intl` keeps route links consistent.
