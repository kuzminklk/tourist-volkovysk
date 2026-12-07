# Internationalisation and SEO

## Problem

A regional portal for Belarus serves Belarusian, Russian, and international travelers, requiring first-class parity across `ru`, `be`, and `en` plus search-engine discoverability.

## Goal / non-goals

- Goal: Support Russian (`ru`, default), Belarusian (`be`), and English (`en`) across every route with strict structural parity and complete metadata.
- Not in scope: Localized URL slugs (canonical route segments stay language-independent under `/{locale}/...`).

## Behavior

- `src/proxy.ts` applies `next-intl` middleware with `localePrefix: 'always'` and `defaultLocale: 'ru'`.
- Switching languages uses full native names (`Русский`, `Беларуская`, `English`) inside a desktop header dropdown menu and inside the mobile navigation drawer, preserving the current route path across `/ru/...`, `/be/...`, and `/en/...`.
- Every page exports localized metadata via `pageMetadata()` including `<link rel="canonical">`, `hreflang` alternates (`ru`, `be`, `en`), Open Graph tags (`/og/{locale}.png`), and Twitter cards.
- `src/app/sitemap.ts` enumerates all static and dynamic place routes across all 3 locales; `robots.ts` and `manifest.ts` provide crawler and PWA metadata.

## Design notes

- `scripts/check-i18n.mjs` verifies identical key shapes, array lengths, literal types, non-empty strings (except optional `safetyWarning`), and matching ICU placeholders across `ru`, `be`, and `en`.

## Acceptance criteria

- `pnpm check:i18n` exits `0`.
- `pnpm build` pre-renders every `/ru`, `/be`, and `/en` route without fallback or dynamic bailouts.
