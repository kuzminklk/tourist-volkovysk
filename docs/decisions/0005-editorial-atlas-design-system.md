# 0005. Editorial atlas design system

## Context

Regional tourism portals often resemble generic travel templates or cluttered municipal directories. Volkovysk has a distinct geological and architectural palette: white chalk cliffs, turquoise quarry water, pine forests, and red-brick Gothic churches.

## Decision

Adopt the **Chalk & Pine Cartographic Atlas** visual system using CSS Modules and custom properties (`src/styles/tokens.css`), pairing `Cormorant Garamond`, `Manrope`, and `JetBrains Mono`.

## Alternatives

- Utility CSS framework or generic component library — heavier CSS payload and generic visual identity.

## Consequences

The site maintains crisp typography, calm reading contrast, zero runtime CSS overhead, and cohesive visual identity across every page and Open Graph card.
