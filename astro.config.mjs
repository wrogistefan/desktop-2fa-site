import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://desktop-2fa.org',
  srcDir: 'src',
  trailingSlash: 'always',
  output: 'static'
});
