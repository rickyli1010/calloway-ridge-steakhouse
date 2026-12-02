# Calloway Ridge

A sample restaurant website, built with Astro. Calloway Ridge is an invented steakhouse:
its name, address, menu and prices are made up. Needs the Node version in `.nvmrc`.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the dependencies |
| `npm run dev` | Live preview at http://localhost:4321/ |
| `npm test` | Tests for the opening hours |
| `npm run build` | Builds into `dist/` |
| `npm run preview` | Serves the built site at http://localhost:4321/ |
| `npm run deploy` | Tests, builds, and publishes to Cloudflare |

## Editing

The menu, hours and address are in `src/data/`, and every section is a file in
`src/components/`. An unknown dish mark, a dish with no price or a missing photo stops
the build.

## Hosting

Cloudflare Workers serves it as static files, set up in `wrangler.jsonc`. Each push to
`main` builds and deploys it, with these settings in Cloudflare:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler versions upload` |

`npm run deploy` does the same from this computer, after `npx wrangler login`.

## Photographs

From Wikimedia Commons, resized and toned. Their authors and licenses are credited in the
page's footer, and those credits must stay with the photos.
