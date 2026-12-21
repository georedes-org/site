// Prova social da home (D3). Só material real, com autorização por escrito.
// Vazio: a faixa de logos e a seção de prova não aparecem em produção;
// num build de revisão (PUBLIC_MOSTRAR_PENDENTES=1) aparecem as vagas marcadas.

export interface Logo { nome: string; src: string; largura: number; altura: number }
export interface Depoimento { texto: string; nome: string; cargo: string; empresa: string; foto?: string }
export interface Numero { rotulo: string; valor: string }

export const LOGOS: Logo[] = [];
export const CASO_FRASE = '';
export const DEPOIMENTO: Depoimento | null = null;
export const NUMEROS: Numero[] = [];
export const CASO_LINK = '';
