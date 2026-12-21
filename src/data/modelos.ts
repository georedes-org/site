// Central de modelos gratuitos: uma fonte só para /modelos/ e para o rodapé de cada modelo.

export interface ModeloInfo {
  slug: string;
  nome: string;
  chamada: string;
  campos: string;
  formato: string;
  csv?: string;
  geo: { nome: string; href: string };
}

export const MODELOS: ModeloInfo[] = [
  {
    slug: 'boletim-de-medicao',
    nome: 'Boletim de medição',
    chamada: 'A folha que leva à cobrança os serviços concluídos no período, com a foto que sustenta cada linha.',
    campos: 'Ponto, serviço, unidade, quantidade, valor unitário, total e foto',
    formato: 'Folha A4 e CSV',
    csv: 'boletim-de-medicao.csv',
    geo: { nome: 'Medição e fechamento', href: '/medicao/' },
  },
  {
    slug: 'apr',
    nome: 'APR, Análise Preliminar de Risco',
    chamada: 'A análise que a equipe faz antes de executar: etapas, riscos, medidas de controle, EPI e EPC, com assinaturas.',
    campos: 'Etapas, riscos, medidas de controle, EPI/EPC e assinaturas',
    formato: 'Folha A4 e CSV',
    csv: 'apr.csv',
    geo: { nome: 'Segurança do trabalho', href: '/seguranca-do-trabalho/' },
  },
  {
    slug: 'checklist-de-veiculo',
    nome: 'Checklist de veículo',
    chamada: 'A inspeção do veículo antes de a equipe sair para a obra, com a lista de pendências e a liberação.',
    campos: 'Documentos, pneus, luzes, fluidos, cabine e equipamentos da equipe',
    formato: 'Folha A4 e CSV',
    csv: 'checklist-de-veiculo.csv',
    geo: { nome: 'Frota', href: '/frota/' },
  },
  {
    slug: 'rdo',
    nome: 'RDO, relatório diário de obra',
    chamada: 'O registro do dia: quem trabalhou, com o quê, o que foi executado por ponto e o que atrapalhou.',
    campos: 'Efetivo, equipamentos, serviços por ponto, ocorrências e pendências',
    formato: 'Folha A4 e CSV',
    csv: 'rdo.csv',
    geo: { nome: 'App de campo', href: '/app-de-campo/' },
  },
  {
    slug: 'calculadora-homem-hora',
    nome: 'Calculadora de homem-hora',
    chamada: 'Pessoas × horas × dias dá o HH da frente de trabalho; com o número de pontos, dá também o HH por ponto.',
    campos: 'Pessoas, horas por dia, dias e pontos',
    formato: 'Calculadora na página',
    geo: { nome: 'Acompanhamento de campo', href: '/acompanhamento/' },
  },
];
