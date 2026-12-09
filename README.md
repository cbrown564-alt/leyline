# Leyline website

The Leyline website is reconstructed from `leyline-website-for-claude.txt`, including the original React pages, styles, image, contact API, and shared libraries. The source bundle remains unchanged.

## Run locally

Use Node.js 22.12 or newer and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm --filter @workspace/vantage-solutions dev
```

Open http://localhost:5173. Google Fonts requires an internet connection.

## Pages and routes

| Route | Page |
| --- | --- |
| `/` | The line-up: the homepage poster. Sections are `#eni`, `#london-potters`, `#hugh-anthony`, `#live-events`, `#running-order`, `#tickets`, `#credits` and `#book`. |
| `/work/:slug` | A programme: the full write-up of one job: `/work/eni`, `/work/london-potters` and `/work/hugh-anthony`. An unknown slug shows the not-found page. |
| `/privacy` | Privacy policy. |
| `/glyphs` | The glyph specimen page, with its own stylesheet (`src/site.css`). |

Old addresses still land: `/our-work` goes to `/#work`, `/peace-of-mind` to `/#how`, `/local-growth` to `/`, and the old hashes `#work`, `#how`, `#people` and `#contact` point at their new sections.

The words, figures and screenshots are typed data in `artifacts/vantage-solutions/src/content/`: `lineup.ts` for the homepage and `work.ts` for programmes. Adding a programme, an events screenshot or a person's photo is an edit there; the comments in those files say how. Images live in `artifacts/vantage-solutions/public/images/`.

The static build for GitHub Pages (`VITE_STATIC_SITE=1`, with `BASE_PATH=/leyline/`) has no backend, so the booking form opens the visitor's email app with their message filled in.

The Vite configuration defaults to port 5173 and base path `/`. Set `PORT` and `BASE_PATH` to override them. Development requests to `/api` proxy to `http://127.0.0.1:3001`; set `API_PROXY_TARGET` to use another backend.

## Contact backend

Configure `DATABASE_URL` for your PostgreSQL database in the terminal environment. Create the inquiry table before starting the API:

```sh
pnpm --filter @workspace/db push
PORT=3001 pnpm --filter @workspace/api-server dev
```

Email notifications also require `RESEND_API_KEY` and a verified sender domain. Notification addresses and the sender are defined in `artifacts/api-server/src/lib/notifyEmail.ts`. Keep credentials out of source files.

Without the API and database, contact submissions show an error and retain the visitor's input. An inquiry counts as submitted once it is stored in PostgreSQL; email notification failures are logged separately.

For deployment, route `/api` to the API service; the development proxy is not part of the static production build.

## Check and build

```sh
pnpm build
```

This checks TypeScript across the workspace and builds the website and API. Static website output is in `artifacts/vantage-solutions/dist/public`; API output is in `artifacts/api-server/dist`.

The reconstruction removes the export's Linux-only native dependency exclusions and regenerates the lockfile so installation works on macOS too. The package release-age policy is preserved.
