# Google Maps API setup guide

**Tourist Volkovysk** supports the **Google Maps JavaScript API** as its primary interactive map engine (with custom Chalk & Pine cartographic styling, numbered category markers, and route polylines), while transparently falling back to keyless **OpenStreetMap (Leaflet)** whenever `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is unset or authorization fails.

---

## 1. Create a Google Maps JavaScript API key

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create or select a project (for example, `tourist-volkovysk`).
2. Ensure a billing account is linked (Google Maps Platform provides a monthly free tier covering typical regional tourism traffic).
3. Go to **APIs & Services → Library**, search for **Maps JavaScript API**, and click **Enable**.
4. Go to **APIs & Services → Credentials → Create credentials → API key**.

## 2. Restrict the API key (recommended)

Click the newly created key to open its restrictions:

1. **Application restrictions → Websites (HTTP referrers)** — add:
    - `https://tourist-volkovysk.vercel.app/*`
    - `https://tourist-volkovysk-*.vercel.app/*`
    - `http://localhost:3000/*`
2. **API restrictions → Restrict key** — select **Maps JavaScript API** only.
3. Click **Save** (changes take up to 5 minutes to propagate).

## 3. Configure the environment variable

### Local development

Create `.env.local` in the project root (already ignored by `.gitignore`):

```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...your_key_here
```

Restart `pnpm dev` and open `/ru/map` — the subtle engine badge in the top-right corner of the map canvas will switch from `OpenStreetMap` to `Google Maps`.

### Production on Vercel

1. Open the Vercel project **`tourist-volkovysk`** (`kuzminklk-projects` team).
2. Navigate to **Settings → Environment Variables**.
3. Add a new variable:
    - **Key:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
    - **Value:** your restricted Google Maps API key
    - **Environments:** Production (and Preview if desired)
4. Trigger a redeploy (**Deployments → Redeploy**) so Next.js bakes the `NEXT_PUBLIC_*` variable into the client bundle.

## Fallback behavior

- If `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is omitted, empty, invalid, or blocked by HTTP referrer rules (`window.gm_authFailure`), `AdaptiveMapCanvas` automatically renders the keyless OpenStreetMap (Leaflet) map with identical pins, filters, and route polylines — visitors never see a broken map error screen.
- External **"Google Maps ↗"** place pins and **"Open Route in Google Maps ↗"** multi-stop directions buttons work everywhere without requiring an API key.
