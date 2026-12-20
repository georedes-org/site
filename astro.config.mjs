import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// lastmod só onde há data de verdade: a do frontmatter (atualizado, ou date) de cada artigo, e a
// mais recente delas nos índices /blog/ e /ajuda/. Nunca a data do build.
function datasDaColecao(pasta) {
  const dir = new URL(`./src/content/${pasta}/`, import.meta.url);
  const datas = {};
  for (const arquivo of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const frontmatter = readFileSync(new URL(arquivo, dir), 'utf8').split('---')[1] ?? '';
    const pega = (chave) => frontmatter.match(new RegExp(`^${chave}:\\s*"?(\\d{4}-\\d{2}-\\d{2})"?`, 'm'))?.[1];
    const dia = pega('atualizado') ?? pega('date');
    if (dia) datas[arquivo.replace(/\.md$/, '')] = dia;
  }
  return datas;
}
const LASTMOD = {};
for (const pasta of ['blog', 'ajuda']) {
  const datas = datasDaColecao(pasta);
  for (const [slug, dia] of Object.entries(datas)) LASTMOD[`https://georedes.com.br/${pasta}/${slug}/`] = dia;
  const recentes = Object.values(datas).sort();
  if (recentes.length > 0) LASTMOD[`https://georedes.com.br/${pasta}/`] = recentes[recentes.length - 1];
}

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
        !page.endsWith('/404/') && !page.endsWith('/404.html') && !page.endsWith('/status/') && !page.endsWith('/entrar/'),
      serialize: (item) => (LASTMOD[item.url] ? { ...item, lastmod: LASTMOD[item.url] } : item),
    }),
  ],
});
