// "Resposta curta": duas frases que respondem ao título do post, mostradas antes do texto.
// Os posts abrem com uma cena, e a resposta fica no segundo parágrafo; quem lê (ou extrai) só o
// começo do corpo perderia a resposta. Cada frase repete o que o próprio post diz.
// Post sem entrada aqui não mostra o bloco (os posts novos já abrem com a resposta).
export const RESPOSTAS_CURTAS: Record<string, string> = {
  'valor-congelado':
    'Sim. No GEO o valor de cada serviço é fixado na hora de programar e não muda se a equipe ou a data mudarem. A medição soma os apontamentos concluídos por esse valor.',
  'apr-no-tablet':
    'Sem uma APR concluída no dia, a equipe não aponta serviço. A APR se faz em passos no app, com ou sem sinal, e todos assinam na tela.',
  'campo-sem-sinal':
    'O app de campo guarda no aparelho o dia da equipe e tudo o que ela lança, e envia depois, uma vez só, na ordem e com a hora em que foi feito. O que o servidor recusa vai para o backoffice.',
  'foto-com-carimbo':
    'Cada foto sai do app com obra, ponto, data e GPS. O escritório aprova ou reprova cada uma antes da medição, e só as aprovadas entram no relatório de medição.',
  'planejar-sobre-o-projeto':
    'O levantamento é feito em cima do PDF do projeto: o levantador marca pontos, vãos e kits, e o orçamento da obra se forma na hora. O pré-fechamento ajuda a achar o que faltou.',
  'saldo-de-material-por-obra':
    'O saldo de material de uma obra é o que foi entregue, menos o que foi aplicado e o que voltou ao almoxarifado, como novo ou como sucata. O GEO faz a conta por obra, com o número de série na entrega.',
  'boletim-das-equipes':
    'O Boletim das Equipes mostra, enquanto o dia acontece, a situação de cada equipe, a meta do dia, as APRs pendentes e as equipes programadas que ainda não abriram turno.',
};
