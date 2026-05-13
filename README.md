# whole-buffalo

Personal site for [whole-buffalo.com](https://whole-buffalo.com). Vite + React, deploys to Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Edit content

All text and project data lives at the top of `src/App.jsx` inside three constants:

- `SITE` — name, tagline, contact links
- `ABOUT` — paragraphs for the `$ whoami` section
- `PROJECTS` — array of projects (name, description, status, tags, optional link)
- `INTENTIONS` — paragraphs for the `$ cat ./intentions.md` section

Project `status` can be `'active'`, `'wip'`, `'paused'`, or `'archived'`. Add or remove projects freely.

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy to Cloudflare Pages

### Option A — Connect a Git repo (recommended)

1. Push this repo to GitHub or GitLab.
2. In the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20 (set `NODE_VERSION=20` as an environment variable if needed)
4. Deploy. Cloudflare will rebuild on every push to your main branch.
5. Add your custom domain (`whole-buffalo.com`) under the project's **Custom domains** tab. If your domain is already on Cloudflare, DNS is set up for you in one click.

### Option B — Direct upload with Wrangler

```bash
npm install -g wrangler
wrangler login
npm run deploy
```

The `deploy` script in `package.json` runs `vite build` then `wrangler pages deploy dist`. On the first run, Wrangler will create the project for you.

## Structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx       ← edit content here
    ├── main.jsx
    └── index.css     ← edit colors/typography here
```

## Customizing the look

Colors and fonts are CSS variables defined in `src/index.css` at the top under `:root`. The palette is intentionally restrained — one warm accent (`--accent`) on parchment text against near-black. Change `--accent` to retheme the whole site in one line.
