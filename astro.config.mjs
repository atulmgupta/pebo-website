// @ts-check
import { defineConfig } from 'astro/config';

// Pebo marketing site — pure static output (no SSR adapter needed).
// Cloudflare Pages serves the generated `dist/` directory directly.
// Update `site` to your final domain once the Pages project is connected.
export default defineConfig({
  site: 'https://pebo-website.pages.dev',
  build: {
    inlineStylesheets: 'auto',
  },
});
