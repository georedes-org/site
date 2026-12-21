// Dados das páginas comerciais que o llms-full.txt também usa: uma fonte só, para a página e para o texto de IA não divergirem.
// Cada bloco veio, sem mudar uma palavra, do frontmatter da página indicada.
import type { NomeMiniaturaTela } from './telas';

// de src/pages/index.astro
export interface FaqItem {
  pergunta: string;
  respostaTexto: string;
  link?: { texto: string; href: string };
  aberta?: boolean;
}

export const FAQS_HOME: FaqItem[] = [
  {
    pergunta: 'O app funciona mesmo sem internet na obra?',
    respostaTexto:
      'Sim. Abrir turno, fazer a APR, apontar os pontos e tirar as fotos funcionam sem conexão. O que foi lançado sobe sozinho quando o sinal volta, uma vez só, na ordem e com a hora em que foi feito.',
    aberta: true,
  },
  {
    pergunta: 'Precisa instalar pela loja de aplicativos?',
    respostaTexto:
      'Não. O app é instalado pelo navegador, em Android e iPhone, e foi pensado para o tablet do encarregado.',
  },
  {
    pergunta: 'Como fica o valor do serviço na medição?',
    respostaTexto:
      'Ao programar, o valor fica congelado. É ele que conta no realizado e na medição, mesmo se a data ou a equipe mudarem.',
  },
  {
    pergunta: 'A Bússola pode alterar dados sozinha?',
    respostaTexto:
      'Não. Ela só vê o que a pessoa pode ver e só grava depois que a pessoa confirma.',
  },
  {
    pergunta: 'Os nossos dados ficam junto com os de outras empresas?',
    respostaTexto:
      'Não. Cada empresa tem a sua própria instalação do GEO, com os dados separados.',
    link: { texto: 'Segurança e dados', href: '/seguranca-e-dados/' },
  },
  {
    pergunta: 'O GEO conversa com outros sistemas?',
    respostaTexto:
      'Os dados entram e saem por planilha, conferida linha a linha antes de gravar. As automações chamam outros sistemas por HTTP, e a pessoa pode autorizar assistentes de IA externos a consultar o GEO com as mesmas permissões dela.',
  },
  {
    pergunta: 'Como é a implantação?',
    respostaTexto:
      'Diagnóstico da operação, configuração com os seus kits, contratos e perfis, treinamento do escritório e dos encarregados, e as primeiras obras acompanhadas pelo nosso time.',
    link: { texto: 'Ver a implantação', href: '/implantacao/' },
  },
  {
    pergunta: 'Quanto custa?',
    respostaTexto:
      'Depende do tamanho da operação: bases, equipes em campo e áreas que a empresa vai usar. A proposta é feita depois do diagnóstico.',
  },
];

// de src/pages/implantacao.astro
export const FAQS_IMPLANTACAO = [
  {
    p: 'Quanto tempo leva?',
    r: 'Depende do tamanho da operação: quantas bases, equipes, contratos e obras em carteira. O prazo é combinado no diagnóstico, antes de começar.',
  },
  {
    p: 'Precisamos de alguém de TI?',
    r: 'Não para usar. O sistema web roda no navegador e o app é instalado pelo navegador. A instalação dedicada da empresa fica com o nosso time.',
  },
  {
    p: 'O que acontece com as nossas planilhas?',
    r: 'Obras, carteira, orçamento previsto e usuários entram por importação, conferida linha a linha. Depois disso, os dados entram e saem do GEO por planilha quando precisar.',
  },
  {
    p: 'Dá para começar por uma base ou um contrato?',
    r: 'Sim. É comum começar por uma parte da operação na fase acompanhada e ampliar depois. Isso é combinado no diagnóstico.',
  },
  {
    p: 'Como os encarregados aprendem o app?',
    r: 'O app foi desenhado para guiar: a tela Hoje mostra um botão com o próximo passo. No treinamento, os encarregados fazem um dia completo com uma obra da própria empresa.',
  },
];

// de src/pages/seguranca-e-dados.astro
export const FAQS_SEGURANCA = [
  {
    pergunta: 'Outra empresa pode ver os nossos dados?',
    resposta:
      'Não. Cada empresa tem a sua própria instalação do GEO, com os dados separados. Não é um ambiente compartilhado entre empresas.',
  },
  {
    pergunta: 'A Bússola pode alterar dados sozinha?',
    resposta:
      'Não. Ela só grava algo depois que a pessoa confirma num cartão de confirmação, e só vê o que o perfil da pessoa permite.',
  },
  {
    pergunta: 'Quem decide o que cada pessoa vê?',
    resposta:
      'O administrador do GEO na sua empresa, nos perfis de acesso, com permissões por módulo e ação. Usuários de campo usam o app; usuários administrativos usam o sistema web.',
  },
  {
    pergunta: 'O que acontece se o tablet for perdido?',
    resposta:
      'O acesso é por usuário. O administrador pode desativar o usuário no GEO. O que já tinha sido sincronizado está no servidor da empresa.',
  },
];

// de src/pages/software-gestao-de-obras-eletricas.astro
export interface Pergunta {
  p: string;
  r: string;
  itens?: string[];
  fim?: string;
  link?: { texto: string; href: string };
}

export const FAQS_SOFTWARE: Pergunta[] = [
  {
    p: 'O que é um software de gestão de obras de rede elétrica?',
    r: 'É o sistema que acompanha a obra de rede do projeto à medição: planeja os pontos sobre o projeto, programa as equipes, recebe do campo o apontamento e as fotos, controla material, frota e segurança do trabalho e leva o serviço concluído à cobrança. O GEO, da georedes, faz isso para empreiteiras e prestadoras de rede de distribuição.',
  },
  {
    p: 'Qual o melhor programa para gestão de obras?',
    r: 'Depende do tipo de obra, e o caminho mais seguro é decidir por critérios. Numa obra de rede elétrica, vale perguntar:',
    itens: [
      'O programa organiza a obra pelo ponto do projeto (poste, vão e kit construtivo)?',
      'Planejamento, programação, campo e medição ficam na mesma base, sem recopiar dado?',
      'O app da equipe funciona sem sinal e comprova o serviço com foto, carimbo e APR?',
      'O valor de cada serviço vem do contrato e se mantém até a medição?',
      'Cada pessoa vê só o que o perfil dela permite?',
      'A implantação usa os seus dados e treina a sua equipe com as suas obras?',
    ],
    fim: 'O GEO foi feito para responder sim a essas perguntas na obra de rede de distribuição. Para outros tipos de obra, aplique os mesmos critérios a quem foi desenhado para elas.',
  },
  {
    p: 'Para quem o GEO serve?',
    r: 'Para empreiteiras e prestadoras de serviço de rede elétrica que constroem e mantêm rede de distribuição. No escritório, usam levantador, programador, medição, almoxarife, segurança do trabalho e diretoria; em campo, o encarregado e a equipe, pelo app.',
    link: { texto: 'Quem usa o quê', href: '/para-quem-e/' },
  },
  {
    p: 'O GEO funciona sem internet?',
    r: 'O app de campo funciona. A equipe abre o turno, faz a APR, aponta os pontos e tira as fotos sem sinal. O que foi lançado fica guardado no aparelho e sobe sozinho, uma vez só, na ordem e com a hora em que foi feito, quando a conexão volta.',
    link: { texto: 'App de campo', href: '/app-de-campo/' },
  },
  {
    p: 'Como o GEO faz a medição da obra?',
    r: 'O serviço concluído e ainda não medido entra na fila A medir, com a obra mais valiosa primeiro. A medição pode ser parcial, até hoje, ou por ciclo, até o fim da competência, e usa o valor congelado na programação. Antes de medir, a equipe de medição aprova ou reprova as fotos de cada ponto. Se for preciso desfazer, o estorno pede justificativa e devolve os serviços para nova medição.',
    link: { texto: 'Medição e fechamento', href: '/medicao/' },
  },
  {
    p: 'O GEO substitui a planilha e o WhatsApp?',
    r: 'Substitui o uso deles como sistema da obra: programação, foto, APR, pedido de material e medição passam a ser registros ligados ao ponto da obra. Os dados continuam entrando e saindo por planilha quando você precisar.',
    link: { texto: 'GEO x planilha e WhatsApp', href: '/geo-vs-planilha/' },
  },
  {
    p: 'Quanto tempo leva a implantação?',
    r: 'Depende do tamanho da operação: quantas bases, equipes, contratos e obras em carteira. O prazo é combinado no diagnóstico, antes de começar, e dá para começar por uma base ou um contrato e ampliar depois.',
    link: { texto: 'Como é a implantação', href: '/implantacao/' },
  },
  {
    p: 'Precisamos de alguém de TI?',
    r: 'Não para usar. O sistema web roda no navegador e o app é instalado pelo navegador, sem loja de aplicativos. A instalação dedicada da empresa fica com o nosso time.',
  },
  {
    p: 'A Bússola pode alterar dados sozinha?',
    r: 'Não. Antes de mudar qualquer dado, ela mostra um cartão com o que vai acontecer, e nada é gravado até a pessoa confirmar. Ela também só vê o que o perfil da pessoa permite.',
    link: { texto: 'Conheça a Bússola', href: '/bussola/' },
  },
];

// de src/pages/geo-vs-planilha.astro (usa a mesma Pergunta de cima)
export const FAQS_PLANILHA: Pergunta[] = [
  {
    p: 'O GEO substitui o WhatsApp?',
    r: 'Não substitui a conversa entre as pessoas. Substitui o que o WhatsApp carrega à força: programação, foto, APR e pedido de material passam a ser registros ligados ao ponto da obra, e não mensagens soltas. O que precisa ser provado depois fica no GEO.',
  },
  {
    p: 'Dá para continuar usando planilha?',
    r: 'Dá. Obras, carteira, orçamento previsto e usuários entram no GEO por planilha, conferida linha a linha antes de gravar, e depois os dados entram e saem do GEO por planilha quando você precisar.',
    link: { texto: 'Passo a passo da importação', href: '/ajuda/importar-obras-por-planilha/' },
  },
  {
    p: 'Quanto tempo leva para sair da planilha?',
    r: 'Depende do tamanho da operação: quantas bases, equipes, contratos e obras em carteira. O prazo é combinado no diagnóstico, antes de começar, e dá para começar por uma base ou um contrato e ampliar depois.',
    link: { texto: 'Como é a implantação', href: '/implantacao/' },
  },
  {
    p: 'Como os encarregados aprendem o app?',
    r: 'O app foi desenhado para guiar: a tela Hoje mostra um botão com o próximo passo. No treinamento, os encarregados fazem um dia completo com uma obra da própria empresa.',
  },
  {
    p: 'O app funciona sem sinal?',
    r: 'Funciona. Abrir turno, fazer a APR, apontar os pontos e tirar as fotos não dependem de conexão. O que foi lançado fica no aparelho e sobe sozinho, na ordem e com a hora em que foi feito, quando o sinal volta.',
    link: { texto: 'Como o app trabalha sem sinal', href: '/blog/campo-sem-sinal/' },
  },
  {
    p: 'O que a Bússola muda em relação às planilhas?',
    r: 'Em vez de abrir várias planilhas para saber o que está esperando medição, você pergunta à Bússola, que consulta os dados do GEO e mostra as etapas da consulta. Ela só vê o que o seu perfil permite, e nada é gravado sem a sua confirmação.',
    link: { texto: 'Conheça a Bússola', href: '/bussola/' },
  },
  {
    p: 'E a comparação com outro sistema, e não com a planilha?',
    r: 'A comparação com o GPM, recurso por recurso, está em outra página. Do GPM, ela traz só o que o site público dele mostra, com a data da conferência.',
    link: { texto: 'GEO x GPM', href: '/geo-vs-gpm/' },
  },
];

// de src/pages/para-quem-e.astro
export interface PapelItem {
  slug: string;
  tela: NomeMiniaturaTela;
  titulo: string;
  onde: string;
  texto: string;
  linkTexto: string;
}

export const PAPEIS_PAGINA: PapelItem[] = [
  {
    slug: 'painel',
    tela: 'app-painel',
    titulo: 'Diretoria e gestão',
    onde: 'Web',
    texto:
      'Acompanha produção contra meta, carteira de obras, medição, frota, segurança e financeiro em painéis. Pergunta à Bússola em vez de pedir relatório.',
    linkTexto: 'Painéis da diretoria',
  },
  {
    slug: 'planejamento',
    tela: 'app-planejamento',
    titulo: 'Levantador e projetista',
    onde: 'Web',
    texto:
      'Marca pontos, vãos e kits sobre o PDF do projeto, com ajuda da Bússola na leitura dos pontos numerados.',
    linkTexto: 'Planejamento',
  },
  {
    slug: 'programacao',
    tela: 'app-programacao',
    titulo: 'Programador e supervisor',
    onde: 'Web e app',
    texto:
      'Programa as equipes na agenda, reprograma com motivo e acompanha o dia pelo boletim. No app, vê a situação de cada equipe agora e lança a visita prévia.',
    linkTexto: 'Programação',
  },
  {
    slug: 'app-de-campo',
    tela: 'tablet-hoje',
    titulo: 'Encarregado da equipe',
    onde: 'App',
    texto:
      'Abre o turno, faz a APR, segue o próximo passo, aponta o que foi feito por ponto, tira as fotos pedidas, registra ocorrências e fecha o dia com o relatório já montado.',
    linkTexto: 'App de campo',
  },
  {
    slug: 'medicao',
    tela: 'app-medicao',
    titulo: 'Medição',
    onde: 'Web',
    texto:
      'Revisa fotos, gera medições parciais ou por ciclo, estorna com justificativa, monta o relatório detalhado e o fechamento.',
    linkTexto: 'Medição e fechamento',
  },
  {
    slug: 'almoxarifado',
    tela: 'app-almox',
    titulo: 'Almoxarife',
    onde: 'Web',
    texto:
      'Atende solicitações em quadro, entrega com números de série, registra devoluções e ajustes e confere saldos.',
    linkTexto: 'Almoxarifado',
  },
  {
    slug: 'frota',
    tela: 'app-frota',
    titulo: 'Gestor de frota',
    onde: 'Web',
    texto:
      'Trata pendências do checklist, conduz ordens de serviço, aprova abastecimentos e controla preventiva, pneus, documentos e seguros.',
    linkTexto: 'Frota',
  },
  {
    slug: 'seguranca-do-trabalho',
    tela: 'app-seguranca',
    titulo: 'Técnico de segurança',
    onde: 'Web',
    texto:
      'Faz inspeções, trata desvios, registra eventos e acompanha metas e painéis de acidentalidade.',
    linkTexto: 'Segurança do trabalho',
  },
  {
    slug: 'financeiro',
    tela: 'app-financeiro',
    titulo: 'Financeiro',
    onde: 'Web e e-mail',
    texto:
      'Recebe pedidos de compra e pagamento, aprova ou rejeita, inclusive pelo link no e-mail, e confere documentos fiscais.',
    linkTexto: 'Financeiro',
  },
  {
    slug: 'departamento-pessoal',
    tela: 'app-pessoal',
    titulo: 'Departamento Pessoal',
    onde: 'Web',
    texto:
      'Mantém o quadro de pessoal e conduz descontos em folha do lançamento ao termo assinado.',
    linkTexto: 'Departamento Pessoal',
  },
  {
    slug: 'documentacao',
    tela: 'app-fotos',
    titulo: 'Administrativo de obras',
    onde: 'Web',
    texto:
      'Cadastra obras, uma a uma ou por planilha, anexa documentos, completa fichas As Built e gera documentos.',
    linkTexto: 'Fotos e As Built',
  },
  {
    slug: 'comunicacao',
    tela: 'app-comunicacao',
    titulo: 'Todos',
    onde: 'Web',
    texto:
      'Abrem chamados, leem e confirmam comunicados, recebem notificações e conversam com a Bússola.',
    linkTexto: 'Comunicação',
  },
];

// de src/pages/plataforma.astro
export interface AreaCard {
  slug: string;
  tela: NomeMiniaturaTela;
  nome: string;
  descricao: string;
}

export const AREAS_OBRAS: AreaCard[] = [
  {
    slug: 'planejamento',
    tela: 'app-planejamento',
    nome: 'Planejamento',
    descricao:
      'Pontos, vãos e kits construtivos sobre o PDF do projeto, com o orçamento formado na hora.',
  },
  {
    slug: 'programacao',
    tela: 'app-programacao',
    nome: 'Programação',
    descricao:
      'Agenda por equipe, conflitos sinalizados, projeção da meta e valor congelado ao programar.',
  },
  {
    slug: 'acompanhamento',
    tela: 'app-boletim',
    nome: 'Acompanhamento de campo',
    descricao: 'Boletim das equipes, turnos com APR e o dashboard operacional contra a meta.',
  },
  {
    slug: 'documentacao',
    tela: 'app-fotos',
    nome: 'Fotos e As Built',
    descricao: 'Book de fotos por ponto, revisão antes de medir, As Built e equipamentos.',
  },
  {
    slug: 'medicao',
    tela: 'app-medicao',
    nome: 'Medição e fechamento',
    descricao:
      'Fila a medir, boletim de medição parcial ou por ciclo, estorno com justificativa e relatório detalhado.',
  },
  {
    slug: 'painel',
    tela: 'app-painel',
    nome: 'Painéis da diretoria',
    descricao: 'Produção contra meta, carteira, medição, frota, segurança e financeiro.',
  },
];

export const AREAS_GESTAO: AreaCard[] = [
  {
    slug: 'almoxarifado',
    tela: 'app-almox',
    nome: 'Almoxarifado',
    descricao: 'Solicitação, separação, entrega com número de série, devolução e saldo por obra.',
  },
  {
    slug: 'frota',
    tela: 'app-frota',
    nome: 'Frota',
    descricao: 'Checklist diário, ordens de serviço, preventiva, abastecimento aprovado e telemetria.',
  },
  {
    slug: 'seguranca-do-trabalho',
    tela: 'app-seguranca',
    nome: 'Segurança do trabalho',
    descricao: 'Inspeções, desvios com prazo e responsável, eventos e painéis de acidentalidade.',
  },
  {
    slug: 'financeiro',
    tela: 'app-financeiro',
    nome: 'Financeiro',
    descricao: 'Pedidos com aprovação e valor autorizado, documentos fiscais e contratos.',
  },
  {
    slug: 'departamento-pessoal',
    tela: 'app-pessoal',
    nome: 'Departamento Pessoal',
    descricao: 'Quadro de pessoal e descontos em folha do lançamento ao termo assinado.',
  },
  {
    slug: 'chamados',
    tela: 'app-chamados',
    nome: 'Chamados',
    descricao: 'Atendimento interno por tópico, com filas e prazos de resposta e resolução.',
  },
  {
    slug: 'comunicacao',
    tela: 'app-comunicacao',
    nome: 'Comunicação',
    descricao: 'Mural com “Li e entendi”, notificações no sino e regras de aviso.',
  },
  {
    slug: 'administracao',
    tela: 'app-admin',
    nome: 'Administração',
    descricao: 'Usuários, perfis com permissões finas, sincronismo do app e saúde do sistema.',
  },
];

export const AREAS_CAMPO_IA: AreaCard[] = [
  {
    slug: 'app-de-campo',
    tela: 'tablet-hoje',
    nome: 'App de campo',
    descricao:
      'O dia da equipe: turno, APR, pontos do projeto, fotos com carimbo e relatório, sem sinal.',
  },
  {
    slug: 'bussola',
    tela: 'bussola-chat',
    nome: 'Bússola',
    descricao: 'Responde com os dados que o seu perfil vê, analisa painéis e prepara alterações num cartão que só grava depois da sua confirmação.',
  },
  {
    slug: 'automacoes',
    tela: 'app-automacao',
    nome: 'Automações',
    descricao: 'Editor visual de fluxos com gatilhos, consultas, IA, e-mails e aprovações.',
  },
];
