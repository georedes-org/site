export interface ModuloNav {
  slug: string;
  nome: string;
  resumo: string;
  grupo: 'Obras' | 'Gestão' | 'Campo e IA';
}

export interface RecursoNav {
  chave: string;
  nome: string;
  descricao: string;
  href: string;
}

export interface PostResumo {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  tela: string;
}

export const ICONES: Record<string, string> = {
  planejamento: '<path d="M3 5.5 7.5 3.5l5 2 4.5-2v11l-4.5 2-5-2-4.5 2zM7.5 3.5v11M12.5 5.5v11"/>',
  programacao: '<rect x="3" y="4.5" width="14" height="12" rx="2"/><path d="M3 8.5h14M7 3v3M13 3v3"/>',
  acompanhamento: '<path d="M2.5 10.5h3l2-5.5 5 10 2-4.5h3"/>',
  documentacao: '<rect x="2.5" y="5" width="15" height="11" rx="2"/><circle cx="10" cy="10.5" r="3"/><path d="M7 5l1.2-2h3.6L13 5"/>',
  medicao: '<path d="M5 2.5h10v15l-2.5-1.5-2.5 1.5-2.5-1.5L5 17.5z"/><path d="M8 7h4M8 10h4"/>',
  'app-de-campo': '<rect x="3.5" y="3" width="13" height="14" rx="2"/><path d="M8.5 14.5h3"/>',
  almoxarifado: '<path d="M3.5 6.5 10 3l6.5 3.5v7L10 17l-6.5-3.5z"/><path d="M3.5 6.5 10 10l6.5-3.5M10 10v7"/>',
  frota: '<path d="M2.5 13.5V8l2-3.5h8L15 8h2.5v5.5"/><circle cx="6" cy="14" r="1.8"/><circle cx="14" cy="14" r="1.8"/>',
  'seguranca-do-trabalho': '<path d="M10 2.5 4 5v4.6c0 3.8 2.6 7 6 7.9 3.4-.9 6-4.1 6-7.9V5z"/><path d="m7.4 10 1.8 1.8 3.6-3.6"/>',
  financeiro: '<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14M7 12h3"/>',
  'departamento-pessoal': '<circle cx="7.5" cy="7" r="2.8"/><path d="M2.5 16.5a5 5 0 0 1 10 0M13 4.4a2.8 2.8 0 0 1 0 5.2M14.6 11.8a5 5 0 0 1 2.9 4.7"/>',
  chamados: '<path d="M3 6.5V5.2c0-.9.7-1.7 1.7-1.7h10.6c1 0 1.7.8 1.7 1.7v1.3a2 2 0 0 0 0 4v1.3c0 .9-.7 1.7-1.7 1.7H4.7c-1 0-1.7-.8-1.7-1.7v-1.3a2 2 0 0 0 0-4z"/><path d="M12 4.5v1.5M12 8v1.5M12 11.5v1"/>',
  comunicacao: '<path d="M3 8v4h3l6 3.5v-11L6 8z"/><path d="M15 7.5a3.5 3.5 0 0 1 0 5"/>',
  automacoes: '<rect x="2.5" y="3" width="6" height="5" rx="1.5"/><rect x="11.5" y="12" width="6" height="5" rx="1.5"/><path d="M8.5 5.5h2.5a2 2 0 0 1 2 2V12"/>',
  bussola: '<circle cx="10" cy="10" r="7"/><path d="m12.8 7.2-1.6 4-4 1.6 1.6-4z"/>',
  administracao: '<path d="M3.5 5.5h7M14.5 5.5h2M3.5 10h2M9.5 10h7M3.5 14.5h9M16 14.5h.5"/><circle cx="12.5" cy="5.5" r="1.9"/><circle cx="7.5" cy="10" r="1.9"/><circle cx="14" cy="14.5" r="1.9"/>',
  painel: '<rect x="3" y="3" width="6" height="8" rx="1.5"/><rect x="11" y="3" width="6" height="5" rx="1.5"/><rect x="11" y="10" width="6" height="7" rx="1.5"/><rect x="3" y="13" width="6" height="4" rx="1.5"/>',
  blog: '<path d="M4 3.5h9l3 3v10H4z"/><path d="M7 8h6M7 11h6M7 14h3"/>',
  ajuda: '<circle cx="10" cy="10" r="7"/><path d="M8 8a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2M10 13.5v.1"/>',
  novidades: '<path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3M4.7 4.7l2.1 2.1M13.2 13.2l2.1 2.1M4.7 15.3l2.1-2.1M13.2 6.8l2.1-2.1"/>',
  glossario: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H16v12H5.5A1.5 1.5 0 0 0 4 16.5z"/><path d="M4 16.5A1.5 1.5 0 0 0 5.5 18H16v-3"/>',
  modelos: '<path d="M5 2.5h7l3 3v12H5z"/><path d="M10 8v6M7.5 11.5 10 14l2.5-2.5"/>',
  comparativo: '<rect x="3" y="4" width="6" height="12" rx="1.5"/><rect x="11" y="4" width="6" height="12" rx="1.5"/>',
  status: '<circle cx="10" cy="10" r="7"/><path d="M6.5 10h2l1-2.5 1.5 5 1-2.5h1.5"/>',
};

export const MODULOS_MENU: ModuloNav[] = [
  { slug: 'planejamento', nome: 'Planejamento', resumo: 'Pontos, vãos e kits sobre o PDF', grupo: 'Obras' },
  { slug: 'programacao', nome: 'Programação', resumo: 'Agenda das equipes e valor congelado', grupo: 'Obras' },
  { slug: 'acompanhamento', nome: 'Acompanhamento de campo', resumo: 'Boletim do dia, turnos e metas', grupo: 'Obras' },
  { slug: 'documentacao', nome: 'Fotos e As Built', resumo: 'Book de fotos e revisão antes de medir', grupo: 'Obras' },
  { slug: 'medicao', nome: 'Medição e fechamento', resumo: 'Fila a medir, boletim e relatório', grupo: 'Obras' },
  { slug: 'painel', nome: 'Painéis da diretoria', resumo: 'Produção × meta e carteira', grupo: 'Obras' },
  { slug: 'almoxarifado', nome: 'Almoxarifado', resumo: 'Pedido, entrega e saldo por obra', grupo: 'Gestão' },
  { slug: 'frota', nome: 'Frota', resumo: 'Checklist, manutenção e abastecimento', grupo: 'Gestão' },
  { slug: 'seguranca-do-trabalho', nome: 'Segurança do trabalho', resumo: 'Inspeções, desvios e eventos', grupo: 'Gestão' },
  { slug: 'financeiro', nome: 'Financeiro', resumo: 'Pedidos com valor autorizado', grupo: 'Gestão' },
  { slug: 'departamento-pessoal', nome: 'Departamento Pessoal', resumo: 'Quadro e descontos em folha', grupo: 'Gestão' },
  { slug: 'chamados', nome: 'Chamados', resumo: 'Atendimento interno com prazo', grupo: 'Gestão' },
  { slug: 'comunicacao', nome: 'Comunicação', resumo: 'Mural com prova de leitura', grupo: 'Gestão' },
  { slug: 'administracao', nome: 'Administração', resumo: 'Usuários, perfis e sincronismo', grupo: 'Gestão' },
  { slug: 'app-de-campo', nome: 'App de campo', resumo: 'Turno, APR e fotos, sem sinal', grupo: 'Campo e IA' },
  { slug: 'bussola', nome: 'Bússola', resumo: 'A assistente que conversa com os dados', grupo: 'Campo e IA' },
  { slug: 'automacoes', nome: 'Automações', resumo: 'Fluxos visuais, sem programar', grupo: 'Campo e IA' },
];

export const GRUPOS_MODULOS: Array<ModuloNav['grupo']> = ['Obras', 'Gestão', 'Campo e IA'];

export const RECURSOS_MENU: RecursoNav[] = [
  { chave: 'blog', nome: 'Blog', descricao: 'Artigos sobre a operação da obra', href: '/blog/' },
  { chave: 'modelos', nome: 'Modelos gratuitos', descricao: 'Boletim, APR, RDO e calculadora de HH', href: '/modelos/' },
  { chave: 'ajuda', nome: 'Central de ajuda', descricao: 'Passo a passo de cada tela', href: '/ajuda/' },
  { chave: 'novidades', nome: 'Novidades', descricao: 'O que mudou no GEO', href: '/novidades/' },
  { chave: 'glossario', nome: 'Glossário', descricao: 'Os termos do setor e do sistema', href: '/glossario/' },
  { chave: 'comparativo', nome: 'GEO x planilha', descricao: 'Tarefa a tarefa, com o WhatsApp', href: '/geo-vs-planilha/' },
  { chave: 'status', nome: 'Status do sistema', descricao: 'Como acompanhar a disponibilidade', href: '/status/' },
];

export const POSTS_INICIO: PostResumo[] = [
  {
    slug: 'bussola-le-o-projeto',
    titulo: 'A Bússola lê os pontos numerados do projeto',
    resumo:
      'No planejamento, a Bússola lê os pontos numerados do PDF. Você revisa, aceita ou descarta cada ponto e vão, informa as metragens, e só depois da sua confirmação ela grava.',
    categoria: 'Bússola',
    data: '2026-11-21',
    tela: 'bussola-chat',
  },
  {
    slug: 'automacao-resumo-de-desvios',
    titulo: 'Monte um resumo semanal de desvios por e-mail, sem programar',
    resumo:
      'Passo a passo no editor visual de Automações: toda segunda às 7h, o GEO lista os desvios em aberto, a Bússola resume e o e-mail chega aos supervisores.',
    categoria: 'Bússola',
    data: '2026-11-10',
    tela: 'app-automacao',
  },
  {
    slug: 'boletim-das-equipes',
    titulo: 'O Boletim das Equipes: a foto do dia da operação',
    resumo:
      'Situação de cada equipe agora, meta do dia, APR pendente e equipe programada que não abriu turno, numa só tela. Veja como ler o boletim às 14h05 de uma sexta-feira.',
    categoria: 'Gestão',
    data: '2026-10-27',
    tela: 'app-boletim',
  },
];

export const DIMENSOES_MOCKS: Record<string, readonly [number, number]> = {
  'tablet-hoje': [1080, 740],
  'campo-celulares': [640, 660],
};

const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

export function formatarDataBr(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  return `${Number(dia)} de ${MESES[Number(mes) - 1]} de ${ano}`;
}
