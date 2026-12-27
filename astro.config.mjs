import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://myletrasbonitas.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
