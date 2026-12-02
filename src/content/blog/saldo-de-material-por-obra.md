---
title: "Saldo de material por obra: entregue, aplicado e devolvido"
seoTitle: "Saldo de material por obra: do pedido à devolução | GEO"
description: "Do pedido à devolução, cada material tem rastro. O saldo por obra é o que foi entregue, menos o que foi aplicado e o que voltou, como novo ou sucata."
resumo: "Do pedido à devolução, cada material tem rastro. O saldo por obra é o que foi entregue, menos o que foi aplicado e o que voltou, como novo ou sucata."
date: "2026-10-13"
categoria: "Almoxarifado"
leitura: 4
autor: "Time de produto do GEO"
tela: "app-almox"
---

<p class="abre">Quanto material foi para a obra 7000001, quanto foi aplicado e quanto voltou para o almoxarifado? Quando não há rastro, ninguém responde com segurança, e o saldo do caminhão da equipe vira palpite.</p>

## A conta do saldo por obra

No GEO, cada obra tem o seu saldo de material, e a conta é uma só:

> Saldo da obra = entregue − aplicado − devolvido.

Entregue é o que o almoxarifado entregou, com os números de série. Aplicado é o que a equipe aplicou na obra. Devolvido é o que voltou ao almoxarifado, como novo ou como sucata. O que sobra é o saldo em campo, que a ficha da obra mostra junto com os materiais dela. No app, a equipe vê o material previsto contra o saldo do caminhão. Na obra, a etapa Materiais cabe ao supervisor e ao almoxarife, e o que sai dela é o material entregue e o saldo da obra.

Um exemplo ilustrativo, com números inventados, da obra 7000001 Jardim das Acácias e da equipe FIC-02, depois do serviço e da devolução:

| Material | Entregue | Aplicado | Devolvido | Saldo da obra |
| --- | --- | --- | --- | --- |
| Chave fusível | 3 | 3 | 0 | 0 |
| Para-raios | 3 | 2 | 1 | 0 |
| Isolador de pino | 10 | 6 | 1 | 3 |
| Transformador 75 kVA | 1 | 1 | 0 | 0 |

A linha dos para-raios mostra o caso mais simples: foram três, dois foram aplicados e um voltou, então o saldo da obra é zero. Nos isoladores, o saldo de 3 indica que ainda há três peças no caminhão da FIC-02. O saldo por obra responde a uma pergunta diferente da do saldo por estoque ou por equipe, que o almoxarifado também mostra, com alerta de saldo negativo e de sucata. O primeiro diz quanto material de cada obra está em campo; os outros dizem o que há em cada estoque ou em cada equipe.

<div data-tela="tablet-hoje" data-legenda="Tela Hoje da FIC-02 no tablet: a obra 7000001 mostra o material que falta no caminhão. Dados fictícios."></div>

## Solicitar com 48 horas de antecedência

O material sai de uma solicitação técnica, que pode ser de material para obra, corretiva, preventiva ou LPT. Ela indica o almoxarifado de atendimento, a equipe, o responsável pelo saque, a data prevista, a OC ou OS e os itens, e pode nascer direto na ficha da obra. A ficha também avisa, entre os pontos de atenção, quando uma obra está com "Nenhum material solicitado".

Na data prevista, o GEO recomenda 48 horas e sinaliza quando o prazo é menor. Na prática, é o tempo de separar o que foi pedido. No exemplo, o supervisor pede os isoladores para a FIC-02 com saque marcado para o dia seguinte, e a solicitação sai com a sinalização de prazo menor que o recomendado.

O acompanhamento pode ser em tabela, em calendário ou em quadro, com as colunas Planejamento, Separação, Entrega & Campo e Recusado. Marcadores indicam as solicitações atrasadas, as com pendência, as sem reserva e as com saque fora da equipe. Quando duas pessoas tentam alterar a mesma solicitação, o sistema protege a edição.

## Entregar com número de série

O atendimento acontece em etapas: planejamento, separação, entrega total ou parcial com os números de série, retirada confirmada. Quando falta algo, o almoxarife registra uma pendência com motivo ou uma rejeição justificada.

No exemplo, a solicitação pedia 12 isoladores e o estoque tinha 10. O almoxarife faz uma entrega parcial de 10 e registra a pendência dos 2 que faltam. O transformador sai com o número de série registrado na entrega. O encarregado, no app, vê "faltam 2" na ficha da obra e sabe quanto ainda precisa chegar.

## Devolver como novo ou como sucata

Terminado o serviço, o que sobrou volta ao almoxarifado pela devolução da obra. A devolução diz se o item volta como novo ou como sucata, traz as séries e é conferida contra o saldo da obra. No exemplo, a FIC-02 devolve um para-raios novo e um isolador quebrado, este como sucata. As duas devoluções entram na conta do saldo da obra. Na conferência, o almoxarife compara o que voltou, série por série, com o saldo da obra, e uma diferença aparece na própria devolução.

O almoxarifado também cuida de transferências entre bases e de entradas e baixas avulsas, com motivo e justificativa. O painel de solicitações mostra o ciclo mediano, o percentual atendido, os atrasos e os gargalos.

Mais sobre o fluxo completo, do pedido ao saldo, na página [Almoxarifado](/almoxarifado/). O dia da equipe, com o saldo do caminhão na ficha da obra, está em [App de campo](/app-de-campo/).
