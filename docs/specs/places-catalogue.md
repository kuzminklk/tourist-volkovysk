# Places catalogue

## Problem

Information about historical monuments and nature sites in the Volkovysk District is scattered across disconnected sources without consistent coordinates, safety guidance, or trilingual descriptions.

## Goal / non-goals

- Goal: Provide a curated, statically pre-rendered 20-place catalogue spanning archaeology, sacred architecture, manors & museums, protected nature & river valleys, and memory sites, with live filtering/search and rich detail pages.
- Not in scope: User-submitted reviews or commercial hotel/restaurant booking widgets.

## Behavior

- `/[locale]/places` renders all 20 sites as numbered archival plates (`01..20`) in a responsive grid with category filter controls and instant substring search across localized names, settlements, eras, and summaries.
- `/[locale]/places/[slug]` pre-renders all 60 `locale × slug` combinations via `generateStaticParams()`. Unknown slugs return the localized 404 via `notFound()`.
- Each detail page displays breadcrumbs, catalogue number (`№ 01`..`№ 20`), era/location/distance/GPS fact grid, mat-framed `<picture>` photograph with dark pine-ink plinth caption and photographer credit/license link, full historical narrative, highlights, visitor tips, `MiniLocationMap`, Google Maps & OpenStreetMap links, and the 3 closest neighboring places computed via `haversineKm`.
- `krasnoselsky-quarries` displays an explicit safety notice advising visitors to remain at safe overlooks and never descend steep chalk banks or swim.

## Design notes

- Metadata lives in `src/content/places.ts`; localized text lives under `places.<slug>` in `messages/{ru,be,en}.json`.

## Acceptance criteria

- All 20 landmarks have verified local WebP/JPEG renditions and valid coordinates within the Volkovysk District.
- `getNearbyPlaces` returns 3 distinct neighbors sorted by ascending distance.
