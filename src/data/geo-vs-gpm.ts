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
    titulo: 'Poste a poste, do projeto à medição',
    linhas: [
      {
        recurso: 'Planejamento sobre o PDF do projeto',
        geo: 'Cada poste vira um ponto numerado na folha do projeto, com kits, vãos e orçamento na hora',
        gpm: { situacao: 'nao-informado', texto: 'O site mostra a carteira no mapa, com mão de obra e materiais previstos' },
      },
      {
        recurso: 'IA que lê o projeto',
        geo: 'A Bússola lê os postes numerados do PDF e marca para o projetista revisar',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'Programação por poste',
        geo: 'O programador escolhe os postes e vãos da obra, um a um, e define equipe e período',
        gpm: { situacao: 'nao-informado', texto: 'O site mostra a programação por obra e atividade, na grade da semana' },
      },
      {
        recurso: 'Preço travado por poste',
        geo: 'O valor de cada poste fica congelado ao programar e vale até a medição',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'Evidência por poste',
        geo: 'Book de fotos de cada poste, antes, durante e depois, com carimbo de obra, ponto, data e GPS',
        gpm: { situacao: 'parcial', texto: 'Fotos com GPS, data, hora e usuário no apontamento da obra' },
      },
      {
        recurso: 'Revisão foto a foto',
        geo: 'A medição aprova ou reprova cada foto antes de medir',
        gpm: { situacao: 'parcial', texto: 'O app confere as regras do contrato, como o número de fotos, para fechar a OS' },
      },
      {
        recurso: 'Foto reprovada volta para a equipe',
        geo: 'Vira pendência "refazer foto" no app, com o motivo',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'As Built por poste',
        geo: 'Ficha por ponto executado, com o equipamento e a série lida por QR',
        gpm: { situacao: 'parcial', texto: 'Dossiê da obra em PDF, com o as-built' },
      },
      {
        recurso: 'Medição',
        geo: 'Pelo valor congelado, parcial ou por ciclo, com estorno',
        gpm: { situacao: 'sim', texto: 'Boletim de medição gerado a partir das atividades apontadas' },
      },
    ],
  },
  {
    titulo: 'App da equipe, guiado e sem sinal',
    linhas: [
      {
        recurso: 'Próximo passo num botão',
        geo: 'A tela Hoje mostra um único botão com o próximo passo e as obras do dia na ordem programada',
        gpm: { situacao: 'nao-informado', texto: 'O site cita o roteiro do dia, com os serviços por prioridade' },
      },
      {
        recurso: 'Projeto com os postes no app',
        geo: 'A mesma folha do planejamento, com cada poste colorido: a fazer, parcial ou feito',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'APR pronta para conferir',
        geo: 'Riscos e medidas do dia já marcados. Sem APR concluída, nada é apontado',
        gpm: { situacao: 'sim', texto: 'APR digital com fotos, áudio e assinaturas' },
      },
      {
        recurso: 'O dia inteiro sem sinal',
        geo: 'Turno, APR, postes e fotos offline, enviados na ordem quando o sinal volta',
        gpm: { situacao: 'sim', texto: 'Jornada, checklists, APR, fotos e apontamentos sem sinal' },
      },
      {
        recurso: 'Instalação do app',
        geo: 'Pelo navegador, sem loja, em Android e iPhone',
        gpm: { situacao: 'nao-informado' },
      },
    ],
  },
  {
    titulo: 'Bússola e escritório',
    linhas: [
      {
        recurso: 'Assistente de IA',
        geo: 'A Bússola responde com os dados de todas as áreas que a pessoa pode ver e propõe o próximo passo',
        gpm: { situacao: 'parcial', texto: 'Agentes para norma, abastecimento, inventário e painéis' },
      },
      {
        recurso: 'Automações',
        geo: 'Editor visual de fluxos com gatilhos, Bússola, e-mail e aprovações',
        gpm: { situacao: 'parcial', texto: 'Fluxos configurados para cada empresa. Editor visual não consta' },
      },
      {
        recurso: 'Comunicação interna',
        geo: 'Mural com "Li e entendi" e público por perfil',
        gpm: { situacao: 'nao-informado', texto: 'O site cita avisos à equipe pelo WhatsApp' },
      },
      {
        recurso: 'Departamento Pessoal',
        geo: 'Quadro de pessoal, descontos em folha e medidas disciplinares',
        gpm: { situacao: 'nao-informado' },
      },
      {
        recurso: 'Integração com telemetria',
        geo: 'Integra com os sistemas de telemetria da empresa, sem custo adicional',
        gpm: { situacao: 'parcial', texto: 'Telemetria própria no GPM Track, contratado à parte. Integrações com outros sistemas são escopo adicional' },
      },
      {
        recurso: 'Frota, segurança, material e financeiro',
        geo: 'No mesmo login, ligados à ficha da obra',
        gpm: { situacao: 'sim', texto: 'Em módulos contratados conforme o escopo' },
      },
    ],
  },
  {
    titulo: 'Contratação',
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
        recurso: 'Software moldado à operação',
        geo: 'Ajustes sem custo adicional na maioria dos casos',
        gpm: { situacao: 'parcial', texto: 'Regras configuradas por contrato, conforme o módulo e o escopo contratado' },
      },
      {
        recurso: 'Implantação acompanhada',
        geo: 'Diagnóstico, configuração, treinamento e primeiras obras com o nosso time',
        gpm: { situacao: 'sim', texto: 'Implantação por etapas, treinamento e suporte na estabilização' },
      },
    ],
  },
];

// Nota curta sobre o que o GPM oferece além do escopo do GEO, pelo que o próprio site dele mostra.
export const NOTA_GPM =
  'Segundo o site dele, o GPM também oferece rastreamento e videotelemetria próprios e atende outros segmentos, como leitura, iluminação pública e telecom.';
