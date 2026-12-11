import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rachellehuizinga.netlify.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
