import modulosRaw from './modulos.json';

export interface ModuloBloco {
  titulo: string;
  texto: string;
  itens?: string[];
}

export interface ModuloFluxoEtapa {
  titulo: string;
  texto: string;
}

export interface ModuloFluxo {
  titulo: string;
  etapas: ModuloFluxoEtapa[];
}

export interface ModuloQuem {
  papel: string;
  onde: string;
  faz: string;
}

export interface ModuloRegra {
  titulo: string;
  texto: string;
}

export interface ModuloPergunta {
  p: string;
  r: string;
}

export interface Modulo {
  slug: string;
  nome: string;
  seoTitle?: string;
  grupo: string;
  tela: string;
  icone: string;
  titulo: string;
  lede: string;
  descricao: string;
  resumo: string;
  legenda_tela?: string;
  tela_extra?: { nome: string; titulo: string; texto: string; legenda: string };
  blocos: ModuloBloco[];
  fluxo: ModuloFluxo | null;
  quem: ModuloQuem[];
  detalhes: string[];
  regra: ModuloRegra | null;
  relacionados: string[];
  perguntas: ModuloPergunta[];
}

export const MODULOS: Modulo[] = modulosRaw as Modulo[];

// Os 15 modulos gerados pela rota dinamica src/pages/[modulo].astro.
// app-de-campo tem rota propria em src/pages/app-de-campo.astro e documentacao pertence a frente institucional.
export const SLUGS_MODULOS_DINAMICOS = new Set<string>([
  'planejamento',
  'programacao',
  'medicao',
  'almoxarifado',
  'frota',
  'financeiro',
  'departamento-pessoal',
  'seguranca-do-trabalho',
  'chamados',
  'comunicacao',
  'automacoes',
  'painel',
  'acompanhamento',
  'administracao',
]);

export interface TelaSecundaria {
  nome: string;
  legenda: string;
}

export const TELA2_MODULOS: Record<string, TelaSecundaria> = {
  'app-de-campo': {
    nome: 'campo-celulares',
    legenda:
      'No celular: o que fazer no ponto, a APR do dia e a foto reprovada para refazer. Dados fictícios.',
  },
  bussola: {
    nome: 'app-painel',
    legenda:
      'No painel da diretoria, a pergunta vai com o período e os filtros da tela. Dados fictícios.',
  },
  medicao: {
    nome: 'app-fotos',
    legenda:
      'Só as fotos aprovadas na revisão entram no relatório de medição. Dados fictícios.',
  },
  programacao: {
    nome: 'app-planejamento',
    legenda:
      'A programação nasce do planejamento: os pontos marcados no PDF viram serviços com valor. Dados fictícios.',
  },
  acompanhamento: {
    nome: 'app-painel',
    legenda:
      'O dashboard operacional mostra se o ritmo de cada equipe fecha o mês. Dados fictícios.',
  },
  documentacao: {
    nome: 'app-medicao',
    legenda:
      'Na medição, cada serviço leva a foto aprovada do ponto. Dados fictícios.',
  },
};

export function obterModulo(slug: string): Modulo {
  const encontrado = MODULOS.find((m) => m.slug === slug);
  if (!encontrado) {
    throw new Error(`Modulo nao encontrado em src/data/modulos.json: ${slug}`);
  }
  return encontrado;
}
