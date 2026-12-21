import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { ordenarPosts } from '../../data/conteudo';
import { BASE } from '../../data/entidade';

// Feed RSS 2.0 do blog, escrito à mão: não há dependência de feed no projeto.
// pubDate precisa de hora; o frontmatter só tem o dia, então vale meia-noite em Brasília (UTC-3).
const esc = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (dia: string) => new Date(`${dia}T00:00:00-03:00`).toUTCString();

export const GET: APIRoute = async () => {
  const posts = ordenarPosts(await getCollection('blog'));
  const itens = posts
    .map((p) => {
      const url = `${BASE}/blog/${p.id}/`;
      return `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(p.data.date)}</pubDate>
      <category>${esc(p.data.categoria)}</category>
      <description>${esc(p.data.description)}</description>
    </item>`;
    })
    .join('\n');
  const ultima = posts.length > 0 ? `\n    <lastBuildDate>${rfc822(posts[0].data.atualizado ?? posts[0].data.date)}</lastBuildDate>` : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog do GEO</title>
    <link>${BASE}/blog/</link>
    <description>Artigos sobre a obra de rede elétrica, do projeto à medição, do GEO, da georedes.</description>
    <language>pt-BR</language>${ultima}
    <atom:link href="${BASE}/blog/rss.xml" rel="self" type="application/rss+xml" />
${itens}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
