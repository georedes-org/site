import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { limparMarkdownParaLlms, ordenarAjuda, ordenarPosts } from '../data/conteudo';
import { GRUPOS_GLOSSARIO } from '../data/glossario';
import { MODULOS_MENU, formatarDataBr } from '../data/navegacao';
import { NOVIDADES } from '../data/novidades';
import { AREAS, CONTROLE, DEFINICAO, FAQ, FAZ, NAO_FAZ, PERGUNTAS_PUBLICAS } from '../data/bussola';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? 'https://georedes.com.br/').replace(/\/$/, '');
  const posts = ordenarPosts(await getCollection('blog'));
  const artigosAjuda = ordenarAjuda(await getCollection('ajuda'));

  const secoes: string[] = [];

  secoes.push(
    [
      '# georedes (GEO) | Conteúdo completo',
      '',
      '> O GEO organiza as obras de rede elétrica das prestadoras que constroem e mantêm redes de distribuição de energia, do projeto em PDF ao boletim de medição. O escritório planeja, programa, revisa fotos e acompanha todas as áreas no mesmo sistema; as equipes executam e registram no app de campo, mesmo sem sinal.',
      '',
      `Site oficial: ${base}/`,
      `Índice resumido: ${base}/llms.txt`,
      '',
      '## Visão geral da plataforma e módulos',
      '',
      'Cada empresa cliente recebe uma instalação dedicada do GEO, configurada com seus contratos, kits construtivos, perfis de acesso e checklists. O sistema reúne dez áreas no mesmo login, o app de campo para tablet e celular (Android e iPhone, instalado pelo navegador) e a Bússola, assistente de IA que consulta os dados permitidos pelo perfil da pessoa e só grava depois da confirmação.',
      '',
      ...MODULOS_MENU.map((m) => `- ${m.nome} (${base}/${m.slug}/): ${m.resumo}.`),
    ].join('\n'),
  );

  // Bússola (proposta P6): definição, o que faz e com quem confirma, o que não faz, controle, perguntas por área
  secoes.push(
    [
      '## Bússola',
      '',
      `Páginas: ${base}/bussola/ e ${base}/bussola/perguntas/`,
      DEFINICAO,
      '',
      '### O que ela faz, e quem confirma',
      '',
      ...FAZ.map((f) => `- ${f.pedido}: ${f.faz} Quem confirma: ${f.quem}.`),
      '',
      '### O que ela não faz',
      '',
      ...NAO_FAZ.map((f) => `- ${f.pedido}: ${f.faz}`),
      '',
      '### Controle e segurança',
      '',
      ...CONTROLE.map((c) => `- ${c.titulo}: ${c.texto}`),
      '',
      '### Perguntas frequentes',
      '',
      ...FAQ.flatMap((f) => [`**${f.p}**`, f.r, '']),
      '### Perguntas que ela responde, por área',
      '',
      ...AREAS.flatMap((a) => {
        const itens = PERGUNTAS_PUBLICAS.filter((q) => q.area === a.id);
        return itens.length ? [`#### ${a.rotulo}`, '', ...itens.map((q) => `- ${q.p} ${q.r}`), ''] : [];
      }),
    ].join('\n'),
  );

  // Blog
  const blocosBlog: string[] = [
    '## Blog do GEO',
    '',
    `Índice: ${base}/blog/`,
    'Como funciona a obra de rede elétrica do projeto à medição, e o que o GEO faz em cada etapa. Escrito pelo time de produto, com exemplos de dados fictícios.',
  ];

  for (const post of posts) {
    const corpo = limparMarkdownParaLlms(post.body ?? '');
    blocosBlog.push(
      [
        '',
        `### ${post.data.title}`,
        '',
        `- URL: ${base}/blog/${post.id}/`,
        `- Categoria: ${post.data.categoria}`,
        `- Autor: ${post.data.autor}`,
        `- Data: ${post.data.date} (${formatarDataBr(post.data.date)})`,
        `- Tempo de leitura: ${post.data.leitura} min`,
        `- Resumo: ${post.data.resumo}`,
        '',
        corpo,
      ].join('\n'),
    );
  }
  secoes.push(blocosBlog.join('\n'));

  // Central de ajuda
  const blocosAjuda: string[] = [
    '## Central de ajuda',
    '',
    `Índice: ${base}/ajuda/`,
    'Passo a passo das telas do GEO, no escritório e no app da equipe.',
  ];

  for (const artigo of artigosAjuda) {
    const corpo = limparMarkdownParaLlms(artigo.body ?? '');
    blocosAjuda.push(
      [
        '',
        `### ${artigo.data.title}`,
        '',
        `- URL: ${base}/ajuda/${artigo.id}/`,
        `- Categoria: ${artigo.data.categoria}`,
        `- Onde: ${artigo.data.onde}`,
        `- Atualizado em: ${artigo.data.date} (${formatarDataBr(artigo.data.date)})`,
        `- Resumo: ${artigo.data.resumo}`,
        '',
        corpo,
      ].join('\n'),
    );
  }
  secoes.push(blocosAjuda.join('\n'));

  // Glossário
  const blocosGlossario: string[] = [
    '## Glossário',
    '',
    `URL: ${base}/glossario/`,
    'Os termos do setor elétrico e do sistema que aparecem no GEO, no site e no blog.',
    '',
  ];

  for (const grupo of GRUPOS_GLOSSARIO) {
    for (const item of grupo.termos) {
      const ref = item.href ? ` (Ver no GEO: ${base}${item.href})` : '';
      blocosGlossario.push(`- **${item.termo}**: ${item.definicao}${ref}`);
    }
  }
  secoes.push(blocosGlossario.join('\n'));

  // Novidades
  const blocosNovidades: string[] = [
    '## Novidades do GEO',
    '',
    `URL: ${base}/novidades/`,
    'O que entrou no sistema e no app de campo, do mais recente para o mais antigo.',
    '',
  ];

  for (const nov of NOVIDADES) {
    const ref = nov.link ? ` [${nov.link.texto}](${base}${nov.link.href})` : '';
    blocosNovidades.push(
      `- [${nov.tagTexto}]${nov.dataIso ? ` ${formatarDataBr(nov.dataIso)}` : ''}: **${nov.titulo}**. ${nov.descricao}${ref}`,
    );
  }

  secoes.push(blocosNovidades.join('\n'));

  const conteudo = `${secoes.join('\n\n---\n\n')}\n`;

  return new Response(conteudo, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
