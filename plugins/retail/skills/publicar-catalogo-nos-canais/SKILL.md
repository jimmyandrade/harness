---
name: publicar-catalogo-nos-canais
description: Publica em lote, nos canais de venda da loja, os produtos ativos que faltam neles, com os em estoque antes, e etiqueta o que foi corrigido. Usada quando produtos não aparecem num canal ou no catálogo para marcar num post. NÃO serve para um produto só, ativar rascunho nem configurar o canal.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.2"
  related:
    - auditar-publicacao-do-produto
    - contornar-falha-de-ferramenta
    - evoluir-habilidade
    - publicar-produto-fisico-na-shopify
---

# Publicar catálogo nos canais

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Canais de venda` lista os canais em que todo produto deve estar. Vazio, valem todos os canais instalados na loja.
"Canais de venda": []
# `Etiqueta da auditoria` é o começo da etiqueta comum a todo produto corrigido. A data da execução, no formato AAAA-MM-DD, vem depois dela.
"Etiqueta da auditoria": "auditoria-canais"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Siga `auditar-publicacao-do-produto` para o catálogo inteiro. Ela devolve, por produto, o status, o estoque e os canais que faltam.

Anote os canais que faltam em cada produto antes de publicar qualquer um. Depois da publicação a loja não mostra mais o que faltava, e a etiqueta do Passo 5 depende disso.

### Passo 2

Monte os lotes e confira cada nome contra a auditoria:

- [ ] Primeiro lote: produto ativo, com estoque e fora de algum canal.
- [ ] Segundo lote: produto ativo, sem estoque e fora de algum canal.
- [ ] Fora dos lotes: rascunho e arquivado. A resposta diz o nome de cada um, e ativar segue `publicar-produto-fisico-na-shopify`.

O pedido para publicar o catálogo em todos os canais já é o sim para os dois lotes. Se a pessoa pediu só a auditoria, mostre os lotes e espere o sim.

### Passo 3

Publique o primeiro lote e só depois o segundo, pelo meio que `contornar-falha-de-ferramenta` indicar. Inclua nos canais que faltam, sem tirar o produto de canal nenhum.

```mermaid
flowchart LR
  A[Endereço de publicação em massa com os ids do lote] --> B{A janela diz a quantidade do lote?}
  B -->|não| C[Cancele e refaça a seleção]
  B -->|sim| D[Marque os canais] --> E[Incluir produtos] --> F[Recarregue a lista e releia a contagem]
```

No painel, abra a janela pelo endereço com os ids, e não pelo menu da lista: nele, Excluir produtos e Excluir dos canais de vendas ficam ao lado de Incluir nos canais de vendas.

### Passo 4

Confira o resultado em dois lugares: a contagem de canais de cada produto na loja, com a página recarregada, e o destino de cada canal que a sessão consegue ler, como o catálogo da rede social.

Leia o aviso de cada canal na loja. Um canal com erro de configuração aceita o produto e não o entrega: diga o texto do erro, que os produtos não chegam lá e que a configuração é da pessoa.

O aplicativo de celular pode demorar a mostrar o produto que o catálogo já tem. Diga a hora em que o produto entrou no catálogo, peça uma nova busca depois e não publique de novo.

### Passo 5

Ponha em cada produto corrigido, inclusive o que foi corrigido antes na mesma conversa, duas etiquetas da loja, em ASCII e kebab-case:

1. A `Etiqueta da auditoria` com a data, igual em todos, para achar o conjunto por um filtro.
2. A do que faltava até a data da correção, como `faltava-<canais>-ate-<AAAA-MM-DD>`, igual nos produtos com a mesma falta. Sem a data, quem lê depois entende que ainda falta.

Antes, veja as etiquetas que a loja já usa e siga a convenção delas. A etiqueta é acrescentada, e nenhuma existente sai. Produto que já estava completo não recebe etiqueta.

Depois, filtre a loja por cada etiqueta, compare a quantidade com a do lote e abra a página pública de um produto para confirmar que a etiqueta não aparece a quem compra.

### Passo 6

Responda com a quantidade de cada lote, os produtos por tipo de falta, o link do filtro da etiqueta comum, os produtos que ficaram de fora e cada canal que não entrega.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Só o produto citado corrigido

Se você publicar só o produto que a pessoa não achou, os outros com a mesma falta aparecem um a um, a cada post.

1. Audite o catálogo inteiro na primeira queixa.
2. Corrija os que têm a mesma falta no mesmo pedido, quando ele cobre o catálogo.

### Falta não anotada

Se você publicar antes de anotar o que faltava, a etiqueta só diz que algo mudou.

1. Leia os canais de cada produto incompleto antes do primeiro lote.
2. Escreva a etiqueta a partir dessa anotação, nunca de memória.

### Canal ligado dado como entregue

Se você disser que o produto está num canal porque a loja o marca como ligado, a pessoa procura nele uma peça que nunca chegou.

1. Leia o aviso de configuração do canal.
2. Confira o destino e diga o canal que não pôde ser lido.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### garanta que todos os produtos estejam em todos os canais, os em estoque primeiro, e tagueie os que tinham problema

De 101 produtos, 22 ativos estavam fora de algum dos 7 canais. Anotei o que faltava em cada um, publiquei 20 com estoque e depois 2 sem, e reli a contagem. O catálogo da rede social passou a ter os 22.

Cada produto recebeu a etiqueta da auditoria com a data e a do que faltava até aquele dia, como `faltava-tiktok-ate-2026-12-28`. Quatro rascunhos ficaram de fora, com o nome na resposta. Um canal mostrava que o aplicativo não estava configurado, e avisei que nada chega a ele até a configuração.

## Casos-limite

- Dois produtos têm o mesmo nome: separe-os pelo id e não os inclua num lote pelo nome.
- A linha de um produto não foi lida inteira: abra o produto e não o conte como completo.
- A pessoa tirou um produto de um canal de propósito, e isso está registrado: deixe-o fora do lote e diga qual é.
- A loja mostra uma página por vez: leia todas antes de montar os lotes.

## Pegadinhas

- Um produto novo parece entrar sozinho em todos os canais. Ele pode nascer só em alguns, e a loja não avisa.
- O produto ativo e à venda na loja virtual parece disponível para marcar num post. A marcação lê o catálogo da rede social, que só recebe o que está ligado naquele canal.
- A lista mostra quantos canais o produto tem, e não quais. Os nomes ficam na janela de publicação de cada produto.
- A contagem da lista continua antiga logo depois da publicação em massa. Recarregue antes de concluir que falhou.
- O filtro da lista parece casar a etiqueta inteira. Ele casa também o começo dela: `faltava-tiktok` traz o produto que só tem `faltava-tiktok-ate-2026-12-28`. Para saber se uma etiqueta saiu, leia a página do produto.

## Scripts disponíveis

- `scripts/catalog_channels.js`: lê a lista de produtos do painel da Shopify em português, separa os lotes e monta os endereços de publicação e de etiqueta em massa. Não grava nada.

1. Na lista de produtos do painel, com a coluna de canais de vendas à mostra, envie o arquivo pela chamada de JavaScript do navegador e rode `catalogChannels.read()` em cada página.
2. Rode `catalogChannels.lots(linhas, <total de canais>)`. Abra cada produto de `unread`.
3. Abra o endereço de `catalogChannels.publishAddress("<loja>", ids)` e, no Passo 5, o de `catalogChannels.tagAddress("<loja>", ids)`.
