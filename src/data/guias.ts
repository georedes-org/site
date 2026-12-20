// Quais artigos de ajuda e do blog explicam cada módulo.
// Mantido à mão de propósito: um módulo sem guia ainda não mostra o bloco (nada de lista inventada).
// Para ligar um artigo novo, acrescente o slug do arquivo de src/content/ajuda ou src/content/blog.
export type GuiaRef = { tipo: 'ajuda' | 'blog'; slug: string };

export const GUIAS: Record<string, GuiaRef[]> = {
  planejamento: [
    { tipo: 'blog', slug: 'planejar-sobre-o-projeto' },
    { tipo: 'blog', slug: 'bussola-le-o-projeto' },
    { tipo: 'ajuda', slug: 'importar-obras-por-planilha' },
    { tipo: 'blog', slug: 'etapas-da-obra-de-rede-de-distribuicao' },
  ],
  programacao: [
    { tipo: 'ajuda', slug: 'programar-uma-equipe' },
    { tipo: 'ajuda', slug: 'reprogramar-com-motivo' },
    { tipo: 'blog', slug: 'valor-congelado' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-remarcar-equipes' },
    { tipo: 'blog', slug: 'linha-viva-e-linha-morta' },
    { tipo: 'blog', slug: 'homem-hora-em-obra-de-rede' },
  ],
  acompanhamento: [
    { tipo: 'blog', slug: 'boletim-das-equipes' },
    { tipo: 'ajuda', slug: 'fechar-o-dia' },
    { tipo: 'blog', slug: 'relatorio-diario-de-obra-rede-eletrica' },
  ],
  // documentacao: a página /documentacao/ tem modelo próprio (src/pages/documentacao.astro) e ainda não lê este mapa.
  documentacao: [
    { tipo: 'blog', slug: 'relatorio-fotografico-de-obra' },
    { tipo: 'ajuda', slug: 'revisar-fotos' },
    { tipo: 'ajuda', slug: 'refazer-foto-reprovada' },
    { tipo: 'blog', slug: 'foto-com-carimbo' },
    { tipo: 'blog', slug: 'as-built-obra-de-rede-eletrica' },
  ],
  medicao: [
    { tipo: 'blog', slug: 'boletim-de-medicao-de-obra' },
    { tipo: 'ajuda', slug: 'gerar-medicao' },
    { tipo: 'ajuda', slug: 'revisar-fotos' },
    { tipo: 'blog', slug: 'foto-com-carimbo' },
    { tipo: 'blog', slug: 'valor-congelado' },
    { tipo: 'blog', slug: 'contrato-de-empreitada-obra-de-rede' },
    { tipo: 'blog', slug: 'planilha-e-whatsapp-na-medicao' },
    { tipo: 'blog', slug: 'as-built-obra-de-rede-eletrica' },
  ],
  'app-de-campo': [
    { tipo: 'ajuda', slug: 'instalar-o-app' },
    { tipo: 'ajuda', slug: 'abrir-turno-e-apr' },
    { tipo: 'ajuda', slug: 'apontar-pontos-e-fotos' },
    { tipo: 'ajuda', slug: 'trabalhar-sem-sinal' },
    { tipo: 'blog', slug: 'campo-sem-sinal' },
  ],
  almoxarifado: [
    { tipo: 'blog', slug: 'almoxarifado-de-obra' },
    { tipo: 'blog', slug: 'saldo-de-material-por-obra' },
  ],
  'seguranca-do-trabalho': [
    { tipo: 'blog', slug: 'modelo-de-apr-rede-eletrica' },
    { tipo: 'blog', slug: 'nr-10-obra-de-rede-de-distribuicao' },
    { tipo: 'blog', slug: 'apr-no-tablet' },
    { tipo: 'ajuda', slug: 'abrir-turno-e-apr' },
  ],
  frota: [{ tipo: 'blog', slug: 'checklist-de-veiculo-equipe-de-campo' }],
  financeiro: [{ tipo: 'ajuda', slug: 'aprovar-pelo-email' }],
  automacoes: [{ tipo: 'blog', slug: 'automacao-resumo-de-desvios' }],
  bussola: [
    { tipo: 'blog', slug: 'bussola-le-o-projeto' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-por-que-a-obra-atrasou' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-remarcar-equipes' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-agenda-das-equipes' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-analisar-o-painel' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-cancelar-solicitacao' },
    { tipo: 'blog', slug: 'pergunte-a-bussola-pedido-grande-vira-plano' },
  ],
  administracao: [
    { tipo: 'ajuda', slug: 'primeiro-acesso' },
    { tipo: 'ajuda', slug: 'perfis-de-acesso' },
    { tipo: 'ajuda', slug: 'registro-recusado-no-sincronismo' },
  ],
  painel: [{ tipo: 'blog', slug: 'boletim-das-equipes' }],
};

// O caminho da obra, na ordem em que o trabalho acontece. Os outros módulos não entram na cadeia.
export const CADEIA = ['planejamento', 'programacao', 'acompanhamento', 'documentacao', 'medicao'] as const;
