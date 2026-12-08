# Interactive map

## Problem

Visitors exploring the Volkovysk District struggle to understand how town landmarks, Krasnoselsky chalk pits, biological reserves, river valleys, rural Gothic churches, and countryside manors relate geographically across the region.

## Goal / non-goals

- Goal: Provide a synchronized interactive map (Google Maps JS API primary with keyless OpenStreetMap fallback) featuring category filters, 4 route polyline overlays, GPS copy tools, multi-stop Google Maps route export, and deep links to landmark detail pages.
- Not in scope: Embedded turn-by-turn live navigation or server-side tile caching.

## Behavior

- Uses `GoogleMapCanvas` styled in Chalk & Pine when `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is configured and authorized; transparently falls back to keyless OpenStreetMap (`LeafletMapCanvas`, overridable via `NEXT_PUBLIC_MAP_TILE_URL`) otherwise or on `window.gm_authFailure`.
- Mounts inside an isolated stacking context (`isolation: isolate; z-index: 0`) so map controls never overlap the sticky header.
- Category filter tabs (`all`, `archaeology`, `sacred`, `heritage`, `nature`, `memory`) update visible pins and numbered list entries (`01..20`) immediately.
- Selecting one of the 4 curated routes resets category filters, orders stops numerically, draws a mineral-teal polyline, fits the viewport to route bounds, and reveals a direct **"Open Route in Google Maps ↗"** multi-stop directions link.
- Clicking any pin or list entry highlights the active landmark and updates the preview plate with photo, settlement, distance from central Volkovysk, optional safety notice, GPS copy button, Google Maps & OpenStreetMap links, and detail page link.
- On mobile (`< 980px`), a segmented control switches between Map and List views so vertical page scrolling is never trapped by the map canvas.
- `/[locale]/map` reads `?place=`, `?category=`, and `?route=` URL query parameters inside a `<Suspense>` boundary.

## Design notes

- `src/lib/googleMaps.ts`: typed Google Maps SDK loader, Chalk & Pine styles, `googleMapsPlaceUrl`, and `googleMapsRouteUrl`.
- `src/components/map/AdaptiveMapCanvas.tsx`: client-only switcher between `GoogleMapCanvas` and `LeafletMapCanvas` (`ssr: false`).
- `src/components/map/MapExplorer.tsx`: state container coordinating filters, routes, mobile tabs, engine badge, and preview plate.
- `src/components/map/MiniLocationMap.tsx`: compact single-pin adaptive map embedded on `/places/[slug]`.

## Acceptance criteria

- Embedded and full-screen maps render cleanly without SSR hydration errors whether or not `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is present.
- Selecting any category, route, or landmark updates both the map markers and preview plate.
- Unknown query parameters fall back cleanly to the default view.
