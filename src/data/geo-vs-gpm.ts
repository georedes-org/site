// Comparativo GEO x GPM.
// O que se diz do GPM vem só do site público dele (gpmsolucoes.com), lido na data abaixo.
// Regra: nunca escrever que o GPM "não tem" algo. Quando o site não fala, a célula diz "Não informado no site".
// Toda célula do GPM aponta para a página do site dele que a sustenta (campo `fonte`). Em "Não informado",
// `fonte` lista as páginas lidas em busca do recurso. Mudou o texto de uma célula? Reconfira a página e a data.
// A tabela de frases e trechos que o jurídico revisa fica em i-propostas/v2/gpm-revisao-juridica.md (repositório de propostas).

import { MODULOS } from './modulos';

export const DATA_CONSULTA = '2026-12-20';
export const FONTE_GPM = 'https://gpmsolucoes.com/';

// Razão social informada na política de privacidade do próprio site do GPM. A home e os rodapés só dizem "GPM Soluções".
export const RAZAO_SOCIAL_GPM = 'GPM Soluções e Sistemas Ltda.';

export interface PaginaGpm {
  url: string;
  rotulo: string;
}

export const PAGINAS_GPM = {
  home: { url: 'https://gpmsolucoes.com/', rotulo: 'Página inicial' },
  solucoes: { url: 'https://gpmsolucoes.com/solucoes', rotulo: 'Produtos' },
  fieldService: { url: 'https://gpmsolucoes.com/field-service', rotulo: 'GPM Field Service' },
  obras: { url: 'https://gpmsolucoes.com/obras', rotulo: 'GPM Obras' },
  track: { url: 'https://gpmsolucoes.com/gpm-track', rotulo: 'GPM Track' },
  videra: { url: 'https://gpmsolucoes.com/videra', rotulo: 'VIDERA' },
  sesmt: { url: 'https://gpmsolucoes.com/sesmt', rotulo: 'GPM SESMT' },
  frota: { url: 'https://gpmsolucoes.com/frota', rotulo: 'GPM Frota' },
  gip: { url: 'https://gpmsolucoes.com/gip', rotulo: 'GPM GIP' },
  privacidade: { url: 'https://gpmsolucoes.com/politica-de-privacidade/', rotulo: 'Política de privacidade' },
} as const satisfies Record<string, PaginaGpm>;

export type ChavePaginaGpm = keyof typeof PAGINAS_GPM;

export type Situacao = 'sim' | 'parcial' | 'nao-informado';

export interface CelulaGpm {
  situacao: Situacao;
  texto?: string;
  fonte: ChavePaginaGpm[];
}

export interface LinhaComparativo {
  recurso: string;
  href?: string;
  geo: string;
  gpm: CelulaGpm;
}

export interface GrupoComparativo {
  titulo: string;
  linhas: LinhaComparativo[];
}

// Rótulos que o leitor vê. "Consta" diz que o site descreve o recurso e não afirma nada além disso.
export const ROTULO_GPM: Record<Situacao, string> = {
  sim: 'Consta no site',
  parcial: 'Consta, com diferenças',
  'nao-informado': 'Não informado no site',
};

// Recurso por recurso: o que muda no dia a dia da obra de rede elétrica.
export const COMPARATIVO: GrupoComparativo[] = [
  {
    titulo: 'Poste a poste, do projeto à medição',
    linhas: [
      {
        recurso: 'Planejamento sobre o PDF do projeto',
        geo: 'Cada poste vira um ponto numerado na folha do projeto, com kits, vãos e orçamento na hora',
        gpm: {
          situacao: 'parcial',
          texto:
            'O site mostra a carteira de obras importada, cada obra no mapa, com mão de obra e materiais previstos. A marcação de pontos sobre o PDF do projeto não é descrita',
          fonte: ['obras'],
        },
      },
      {
        recurso: 'IA que lê o projeto',
        geo: 'A Bússola lê os postes numerados do PDF e marca para o projetista revisar',
        gpm: {
          situacao: 'nao-informado',
          texto: 'O site descreve IA para norma, abastecimento, inventário, painéis e programação. Leitura de projeto em PDF não aparece',
          fonte: ['obras', 'solucoes', 'home'],
        },
      },
      {
        recurso: 'Programação por poste',
        geo: 'O programador escolhe os postes e vãos da obra, um a um, e define equipe e período',
        gpm: {
          situacao: 'parcial',
          texto:
            'A grade do GPM Obras programa equipes por dia, com as atividades do croqui. Na tela de exemplo (dados fictícios), aparecem quantidades como "3 poste · 2 estrutura". A escolha de cada poste e vão na folha do projeto não é descrita',
          fonte: ['obras'],
        },
      },
      {
        recurso: 'Preço travado por poste',
        geo: 'O valor de cada poste fica congelado ao programar e vale até a medição',
        gpm: {
          situacao: 'nao-informado',
          texto: 'O site descreve boletim de medição a partir do que foi apontado e regras do contrato. Congelar o valor na programação não aparece',
          fonte: ['obras', 'fieldService'],
        },
      },
      {
        recurso: 'Evidência por poste',
        geo: 'Book de fotos de cada poste, antes, durante e depois, com carimbo de obra, ponto, data e GPS',
        gpm: {
          situacao: 'parcial',
          texto: 'Fotos com GPS, data, hora e usuário em cada apontamento, como "apontou 1 poste implantado · 3 fotos com GPS" na tela de exemplo',
          fonte: ['obras'],
        },
      },
      {
        recurso: 'Revisão foto a foto',
        geo: 'A medição aprova ou reprova cada foto antes de medir',
        gpm: {
          situacao: 'parcial',
          texto:
            'O app confere as regras do contrato, como o número de fotos, para fechar a OS, e o GPM Obras tem vistoria de qualidade com pendências até a correção. Aprovação foto a foto pela medição não é descrita',
          fonte: ['fieldService', 'obras'],
        },
      },
      {
        recurso: 'Foto reprovada volta para a equipe',
        geo: 'Vira pendência "refazer foto" no app, com o motivo',
        gpm: {
          situacao: 'nao-informado',
          texto: 'O site descreve pendências de vistoria de qualidade até a correção',
          fonte: ['obras', 'fieldService'],
        },
      },
      {
        recurso: 'As Built por poste',
        geo: 'Ficha por ponto executado, com o equipamento e a série lida por QR',
        gpm: {
          situacao: 'parcial',
          texto: 'Dossiê da obra em PDF com o as-built: APRs assinadas, fotos georreferenciadas, horas apontadas e materiais aplicados',
          fonte: ['obras'],
        },
      },
      {
        recurso: 'Medição',
        geo: 'Pelo valor congelado, parcial ou por ciclo, com estorno',
        gpm: {
          situacao: 'sim',
          texto: 'Boletim de medição a partir do que foi executado e apontado, com evolução físico-financeira',
          fonte: ['obras', 'fieldService'],
        },
      },
    ],
  },
  {
    titulo: 'App da equipe, guiado e sem sinal',
    linhas: [
      {
        recurso: 'Próximo passo num botão',
        geo: 'A tela Hoje mostra um único botão com o próximo passo e as obras do dia na ordem programada',
        gpm: {
          situacao: 'nao-informado',
          texto: 'O site cita o roteiro do dia, com dados de trânsito e prioridade por tipo de serviço',
          fonte: ['fieldService', 'obras'],
        },
      },
      {
        recurso: 'Projeto com os postes no app',
        geo: 'A mesma folha do planejamento, com cada poste colorido: a fazer, parcial ou feito',
        gpm: { situacao: 'nao-informado', fonte: ['obras', 'fieldService'] },
      },
      {
        recurso: 'APR pronta para conferir',
        geo: 'Riscos e medidas do dia já marcados. Sem APR concluída, nada é apontado',
        gpm: {
          situacao: 'sim',
          texto: 'APR digital com fotos, áudio e assinaturas. A jornada pode ser bloqueada pela regra do checklist',
          fonte: ['fieldService', 'obras'],
        },
      },
      {
        recurso: 'O dia inteiro sem sinal',
        geo: 'Turno, APR, postes e fotos offline, enviados na ordem quando o sinal volta',
        gpm: {
          situacao: 'sim',
          texto: 'Jornada, checklists, APR, fotos e apontamentos sem sinal, sincronizados com o horário original quando a conexão volta',
          fonte: ['fieldService', 'obras'],
        },
      },
      {
        recurso: 'Instalação do app',
        geo: 'Pelo navegador, sem loja, em Android e iPhone',
        gpm: { situacao: 'nao-informado', fonte: ['fieldService', 'obras', 'home'] },
      },
    ],
  },
  {
    titulo: 'Bússola e escritório',
    linhas: [
      {
        recurso: 'Assistente de IA',
        geo: 'A Bússola responde com os dados de todas as áreas que a pessoa pode ver e propõe o próximo passo',
        gpm: {
          situacao: 'parcial',
          texto:
            'Agentes separados por tarefa: dúvidas de norma na OS, abastecimento e contagem de inventário a partir de fotos, painéis a pedido do gestor e recomendações da central. Também há consulta aos dados do GPM Track no ChatGPT ou no Claude, só leitura. A decisão fica com a pessoa',
          fonte: ['solucoes', 'home'],
        },
      },
      {
        recurso: 'IA na programação',
        geo: 'A Bússola remarca uma ou mais equipes e mostra, campo a campo, o que era e o que passa a ser. Só grava depois que a pessoa confirma',
        gpm: {
          situacao: 'sim',
          texto: 'Botão "Sugerir com IA" na grade: completa os dias livres respeitando o tipo de equipe, o saldo e a vistoria. As sugestões só valem depois de aceitas',
          fonte: ['obras'],
        },
      },
      {
        recurso: 'Automações',
        geo: 'Editor visual de fluxos com gatilhos, Bússola, e-mail e aprovações',
        gpm: {
          situacao: 'parcial',
          texto:
            'Regras de medição, de fechamento de OS e de prioridade configuradas para cada contrato, e fluxo de manutenção da frota configurado para cada empresa. Editor visual de fluxos não aparece nas páginas lidas',
          fonte: ['fieldService', 'frota'],
        },
      },
      {
        recurso: 'Comunicação interna',
        geo: 'Mural com "Li e entendi" e público por perfil',
        gpm: {
          situacao: 'parcial',
          texto: 'Aviso pelo WhatsApp à equipe que ainda não iniciou a jornada, com registro do envio, e avisos de desempenho. Mural com confirmação de leitura não aparece',
          fonte: ['fieldService'],
        },
      },
      {
        recurso: 'Departamento Pessoal',
        geo: 'Quadro de pessoal, descontos em folha e medidas disciplinares',
        gpm: {
          situacao: 'nao-informado',
          texto: 'O GPM SESMT cita ficha por colaborador com EPI, treinamentos, certificações e ASO',
          fonte: ['sesmt', 'solucoes', 'home'],
        },
      },
      {
        recurso: 'Integração com telemetria',
        geo: 'Integra com os sistemas de telemetria da empresa, sem custo adicional',
        gpm: {
          situacao: 'parcial',
          texto:
            'Telemetria própria no GPM Track. Para quem já tem rastreador de outro fornecedor, o site descreve a troca por lote. No GPM Frota, diz que a importação de cartões de combustível e as integrações com outros sistemas são escopo adicional, conforme o projeto',
          fonte: ['track', 'frota'],
        },
      },
      {
        recurso: 'Frota, segurança, material e financeiro',
        geo: 'No mesmo login, ligados à ficha da obra',
        gpm: {
          situacao: 'sim',
          texto: 'Em módulos próprios (Frota, SESMT, Gestão de materiais e Financeiro). O site diz que cada solução pode ser contratada de acordo com o momento da operação',
          fonte: ['solucoes'],
        },
      },
    ],
  },
  {
    titulo: 'Contratação',
    linhas: [
      {
        recurso: 'Custo de implantação',
        geo: 'Sem custo de implantação',
        gpm: {
          situacao: 'nao-informado',
          texto: 'Sobre valores, o site diz que dependem do número de equipes e usuários, dos módulos e do escopo, e que a proposta vem depois do diagnóstico',
          fonte: ['fieldService', 'obras'],
        },
      },
      {
        recurso: 'Ambiente da empresa',
        geo: 'Instalação e banco de dados próprios de cada empresa',
        gpm: {
          situacao: 'parcial',
          texto:
            'O site cita nuvem AWS, backup automático, criptografia, perfis de acesso e trilha de auditoria. Sobre os agentes de IA, diz que trabalham com dados liberados "no ambiente de cada cliente"',
          fonte: ['obras', 'solucoes'],
        },
      },
      {
        recurso: 'Software moldado à operação',
        geo: 'Ajustes sem custo adicional na maioria dos casos',
        gpm: {
          situacao: 'parcial',
          texto:
            'Regras de medição, de fechamento de OS e de prioridade configuradas para cada contrato e cada concessionária. O site diz que as condições variam conforme o módulo, o projeto e o escopo contratado',
          fonte: ['fieldService', 'home'],
        },
      },
      {
        recurso: 'Implantação acompanhada',
        geo: 'Diagnóstico, configuração, treinamento e primeiras obras com o nosso time',
        gpm: {
          situacao: 'sim',
          texto: 'Diagnóstico da operação, começo por uma base ou um contrato, com regras configuradas, dados carregados e equipes treinadas, e expansão por etapas',
          fonte: ['fieldService'],
        },
      },
    ],
  },
];

// Módulo a módulo: os módulos do GEO (modulos.json) contra o que o site do GPM mostra.
// A chave é o slug do módulo do GEO. Se entrar um módulo novo no GEO sem linha aqui, o build falha.
const GPM_POR_MODULO: Record<string, CelulaGpm> = {
  planejamento: {
    situacao: 'parcial',
    texto: 'GPM Obras: carteira importada e conferida, cada obra no mapa, com mão de obra e materiais previstos, e vistoria pré-obra. Marcação sobre o PDF do projeto não é descrita',
    fonte: ['obras'],
  },
  programacao: {
    situacao: 'sim',
    texto:
      'GPM Obras: grade de equipes por dia com as atividades do croqui, avisos que bloqueiam a publicação, semana publicada com versão, importação de planilha e "Sugerir com IA"',
    fonte: ['obras'],
  },
  acompanhamento: {
    situacao: 'sim',
    texto: 'GPM Obras: avanço físico e horas por obra e por equipe enquanto a equipe aponta, com tempos e movimentos. Torre de Monitoramento Online para equipes, veículos e alertas',
    fonte: ['obras', 'home'],
  },
  documentacao: {
    situacao: 'sim',
    texto: 'GPM Obras: fotos com GPS, data, hora e usuário e dossiê da obra em PDF com o as-built. Revisão de cada foto pela medição não é descrita',
    fonte: ['obras'],
  },
  medicao: {
    situacao: 'sim',
    texto: 'GPM Obras: boletim de medição e evolução físico-financeira. GPM Field Service: boletim gerado das atividades apontadas, pelas regras do contrato',
    fonte: ['obras', 'fieldService'],
  },
  'app-de-campo': {
    situacao: 'sim',
    texto: 'Aplicativo da equipe com jornada, checklists, APR, RDO, apontamento e fotos, sem sinal, e roteiro do dia com dados de trânsito',
    fonte: ['obras', 'fieldService'],
  },
  almoxarifado: {
    situacao: 'sim',
    texto:
      'Gestão de materiais: saldo por local, equipe e veículo, rastreio de equipamentos por número de série e aplicação bloqueada sem saldo, com requisição ao almoxarifado pelo app',
    fonte: ['solucoes', 'obras'],
  },
  frota: {
    situacao: 'sim',
    texto: 'GPM Frota: checklist de saída com bloqueio, manutenção, documentos, CNH, multas, abastecimentos, pneus e custo por veículo. Telemetria no GPM Track',
    fonte: ['frota', 'track'],
  },
  'seguranca-do-trabalho': {
    situacao: 'sim',
    texto: 'GPM SESMT: APR e permissão de trabalho no app, checklists de inspeção, EPI e EPC, treinamentos e ASO, ensaios, acidentes e bloqueio de turno por regra',
    fonte: ['sesmt'],
  },
  financeiro: {
    situacao: 'sim',
    texto: 'Financeiro: contas a pagar e a receber, fluxo de caixa, contratos e comitê de compras com aprovação por área. O site diz que não substitui o ERP da empresa',
    fonte: ['solucoes'],
  },
  'departamento-pessoal': {
    situacao: 'nao-informado',
    texto: 'O GPM SESMT cita ficha por colaborador com EPI, treinamentos e ASO. Quadro de pessoal e folha de pagamento não aparecem como recurso',
    fonte: ['sesmt', 'solucoes', 'home'],
  },
  chamados: {
    situacao: 'nao-informado',
    texto: 'O site cita chamados do cidadão no GPM GIP, de iluminação pública, que é outro uso',
    fonte: ['gip', 'solucoes'],
  },
  comunicacao: {
    situacao: 'parcial',
    texto: 'Avisos pelo WhatsApp com registro do envio e avisos por e-mail de vencimentos. Mural com confirmação de leitura não aparece',
    fonte: ['fieldService', 'sesmt'],
  },
  automacoes: {
    situacao: 'parcial',
    texto: 'Regras por contrato para medição, fechamento de OS e prioridade, e fluxo de manutenção configurado para cada empresa. Editor visual de fluxos não aparece',
    fonte: ['fieldService', 'frota'],
  },
  bussola: {
    situacao: 'parcial',
    texto: 'Agentes de IA por tarefa (GuIA, Abastecimento, Inventário, Insights, Performance IA), "Sugerir com IA" na programação e consulta no ChatGPT ou no Claude, só leitura',
    fonte: ['solucoes', 'home', 'obras'],
  },
  administracao: {
    situacao: 'parcial',
    texto: 'GPM Obras: perfis de acesso, trilha de auditoria e histórico de execuções, reprogramações e alterações',
    fonte: ['obras'],
  },
  painel: {
    situacao: 'sim',
    texto: 'Painéis de avanço, produtividade e consumo por obra, exportação para planilhas e Data Warehouse, e painéis montados pelo agente Insights AI',
    fonte: ['obras', 'home'],
  },
};

const ORDEM_GRUPOS_MODULOS = ['Obras', 'Campo', 'Gestão', 'Inteligência'];

function montarComparativoPorModulo(): GrupoComparativo[] {
  const semLinha = MODULOS.filter((m) => !GPM_POR_MODULO[m.slug]).map((m) => m.slug);
  if (semLinha.length > 0) {
    throw new Error(`geo-vs-gpm: módulo do GEO sem linha no comparativo por módulo: ${semLinha.join(', ')}`);
  }
  const semGrupo = MODULOS.filter((m) => !ORDEM_GRUPOS_MODULOS.includes(m.grupo)).map((m) => m.slug);
  if (semGrupo.length > 0) {
    throw new Error(`geo-vs-gpm: módulo do GEO em grupo desconhecido: ${semGrupo.join(', ')}`);
  }
  return ORDEM_GRUPOS_MODULOS.map((titulo) => ({
    titulo,
    linhas: MODULOS.filter((m) => m.grupo === titulo).map((m) => ({
      recurso: m.nome,
      href: `/${m.slug}/`,
      geo: m.resumo.replace(/\.$/, ''),
      gpm: GPM_POR_MODULO[m.slug],
    })),
  }));
}

export const COMPARATIVO_POR_MODULO: GrupoComparativo[] = montarComparativoPorModulo();

// O que o site do GPM mostra além do escopo do GEO.
export interface ItemAlemDoGeo {
  titulo: string;
  texto: string;
  fonte: ChavePaginaGpm[];
}

export const ALEM_DO_GEO: ItemAlemDoGeo[] = [
  {
    titulo: 'Outros segmentos',
    texto:
      'Além de obras e manutenção de redes, o site cita serviços comerciais, leitura, iluminação pública, serviços ambientais, gás, eólico, saneamento e água e telecom.',
    fonte: ['home'],
  },
  {
    titulo: 'Telemetria e videotelemetria próprias',
    texto:
      'O GPM Track reúne localização, trajetos, motor ocioso, perfil de condução e cercas eletrônicas. A VIDERA analisa o vídeo de câmeras de serviço e de cabine com IA.',
    fonte: ['track', 'videra'],
  },
  {
    titulo: 'Iluminação pública e CRM',
    texto:
      'O GPM GIP trata chamados do cidadão, ordens de serviço e pontos de luz no mapa. O CRM organiza a venda direta ao cliente final, indicado para serviços ambientais.',
    fonte: ['gip', 'solucoes'],
  },
  {
    titulo: 'Agentes de IA por tarefa',
    texto:
      'GuIA para dúvidas de norma, Abastecimento com IA, Inventário IA, Insights AI para painéis e Performance IA na central de operação, com a decisão final nas mãos de uma pessoa.',
    fonte: ['solucoes', 'home'],
  },
  {
    titulo: 'Tempo de mercado e carteira declarados',
    texto: 'O site informa mais de 16 anos de mercado e mais de 100 bases de clientes.',
    fonte: ['home'],
  },
];

// Como é a troca. Só o que /implantacao/ e a ajuda "Importar obras por planilha" já dizem, mais o que o site do GPM diz sobre dados.
export interface BlocoTroca {
  titulo: string;
  texto: string;
  itens: string[];
  link?: { texto: string; href: string };
  fonte?: ChavePaginaGpm[];
}

export const TROCA: BlocoTroca[] = [
  {
    titulo: 'As obras entram por planilha',
    texto:
      'Cadastro de obras, carteira do contrato, serviços e orçamento previstos e usuários entram por importação. O GEO confere a planilha linha a linha e mostra os erros antes de gravar.',
    itens: [
      'Confira o número de cada obra: é ele que identifica a obra no GEO',
      'Obras que já existem são atualizadas pelo número',
      'Os erros aparecem linha a linha, com o motivo, antes de qualquer gravação',
    ],
    link: { texto: 'Passo a passo da importação', href: '/ajuda/importar-obras-por-planilha/' },
  },
  {
    titulo: 'A implantação tem quatro etapas',
    texto:
      'Diagnóstico, configuração, treinamento e operação acompanhada. As primeiras obras rodam com o time do GEO junto, do planejamento à primeira medição.',
    itens: [
      'Dá para começar por uma base ou um contrato e ampliar depois',
      'O prazo é combinado no diagnóstico, conforme o tamanho da operação',
      'Escritório e encarregados treinam com obras da própria empresa',
    ],
    link: { texto: 'Como é a implantação', href: '/implantacao/' },
  },
  {
    titulo: 'O que acontece com o histórico',
    texto:
      'O GEO não promete migrar o histórico de outro sistema. O que entra é o que cabe nas planilhas da importação. O que já foi medido e fotografado no sistema atual precisa sair de lá antes do fim do contrato.',
    itens: [
      'Segundo o site do GPM, o GPM Obras exporta para planilhas e gera o dossiê da obra em PDF',
      'Segundo o site do GPM, a forma de exportar os dados ao fim do contrato fica definida no contrato',
      'A política de privacidade do GPM diz que os dados pessoais são eliminados em no máximo 30 dias a contar do encerramento do contrato. Confirme com o GPM o que isso inclui no seu caso',
    ],
    fonte: ['obras', 'fieldService', 'privacidade'],
  },
  {
    titulo: 'Antes de encerrar o contrato atual',
    texto: 'Uma lista curta, que vale para a troca de qualquer sistema de gestão de obras.',
    itens: [
      'Peça as exportações e os dossiês das obras fechadas e confira se abrem',
      'Leia no contrato o prazo e o formato da devolução dos dados',
      'Mantenha o sistema atual nas obras que ainda não migraram, até a primeira medição no GEO',
    ],
    link: { texto: 'Trocar de sistema no meio do contrato', href: '/blog/trocar-de-sistema-no-meio-do-contrato/' },
  },
];

// Perguntas de quem está avaliando. As respostas citam o site do GPM só no que ele diz.
export interface PerguntaFrequente {
  p: string;
  r: string;
}

export function montarFaqs(dataConsultaBr: string): PerguntaFrequente[] {
  return [
    {
      p: 'Qual é a diferença entre o GEO e o GPM?',
      r: 'O GEO é o sistema de gestão de obras de rede elétrica da georedes: planeja sobre o PDF do projeto, programa por poste com valor congelado e comprova cada poste com as próprias fotos. O GPM é a plataforma da GPM Soluções para equipes de campo, com foco em prestadoras de distribuidoras de energia e atendimento a outros segmentos. O módulo GPM Obras cobre programação, apontamento no app, materiais e medição. Os dois funcionam sem sinal e medem a partir do que a equipe aponta.',
    },
    {
      p: 'O GEO é geoprocessamento?',
      r: 'Não. GEO é o nome do sistema de gestão de obras de rede elétrica da georedes (georedes.com.br). Ele não é um sistema de geoprocessamento. Nesta página, GPM é o sistema da GPM Soluções (gpmsolucoes.com), de Fortaleza (CE).',
    },
    {
      p: 'O GPM também programa por poste?',
      r: 'O site do GPM mostra a programação por equipe e dia, com as atividades do croqui da obra e, na tela de exemplo, quantidades como "3 poste · 2 estrutura". No GEO, o programador escolhe cada poste e vão na folha do projeto, e o valor de cada um fica congelado até a medição. O site do GPM não descreve esse congelamento.',
    },
    {
      p: 'O GEO faz tudo o que o GPM mostra no site?',
      r: 'Não. O GEO foi feito para obras de rede elétrica. Rastreamento e videotelemetria próprios, iluminação pública, CRM e os outros segmentos que o site do GPM cita ficam fora do que o GEO oferece. A seção "O que o site do GPM mostra além do GEO" lista esses itens.',
    },
    {
      p: 'Como a Bússola se compara aos agentes de IA do GPM?',
      r: 'A Bússola é uma assistente só: responde com os dados de todas as áreas que o perfil da pessoa pode ver e grava depois que ela confirma. O site do GPM descreve agentes separados por tarefa (norma, abastecimento, inventário, painéis e recomendações da central), além do "Sugerir com IA" na programação. Nos dois casos, a decisão fica com a pessoa.',
    },
    {
      p: 'O app funciona sem internet nos dois?',
      r: 'Sim. No GEO, abrir turno, fazer a APR, apontar os postes e tirar as fotos funcionam sem conexão, e o que foi lançado sobe sozinho quando o sinal volta. O site do GPM diz que o aplicativo registra a jornada, os checklists, a APR, as fotos e os apontamentos sem sinal e sincroniza quando a conexão volta.',
    },
    {
      p: 'O GEO cobra implantação?',
      r: 'Não. Diagnóstico, configuração, treinamento e o acompanhamento das primeiras obras não têm custo. O preço do GEO depende do tamanho da operação e é proposto depois do diagnóstico.',
    },
    {
      p: 'Os dois publicam preço?',
      r: 'Não. O preço do GEO depende do tamanho da operação e é proposto depois do diagnóstico. O site do GPM diz que o valor depende do número de equipes e usuários, dos módulos e do escopo, e que a proposta vem depois do diagnóstico.',
    },
    {
      p: 'O GEO se integra com a telemetria que já usamos?',
      r: 'Sim, sem custo adicional. O GEO se integra com os sistemas de telemetria da empresa, e o mapa da frota mostra a última posição, a velocidade e os eventos de condução de cada veículo. O GPM tem telemetria própria, o GPM Track, e o site descreve a troca de rastreador por lote para quem usa outro fornecedor.',
    },
    {
      p: 'O GEO pode ser ajustado para a nossa operação?',
      r: 'Sim. Cada empresa tem o seu ambiente e o seu software. Os ajustes para a operação entram sem custo adicional na maioria dos casos. Mudanças grandes são avaliadas antes, conforme o esforço.',
    },
    {
      p: 'Como fica a troca de sistema?',
      r: 'Obras, carteira, orçamento previsto e usuários entram no GEO por planilha, conferida linha a linha antes de gravar, e as primeiras obras rodam com o time do GEO junto. Dá para começar por uma base ou um contrato. Veja a seção "Como é a troca".',
    },
    {
      p: 'Posso trazer as obras que estão no GPM?',
      r: 'Pela planilha de importação, sim: cadastro de obras, carteira do contrato, serviços e orçamento previstos. O site do GPM diz que o GPM Obras exporta para planilhas. No diagnóstico, o time do GEO levanta as planilhas e os relatórios que a empresa usa hoje, e a carteira entra na configuração.',
    },
    {
      p: 'E o histórico das obras já medidas no GPM?',
      r: 'O GEO não promete migrar o histórico do GPM. Peça ao GPM os dossiês em PDF e as exportações das obras fechadas antes do encerramento do contrato. Segundo o site do GPM, a forma de exportar os dados ao fim do contrato fica definida no contrato.',
    },
    {
      p: 'Quanto tempo leva a troca?',
      r: 'Depende do tamanho da operação: quantas bases, equipes, contratos e obras em carteira. O prazo é combinado no diagnóstico, antes de começar.',
    },
    {
      p: 'De onde vêm as informações sobre o GPM?',
      r: `Do site público da GPM Soluções (gpmsolucoes.com), lido em ${dataConsultaBr}: página inicial, produtos, GPM Field Service, GPM Obras, GPM Track, VIDERA, GPM SESMT, GPM Frota, GPM GIP e política de privacidade. O próprio site informa que funcionalidades, integrações e condições variam conforme o módulo, o projeto e o escopo contratado. Se algo estiver desatualizado, escreva pelo formulário de contato e conferimos.`,
    },
  ];
}
