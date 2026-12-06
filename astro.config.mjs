import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jd-schuldt.de',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
