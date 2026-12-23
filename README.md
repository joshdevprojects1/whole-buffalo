# whole-buffalo

Personal site for [whole-buffalo.com](https://whole-buffalo.com). Vite + React + React Router. Deploys to Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Pages

- `/` — home: hero + live weather (NYC by default, or the visitor's location on request) + welcome blurb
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

The home page shows current conditions for `SITE.fallbackLocation` (currently New York, NY) from [Open-Meteo](https://open-meteo.com) (free, no API key). The browser asks for the visitor's location only when they click **use my location**. Coordinates are rounded to two decimals (about 1 km) before they go to Open-Meteo and to [BigDataCloud](https://www.bigdatacloud.com/) (free client-side endpoint, no key), which supplies the city name. If location is denied or times out (5s), the default stays on screen.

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

Cloudflare serves `index.html` for paths that don't match a file, so `/about` and `/projects` work as direct URLs. Don't add a `_redirects` rule that points to `/index.html`: on the live site it sent visitors to `/` instead.

`public/_headers` sets the security headers. If the site starts loading anything from a new domain, add that domain to its `Content-Security-Policy` line.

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
│   └── _headers            ← security headers for Cloudflare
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
