import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://georedes.com.br',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      assetsInlineLimit: (filePath, content) =>
        filePath.endsWith('.css') ? content.byteLength <= 40960 : undefined,
    },
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') && !page.endsWith('/404.html') && !page.endsWith('/status/'),
    }),
  ],
});
