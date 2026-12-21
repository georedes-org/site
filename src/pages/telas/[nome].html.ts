// Cada tela do produto como fragmento HTML proprio (/telas/<nome>.html), buscado so quando a tela chega perto da janela.
// Antes, as 20 telas entravam inteiras no HTML de cada pagina (a inicial tinha 489 KB delas, 67% do arquivo).
// O fragmento e o mesmo arquivo de src/mocks, sem mudanca: <style> + marcacao (+ <script>, nos que tem).
import type { APIRoute, GetStaticPaths } from 'astro';

const mocks = import.meta.glob<string>('../../mocks/*.html', { query: '?raw', import: 'default', eager: true });

// bussola-chat fica inline: e da frente da Bussola e e leve (8 KB).
const FORA = new Set(['bussola-chat']);

const nomeDe = (caminho: string) => caminho.split('/').pop()!.replace(/\.html$/, '');

export const getStaticPaths = (() =>
  Object.keys(mocks)
    .map(nomeDe)
    .filter((nome) => !FORA.has(nome))
    .map((nome) => ({ params: { nome } }))) satisfies GetStaticPaths;

// O fragmento nao e pagina: a meta robots vem antes de tudo (o navegador a poe no <head> quando o arquivo e aberto sozinho,
// e ela some sem efeito quando o fragmento entra numa pagina por innerHTML). Sem isso o buscador indexaria /telas/*.html como pagina.
export const NAO_INDEXAR = '<meta name="robots" content="noindex,follow">\n';

export const GET: APIRoute = ({ params }) =>
  new Response(NAO_INDEXAR + mocks[`../../mocks/${params.nome}.html`], {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
