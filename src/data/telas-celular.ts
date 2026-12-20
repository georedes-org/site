// Versao de celular de cada tela (usada ate 640 px de largura, no tamanho de verdade, sem reduzir).
// fragmento: arquivo servido em /telas/<fragmento>.m.html (src/mocks-celular/ ou derivado do proprio mock, ver pages/telas/[nome].m.html.ts)
// altura: altura reservada antes de a tela chegar, para a pagina nao saltar
export const TELA_CELULAR: Record<string, { fragmento: string; altura: number }> = {
  'app-medicao': { fragmento: 'app-medicao', altura: 640 },
  'app-programacao': { fragmento: 'app-programacao', altura: 620 },
  'app-painel': { fragmento: 'app-painel', altura: 700 },
  'app-aprovacoes': { fragmento: 'app-aprovacoes', altura: 700 },
  'app-fotos': { fragmento: 'app-fotos', altura: 720 },
  'tablet-hoje': { fragmento: 'campo-celulares-hoje', altura: 624 },
  'campo-celulares': { fragmento: 'campo-celulares-camera', altura: 624 },
};
