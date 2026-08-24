import { defineConfig } from 'astro/config';

// Honour the PORT assigned by the harness (autoPort), fall back to Astro's default.
const port = Number(process.env.PORT) || 4321;

export default defineConfig({
  site: 'https://example.com',
  server: { port },

  // Built-in i18n routing. Every page lives under /en/… or /hi/…; the bare "/"
  // is a small forwarding page (src/pages/index.astro) that honours the user's
  // remembered choice before falling back to the browser language.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hi'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false
    }
  }
});
