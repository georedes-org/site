export interface TermoGlossario {
  id: string;
  termo: string;
  definicao: string;
  href?: string;
}

export interface GrupoGlossario {
  letra: string;
  termos: TermoGlossario[];
}

export const GRUPOS_GLOSSARIO: GrupoGlossario[] = [
  {
    letra: 'A',
    termos: [
      {
        id: 't-apontamento',
        termo: 'Apontamento',
        definicao: 'Apontamento é o registro, feito pela equipe no app, do que foi executado em cada ponto.',
      },
      {
        id: 't-apr',
        termo: 'APR',
        definicao:
          'Análise Preliminar de Risco, feita pela equipe antes de executar: atividade, riscos, medidas de controle e assinaturas.',
        href: '/blog/modelo-de-apr-rede-eletrica/',
      },
      {
        id: 't-as-built',
        termo: 'As Built',
        definicao: 'Registro de como a obra foi efetivamente construída, ponto a ponto.',
        href: '/blog/as-built-obra-de-rede-eletrica/',
      },
    ],
  },
  {
    letra: 'B',
    termos: [
      {
        id: 't-base-operacional',
        termo: 'Base operacional',
        definicao: 'Unidade física de onde as equipes saem: pátio, almoxarifado, escritório regional.',
      },
      {
        id: 't-boletim-de-medicao',
        termo: 'Boletim de medição',
        definicao:
          'Relatório que lista os serviços concluídos num período, com quantidade e valor, para a empreiteira cobrar da contratante. É o resultado da medição.',
        href: '/blog/boletim-de-medicao-de-obra/',
      },
      {
        id: 't-book-de-fotos',
        termo: 'Book de fotos',
        definicao:
          'As fotos de cada ponto executado (antes, durante, depois), exigidas como evidência.',
        href: '/documentacao/',
      },
      {
        id: 't-bt-e-mt',
        termo: 'BT e MT',
        definicao:
          'BT e MT são as faixas de tensão da rede de distribuição. Baixa tensão (BT) vai até 1 kV e atende as unidades consumidoras. Média tensão (MT), acima de 1 kV e abaixo de 69 kV (13,8 kV e 34,5 kV, por exemplo), é a rede primária que alimenta os transformadores.',
      },
      {
        id: 't-bussola',
        termo: 'Bússola',
        definicao:
          'A assistente de IA do GEO. Responde com os dados que o perfil da pessoa pode ver, analisa painéis e prepara alterações num cartão que só grava depois da confirmação. No Planejamento, lê a folha do projeto para a pessoa revisar.',
        href: '/bussola/',
      },
    ],
  },
  {
    letra: 'C',
    termos: [
      {
        id: 't-cartao-de-confirmacao',
        termo: 'Cartão de confirmação',
        definicao:
          'O cartão que a Bússola mostra antes de gravar qualquer mudança, com o que vai acontecer, campo a campo. Os botões são Cancelar, Ajustar e Confirmar e criar, e nada é gravado até a pessoa confirmar.',
        href: '/bussola/',
      },
      {
        id: 't-carteira',
        termo: 'Carteira',
        definicao:
          'O conjunto de obras e os dados contratuais de cada uma: contrato, classe de tensão, prioridade, prazo regulado.',
      },
      {
        id: 't-cat',
        termo: 'CAT',
        definicao: 'CAT é a Comunicação de Acidente de Trabalho, o comunicado formal de um acidente ocorrido durante o trabalho.',
      },
      {
        id: 't-competencia',
        termo: 'Competência',
        definicao: 'Competência é o mês de referência de uma medição. A medição por ciclo reúne os serviços concluídos naquele mês.',
      },
      {
        id: 't-concessionaria',
        termo: 'Concessionária',
        definicao:
          'A distribuidora de energia dona da rede. Contrata as prestadoras de serviço que usam o GEO.',
      },
    ],
  },
  {
    letra: 'D',
    termos: [
      {
        id: 't-dan',
        termo: 'daN',
        definicao:
          'daN (decanewton) é a unidade de força igual a 10 newtons, cerca de 1 kgf. Na rede de distribuição, é a unidade da resistência nominal do poste: um poste de 300 daN suporta essa força aplicada perto do topo.',
      },
      {
        id: 't-desligamento-e-manobra',
        termo: 'Desligamento e manobra',
        definicao:
          'Corte programado de energia para executar o serviço. A manobra é a operação na rede, com número e horário.',
      },
      {
        id: 't-desvio',
        termo: 'Desvio',
        definicao:
          'Não conformidade encontrada numa inspeção de segurança, com responsável e prazo.',
        href: '/seguranca-do-trabalho/',
      },
    ],
  },
  {
    letra: 'E',
    termos: [
      {
        id: 't-empreiteira',
        termo: 'Empreiteira',
        definicao:
          'Empresa contratada para executar uma obra ou parte dela, com equipe e meios próprios. No setor elétrico, é a que constrói e mantém rede de distribuição para a concessionária.',
        href: '/blog/contrato-de-empreitada-obra-de-rede/',
      },
      {
        id: 't-epi-e-epc',
        termo: 'EPI e EPC',
        definicao:
          'EPI é o equipamento de proteção individual, de cada trabalhador (capacete, luvas isolantes, cinto). EPC é o equipamento de proteção coletiva, que protege quem está no local (sinalização, cobertura isolante, aterramento temporário). A APR registra os que a atividade exige.',
        href: '/blog/modelo-de-apr-rede-eletrica/',
      },
      {
        id: 't-equipe-e-encarregado',
        termo: 'Equipe e encarregado',
        definicao: 'Grupo de eletricistas com um veículo. O encarregado lidera a equipe e usa o app.',
      },
      {
        id: 't-estorno',
        termo: 'Estorno',
        definicao:
          'Desfaz uma medição já gerada, sempre com justificativa. Os serviços voltam para uma nova medição, e a anterior continua no histórico.',
        href: '/ajuda/gerar-medicao/',
      },
      {
        id: 't-etapas',
        termo: 'Etapas',
        definicao:
          'O que a Bússola mostra em cada resposta: o que ela consultou e quanto tempo levou. Enquanto trabalha, mostra o que está fazendo, como "Consultando obras…".',
        href: '/bussola/',
      },
      {
        id: 't-execucao-avulsa',
        termo: 'Execução avulsa',
        definicao:
          'Apontamento de uma obra que não está na agenda da equipe, com o motivo escolhido no app. O que for apontado vai para a medição.',
        href: '/ajuda/execucao-avulsa/',
      },
    ],
  },
  {
    letra: 'F',
    termos: [
      {
        id: 't-fechamento',
        termo: 'Fechamento',
        definicao: 'Fechamento é o consolidado de planejado, executado e medido de uma ou várias obras.',
      },
    ],
  },
  {
    letra: 'G',
    termos: [
      {
        id: 't-geo',
        termo: 'GEO',
        definicao:
          'O sistema de gestão de obras de rede elétrica da georedes: o escritório trabalha na web e a equipe, no app de campo. Não confundir com GEO, sigla de Generative Engine Optimization.',
        href: '/sobre/',
      },
      {
        id: 't-georedes',
        termo: 'georedes',
        definicao:
          'A empresa que faz o GEO. Não é o Laboratório GeoRedes da UnB, o GeoRede (saneamento) nem a GeoReDUS (dados urbanos).',
        href: '/sobre/',
      },
      {
        id: 't-glosa',
        termo: 'Glosa',
        definicao:
          'Item da cobrança que a concessionária recusa ou desconta. Uma das causas é a falta de evidência, como a foto do ponto executado.',
        href: '/blog/foto-com-carimbo/',
      },
    ],
  },
  {
    letra: 'H',
    termos: [
      {
        id: 't-homem-hora',
        termo: 'Homem-hora (HH)',
        definicao:
          'Unidade de esforço de trabalho: uma pessoa trabalhando por uma hora. Multiplicando o número de pessoas pelas horas trabalhadas, ajuda a calcular o custo e a produtividade de uma equipe.',
        href: '/modelos/calculadora-homem-hora/',
      },
    ],
  },
  {
    letra: 'K',
    termos: [
      {
        id: 't-kit-construtivo',
        termo: 'Kit construtivo',
        definicao:
          'Conjunto padrão de serviços e materiais (instalar ou retirar) aplicado a pontos e vãos. O valor soma os serviços.',
        href: '/planejamento/',
      },
    ],
  },
  {
    letra: 'L',
    termos: [
      {
        id: 't-levantamento-ou-planejamento',
        termo: 'Levantamento ou planejamento',
        definicao:
          'Marcação de pontos, vãos e kits sobre o projeto. Forma o previsto da obra.',
      },
      {
        id: 't-linha-morta',
        termo: 'Linha morta',
        definicao:
          'Trabalho com a rede desenergizada. Depois do desligamento, a rede é bloqueada e aterrada antes de a equipe executar o serviço.',
        href: '/blog/linha-viva-e-linha-morta/',
      },
      {
        id: 't-linha-viva',
        termo: 'Linha viva',
        definicao: 'Trabalho com a rede energizada, feito por equipes e técnicas específicas.',
        href: '/blog/linha-viva-e-linha-morta/',
      },
    ],
  },
  {
    letra: 'M',
    termos: [
      {
        id: 't-medicao',
        termo: 'Medição',
        definicao:
          'Levantamento dos serviços concluídos para cobrança, parcial ou por ciclo (competência).',
        href: '/medicao/',
      },
    ],
  },
  {
    letra: 'N',
    termos: [
      {
        id: 't-nr-10',
        termo: 'NR-10',
        definicao:
          'Norma Regulamentadora 10, de segurança em instalações e serviços em eletricidade. Trata de medidas de controle, procedimentos de trabalho e capacitação de quem atua na rede.',
        href: '/blog/nr-10-obra-de-rede-de-distribuicao/',
      },
    ],
  },
  {
    letra: 'O',
    termos: [
      {
        id: 't-obra',
        termo: 'Obra',
        definicao:
          'Unidade de trabalho da carteira, identificada pelo número. Tem responsáveis, prazo, valor e localização.',
      },
      {
        id: 't-os',
        termo: 'OS',
        definicao: 'Ordem de serviço. Na frota, de manutenção do veículo.',
        href: '/frota/',
      },
    ],
  },
  {
    letra: 'P',
    termos: [
      {
        id: 't-permissao-de-trabalho',
        termo: 'Permissão de trabalho',
        definicao:
          'Autorização formal, dada antes de um serviço de risco, que diz o que será feito, onde, por quem e em que condições de segurança. A equipe só começa depois que ela é emitida.',
        href: '/blog/nr-10-obra-de-rede-de-distribuicao/',
      },
      {
        id: 't-plano',
        termo: 'Plano',
        definicao:
          'Num pedido com várias gravações, a Bússola monta um plano em passos ("Passo 2 de 3") e abre um cartão de confirmação por vez. Cada gravação passa pela confirmação da pessoa.',
        href: '/blog/pergunte-a-bussola-pedido-grande-vira-plano/',
      },
      {
        id: 't-ponto',
        termo: 'Ponto',
        definicao: 'Local numerado do projeto, normalmente um poste.',
      },
      {
        id: 't-programacao',
        termo: 'Programação',
        definicao:
          'Alocação dos itens planejados a uma equipe num período, com as condições da intervenção.',
        href: '/programacao/',
      },
      {
        id: 't-projeto',
        termo: 'Projeto',
        definicao: 'O desenho técnico da obra em PDF, com os pontos numerados.',
      },
      {
        id: 't-pwa',
        termo: 'PWA',
        definicao:
          'Aplicativo instalado pelo navegador, sem loja, que funciona sem conexão. É assim que o app de campo do GEO é instalado.',
        href: '/ajuda/instalar-o-app/',
      },
    ],
  },
  {
    letra: 'R',
    termos: [
      {
        id: 't-rdo',
        termo: 'RDO',
        definicao:
          'Relatório diário de obra: o registro do que aconteceu na obra no dia, com obras, pontos feitos, ocorrências e pendências. No GEO, o app entrega o relatório do dia já montado.',
        href: '/modelos/rdo/',
      },
      {
        id: 't-rede-de-distribuicao',
        termo: 'Rede de distribuição',
        definicao:
          'A parte da rede elétrica que leva a energia das subestações até casas, comércio e indústrias: postes, cabos, transformadores e chaves. É onde as empreiteiras que usam o GEO constroem e mantêm.',
        href: '/blog/etapas-da-obra-de-rede-de-distribuicao/',
      },
    ],
  },
  {
    letra: 'S',
    termos: [
      {
        id: 't-sincronismo',
        termo: 'Sincronismo',
        definicao:
          'O envio, ao servidor, do que a equipe lançou no app sem sinal: uma vez só, na ordem e com a hora em que foi feito. O que o servidor recusa aparece na tela de Sincronismo, com o motivo e o reenvio.',
        href: '/ajuda/registro-recusado-no-sincronismo/',
      },
      {
        id: 't-sla',
        termo: 'SLA',
        definicao: 'Prazo de primeira resposta e de resolução de um chamado.',
        href: '/chamados/',
      },
      {
        id: 't-sst',
        termo: 'SST',
        definicao: 'Saúde e Segurança do Trabalho.',
      },
      {
        id: 't-subempreitada',
        termo: 'Subempreitada',
        definicao:
          'Contratação de outra empresa para executar parte de uma obra já empreitada. A empreiteira original segue respondendo pela obra perante a contratante.',
        href: '/blog/contrato-de-empreitada-obra-de-rede/',
      },
    ],
  },
  {
    letra: 'T',
    termos: [
      {
        id: 't-turno',
        termo: 'Turno',
        definicao: 'Turno é a jornada da equipe no dia: abertura, composição, apontamentos e fechamento.',
        href: '/ajuda/abrir-turno-e-apr/',
      },
    ],
  },
  {
    letra: 'V',
    termos: [
      {
        id: 't-valor-congelado',
        termo: 'Valor congelado',
        definicao:
          'Valor congelado é o valor dos serviços de uma programação, fixado na hora de programar. É o que conta no realizado e na medição, mesmo que a equipe ou a data mudem depois.',
        href: '/blog/valor-congelado/',
      },
      {
        id: 't-vao',
        termo: 'Vão',
        definicao: 'Vão é o trecho de rede entre dois pontos, com a metragem.',
      },
      {
        id: 't-visita-previa',
        termo: 'Visita prévia',
        definicao: 'Visita prévia é o checklist feito no local antes da execução.',
      },
    ],
  },
];
