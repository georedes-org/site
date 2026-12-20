export interface TermoGlossario {
  id: string;
  termo: string;
  definicao: string;
  href?: string;
}

export interface GrupoGlossario {
  letra: string;
  termos: TermoGlossario[];
}

export const GRUPOS_GLOSSARIO: GrupoGlossario[] = [
  {
    letra: 'A',
    termos: [
      {
        id: 't-apontamento',
        termo: 'Apontamento',
        definicao: 'O registro do que foi executado em cada ponto.',
      },
      {
        id: 't-apr',
        termo: 'APR',
        definicao:
          'Análise Preliminar de Risco, feita pela equipe antes de executar: atividade, riscos, medidas de controle e assinaturas.',
        href: '/blog/apr-no-tablet/',
      },
      {
        id: 't-as-built',
        termo: 'As Built',
        definicao: 'Registro de como a obra foi efetivamente construída, ponto a ponto.',
        href: '/documentacao/',
      },
    ],
  },
  {
    letra: 'B',
    termos: [
      {
        id: 't-base-operacional',
        termo: 'Base operacional',
        definicao: 'Unidade física de onde as equipes saem: pátio, almoxarifado, escritório regional.',
      },
      {
        id: 't-book-de-fotos',
        termo: 'Book de fotos',
        definicao:
          'As fotos de cada ponto executado (antes, durante, depois), exigidas como evidência.',
        href: '/documentacao/',
      },
      {
        id: 't-bussola',
        termo: 'Bússola',
        definicao:
          'A assistente de IA do GEO. Responde com os dados que o perfil da pessoa pode ver, analisa painéis e prepara alterações num cartão que só grava depois da confirmação. No Planejamento, lê a folha do projeto para a pessoa revisar.',
        href: '/bussola/',
      },
    ],
  },
  {
    letra: 'C',
    termos: [
      {
        id: 't-carteira',
        termo: 'Carteira',
        definicao:
          'O conjunto de obras e os dados contratuais de cada uma: contrato, classe de tensão, prioridade, prazo regulado.',
      },
      {
        id: 't-cat',
        termo: 'CAT',
        definicao: 'Comunicação de Acidente de Trabalho.',
      },
      {
        id: 't-competencia',
        termo: 'Competência',
        definicao: 'Mês de referência da medição.',
      },
      {
        id: 't-concessionaria',
        termo: 'Concessionária',
        definicao:
          'A distribuidora de energia dona da rede. Contrata as prestadoras de serviço que usam o GEO.',
      },
    ],
  },
  {
    letra: 'D',
    termos: [
      {
        id: 't-desligamento-e-manobra',
        termo: 'Desligamento e manobra',
        definicao:
          'Corte programado de energia para executar o serviço. A manobra é a operação na rede, com número e horário.',
      },
      {
        id: 't-desvio',
        termo: 'Desvio',
        definicao:
          'Não conformidade encontrada numa inspeção de segurança, com responsável e prazo.',
        href: '/seguranca-do-trabalho/',
      },
    ],
  },
  {
    letra: 'E',
    termos: [
      {
        id: 't-equipe-e-encarregado',
        termo: 'Equipe e encarregado',
        definicao: 'Grupo de eletricistas com um veículo. O encarregado lidera a equipe e usa o app.',
      },
    ],
  },
  {
    letra: 'F',
    termos: [
      {
        id: 't-fechamento',
        termo: 'Fechamento',
        definicao: 'Consolidado de planejado, executado e medido de uma ou várias obras.',
      },
    ],
  },
  {
    letra: 'K',
    termos: [
      {
        id: 't-kit-construtivo',
        termo: 'Kit construtivo',
        definicao:
          'Conjunto padrão de serviços e materiais (instalar ou retirar) aplicado a pontos e vãos. O valor soma os serviços.',
        href: '/planejamento/',
      },
    ],
  },
  {
    letra: 'L',
    termos: [
      {
        id: 't-levantamento-ou-planejamento',
        termo: 'Levantamento ou planejamento',
        definicao:
          'Marcação de pontos, vãos e kits sobre o projeto. Forma o previsto da obra.',
      },
      {
        id: 't-linha-viva',
        termo: 'Linha viva',
        definicao: 'Trabalho com a rede energizada, feito por equipes e técnicas específicas.',
      },
    ],
  },
  {
    letra: 'M',
    termos: [
      {
        id: 't-medicao',
        termo: 'Medição',
        definicao:
          'Levantamento dos serviços concluídos para cobrança, parcial ou por ciclo (competência).',
        href: '/medicao/',
      },
    ],
  },
  {
    letra: 'O',
    termos: [
      {
        id: 't-obra',
        termo: 'Obra',
        definicao:
          'Unidade de trabalho da carteira, identificada pelo número. Tem responsáveis, prazo, valor e localização.',
      },
      {
        id: 't-os',
        termo: 'OS',
        definicao: 'Ordem de serviço. Na frota, de manutenção do veículo.',
        href: '/frota/',
      },
    ],
  },
  {
    letra: 'P',
    termos: [
      {
        id: 't-ponto',
        termo: 'Ponto',
        definicao: 'Local numerado do projeto, normalmente um poste.',
      },
      {
        id: 't-programacao',
        termo: 'Programação',
        definicao:
          'Alocação dos itens planejados a uma equipe num período, com as condições da intervenção.',
        href: '/programacao/',
      },
      {
        id: 't-projeto',
        termo: 'Projeto',
        definicao: 'O desenho técnico da obra em PDF, com os pontos numerados.',
      },
      {
        id: 't-pwa',
        termo: 'PWA',
        definicao:
          'Aplicativo instalado pelo navegador, sem loja, que funciona sem conexão. É assim que o app de campo do GEO é instalado.',
        href: '/ajuda/instalar-o-app/',
      },
    ],
  },
  {
    letra: 'S',
    termos: [
      {
        id: 't-sla',
        termo: 'SLA',
        definicao: 'Prazo de primeira resposta e de resolução de um chamado.',
        href: '/chamados/',
      },
      {
        id: 't-sst',
        termo: 'SST',
        definicao: 'Saúde e Segurança do Trabalho.',
      },
    ],
  },
  {
    letra: 'T',
    termos: [
      {
        id: 't-turno',
        termo: 'Turno',
        definicao: 'A jornada da equipe no dia: abertura, composição, apontamentos e fechamento.',
        href: '/ajuda/abrir-turno-e-apr/',
      },
    ],
  },
  {
    letra: 'V',
    termos: [
      {
        id: 't-valor-congelado',
        termo: 'Valor congelado',
        definicao:
          'Valor dos serviços fixado ao programar. É o que conta no realizado e na medição.',
        href: '/blog/valor-congelado/',
      },
      {
        id: 't-vao',
        termo: 'Vão',
        definicao: 'Trecho de rede entre dois pontos, com metragem.',
      },
      {
        id: 't-visita-previa',
        termo: 'Visita prévia',
        definicao: 'Checklist feito no local antes da execução.',
      },
    ],
  },
];
