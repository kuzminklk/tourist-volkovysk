# 0003. Trilingual catalog architecture

## Context

Content must remain strictly synchronized across Russian (`ru`), Belarusian (`be`), and English (`en`) while keeping coordinates, distances, categories, and image paths language-independent.

## Decision

Store structural metadata (`lat`, `lng`, `category`, `year`, `distanceKm`, `imageBase`, `credit*`, `stops`) in TypeScript modules under `src/content/`, and store all user-facing copy in `messages/{ru,be,en}.json` validated by `scripts/check-i18n.mjs`.

## Alternatives

- Duplicated markdown/MDX files per language — risks structural drift, broken coordinates, or missing translations.

## Consequences

Adding or editing a place checks key parity, array lengths, and ICU placeholders automatically via `pnpm check:i18n`.
