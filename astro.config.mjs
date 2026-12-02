import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  // Where the site is published. On a domain of its own, base is '/'.
  site: 'https://rickyli1010.github.io',
  base: '/calloway-ridge-steakhouse/',
  // GitHub Pages skips folders that start with an underscore, such as the default "_astro".
  build: { assets: 'assets' },
  // Keeps the spaces between words and links exactly as written.
  compressHTML: false,
  // The photos are already resized and compressed.
  image: { service: passthroughImageService() },
  // Without this, media queries are rewritten in a form Safari before 16.4 ignores.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox113', 'safari15.4', 'ios15.4'] } },
  devToolbar: { enabled: false },
  server: { port: 4321 }
});
