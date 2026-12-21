---
title: "Como o app de campo trabalha sem sinal do começo ao fim"
seoTitle: "Como o app de campo trabalha sem sinal | Blog do GEO"
description: "O dia da equipe roda no aparelho. Quando o sinal volta, tudo sobe uma vez só, na ordem e na hora feita. Recusas vão para o backoffice."
resumo: "O dia inteiro da equipe roda no aparelho. Quando a conexão volta, tudo sobe uma vez só, na ordem, com a hora em que foi feito. O que o servidor recusa vai para o backoffice."
date: "2026-09-01"
categoria: "Campo e segurança"
leitura: 4
autor: "Time de produto do GEO"
tela: "campo-celulares"
---

<p class="abre">No trecho rural da obra, o sinal do celular some às 9h12 e só volta depois do almoço. A equipe FIC-02 continua trabalhando. É nesse ponto que muito aplicativo trava e o encarregado volta para o papel.</p>

## O dia inteiro fica no aparelho

O app de campo do GEO é instalado pelo navegador, sem loja de aplicativos, em Android e iPhone, e a maior parte do uso é em tablet. Ele guarda no aparelho o que a equipe precisa para o dia e tudo o que ela lança. A sessão não cai por falta de rede: só termina quando a pessoa sai.

Com isso, cada passo do dia funciona sem conexão. A equipe abre o turno, faz a [APR em passos](/blog/apr-no-tablet/), aponta o que foi feito em cada ponto e tira as fotos pedidas. O app entrega a programação à equipe, também sem sinal, com aviso quando ela muda. Quem quiser ir além do programado vê outros pontos da mesma obra ainda sem programação, mesmo sem conexão. O checklist diário do veículo, com fotos, e o pedido de abastecimento, com a foto do painel, também fazem parte do dia da equipe no app.

O app foi desenhado a partir do dia real da equipe: ele pré-preenche o que já se sabe e guia cada passo, e a falta de sinal não o trava em nenhum deles.

## Um dia com o sinal que vai e volta

O exemplo a seguir é ilustrativo, com horários e obra inventados. A FIC-02 trabalha na obra 7000001 Jardim das Acácias, e o tablet fica sem sinal das 9h12 até depois do almoço.

| Hora | O que a equipe faz | Onde o registro fica |
| --- | --- | --- |
| 07:31 | Foto "antes" do ponto 14 | Sobe na hora, ainda com sinal |
| 09:12 | O tablet perde o sinal | A equipe segue trabalhando |
| 09:58 | Foto "durante" do ponto 14 | No tablet |
| 10:30 | Aponta o ponto 14 com Tudo feito | No tablet |
| 10:42 | Foto "depois" do ponto 14, com carimbo | No tablet (3 registros guardados) |
| 13:05 | A conexão volta | Os 3 registros sobem sozinhos |

Entre 9h12 e 13h05, o encarregado trabalhou do mesmo jeito. Não ligou nenhum "modo offline" e não anotou nada à parte para digitar depois.

<div data-tela="tablet-hoje" data-legenda="Tela Hoje no tablet da FIC-02: o próximo passo, as obras do dia e o aviso de registros guardados no aparelho. Dados fictícios."></div>

## O que acontece quando a conexão volta

O que foi lançado sem sinal sobe sozinho, uma vez só, na ordem em que foi feito e com a hora em que foi feito. A ordem importa num app em que o apontamento só existe depois da APR e a APR só existe depois do turno aberto. A hora importa para o escritório: a foto do ponto 14 chega às 13h05, mas continua guardando que foi tirada às 10h42, e é essa hora que vale no registro. Cada foto guarda quando foi tirada e quando foi lançada, por quem, as coordenadas, o item, a legenda e a etapa.

O apontamento do ponto 14 também chega às 13h05 e traz a hora em que a equipe o fez, 10h30. A revisão de fotos recebe a foto "depois" com o carimbo de obra, ponto, data e GPS, como descreve o texto sobre [a foto com carimbo](/blog/foto-com-carimbo/).

## Quando o servidor recusa um registro

Às vezes o que a equipe lançou sem sinal deixa de fazer sentido no escritório enquanto ela estava desconectada. Um exemplo: a programação foi cancelada, com motivo, e a equipe só descobre ao reconectar.

Na mesma obra, às 11h, o programador cancela a programação dos pontos 15 e 16, e o tablet da FIC-02, sem sinal, não fica sabendo. Às 12h40, a equipe aponta o ponto 15. Quando a conexão volta, o servidor recusa o apontamento, porque a programação não existe mais.

Nesse caso, o app mostra o motivo da recusa e o caso vai para o backoffice resolver, sem perda de dado. O que a equipe lançou continua guardado. Em [Administração](/administracao/), a tela de Sincronismo lista os registros do app que o servidor recusou, com o que aconteceu, o que fazer e a opção de reenviar. Quem resolve o caso do ponto 15 é o backoffice, com o registro inteiro à frente.

No GEO, quem está em campo executa e registra, e quem está no escritório programa e analisa. O que o campo registra sem sinal é o mesmo registro que o escritório analisa depois. A página [App de campo](/app-de-campo/) descreve o dia da equipe do turno ao relatório diário.
