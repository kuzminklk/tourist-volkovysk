# Vercel deployment runbook

Operational runbook for publishing **Tourist Volkovysk** on GitHub and Vercel.

- **Repository:** <https://github.com/kuzminklk/tourist-volkovysk> (public, default branch `main`)
- **Vercel team:** `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)
- **Vercel project:** `tourist-volkovysk` (`prj_fbvPsh7zUNmAjX8H8P6i8pDYPGs0`, framework: Next.js, root directory: `./`)
- **Production URL:** <https://tourist-volkovysk.vercel.app>

## Live Deployment

Production has been deployed and verified (`2026-12-06`):

| Item            | Value                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Project         | `tourist-volkovysk` (`prj_fbvPsh7zUNmAjX8H8P6i8pDYPGs0`), team `kuzminklk-projects`                                                           |
| Deployment      | `dpl_EZRLoDjWWYU9nZUhH71H8M1X7Tfm` — **READY** (`PROMOTED`), target `production`                                                              |
| Deployed commit | `d3dc571` (`main`)                                                                                                                            |
| Canonical URL   | <https://tourist-volkovysk.vercel.app>                                                                                                        |
| Aliases         | `tourist-volkovysk.vercel.app`, `tourist-volkovysk-kuzminklk-projects.vercel.app`, `tourist-volkovysk-git-main-kuzminklk-projects.vercel.app` |

Verified live routes:

| Path                                             | Result                                                                                       |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `/`                                              | `307` -> `/ru`                                                                               |
| `/ru`                                            | `200` — «Туристический Волковыск — интерактивная карта и путеводитель по Волковысскому краю» |
| `/be`                                            | `200` — «Турыстычны Ваўкавыск — інтэрактыўная карта і даведнік па Ваўкавыскім краі»          |
| `/en`                                            | `200` — "Tourist Volkovysk — Interactive Historical Map & Guide to the Volkovysk Region"     |
| `/ru/map`                                        | `200` — Interactive Leaflet map page                                                         |
| `/be/places/swedish-hill`                        | `200` — Place detail page                                                                    |
| `/en/routes`                                     | `200` — Routes page                                                                          |
| `/sitemap.xml`                                   | `200` (`application/xml`)                                                                    |
| `/images/places/krasnoselsky-quarries-1200.webp` | `200` (`image/webp`)                                                                         |

## Prerequisites

- Node.js 24.x (`>= 20.9` required by Next.js 16)
- `pnpm` 11.2.2 (`packageManager` in `package.json`)
- GitHub repository `kuzminklk/tourist-volkovysk` connected to Vercel GitHub App

## Local Verification Before Deploy

```bash
pnpm format:check
pnpm check          # typecheck + lint + check:i18n + vitest
pnpm build          # verifies all 56 static routes pre-render cleanly
```

## Deployment Flow

1. Commit changes with English messages and the mandatory `Agent:` / `Model:` trailers.
2. Push to `main`: `git push origin main`.
3. Vercel builds automatically from `main` using `pnpm install` and `pnpm build`, serving `/ru`, `/be`, `/en`, and all static place routes.
4. Verify production routes:

```bash
for path in /ru /be /en /ru/map /be/places/swedish-hill /en/routes /sitemap.xml; do
  curl -sS -o /dev/null -w "$path -> %{http_code}\n" "https://tourist-volkovysk.vercel.app$path"
done
```

## Security & Privacy

- No backend database, cookies, analytics scripts, or third-party tracking.
- No environment variables or secrets are required to build or run the application.
