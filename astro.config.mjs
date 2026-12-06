import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jd-schuldt.de',
  output: 'static',
  publicDir: './.generated-public',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
});
