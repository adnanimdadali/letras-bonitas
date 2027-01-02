import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://myletrasbonitas.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap()],
  // Older phones (common in Mexico) must still get the mobile layout
  vite: { build: { cssTarget: ['chrome80', 'safari13', 'firefox78', 'edge88'] } },
});
