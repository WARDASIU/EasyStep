// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Only used to generate absolute URLs (sitemap, canonical, Astro.site).
  // Has no effect on where the site is deployed — the demo still serves from
  // *.workers.dev. Set to the final domain so canonical tags point at production.
  site: 'https://easystep.pl',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()],

  image: {
    // Emit the CSS that keeps optimised images resizing correctly in their container.
    responsiveStyles: true,
  },
});
