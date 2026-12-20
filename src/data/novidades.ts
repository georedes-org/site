export interface ItemNovidade {
  /** Preencher só com a data real de lançamento (AAAA-MM-DD). Sem data, a entrada aparece sem data. */
  dataIso?: string;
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

export const NOVIDADES: ItemNovidade[] = [
  {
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
    tagTipo: 'novo',
    tagTexto: 'Novo',
    titulo: 'Assistentes de IA externos',
    descricao:
      'A pessoa pode autorizar um assistente de IA externo compatível a consultar o GEO por ela, com as mesmas permissões, e desconectar quando quiser.',
  },
  {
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
    tagTipo: 'beta',
    tagTexto: 'Beta',
    titulo: 'Tema escuro',
    descricao:
      'Alternância no topo da tela. O tema claro continua o principal, e a impressão dos relatórios sai sempre clara.',
  },
  {
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Ranking de qualidade das fotos por equipe',
    descricao:
      'Na revisão de fotos, o ranking mostra a qualidade das fotos de cada equipe nos últimos 30 dias. A foto reprovada volta como pendência no app, com a inconformidade e o motivo.',
  },
  {
    tagTipo: 'novo',
    tagTexto: 'Novo',
    titulo: 'Relatório detalhado de medição com as fotos do book',
    descricao:
      'A partir de uma planilha de orçado e faturado, o GEO monta o pacote orçado × executado × faturado por serviço, com assinaturas, data de corte e, se quiser, as fotos aprovadas. Sai em Excel, PDF e fotos.',
  },
  {
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Projeção da meta antes de programar',
    descricao:
      'Antes de confirmar uma programação, o sistema mostra a capacidade da equipe por dia, os dias úteis, a meta do período, o que já está programado e o percentual da meta com a nova programação.',
  },
  {
    tagTipo: 'mel',
    tagTexto: 'Melhoria',
    titulo: 'Alertas de consumo e preço no abastecimento',
    descricao:
      'O pedido de abastecimento sai do app com a foto do painel. Na aprovação, o gestor da placa vê alertas de consumo e de preço fora do padrão.',
  },
];
