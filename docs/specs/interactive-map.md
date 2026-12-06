# Interactive map

## Problem

Visitors exploring the Volkovysk District struggle to understand how town landmarks, Krasnoselsky chalk pits, rural Gothic churches, and countryside manors relate geographically across the region.

## Goal / non-goals

- Goal: Provide a synchronized interactive Leaflet map with category filters, route polyline overlays, GPS copy tools, and deep links to detailed landmark pages.
- Not in scope: Turn-by-turn live navigation or server-side tile caching.

## Behavior

- Renders OpenStreetMap standard raster tiles (`maxZoom: 19`, overridable via `NEXT_PUBLIC_MAP_TILE_URL`) with OpenStreetMap contributor attribution, inside an isolated stacking context (`z-index: 0`) so Leaflet controls stay below the sticky header.
- Category filter pills (`all`, `archaeology`, `sacred`, `heritage`, `nature`, `memory`) update visible pins and list entries immediately.
- Selecting one of the three curated routes resets category filters, orders stops numerically (`1..N`), draws a dashed mineral-teal polyline, and fits the map viewport to the route bounds.
- Clicking any pin or list entry highlights the active item, opens its preview card with photo, settlement, distance from central Volkovysk, optional safety notice, GPS copy button, OpenStreetMap link, and detail link.
- On mobile (`< 960px`), a segmented control switches between Map and List views so vertical page scrolling is not trapped by the map canvas.
- `/[locale]/map` reads `?place=`, `?category=`, and `?route=` URL query parameters inside a `<Suspense>` boundary.

## Design notes

- `src/components/map/LeafletMapCanvas.tsx`: client-only Leaflet wrapper imported via `next/dynamic(..., { ssr: false })`, cleaning up `map.remove()` on unmount for React 19 Strict Mode safety.
- `src/components/map/MapExplorer.tsx`: state container coordinating filters, routes, mobile tabs, and preview panel.
- `src/components/map/MiniLocationMap.tsx`: compact single-pin map embedded on `/places/[slug]`.

## Acceptance criteria

- Embedded and full-screen maps render cleanly without SSR hydration errors.
- Selecting any category, route, or landmark updates both the map markers and preview panel.
- Unknown query parameters fall back cleanly to the default view.
