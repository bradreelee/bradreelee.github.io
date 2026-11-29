// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// GitHub Pages:
// - Repo named "<username>.github.io" → site: 'https://<username>.github.io', no base.
// - Any other repo name (e.g. "portfolio") → also set base: '/portfolio'.
// https://astro.build/config
export default defineConfig({
  site: 'https://bradreelee.github.io',
  // Old post URLs that have since been renamed.
  redirects: {
    '/blog/rn-animation-readability-input-aware-scroll-view': '/blog/rn-animation-readability-keyboard-aware-scroll-view',
    '/en/blog/rn-animation-readability-input-aware-scroll-view': '/en/blog/rn-animation-readability-keyboard-aware-scroll-view',
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), mdx()]
});