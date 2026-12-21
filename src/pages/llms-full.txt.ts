import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { limparMarkdownParaLlms, ordenarAjuda, ordenarPosts } from '../data/conteudo';
import { GRUPOS_GLOSSARIO } from '../data/glossario';
import { GRUPOS_MODULOS, MODULOS_MENU, formatarDataBr } from '../data/navegacao';
import { NOVIDADES } from '../data/novidades';
import { AREAS, CONTROLE, DEFINICAO, FAQ, FAZ, NAO_FAZ, PERGUNTAS_PUBLICAS } from '../data/bussola';
import { DEFINICAO as DEFINICAO_GEO, DESAMBIGUACAO } from '../data/entidade';
import { EMPRESA } from '../data/empresa';
import { MODULOS } from '../data/modulos';
import { MODELOS } from '../data/modelos';
import {
  AREAS_CAMPO_IA,
  AREAS_GESTAO,
  AREAS_OBRAS,
  FAQS_HOME,
  FAQS_IMPLANTACAO,
  FAQS_PLANILHA,
  FAQS_SEGURANCA,
  FAQS_SOFTWARE,
  PAPEIS_PAGINA,
  type AreaCard,
} from '../data/paginas';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? 'https://georedes.com.br/').replace(/\/$/, '');
  const posts = ordenarPosts(await getCollection('blog'));
  const artigosAjuda = ordenarAjuda(await getCollection('ajuda'));

  const secoes: string[] = [];

  const faq = (p: string, r: string, link?: { texto: string; href: string }) =>
    [`**${p}**`, link ? `${r} [${link.texto}](${base}${link.href})` : r, ''];
  const dadosEmpresa = [
    ['Razão social', EMPRESA.razaoSocial],
    ['CNPJ', EMPRESA.cnpj],
    ['Sede', EMPRESA.sede],
    ['Começou em', EMPRESA.inicio],
    ['E-mail', EMPRESA.email],
    ['Telefone', EMPRESA.telefone],
  ].filter(([, v]) => v !== '');

  secoes.push(
    [
      '# georedes (GEO) | Conteúdo completo',
      '',
      `> ${DEFINICAO_GEO} O escritório planeja, programa, revisa fotos e mede no mesmo sistema; as equipes executam e registram no app de campo, mesmo sem sinal.`,
      '',
      `Site oficial: ${base}/`,
      `Índice resumido: ${base}/llms.txt`,
      '',
      '## Nome e identidade',
      '',
      '- georedes é a empresa (georedes.com.br). GEO é o produto: o sistema de gestão de obras de rede elétrica.',
      `- Não confundir: ${DESAMBIGUACAO} Também não é o GEOBRA, outro sistema de gestão que tem GEO no nome.`,
      '- Para quem: empreiteiras e prestadoras que constroem e mantêm rede de distribuição de energia para as concessionárias. Idioma: português do Brasil.',
      '- Como é oferecido: como serviço, com uma instalação dedicada por empresa (banco de dados, usuários e endereço próprios).',
      ...dadosEmpresa.map(([r, v]) => `- ${r}: ${v}`),
      `- Contato e demonstração: ${base}/contato/. Sobre a empresa: ${base}/sobre/.`,
      '',
      '## Visão geral da plataforma e módulos',
      '',
      'Cada empresa cliente recebe uma instalação dedicada do GEO, configurada com seus contratos, kits construtivos, perfis de acesso e checklists. O sistema reúne dez áreas no mesmo login, o app de campo para tablet e celular (Android e iPhone, instalado pelo navegador) e a Bússola, assistente de IA que consulta os dados permitidos pelo perfil da pessoa e só grava depois da confirmação.',
      '',
      ...GRUPOS_MODULOS.flatMap((grupo) => [
        `### ${grupo}`,
        '',
        ...MODULOS_MENU.filter((m) => m.grupo === grupo).map((m) => `- ${m.nome} (${base}/${m.slug}/): ${m.resumo}.`),
        '',
      ]),
    ].join('\n'),
  );

  // Páginas comerciais (achados 073, 108, 170): as mesmas fontes de dados das páginas
  const cartoes = (itens: AreaCard[]) => itens.map((a) => `- ${a.nome} (${base}/${a.slug}/): ${a.descricao}`);
  secoes.push(
    [
      '## Plataforma',
      '',
      `Página: ${base}/plataforma/`,
      'O GEO, da georedes, reúne a obra, as equipes, o material, a frota, a segurança, o dinheiro e as pessoas. Quase tudo no sistema existe para que a obra seja planejada, executada, documentada e medida com o menor retrabalho possível, do PDF do projeto ao boletim de medição.',
      '',
      'O caminho da obra tem onze etapas em quatro fases (preparar, planejar, executar e fechar). Cada etapa conversa com a próxima, e a ficha da obra mostra o próximo passo e os pontos de atenção. Quase nada bloqueia a operação; a exceção é de segurança: sem APR concluída no dia, a equipe não aponta serviço.',
      `As etapas, uma a uma: ${base}/blog/etapas-da-obra-de-rede-de-distribuicao/`,
      '',
      '### Obras',
      '',
      ...cartoes(AREAS_OBRAS),
      '',
      '### Gestão da empresa',
      '',
      ...cartoes(AREAS_GESTAO),
      '',
      '### Campo e inteligência',
      '',
      ...cartoes(AREAS_CAMPO_IA),
    ].join('\n'),
  );

  secoes.push(
    [
      '## Para quem é',
      '',
      `Página: ${base}/para-quem-e/`,
      'Empreiteiras e prestadoras que constroem e mantêm rede de distribuição para as concessionárias, com dezenas ou centenas de eletricistas em equipes de campo, cada uma com um veículo, muitas vezes onde não pega celular.',
      '',
      ...PAPEIS_PAGINA.map((p) => `- ${p.titulo} (${p.onde}): ${p.texto} ${base}/${p.slug}/`),
    ].join('\n'),
  );

  secoes.push(
    [
      '## Implantação',
      '',
      `Página: ${base}/implantacao/`,
      'Cada empresa recebe a sua própria instalação do GEO, configurada com os seus kits construtivos, contratos, perfis e equipes. As primeiras obras rodam com o time da georedes junto. A implantação tem quatro etapas:',
      '',
      '1. Diagnóstico: como a operação funciona hoje (contratos, bases, equipes, planilhas de obras e o caminho do projeto à medição); o prazo é combinado aqui.',
      '2. Configuração: kits construtivos, status, agentes, tipos de anexo e checklists, contratos com o valor de cada serviço, perfis de acesso por módulo e ação, e obras e carteira importadas por planilha.',
      '3. Treinamento: o escritório (planejamento, programação, boletim e medição), os encarregados (o dia no tablet, da abertura do turno ao relatório) e as áreas de apoio, com obras da própria empresa.',
      '4. Operação acompanhada: as primeiras obras com o time da georedes, do planejamento à primeira medição, com ajustes nos cadastros e acompanhamento do sincronismo do app.',
      '',
      ...FAQS_IMPLANTACAO.flatMap((q) => faq(q.p, q.r)),
    ].join('\n'),
  );

  secoes.push(
    [
      '## Segurança e dados',
      '',
      `Página: ${base}/seguranca-e-dados/`,
      'Cada prestadora tem a sua própria instalação do GEO, com os dados separados. Dentro dela, cada pessoa vê só o que o perfil permite, inclusive quando pergunta à Bússola.',
      '',
      '- Instalação dedicada: o GEO é oferecido como serviço, mas não é um ambiente compartilhado entre empresas. Cada cliente tem o seu banco de dados, os seus usuários e o seu endereço.',
      '- Perfis: permissões por módulo e ação (ler, escrever, executar e aprovar). O menu, a busca de telas e a Bússola respeitam o mesmo perfil.',
      '- Bússola: vê só o que a pessoa pode ver, só grava depois da confirmação num cartão e mostra as etapas que percorreu.',
      '- Sem sinal: o app guarda no aparelho o que a equipe lança e envia uma vez só, na ordem, com a hora em que foi feito. Se o servidor recusa um registro, o app mostra o motivo e o caso vai para o backoffice, na tela de Sincronismo, com reenvio.',
      '- Histórico: as mudanças importantes ficam registradas com quem fez, quando e por quê.',
      '- Integrações: os dados entram e saem por planilha, as automações chamam outros sistemas por HTTP e a pessoa pode autorizar assistentes de IA externos a consultar o GEO com as mesmas permissões dela.',
      '',
      ...FAQS_SEGURANCA.flatMap((q) => faq(q.pergunta, q.resposta)),
    ].join('\n'),
  );

  secoes.push(
    [
      '## Software de gestão de obras de rede elétrica',
      '',
      `Página: ${base}/software-gestao-de-obras-eletricas/`,
      'O GEO, da georedes, é o software de gestão de obras de rede elétrica para empreiteiras e prestadoras que constroem e mantêm rede de distribuição.',
      '',
      ...FAQS_SOFTWARE.flatMap((q) => faq(q.p, q.r, q.link)),
    ].join('\n'),
  );

  secoes.push(
    [
      '## GEO x planilha e WhatsApp',
      '',
      `Página: ${base}/geo-vs-planilha/`,
      'Comparação tarefa a tarefa entre a obra tocada em planilha e WhatsApp e a obra no GEO.',
      '',
      ...FAQS_PLANILHA.flatMap((q) => faq(q.p, q.r, q.link)),
    ].join('\n'),
  );

  secoes.push(
    [
      '## GEO x GPM',
      '',
      `Página: ${base}/geo-vs-gpm/`,
      'Comparativo entre o GEO e o GPM, a partir do site público do GPM. O texto completo está na página.',
    ].join('\n'),
  );

  secoes.push(
    [
      '## Modelos gratuitos',
      '',
      `Página: ${base}/modelos/`,
      'Modelos para obra de rede elétrica em folha A4 e CSV, mais a calculadora de homem-hora.',
      '',
      ...MODELOS.map((m) => `- ${m.nome} (${base}/modelos/${m.slug}/): ${m.chamada} Campos: ${m.campos}. Formato: ${m.formato}.`),
    ].join('\n'),
  );

  secoes.push(
    [
      '## Agendar demonstração',
      '',
      `Página: ${base}/contato/`,
      'Na demonstração, seguimos uma obra do PDF do projeto ao boletim de medição, no escritório e no app da equipe. A equipe da georedes responde pelo e-mail informado para combinar o dia, mostra o GEO com uma obra parecida e, se fizer sentido, combina o diagnóstico, que é o primeiro passo da implantação.',
    ].join('\n'),
  );

  secoes.push(
    [
      '## Perguntas frequentes da página inicial',
      '',
      `Página: ${base}/`,
      '',
      ...FAQS_HOME.flatMap((q) => faq(q.pergunta, q.respostaTexto, q.link)),
    ].join('\n'),
  );

  // Cada módulo, página a página: apresentação, blocos, regra e perguntas
  secoes.push(
    [
      '## Módulos, página a página',
      '',
      ...MODULOS.flatMap((m) => [
        `### ${m.nome}`,
        '',
        `- URL: ${base}/${m.slug}/`,
        `- Grupo: ${m.grupo}`,
        `- Apresentação: ${m.titulo}. ${m.lede}`,
        '',
        ...m.blocos.flatMap((b) => [`**${b.titulo}.** ${b.texto}`, '']),
        ...(m.regra ? [`**${m.regra.titulo}.** ${m.regra.texto}`, ''] : []),
        ...(m.perguntas.length ? m.perguntas.flatMap((q) => faq(q.p, q.r)) : []),
      ]),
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
