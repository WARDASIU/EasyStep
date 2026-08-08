// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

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

  // Self-hosted at build time — no font CDN, no third-party request, no GDPR question.
  // 'latin-ext' is required: 'latin' alone drops ą ć ę ł ń ó ś ź ż.
  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-display',
      provider: fontProviders.google(),
      weights: [400, 500, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-body',
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
