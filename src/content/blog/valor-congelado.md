---
title: "O preço do serviço não muda depois de programado"
seoTitle: "O preço do serviço não muda depois de programado | GEO"
description: "Reprogramar muda a equipe e a data. O valor do serviço fica como foi fixado ao programar, e a medição usa esse mesmo valor."
resumo: "Reprogramar muda a equipe e a data. O valor do serviço fica como foi fixado ao programar, e a medição usa esse mesmo valor."
date: "2026-08-04"
categoria: "Gestão"
leitura: 4
autor: "Time de produto do GEO"
tela: "app-programacao"
---

<p class="abre">Chove na terça, a equipe FIC-02 perde o dia e o programador passa três pontos para a semana seguinte, com outra equipe. Na hora de medir, alguém vai querer saber se o valor desses serviços continua sendo o combinado.</p>

## O que o GEO fixa quando você programa

Programar no GEO é escolher a obra, marcar os pontos e vãos, definir o período, as condições da intervenção (linha viva, desligamento, turno) e a equipe. Ao confirmar, o valor dos serviços fica congelado. A partir daí, é esse valor que conta no realizado e na medição, mesmo que a programação mude de equipe ou de data.

O preço de cada serviço vem do contrato. No [Financeiro](/financeiro/) ficam os contratos com o valor de cada serviço por vigência, e esse cadastro alimenta os kits, o orçamento da obra e a medição.

Sem um momento em que o valor fica fixado, o mesmo serviço pode aparecer com um preço no planejado e com outro na cobrança, e a diferença precisa ser explicada depois. Com o congelamento, o serviço programado tem um preço só, do início ao fim.

O valor passa por três momentos no caminho da obra:

1. No planejamento, o levantador aplica kits a pontos e vãos, e o orçamento da obra se forma na hora, com o preço do contrato.
2. Na programação, o valor dos serviços escolhidos fica congelado.
3. Na medição, o sistema soma os apontamentos concluídos pelo valor congelado.

## Um exemplo com a obra 7000001

Os números a seguir são inventados, só para mostrar a conta. Na obra 7000001 Jardim das Acácias, o programador cria uma programação para a equipe FIC-02, de terça a quinta, com os pontos 14, 15 e 16. Antes de confirmar, o GEO mostra a projeção da equipe: capacidade por dia, dias úteis, meta do período, o que já está programado, o que esta programação acrescenta e o percentual da meta. Ele confirma, e o valor fica congelado.

| Ponto | Serviço | Valor congelado |
| --- | --- | --- |
| 14 | Kit TR 75 kVA | R$ 9.946,00 |
| 15 | Estrutura N3 | R$ 7.840,00 |
| 16 | Poste DT 11 m | R$ 5.632,00 |
| **Total da programação** |  | **R$ 23.418,00** |

Na terça, chove o dia inteiro. O programador abre a agenda da semana seguinte, onde as marcas de conflito e de equipe livre mostram quem pode assumir o trabalho, e reprograma para a FIC-04, de terça a quinta. Informa o motivo: "Chuva". Equipe e período mudam, e o valor congelado continua R$ 23.418,00. O histórico guarda a equipe de origem e a de destino, o período antigo e o novo, quem alterou e o motivo. A FIC-04 recebe a programação no app, também sem sinal, com aviso de que ela mudou, e o encarregado já sabe o que vai fazer e onde.

## O que a medição faz com o valor fixado

A regra do produto é curta:

> O valor da medição é a soma dos apontamentos pelo valor congelado na programação.

No exemplo, a FIC-04 conclui os pontos 14 e 15 e deixa o 16 para depois. Numa medição parcial, até hoje, a conta é R$ 9.946,00 + R$ 7.840,00, que dá R$ 17.786,00. O ponto 16, R$ 5.632,00, fica pendente. Se o trabalho tivesse sido feito pela FIC-02, na data original, o valor medido seria o mesmo. O mesmo valor aparece no programado × realizado do detalhe da programação, e qualquer diferença entre os dois vem do trabalho que foi feito ou ficou por fazer.

<div data-tela="app-medicao" data-legenda="Medição da obra 7000001: a fila A medir e o boletim da obra, com cada serviço pelo valor congelado. Dados fictícios."></div>

<aside class="nota"><p>A medição pode ser parcial, até hoje, ou por ciclo, até o fim da competência. Nos dois casos o valor de cada serviço vem do que foi congelado na programação. Para corrigir uma medição, o estorno com justificativa devolve os serviços para nova medição e mantém o histórico.</p></aside>

## O que fica registrado quando o plano muda

Reprogramar pede um novo período ou uma nova equipe e um motivo, sem mudar o valor congelado. Cancelar também pede motivo, e os itens voltam a pendentes.

O histórico de programação mostra cada criação, edição, reprogramação, cancelamento e exclusão, em linha do tempo ou em tabela. O Painel de Programação soma as reprogramações, mostra por que a agenda muda (motivos como chuva ou pedido da supervisão) e lista as obras que mais mudaram. Para ver uma obra específica, abra o detalhe da programação: o programado × realizado, a edição, a reprogramação, o cancelamento e o histórico completo ficam no mesmo lugar. Mais sobre a agenda em [Programação](/programacao/) e sobre o fechamento do mês em [Medição](/medicao/).
