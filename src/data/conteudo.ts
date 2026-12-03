import type { CollectionEntry } from 'astro:content';

export const ORDEM_AJUDA = [
  'Começar',
  'App de campo',
  'Obras',
  'Medição',
  'Áreas da empresa',
  'Administração',
] as const;

export function ordenarPosts(posts: CollectionEntry<'blog'>[]): CollectionEntry<'blog'>[] {
  return [...posts].sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export function ordenarAjuda(artigos: CollectionEntry<'ajuda'>[]): CollectionEntry<'ajuda'>[] {
  const pesoCategoria = (cat: string) => {
    const idx = ORDEM_AJUDA.indexOf(cat as (typeof ORDEM_AJUDA)[number]);
    return idx === -1 ? 99 : idx;
  };
  return [...artigos].sort((a, b) => {
    const difCat = pesoCategoria(a.data.categoria) - pesoCategoria(b.data.categoria);
    if (difCat !== 0) return difCat;
    if (a.data.ordem !== b.data.ordem) return a.data.ordem - b.data.ordem;
    return a.data.title.localeCompare(b.data.title, 'pt-BR');
  });
}

export type SegmentoCorpo =
  | { tipo: 'html'; html: string }
  | { tipo: 'tela'; nome: string; legenda: string };

function desescaparHtml(texto: string): string {
  return texto
    .replaceAll('&quot;', '"')
    .replaceAll('&#34;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function envolverTabelas(html: string): string {
  return html.replace(/<table(\s[^>]*)?>([\s\S]*?)<\/table>/g, (_m, attrs: string | undefined, miolo: string) => {
    const atributos = attrs ?? '';
    const tabela = atributos.includes('class=')
      ? `<table${atributos}>${miolo}</table>`
      : `<table class="tabela"${atributos}>${miolo}</table>`;
    return `<div class="tabela-rola">${tabela}</div>`;
  });
}

const PADRAO_TELA = /<div\s+data-tela="([^"]+)"\s+data-legenda="([^"]*)"><\/div>/g;

export function prepararSegmentosCorpo(htmlBruto: string): SegmentoCorpo[] {
  // "R$" não fica sozinho no fim da linha: espaço sem quebra entre o símbolo e o valor
  const htmlComTabelas = envolverTabelas(htmlBruto.replace(/R\$ (?=\d)/g, 'R$\u00a0'));
  const segmentos: SegmentoCorpo[] = [];
  let cursor = 0;

  for (const match of htmlComTabelas.matchAll(PADRAO_TELA)) {
    const inicio = match.index ?? 0;
    const trechoAntes = htmlComTabelas.slice(cursor, inicio).trim();
    if (trechoAntes) {
      segmentos.push({ tipo: 'html', html: trechoAntes });
    }
    segmentos.push({
      tipo: 'tela',
      nome: match[1],
      legenda: desescaparHtml(match[2] ?? ''),
    });
    cursor = inicio + match[0].length;
  }

  const resto = htmlComTabelas.slice(cursor).trim();
  if (resto) {
    segmentos.push({ tipo: 'html', html: resto });
  }

  return segmentos;
}

export function limparMarkdownParaLlms(md: string): string {
  return md
    .replace(/<div\s+data-tela="[^"]*"\s+data-legenda="[^"]*"><\/div>\s*/g, '')
    .replace(/<p class="abre">([\s\S]*?)<\/p>/g, '$1')
    .replace(/<aside class="nota">\s*<p>([\s\S]*?)<\/p>\s*<\/aside>/g, '> Nota: $1')
    .replace(/<a href="([^"]+)">([\s\S]*?)<\/a>/g, (_m, href: string, texto: string) => {
      const url = href.startsWith('/') ? `https://georedes.com.br${href}` : href;
      return `[${texto}](${url})`;
    })
    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
    .replace(/<\/?kbd>/g, '`')
    .replace(/\]\((\/[^)]+)\)/g, '](https://georedes.com.br$1)')
    .replace(/^## /gm, '#### ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
