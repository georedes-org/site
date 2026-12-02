---
title: "Monte um resumo semanal de desvios por e-mail, sem programar"
seoTitle: "Resumo semanal de desvios por e-mail sem código | GEO"
description: "Passo a passo no editor visual de Automações: toda segunda às 7h, o GEO lista os desvios em aberto, a Bússola resume e o e-mail chega aos supervisores."
resumo: "Passo a passo no editor visual de Automações: toda segunda às 7h, o GEO lista os desvios em aberto, a Bússola resume e o e-mail chega aos supervisores."
date: "2026-11-10"
categoria: "Tutorial"
leitura: 5
autor: "Time de produto do GEO"
tela: "app-automacao"
---

<p class="abre">Segunda-feira, 7h. Os supervisores precisam saber quais desvios de segurança continuam abertos e quais já passaram do prazo. Este tutorial monta essa rotina no editor de Automações, sem escrever código, em seis blocos ligados num canvas.</p>

## O que vamos montar

O desvio é uma não conformidade encontrada numa inspeção de segurança, com responsável e prazo. A automação do tutorial faz quatro coisas toda segunda-feira: lista os desvios em aberto, entrega a lista à Bússola para resumir, escolhe os supervisores e envia o resumo por e-mail. Em Segurança do trabalho, a visão de gestão já separa os desvios sem responsável, sem prazo e vencidos. O resumo desta automação leva o recorte dos vencidos até a caixa de e-mail dos supervisores.

O editor organiza os blocos em grupos: Gatilhos; Controle; Dados do GEO; Tratar dados; Inteligência artificial; Pessoas, avisos e aprovações; e Integrações. O tutorial usa blocos de cinco deles. Os dados do exemplo são fictícios.

<div data-tela="app-seguranca" data-legenda="Desvios em Segurança do trabalho: a lista que a automação lê toda segunda-feira. Dados fictícios."></div>

## Passo a passo

Cada passo coloca um bloco no canvas e o liga ao anterior, na ordem em que as coisas devem acontecer.

1. Abra Automações e crie um fluxo novo. Dê um nome que diga o que ele faz, como "Resumo semanal de desvios".
2. Coloque o gatilho Agenda, do grupo Gatilhos, e configure a recorrência: toda segunda-feira, às 7h.
3. Ligue ao gatilho o bloco Desvios em aberto, do grupo Dados do GEO. Ele traz a lista dos desvios em aberto.
4. Se quiser organizar a lista, passe por blocos de Tratar dados: ordenar por prazo, agrupar por base e calcular o total. Deixe as contas para esses blocos e o texto para a IA.
5. Ligue o bloco Resumir, do grupo Inteligência artificial, que usa a Bússola. Diga ao bloco o que o resumo precisa destacar, por exemplo: "Agrupe por base e gravidade e destaque os vencidos".
6. Em Pessoas, avisos e aprovações, use Escolher destinatários por regra e defina que o resultado vai para os supervisores.
7. Termine com Enviar e-mail. Coloque um assunto claro, como "Desvios em aberto da semana", e o resumo da Bússola no corpo da mensagem.

Cada bloco entrega ao seguinte o que produziu, e o resumo parte da lista que o bloco de desvios devolveu.

<aside class="nota"><p>Um exemplo do que o e-mail pode dizer, com texto ilustrativo: "23 desvios em aberto, 5 vencidos. A base Norte concentra 9, a maioria de sinalização da área. Os vencidos estão com dois supervisores."</p></aside>

## Teste antes da primeira segunda-feira

O grupo Gatilhos tem também o bloco Executar manualmente. Ele serve para rodar o fluxo na hora, sem esperar a segunda-feira, e ver se o e-mail sai como você pretende. Faça isso com você mesmo como destinatário, antes de colocar os supervisores.

Cada execução fica registrada com o caminho percorrido, e é nesse registro que você confere o que aconteceu. Numa execução de segunda-feira, ele pode mostrar algo assim (os horários são ilustrativos):

| Hora | Passo | Resultado |
| --- | --- | --- |
| 07:00:00 | Agenda | Disparou no horário |
| 07:00:02 | Desvios em aberto | 23 desvios lidos |
| 07:00:14 | Bússola resume | Resumo pronto |
| 07:00:15 | Escolher destinatários | 4 supervisores |
| 07:00:18 | Enviar e-mail | E-mails enviados |

Se alguém não recebeu o e-mail, o caminho percorrido mostra por quais blocos o fluxo passou naquela execução.

## Variações que usam os outros blocos

Os blocos dos outros grupos permitem refinar o fluxo sem programar. Algumas ideias, todas com blocos que já existem:

- Não mandar e-mail vazio. Depois de Desvios em aberto, um bloco Condição verifica se a lista tem itens. Se não tiver, o bloco Encerrar interrompe o fluxo.
- Enviar só a quem precisa. A regra de Escolher destinatários pode ser mais estreita, como os supervisores das bases que têm desvio vencido.
- Pedir uma leitura antes do envio. O bloco Pedir aprovação, do grupo Pessoas, avisos e aprovações, pode colocar uma pessoa no meio do caminho.
- Ser avisado se algo falhar. Crie uma segunda automação com o gatilho "quando outra automação falha" e um bloco Avisar pessoas apontando para você.

As metas de inspeção da semana também são um bloco do grupo Dados do GEO. Uma segunda automação, com o mesmo desenho, pode resumir como está o cumprimento dessas metas.

O e-mail resume, e o tratamento dos desvios continua em Segurança do trabalho, onde cada responsável tem a visão "meus desvios" e pode tratar vários de uma vez, em lote.

A página [Automações](/automacoes/) descreve todos os grupos de blocos. Os desvios e as metas ficam em [Segurança do trabalho](/seguranca-do-trabalho/), e a assistente que escreve o resumo está em [Bússola](/bussola/).
