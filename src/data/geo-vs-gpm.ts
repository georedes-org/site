// Comparativo GEO x GPM.
// O que se diz do GPM vem só do site público dele (gpmsolucoes.com), lido na data abaixo.
// Regra: nunca escrever que o GPM "não tem" algo. Quando o site não fala, a célula diz "Não informado no site".

export const DATA_CONSULTA = '2026-12-19';
export const FONTE_GPM = 'https://gpmsolucoes.com/';

export type Situacao = 'sim' | 'parcial' | 'nao-informado';

export interface CelulaGpm {
  situacao: Situacao;
  texto?: string;
}

export interface LinhaComparativo {
  recurso: string;
  geo: string;
  gpm: CelulaGpm;
}

export interface GrupoComparativo {
  titulo: string;
  linhas: LinhaComparativo[];
}

export const COMPARATIVO: GrupoComparativo[] = [
  {
    titulo: 'Contratação e implantação',
    linhas: [
      {
        recurso: 'Custo de implantação',
        geo: 'Sem custo de implantação',
        gpm: { situacao: 'nao-informado', texto: 'O site diz que a proposta vem depois do diagnóstico' },
      },
      {
        recurso: 'Ambiente da empresa',
        geo: 'Instalação e banco de dados próprios de cada empresa',
        gpm: { situacao: 'nao-informado', texto: 'O site cita nuvem AWS, sem dizer se o ambiente é separado por empresa' },
      },
      {
        recurso: 'Ajustes para a sua operação',
        geo: 'O software é moldado à operação, sem custo adicional na maioria dos casos',
        gpm: { situacao: 'parcial', texto: 'Regras configuradas por contrato. Recursos variam conforme o módulo e o escopo contratado' },
      },
      {
        recurso: 'Implantação acompanhada',
        geo: 'Diagnóstico, configuração, treinamento e primeiras obras com o nosso time',
        gpm: { situacao: 'sim', texto: 'Implantação por etapas, treinamento e suporte na estabilização' },
      },
    ],
  },
  {
    titulo: 'Obra de rede elétrica, do projeto à medição',
    linhas: [
      {
        recurso: 'Planejamento sobre o PDF do projeto',
        geo: 'Pontos, vãos e kits marcados na folha do projeto, com orçamento na hora',
        gpm: { situacao: 'nao-informado', texto: 'O site mostra a carteira no mapa, com mão de obra e materiais previstos' },
      },
      {
        recurso: 'Preço do serviço travado ao programar',
        geo: 'Valor congelado na programação e mantido até a medição',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'Programação das equipes',
        geo: 'Agenda por equipe, conflitos sinalizados e projeção da meta',
        gpm: { situacao: 'sim', texto: 'Cronograma em Gantt e programação semanal por equipe' },
      },
      {
        recurso: 'Foto com carimbo',
        geo: 'Obra, ponto, data e GPS em cada foto',
        gpm: { situacao: 'sim', texto: 'Fotos com GPS, data, hora e usuário' },
      },
      {
        recurso: 'Revisão das fotos antes de medir',
        geo: 'Foto aprovada ou reprovada por ponto, com volta para o app',
        gpm: { situacao: 'parcial', texto: 'O app confere as regras do contrato, como o número de fotos, para fechar a OS' },
      },
      {
        recurso: 'Medição',
        geo: 'Parcial ou por ciclo, com estorno e relatório detalhado',
        gpm: { situacao: 'sim', texto: 'Boletim de medição gerado a partir das atividades apontadas' },
      },
      {
        recurso: 'Material por obra',
        geo: 'Entregue, aplicado e devolvido, com saldo por obra',
        gpm: { situacao: 'sim', texto: 'Saldo por galpão, equipe e veículo, com rastreio até a aplicação' },
      },
    ],
  },
  {
    titulo: 'Equipe em campo',
    linhas: [
      {
        recurso: 'App sem sinal',
        geo: 'O dia inteiro offline: turno, APR, pontos e fotos',
        gpm: { situacao: 'sim', texto: 'Jornada, checklists, APR, fotos e apontamentos sem sinal' },
      },
      {
        recurso: 'Instalação do app',
        geo: 'Pelo navegador, sem loja, em Android e iPhone',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'APR antes do serviço',
        geo: 'Sem APR concluída, nada é apontado',
        gpm: { situacao: 'sim', texto: 'APR digital com fotos, áudio e assinaturas' },
      },
    ],
  },
  {
    titulo: 'Gestão da empresa',
    linhas: [
      {
        recurso: 'Frota',
        geo: 'Checklist, ordens de serviço, abastecimento, preventiva e telemetria',
        gpm: { situacao: 'sim', texto: 'GPM Frota. Rastreamento no GPM Track, contratado à parte' },
      },
      {
        recurso: 'Segurança do trabalho',
        geo: 'APR, inspeções, desvios com prazo e painéis',
        gpm: { situacao: 'sim', texto: 'GPM SESMT: APR, EPI, EPC, treinamentos e inspeções' },
      },
      {
        recurso: 'Financeiro',
        geo: 'Pedidos de compra e pagamento, aprovação pelo e-mail',
        gpm: { situacao: 'sim', texto: 'Contas a pagar e a receber, fluxo de caixa e cotações com aprovação' },
      },
      {
        recurso: 'Departamento Pessoal',
        geo: 'Quadro de pessoal, descontos em folha e medidas disciplinares',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'Comunicação interna',
        geo: 'Mural com "Li e entendi" e público por perfil',
        gpm: { situacao: 'nao-informado', texto: 'O site cita avisos à equipe pelo WhatsApp' },
      },
      {
        recurso: 'Automações',
        geo: 'Editor visual de fluxos com gatilhos, IA, e-mail e aprovações',
        gpm: { situacao: 'parcial', texto: 'Fluxos configurados para cada empresa. Editor visual não consta' },
      },
    ],
  },
  {
    titulo: 'Inteligência artificial',
    linhas: [
      {
        recurso: 'Assistente de IA',
        geo: 'Bússola: responde com os dados de todas as áreas que a pessoa pode ver e lê projetos e fotos',
        gpm: { situacao: 'sim', texto: 'Agentes para norma, abastecimento, inventário e painéis' },
      },
    ],
  },
];

// Onde o GPM vai mais longe, pelo que o próprio site dele mostra. Fica na página para o comparativo ser honesto.
export const PONTOS_GPM: Array<{ titulo: string; texto: string }> = [
  {
    titulo: 'Rastreamento e videotelemetria próprios',
    texto: 'O GPM Track cruza a posição dos veículos com o turno e as ordens de serviço, e a VIDERA usa câmeras com IA.',
  },
  {
    titulo: 'Vários segmentos',
    texto: 'Além de obras, atende serviços comerciais, leitura, iluminação pública, gás, saneamento e telecom, e tem CRM.',
  },
  {
    titulo: 'Tempo de mercado',
    texto: 'O site informa mais de 16 anos de mercado, 9 mil equipes e 210 mil obras gerenciadas.',
  },
];
