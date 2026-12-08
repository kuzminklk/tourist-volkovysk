# 0002. Adaptive interactive map (Google Maps + Leaflet/OSM fallback)

## Context

The core requirement of the site is an interactive regional map displaying 20 historical and nature sites, filtering by category, and overlaying 4 multi-stop itineraries. Visitors expect familiar Google Maps cartography and direct multi-stop Google Maps navigation links, while the site must also render reliably in environments where `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` has not yet been configured or fails referrer authorization.

## Decision

Wrap two client-only map engines (`next/dynamic` with `ssr: false`) behind `src/components/map/AdaptiveMapCanvas.tsx`:

1. **Primary (`GoogleMapCanvas.tsx`)**: loads the Google Maps JavaScript API when `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is present, styled with custom Chalk & Pine `google.maps.MapTypeStyle[]`, numbered SVG data-URI markers, `google.maps.Polyline` route paths, and a `window.gm_authFailure` listener.
2. **Fallback (`LeafletMapCanvas.tsx`)**: renders keyless OpenStreetMap raster tiles (`tile.openstreetmap.org`, overridable via `NEXT_PUBLIC_MAP_TILE_URL`) with matching markers and polylines whenever no Google Maps key is set or auth fails.

Both canvases mount inside an isolated CSS stacking context (`isolation: isolate; z-index: 0`) so map controls never overlap the sticky header. External single-pin and multi-stop Google Maps URLs (`googleMapsPlaceUrl`, `googleMapsRouteUrl`) work everywhere with zero API key requirement.

## Alternatives

- Google Maps only — renders a broken gray error box whenever `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is missing or restricted on preview URLs.
- OpenStreetMap only — lacks Google Maps' familiar POI/road styling when an API key is configured.

## Consequences

Production deployments work immediately out of the box with zero secrets, upgrade smoothly to custom-styled Google Maps as soon as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is added in Vercel, and keep server bundles completely free of browser map SDKs.
