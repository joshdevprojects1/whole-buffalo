# whole-buffalo

Personal site for [whole-buffalo.com](https://whole-buffalo.com). Vite + React + React Router. Deploys to Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Pages

- `/` — home: hero + live weather (geolocation, falls back to NYC) + welcome blurb
- `/about` — about + intentions
- `/projects` — full project list

## Edit content

All editable copy lives in **`src/data.js`** — four exports:

- `SITE` — name, tagline, contact links, fallback location (NYC by default)
- `ABOUT` — paragraphs for the `$ whoami` section on About
- `INTENTIONS` — paragraphs for the `$ cat ./intentions.md` section on About
- `PROJECTS` — array of projects (name, desc, status, tags, optional href)

Project `status` is one of `'active' | 'wip' | 'paused' | 'archived'`. Add or remove projects freely; the page renders whatever's in the array.

## Weather widget

The home page asks the browser for the user's location, then fetches current conditions from [Open-Meteo](https://open-meteo.com) (free, no API key) and reverse-geocodes the city name via [BigDataCloud](https://www.bigdatacloud.com/) (free client-side endpoint, no key). If the user denies geolocation or the request times out (5s), it silently falls back to `SITE.fallbackLocation` — currently New York, NY.

To change the fallback location, edit `SITE.fallbackLocation` in `src/data.js`.

To switch to Celsius / metric units, change the query string in `src/components/Weather.jsx`:

```js
&temperature_unit=fahrenheit&wind_speed_unit=mph   // change to celsius / kmh
```

Then update the `°F` / `mph` strings in the JSX below.

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy to Cloudflare Pages

### Option A — Connect a Git repo (recommended)

1. Push this repo to GitHub.
2. In the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Cloudflare rebuilds on every push to `main`.
5. Add `whole-buffalo.com` under **Custom domains**.

The `public/_redirects` file handles SPA routing so `/about` and `/projects` work as direct URLs.

### Option B — Direct upload with Wrangler

```bash
npm install -g wrangler
wrangler login
npm run deploy
```

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── _redirects          ← SPA routing rule for Cloudflare
└── src/
    ├── App.jsx             ← router setup
    ├── main.jsx
    ├── data.js             ← ★ edit content here
    ├── index.css           ← edit colors / fonts here
    ├── components/
    │   ├── Layout.jsx
    │   ├── Titlebar.jsx    ← tab navigation
    │   ├── Section.jsx
    │   ├── Weather.jsx
    │   └── Footer.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        └── Projects.jsx
```

## Customizing the look

Colors and fonts are CSS variables in `src/index.css` under `:root`. The palette is one warm accent (`--accent`) on parchment text against near-black. Change `--accent` to retheme the whole site in one line.
