# Calloway Ridge

A sample restaurant website by Ricky Li, built with Astro and hosted on Cloudflare.
Calloway Ridge is an invented steakhouse: its name, address, menu and prices are made up,
the reservation form sends nothing, and the page asks search engines not to index it.

Live at https://calloway-ridge-steakhouse.rickyli0321.workers.dev/

## Setup

Needs Node 24, the version in `.nvmrc` (22.23.4 or later also works).

```bash
git clone git@github.com:rickyli1010/calloway-ridge-steakhouse.git
cd calloway-ridge-steakhouse
nvm use
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview at http://localhost:4321/ |
| `npm test` | Tests for the opening hours |
| `npm run build` | Builds into `dist/` |
| `npm run preview` | Serves the built site at http://localhost:4321/ |
| `npm run deploy` | Tests, builds, and publishes to Cloudflare from this computer |

## Where things are

| To change | Edit |
| --- | --- |
| Dishes and prices | `src/data/menu.json` |
| Opening hours, for the page and the form | `src/data/hours.json` |
| Address, phone and parking | `src/data/restaurant.json` |
| Each section's wording and layout | `src/components/` |
| Colors, fonts and spacing | `src/styles/tokens.css` |
| Section styles | `src/styles/style.css` |
| Photos | `src/assets/photos/` |
| Hosting | `wrangler.jsonc` |

An unknown dish mark, a dish with no price or a missing photo stops the build with a
message naming it.

## Hosting

Cloudflare Workers serves the built site as static files. Each push to `main` builds and
deploys it, with these settings in Cloudflare:

| Setting | Value |
| --- | --- |
| Build command | `npm test && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler versions upload` |
| Root directory | empty |

A failing test stops the build, and the live site stays as it was. `npm run deploy` does
the same from this computer, and needs `npx wrangler login` once.

## Photographs

From Wikimedia Commons, resized and toned. Their authors and licenses are credited in
`src/components/Footer.astro`, and those credits must stay with the photos.
