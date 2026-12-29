import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sundayoyeniyi.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
