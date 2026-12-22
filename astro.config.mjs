// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sushisquad.org',
  // Emit `history.html` instead of `history/index.html` so every URL from the
  // old Jekyll site (e.g. /history.html) keeps working.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Leave out the 404 page and the short-link redirect pages.
      filter: (page) => !/\/(404|mentors|parents)(\.html)?$/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
