import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichangssr.vip',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
