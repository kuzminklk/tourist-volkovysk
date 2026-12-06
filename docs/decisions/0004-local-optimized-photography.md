# 0004. Local optimized photography

## Context

Instagram CDN image URLs expire on a short signature window, and hotlinking external high-resolution Wikimedia originals slows page loads and breaks if upstream files move.

## Decision

Download verified Creative Commons photographs (plus the `@visit_volkovysk` Shaulichy memorial archive frame) at build-prep time via `scripts/fetch-and-optimize-images.py`, crop/resize with Pillow into local `1200×800` WebP/JPEG and `640×427` WebP renditions under `public/images/places/`, and record every attribution in `docs/design/image-credits.md`.

## Alternatives

- Hotlinking Instagram or Wikimedia CDN URLs — fragile, unoptimized, and subject to expiration or rate limiting.

## Consequences

Every landmark photograph loads reliably from Vercel's CDN in responsive WebP with JPEG fallback and full photographer attribution.
