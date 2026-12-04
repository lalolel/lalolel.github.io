// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// lalolel.github.io is a GitHub Pages *user* site, so it is served from the
// domain root and needs no `base` path.
export default defineConfig({
  site: 'https://lalolel.github.io',
  integrations: [mdx(), react(), sitemap()],
  prefetch: { prefetchAll: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
