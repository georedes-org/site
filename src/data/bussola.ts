// Conteúdo da Bússola no site (proposta P6): uma fonte só para a home, /bussola/, /bussola/perguntas/, os blocos dos módulos,
// o JSON-LD e o llms-full.txt. Cada frase vem de frases-para-o-site.md (P4, 19/12/2026); o número entre colchetes é a linha de lá.
import perguntasRaw from './bussola-perguntas.json';

export const DEFINICAO =
  'A Bússola é a assistente de IA do GEO: responde, com os dados que o seu perfil pode ver, sobre obras, medição, almoxarifado, frota, segurança do trabalho e financeiro, e prepara as alterações num cartão que só grava depois da sua confirmação.'; // [1, 2, 23]

export const RODAPE_CONVERSA = 'Vê só o que o seu perfil permite. Nada é gravado sem a sua confirmação.'; // texto real do produto

// ---------------------------------------------------------------- perguntas (JSON escrito e conferido à parte)
export interface Area { id: string; rotulo: string; intro: string }
export interface Pergunta { id: string; area: string; p: string; r: string; tipo: 'consulta' | 'cartao' | 'limite'; tela: string | null; frase: string; status: string }
export interface ModuloPerguntas { slug: string; perguntas: string[] }
export const AREAS = perguntasRaw.areas as Area[];
export const PERGUNTAS = perguntasRaw.perguntas as Pergunta[];
export const MODULOS_PERGUNTAS = perguntasRaw.modulos as ModuloPerguntas[];
export const PERGUNTAS_PUBLICAS = PERGUNTAS.filter((q) => q.status !== 'a-confirmar');
export const idDaPergunta = (texto: string) => PERGUNTAS.find((q) => q.p === texto)?.id;

// ---------------------------------------------------------------- conversas: altura de reserva (px) medida com a conversa em estado final, a ~640 px (desktop) e a ~366 px (celular); ferramentas/medir.mjs
export interface ConversaInfo { id: string; altura: number; alturaM: number; classe?: string }
export const CONVERSAS: Record<string, ConversaInfo> = {
  'papel-diretoria': { id: 'papel-diretoria', altura: 1151, alturaM: 1344 },
  'papel-programacao': { id: 'papel-programacao', altura: 1226, alturaM: 1633 },
  'papel-medicao': { id: 'papel-medicao', altura: 1590, alturaM: 2017 },
  'papel-campo': { id: 'papel-campo', altura: 1073, alturaM: 1073, classe: 'bu--fone' },
  'papel-almoxarifado': { id: 'papel-almoxarifado', altura: 966, alturaM: 1230 },
  'papel-seguranca': { id: 'papel-seguranca', altura: 1101, alturaM: 1444 },
  'cena-agenda': { id: 'cena-agenda', altura: 1308, alturaM: 1504 },
  'cena-atraso': { id: 'cena-atraso', altura: 908, alturaM: 1167 },
  'cena-cancelar': { id: 'cena-cancelar', altura: 730, alturaM: 937 },
  'cena-painel': { id: 'cena-painel', altura: 539, alturaM: 691 },
  'cena-chuva': { id: 'cena-chuva', altura: 780, alturaM: 1022 },
  'cena-plano': { id: 'cena-plano', altura: 1351, alturaM: 1897 },
  'cena-cartao': { id: 'cena-cartao', altura: 1391, alturaM: 1761, classe: 'bu--solto' },
  'cena-projeto': { id: 'cena-projeto', altura: 1112, alturaM: 997 },
  'curta-medicao': { id: 'curta-medicao', altura: 775, alturaM: 881 },
  'curta-almoxarifado': { id: 'curta-almoxarifado', altura: 685, alturaM: 894 },
};

// ---------------------------------------------------------------- abas por papel (home e galeria de /bussola/)
export interface Papel { id: string; rotulo: string; pede: string; termina: string; conv: string; perguntas: string[] }
export const PAPEIS: Papel[] = [
  { id: 'diretoria', rotulo: 'Diretoria', pede: 'Como o mês está contra a meta e onde está o buraco.', termina: 'a CAM-04 programada na 7000005', conv: 'papel-diretoria',
    perguntas: [
      'Como está a carteira de obras hoje?', 'Quantas obras estão paralisadas e por quê?', 'Compare as medições deste mês com as do mês passado', 'Quais obras e programações estão atrasadas?'] },
  { id: 'programacao', rotulo: 'Programação', pede: 'Programar uma equipe e remarcar duas quando chove.', termina: 'FIC-02 programada, com R$ 23.418,00 congelado, e duas equipes remarcadas', conv: 'papel-programacao',
    perguntas: [
      'Mostre a agenda das equipes desta semana', 'Programa a FIC-02 na obra 7000001 de segunda a quarta', 'Remarca a FIC-02 da obra 7000001 para a semana que vem', 'Por que a obra 7000001 atrasou?'] },
  { id: 'medicao', rotulo: 'Medição', pede: 'Quanto falta medir e o que está parado na fila.', termina: 'um chamado aberto para o time de medição', conv: 'papel-medicao',
    perguntas: [
      'Quais medições foram geradas nesta competência?', 'Existe medição estornada na obra 7000001?', 'Compara a planilha que enviei com as medições do GEO', 'Qual o valor medido por base na competência?'] },
  { id: 'campo', rotulo: 'Campo', pede: 'O que falta fazer hoje, perguntado por voz no celular da equipe.', termina: 'uma ocorrência de obra registrada no turno da equipe', conv: 'papel-campo',
    perguntas: [
      'Quais obras estão programadas para a minha equipe hoje?', 'Quais pendências de APR e fotos tenho hoje?', 'Como está o turno da minha equipe hoje?'] },
  { id: 'almoxarifado', rotulo: 'Almoxarifado', pede: 'Se falta material para a obra e o que a equipe tem para devolver.', termina: 'uma solicitação de material para aprovação', conv: 'papel-almoxarifado',
    perguntas: [
      'Quais materiais estão abaixo do estoque mínimo?', 'Quanto material a obra 7000001 recebeu, aplicou e devolveu?', 'Em que nota foi aplicado o medidor de série 0047120?', 'Pede 20 metros de cabo e 1 transformador para a FIC-02, amanhã'] },
  { id: 'seguranca', rotulo: 'Segurança', pede: 'Desvios vencidos, APR do dia e a tratativa de cada um.', termina: 'uma tratativa registrada e um comunicado salvo como rascunho', conv: 'papel-seguranca',
    perguntas: [
      'Quais desvios de SST estão em aberto?', 'Quais turnos estão sem APR concluída hoje?', 'Registra a tratativa do desvio da falta de cone', 'Qual equipe tem mais desvios?'] },
];

// ---------------------------------------------------------------- galeria de /bussola/ (as seis + as cenas das capacidades novas)
export const GALERIA: Papel[] = [
  ...PAPEIS,
  { id: 'agenda', rotulo: 'Agenda', pede: 'A agenda das equipes dentro da conversa, com clique que abre o registro.', termina: 'a ficha da programação aberta, só leitura', conv: 'cena-agenda', perguntas: [] },
  { id: 'atraso', rotulo: 'Por que atrasou?', pede: 'Cruza programação, turno e almoxarifado e diz a causa provável.', termina: 'a programação gravada depois do seu sim', conv: 'cena-atraso', perguntas: [] },
  { id: 'cancelar', rotulo: 'Cancelar', pede: 'Cancelar um pagamento duplicado, com motivo, e a recusa do que já foi aprovado.', termina: 'o pagamento 1193 cancelado', conv: 'cena-cancelar', perguntas: [] },
  { id: 'painel', rotulo: 'Do painel', pede: 'O botão “Analisar com a Bússola” leva o período e os filtros da tela.', termina: 'os botões para abrir as telas certas', conv: 'cena-painel', perguntas: [] },
  { id: 'projeto', rotulo: 'Planejamento', pede: 'No Planejamento, “Planejar com a Bússola” lê a folha e você revisa antes de criar.', termina: '17 pontos e 16 vãos aceitos por você', conv: 'cena-projeto', perguntas: [] },
];

// ---------------------------------------------------------------- tabela "O que ela faz, com cartão" [3 a 11; 18]
export const FAZ: { pedido: string; faz: string; quem: string }[] = [
  { pedido: 'Programar a FIC-02 na obra 7000001', faz: 'Prepara a programação com período, turno, linha viva e os pontos. O valor dos pontos fica congelado ao confirmar.', quem: 'Você, se o seu perfil programa obras' },
  { pedido: 'Remarcar uma ou mais equipes', faz: 'Mostra, campo a campo, o que era e o que passa a ser, e pede o motivo. Mantém os dias já trabalhados e não muda o valor congelado.', quem: 'Você, se o seu perfil programa obras' },
  { pedido: 'Cancelar uma programação', faz: 'Cancela com motivo e libera os pontos para programar de novo.', quem: 'Você, se o seu perfil programa obras' },
  { pedido: 'Registrar uma ocorrência de obra', faz: 'Registra o impedimento no turno (rocha, clima, falta de material, acesso). Recusa antes do cartão se quem pede não é da equipe do turno.', quem: 'Quem está na equipe do turno' },
  { pedido: 'Pedir material ao almoxarifado', faz: 'Prepara a solicitação de material. Ela segue para aprovação, como na tela.', quem: 'Você, e depois quem aprova solicitações' },
  { pedido: 'Cancelar compra, pagamento ou inventário', faz: 'Cancela o que ainda está em aberto e grava o motivo. O que já foi aprovado ou concluído ela não cancela.', quem: 'Quem abriu a solicitação ou quem administra' },
  { pedido: 'Decidir as aprovações pendentes', faz: 'Lista o que espera por você e prepara a decisão de várias solicitações de uma vez: aprovar, aprovar um valor menor ou rejeitar com motivo.', quem: 'Você, a cada cartão' },
  { pedido: 'Tratar um desvio de segurança', faz: 'Registra a tratativa: ação corretiva, prazo e situação do desvio.', quem: 'Você, se o seu perfil trata desvios' },
  { pedido: 'Avisar as equipes por comunicado', faz: 'Escreve o comunicado e salva como rascunho. Quem publica é você, na tela Comunicados.', quem: 'Você publica, em Comunicados' },
  { pedido: 'Abrir ordem de serviço da frota', faz: 'Prepara a ordem de serviço, corretiva ou preventiva, com prioridade e itens.', quem: 'Você, se o seu perfil cuida da frota' },
  { pedido: 'Abrir um chamado', faz: 'Prepara o chamado com tópico, assunto, descrição e prioridade.', quem: 'Você' },
  { pedido: 'Um pedido grande, com várias gravações', faz: 'Monta um plano (“Passo 2 de 3”), abre uma prévia por vez e continua sozinha depois de cada Confirmar.', quem: 'Você, a cada passo' },
];

// ---------------------------------------------------------------- o que ela não faz [Não pode, coluna "O que dizer no lugar"; lista do levantamento]
export const NAO_FAZ: { pedido: string; faz: string }[] = [
  { pedido: 'Gerar ou estornar o boletim de medição', faz: 'Consulta as medições e leva você à tela Medição, onde a ação leva o seu nome.' },
  { pedido: 'Aprovar ou reprovar uma foto', faz: 'A revisão de fotos é da tela Fotos. A Bússola só consulta.' },
  { pedido: 'Abrir o turno ou fazer a APR', faz: 'É do encarregado, no app de campo. A Bússola só lê e responde sobre a APR.' },
  { pedido: 'Publicar um comunicado', faz: 'Salva como rascunho. Quem publica é você.' },
  { pedido: 'Alterar o valor congelado da programação', faz: 'Ao remarcar, o valor congelado não muda. Ela só mostra o valor.' },
  { pedido: 'Registrar ocorrência para quem não é da equipe do turno', faz: 'Recusa já na prévia e diz quem pode registrar, pelo app.' },
  { pedido: 'Cancelar o que já foi aprovado', faz: 'Só cancela compra, pagamento e inventário em aberto. Para o resto, abre a tela certa.' },
  { pedido: 'Responder sem conexão', faz: 'A Bússola do app precisa de sinal. Seus registros de campo continuam salvos no aparelho.' },
  { pedido: 'Gravar sozinha', faz: 'Nenhum cartão grava sem o seu clique. Você decide cada gravação.' },
];

// ---------------------------------------------------------------- controle e segurança, seis cartões [1, 2, 13, 18, 19; rascunho; perfil]
export const CONTROLE: { titulo: string; texto: string }[] = [
  { titulo: 'Perfil', texto: 'A Bússola só vê o que o seu perfil permite. Cada pergunta e cada gravação seguem as permissões da tela equivalente.' },
  { titulo: 'Cartão de confirmação', texto: 'Antes de mudar qualquer dado, a Bússola mostra um cartão com o que vai acontecer. Nada é gravado até você confirmar.' },
  { titulo: 'O registro mudou desde a prévia', texto: 'Se o cadastro mudou entre o cartão e o seu clique, nada é gravado e a Bússola pede para você revisar.' },
  { titulo: 'Rascunho', texto: 'Comunicados saem como rascunho. Quem publica é você, na tela Comunicados.' },
  { titulo: 'Histórico', texto: 'Cada resposta mostra o que foi consultado e quanto tempo levou, e a conversa fica guardada para você continuar depois.' },
  { titulo: 'Quem pode', texto: 'A liberação da Bússola é por perfil, e há um limite de mensagens por hora para cada pessoa. Quem conecta o próprio assistente de IA ao GEO consulta com as suas permissões, e uma gravação só abre um cartão para você confirmar no GEO.' },
];

// ---------------------------------------------------------------- FAQ de /bussola/ (FAQPage)
export const FAQ: { p: string; r: string }[] = [
  { p: 'O que é a Bússola?', r: DEFINICAO },
  { p: 'A Bússola altera dados sozinha?', r: 'Não. Antes de mudar qualquer dado, ela mostra um cartão com o que vai acontecer, e nada é gravado até você confirmar. Cada gravação passa pela sua mão, mesmo num pedido grande com vários passos.' },
  { p: 'Quem pode usar a Bússola?', r: 'Cada pessoa vê o que o perfil dela permite, e cada gravação segue as permissões da tela equivalente. A liberação da Bússola é por perfil.' },
  { p: 'O que ela faz além de responder?', r: 'Programa e remarca equipes, registra ocorrência de obra, pede material, cancela compra, pagamento ou inventário em aberto, decide aprovações, trata desvio de segurança, salva rascunho de comunicado, abre ordem de serviço e chamado. Sempre com cartão.' },
  { p: 'A Bússola gera o boletim de medição?', r: 'Não. Ela consulta as medições e leva você à tela Medição, onde gerar ou estornar leva o seu nome.' },
  { p: 'E se o cadastro mudar entre o cartão e o meu clique?', r: 'Nada é gravado. A ação volta a pendente e a Bússola avisa: “O registro mudou desde a prévia. Revise.”' },
  { p: 'A Bússola funciona sem sinal?', r: 'Não. A Bússola do app precisa de conexão para responder. Os registros de campo continuam salvos no aparelho e sobem quando o sinal volta.' },
  { p: 'De onde vêm os números das respostas?', r: 'Das consultas aos dados do GEO. Cada resposta mostra as etapas que a Bússola percorreu, com o que foi consultado e quanto tempo levou.' },
  { p: 'Posso usar outro assistente de IA com o GEO?', r: 'Pode. Você autoriza um assistente de IA externo compatível a consultar o GEO com as suas permissões e desconecta quando quiser. Se ele for gravar algo, só abre um cartão para você confirmar no GEO.' },
];

// ---------------------------------------------------------------- bloco “Pergunte à Bússola” nas páginas de módulo
export const MODULO_CONVERSA: Record<string, { conv?: string; fecha?: string; tela?: string }> = {
  programacao: { conv: 'cena-chuva', fecha: 'Remarcar duas equipes de uma vez, com o antes e o depois no cartão.' },
  medicao: { conv: 'curta-medicao', fecha: 'Quanto falta medir, e o limite dito com honestidade: o boletim é da tela Medição.' },
  almoxarifado: { conv: 'curta-almoxarifado', fecha: 'Se falta material, o que sobra no estoque e a solicitação pronta para confirmar.' },
  'seguranca-do-trabalho': { conv: 'papel-seguranca', fecha: 'Desvios vencidos, a APR do dia, a tratativa e o rascunho do comunicado.' },
  financeiro: { conv: 'cena-cancelar', fecha: 'Cancelar o pagamento duplicado, com motivo, e a recusa do que já foi aprovado.' },
  acompanhamento: { conv: 'cena-atraso', fecha: 'Por que a obra não andou: programação, turno e almoxarifado cruzados.' },
  painel: { conv: 'cena-painel', fecha: 'O botão “Analisar com a Bússola” leva o período e os filtros do painel.' },
  planejamento: { conv: 'cena-projeto', fecha: 'No Planejamento, “Planejar com a Bússola” lê a folha e você revisa antes de criar.' },
  'app-de-campo': { conv: 'papel-campo', fecha: 'No celular da equipe: o que falta fazer hoje e uma ocorrência registrada no turno.' },
  bussola: { conv: 'cena-agenda', fecha: 'A agenda das equipes dentro da conversa.' },
};

export const perguntasDoModulo = (slug: string) => MODULOS_PERGUNTAS.find((m) => m.slug === slug)?.perguntas ?? [];

// ---------------------------------------------------------------- GEO: JSON-LD de /bussola/ e linhas do llms.txt
const SITE = 'https://georedes.com.br';
export const jsonLdBussola = (faq: { p: string; r: string }[]) => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE}/bussola/#pagina`,
    url: `${SITE}/bussola/`,
    name: 'Bússola: a assistente de IA do GEO',
    description: DEFINICAO,
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'WebSite', name: 'georedes', url: `${SITE}/` },
    about: { '@id': `${SITE}/bussola/#software` },
    mainEntity: { '@id': `${SITE}/bussola/#software` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE}/bussola/#software`,
    name: 'Bússola',
    alternateName: 'Bússola do GEO',
    description: DEFINICAO,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Assistente de IA para gestão de obras de rede elétrica',
    operatingSystem: 'Web; app de campo instalado pelo navegador (Android e iPhone)',
    inLanguage: 'pt-BR',
    isPartOf: { '@type': 'SoftwareApplication', name: 'GEO', url: `${SITE}/` },
    url: `${SITE}/bussola/`,
    featureList: [
      'Responde perguntas sobre obras, medição, almoxarifado, frota, segurança do trabalho e financeiro com os dados que o perfil da pessoa pode ver',
      'Mostra as etapas de cada resposta: o que foi consultado e quanto tempo levou',
      'Prepara alterações num cartão de confirmação e só grava depois da confirmação',
      'Remarca equipes em lote, com o antes e o depois e o motivo',
      'Segue um pedido grande em passos, com uma confirmação por vez',
      'Mostra a agenda das equipes dentro da conversa',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE}/bussola/#perguntas`,
    mainEntity: faq.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })),
  },
];

export const LLMS_TXT_LINHAS = [
  `- [Bússola](${SITE}/bussola/): ${DEFINICAO}`,
  `- [Perguntas que a Bússola responde](${SITE}/bussola/perguntas/): ${PERGUNTAS_PUBLICAS.length} perguntas por área, cada uma com a resposta em uma linha e a marca de quando ela só consulta, de quando prepara um cartão de confirmação e do que ela não faz.`,
];
