import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rihuizinga.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Oude Framer-adressen doorsturen naar de nieuwe projectpagina's
  redirects: {
    '/projects/munchrun---food-delivery-app-redesign': '/projects/dailylogin',
    '/projects/flowpay-fintech': '/projects/osmwidgets',
    // Samengevoegd of hernoemd
    '/projects/gyrocards': '/projects/wildtide',
    '/projects/mareasalvaje': '/projects/wildtide',
    '/projects/playerpacks': '/projects/gameart',
    '/projects/fhckits': '/projects/gameart',
    '/projects/events': '/projects/gameart',
    '/projects/halloween': '/projects/gameart',
    '/projects/blender': '/projects/gameart',
  },
});
