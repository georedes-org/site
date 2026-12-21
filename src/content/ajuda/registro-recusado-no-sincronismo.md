---
title: "Tratar um registro recusado no sincronismo"
seoTitle: "Tratar um registro recusado no sincronismo | Ajuda do GEO"
description: "Veja o que significa um registro do app recusado pelo servidor e como resolvê-lo na tela de Sincronismo, com o reenvio."
resumo: "Veja o que significa um registro do app recusado pelo servidor e como resolvê-lo na tela de Sincronismo, com o reenvio."
date: "2026-11-18"
categoria: "Administração"
ordem: 1
onde: "Sistema web e app"
autor: "Time de produto do GEO"
---

<p class="abre">O servidor pode recusar um registro que a equipe lançou sem sinal. Nenhum dado se perde: o caso vai para o backoffice, que o resolve na tela de Sincronismo, em Administração.</p>

## O que aconteceu

O app de campo guarda o que a equipe lança sem sinal e envia quando a conexão volta. Às vezes, o servidor recusa um registro nesse envio. O exemplo do GEO é a programação cancelada enquanto a equipe estava sem sinal: ao reconectar, o servidor recusa o que a equipe lançou sobre uma programação que já não existe.

Em campo, o app mostra o motivo da recusa. A equipe não precisa tratar o caso: ele segue para o backoffice.

## Resolver um registro recusado

1. No sistema web, abra Administração e vá à tela de Sincronismo.
2. Localize o registro do app que o servidor recusou.
3. Leia o que aconteceu. A tela explica por que o servidor recusou.
4. Leia o que fazer. A tela indica o caminho para aquele caso.
5. Faça o que a tela indica e use o reenvio do registro.

<aside class="nota"><p>Cada registro recusado traz três informações na tela de Sincronismo: o que aconteceu, o que fazer e o reenvio. Siga a orientação de cada caso.</p></aside>

## Exemplo: programação cancelada

O programador cancela a programação de uma obra e informa o motivo. Os itens voltam a pendentes. A equipe, sem sinal, não sabe do cancelamento e aponta um ponto dessa obra. Quando a conexão volta, o servidor recusa o apontamento, porque a programação não existe mais.

O app mostra o motivo à equipe, e o registro aparece no Sincronismo para o backoffice. Como nada se perde, quem resolve trabalha com o registro completo e segue o que a tela indica para aquele caso.

Para entender o que o app faz sem conexão, veja [Trabalhar sem sinal no app de campo](/ajuda/trabalhar-sem-sinal/). Para o cancelamento em si, veja [Reprogramar ou cancelar uma programação com motivo](/ajuda/reprogramar-com-motivo/). A visão geral da Administração está em [Administração](/administracao/).

O post [Como o app de campo trabalha sem sinal do começo ao fim](/blog/campo-sem-sinal/) mostra de onde vem esse registro, do aparelho ao servidor.
