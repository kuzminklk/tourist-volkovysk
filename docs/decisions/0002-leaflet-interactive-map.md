# 0002. Leaflet interactive map

## Context

The core requirement of the site is an interactive regional map displaying 12 historical sites, filtering by category, and overlaying multi-stop itineraries without requiring commercial API keys or billing accounts.

## Decision

Use `leaflet` loaded dynamically client-side (`next/dynamic` with `ssr: false`) over CartoDB Voyager raster tiles, with custom `L.divIcon` markers and `L.polyline` route overlays.

## Alternatives

- Mapbox GL JS or Google Maps — requires API tokens, billing setup, and client-side quotas for a non-commercial social project.
- Static SVG map — lacks real road geometry, zoom/pan detail down to individual village streets, and familiar map controls.

## Consequences

The map renders anywhere with zero secrets or API keys, works cleanly under React 19 Strict Mode by tearing down `map.remove()` on unmount, and keeps server bundles free of DOM dependencies.
