# Calloway Ridge

A sample restaurant website, built with Astro. Calloway Ridge is an invented steakhouse:
its name, address, menu and prices are made up. Needs the Node version in `.nvmrc`.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the dependencies |
| `npm run dev` | Live preview at http://localhost:4321/ |
| `npm test` | Tests for the opening hours |
| `npm run build` | Builds into `dist/` |
| `npm run preview` | Serves the built site at http://localhost:4321/calloway-ridge-steakhouse/ |
| `npm run deploy` | Tests, builds, and publishes `dist/` to the `gh-pages` branch |

## Editing

The menu, hours and address are in `src/data/`, and every section is a file in
`src/components/`. An unknown dish mark, a dish with no price or a missing photo stops
the build.

## Hosting

It is set up for GitHub Pages, at https://rickyli1010.github.io/calloway-ridge-steakhouse/. For a
domain or host of its own, change `site` and set `base` to `'/'` in `astro.config.mjs`,
and publish `dist/`.

## Photographs

From Wikimedia Commons, resized and toned. Their authors and licenses are credited in the
page's footer, and those credits must stay with the photos.
