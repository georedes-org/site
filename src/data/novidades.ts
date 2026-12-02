export interface ItemNovidade {
  dataIso: string;
  dataTexto: string;
  tagTipo: 'novo' | 'mel' | 'beta';
  tagTexto: 'Novo' | 'Melhoria' | 'Beta';
  titulo: string;
  descricao: string;
  tela?: {
    nome: string;
    legenda: string;
  };
  link?: {
    href: string;
    texto: string;
  };
}

export interface ItemEmDesenvolvimento {
  titulo: string;
  descricao?: string;
}

export const NOVIDADES: ItemNovidade[] = [
  {
    dataIso: '2026-11-21',
    dataTexto: '21 nov. 2026',
    tagTipo: 'novo',
    tagTexto: 'Novo',
    titulo: 'A Bússola lê o projeto em PDF',
    descricao:
      'No planejamento, a Bússola identifica os pontos numerados da folha do projeto. O projetista revisa a leitura, aceita ou descarta cada ponto e vão e informa as metragens. Nada é gravado sem a confirmação.',
    tela: {
      nome: 'bussola-chat',
      legenda:
        'A Bússola lê a folha 3 do projeto e sugere 18 pontos e 17 vãos para revisar. Dados fictícios.',
    },
    link: {
      href: '/blog/bussola-le-o-projeto/',
      texto: 'Como revisar a leitura',
    },
  },
  {
    dataIso: '2026-11-06',
    dataTexto: '6 nov. 2026',
    tagTipo: 'novo',
    tagTexto: 'Novo',
    titulo: 'Assistentes de IA externos',
    descricao:
      'A pessoa pode autorizar um assistente de IA externo compatível a consultar o GEO por ela, com as mesmas permissões, e desconectar quando quiser.',
  },
  {
    dataIso: '2026-10-23',
    dataTexto: '23 out. 2026',
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Blocos de IA nas automações',
    descricao:
      'Os fluxos ganharam os blocos “Bússola analisa”, resumir, classificar, extrair informações e executar prompt. Dá para montar, por exemplo, um resumo semanal dos desvios em aberto enviado por e-mail aos supervisores.',
    link: {
      href: '/blog/automacao-resumo-de-desvios/',
      texto: 'Passo a passo da automação',
    },
  },
  {
    dataIso: '2026-10-09',
    dataTexto: '9 out. 2026',
    tagTipo: 'beta',
    tagTexto: 'Beta',
    titulo: 'Tema escuro',
    descricao:
      'Alternância no topo da tela. O tema claro continua o principal, e a impressão dos relatórios sai sempre clara.',
  },
  {
    dataIso: '2026-09-25',
    dataTexto: '25 set. 2026',
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Ranking de qualidade das fotos por equipe',
    descricao:
      'Na revisão de fotos, o ranking mostra a qualidade das fotos de cada equipe nos últimos 30 dias. A foto reprovada volta como pendência no app, com a inconformidade e o motivo.',
  },
  {
    dataIso: '2026-09-11',
    dataTexto: '11 set. 2026',
    tagTipo: 'novo',
    tagTexto: 'Novo',
    titulo: 'Relatório detalhado de medição com as fotos do book',
    descricao:
      'A partir de uma planilha de orçado e faturado, o GEO monta o pacote orçado × executado × faturado por serviço, com assinaturas, data de corte e, se quiser, as fotos aprovadas. Sai em Excel, PDF e fotos.',
  },
  {
    dataIso: '2026-08-28',
    dataTexto: '28 ago. 2026',
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Projeção da meta antes de programar',
    descricao:
      'Antes de confirmar uma programação, o sistema mostra a capacidade da equipe por dia, os dias úteis, a meta do período, o que já está programado e o percentual da meta com a nova programação.',
  },
  {
    dataIso: '2026-08-14',
    dataTexto: '14 ago. 2026',
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Alertas de consumo e preço no abastecimento',
    descricao:
      'O pedido de abastecimento sai do app com a foto do painel. Na aprovação, o gestor da placa vê alertas de consumo e de preço fora do padrão.',
  },
];

export const EM_DESENVOLVIMENTO: ItemEmDesenvolvimento[] = [
  {
    titulo: 'Book da obra',
    descricao:
      'Entrega documental completa: situação de cada obra, previsto × realizado e book fotográfico em PDF.',
  },
  {
    titulo: 'Canteiros de postes',
    descricao: 'E solicitação de material a partir da programação.',
  },
  {
    titulo: 'Central de operações e mapa de obras',
  },
  {
    titulo: 'Relatórios gerenciais de obras',
    descricao: 'Carteira, prazos e produtividade.',
  },
];
