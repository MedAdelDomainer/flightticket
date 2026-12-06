import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.flightticket.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
});
