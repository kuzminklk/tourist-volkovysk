# Routes and guide

## Problem

First-time travelers need clear trip-planning guidance—how to combine nearby monuments into coherent half-day or full-day routes and where to reach local tourism specialists.

## Goal / non-goals

- Goal: Present three curated itineraries, regional heritage stories, seasonal tips, and verified Volkovysk District TIC contact channels.
- Not in scope: Real-time public transit timetables or ticket sales.

## Behavior

- Three routes (`volkovysk-walk`, `sacred-ring`, `grand-region-loop`) are displayed on the Home page and in full step-by-step detail on `/[locale]/routes`.
- Each route includes transport mode, estimated duration, total distance, ordered numbered stops linking to `/places/[slug]`, and a direct `View Route on Map` link (`/map?route=<id>`).
- The Home page includes regional stories inspired by `@visit_volkovysk` (1503 Magdeburg Rights, Neolithic flint miners, Yanina Zheymo / Larisa Heniyush / Alexander Dedyushko, Izabelin) and a Visitor Info + TIC card.

## Design notes

- Route topology lives in `src/content/routes.ts`; localized stop notes live in `messages/{ru,be,en}.json`.

## Acceptance criteria

- Every stop slug in `ROUTES` resolves to an existing `PlaceMeta` entry.
- Clicking `View Route on Map` opens `/[locale]/map` with that route's polyline and stops pre-selected.
