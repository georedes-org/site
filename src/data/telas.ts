import type { ImageMetadata } from 'astro';

import appAdmin from '../assets/telas/app-admin.jpg';
import appAlmox from '../assets/telas/app-almox.jpg';
import appAprovacoes from '../assets/telas/app-aprovacoes.jpg';
import appAutomacao from '../assets/telas/app-automacao.jpg';
import appBoletim from '../assets/telas/app-boletim.jpg';
import appChamados from '../assets/telas/app-chamados.jpg';
import appComunicacao from '../assets/telas/app-comunicacao.jpg';
import appFinanceiro from '../assets/telas/app-financeiro.jpg';
import appFotos from '../assets/telas/app-fotos.jpg';
import appFrota from '../assets/telas/app-frota.jpg';
import appMedicao from '../assets/telas/app-medicao.jpg';
import appPainel from '../assets/telas/app-painel.jpg';
import appPessoal from '../assets/telas/app-pessoal.jpg';
import appPlanejamento from '../assets/telas/app-planejamento.jpg';
import appProgramacao from '../assets/telas/app-programacao.jpg';
import appSeguranca from '../assets/telas/app-seguranca.jpg';
import bussolaChat from '../assets/telas/bussola-chat.jpg';
import campoCelulares from '../assets/telas/campo-celulares.jpg';
import tabletHoje from '../assets/telas/tablet-hoje.jpg';

export const MINIATURAS_TELAS = {
  'app-admin': appAdmin,
  'app-almox': appAlmox,
  'app-aprovacoes': appAprovacoes,
  'app-automacao': appAutomacao,
  'app-boletim': appBoletim,
  'app-chamados': appChamados,
  'app-comunicacao': appComunicacao,
  'app-financeiro': appFinanceiro,
  'app-fotos': appFotos,
  'app-frota': appFrota,
  'app-medicao': appMedicao,
  'app-painel': appPainel,
  'app-pessoal': appPessoal,
  'app-planejamento': appPlanejamento,
  'app-programacao': appProgramacao,
  'app-seguranca': appSeguranca,
  'bussola-chat': bussolaChat,
  'campo-celulares': campoCelulares,
  'tablet-hoje': tabletHoje,
} satisfies Record<string, ImageMetadata>;

export type NomeMiniaturaTela = keyof typeof MINIATURAS_TELAS;
