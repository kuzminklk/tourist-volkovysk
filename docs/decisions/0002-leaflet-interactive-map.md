# 0002. Leaflet interactive map

## Context

The core requirement of the site is an interactive regional map displaying 12 historical sites, filtering by category, and overlaying multi-stop itineraries without requiring commercial API keys or billing accounts.

## Decision

Use `leaflet` loaded dynamically client-side (`next/dynamic` with `ssr: false`) over keyless OpenStreetMap raster tiles (`tile.openstreetmap.org`, optionally overridable via `NEXT_PUBLIC_MAP_TILE_URL`), with custom `L.divIcon` markers and `L.polyline` route overlays inside an isolated CSS stacking context (`isolation: isolate; z-index: 0`).

## Alternatives

- Mapbox GL JS or Google Maps — requires API tokens, billing setup, and client-side quotas for a non-commercial social project.
- Static SVG map — lacks real road geometry, zoom/pan detail down to individual village streets, and familiar map controls.

## Consequences

The map renders anywhere with zero secrets or API keys, works cleanly under React 19 Strict Mode by tearing down `map.remove()` on unmount, and keeps server bundles free of DOM dependencies.
