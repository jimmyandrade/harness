---
name: publicar-produto-fisico-na-blackzap
description: Publica, atualiza e tira do ar um produto físico no portal de lojistas da BlackZAP, com a campanha, a subcategoria única e o preço de oferta. Usada quando o produto do registro vai ao portal ou precisa de correção lá. NÃO serve para cadastrar o produto, registrar o preço, sincronizar estoque nem publicar em outro canal.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - publicar-produto-fisico
    - registrar-preco-de-produto-fisico
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Publicar produto físico na BlackZAP

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na de `publicar-produto-fisico`, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Propriedade da campanha ativa do canal` diz o código da campanha em que o canal vende agora. O nome dela é do negócio. Vazia: pergunte uma vez e recomende o campo, sem criar a propriedade.
"Propriedade da campanha ativa do canal": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Siga `publicar-produto-fisico` em tudo que vale para todo canal: o registro como fonte, a informação do registro levada ao canal, o campo vazio perguntado, a busca antes de criar, o tamanho, o preço, o limite de fotos e a conferência depois de gravar. A BlackZAP é o canal `blackzap` dela, e esta habilidade traz só o que é da BlackZAP.

### Passo 2

A BlackZAP vende por campanha, e a mesma loja serve a todas. Leia o código da campanha na `Propriedade da campanha ativa do canal`, na página do canal, e passe-o ao adaptador. Produto de campanha passada volta desligado na nova: é existente, e entra pelo `activate`, nunca pelo `create`.

Cada produto aceita uma só subcategoria, que decide onde a oferta aparece no bot. Escolha com a pessoa, entre as da categoria, e mostre a troca antes de gravar.

O `price` é o preço cheio e o `offerPrice` é o da oferta, com o `discountPercent` entre os dois. A oferta é da campanha: pergunte o valor quando o registro não o tiver.

O nome tem até 120 caracteres, e o portal não tem SKU nem estoque.

### Passo 3

O `deactivate` desliga a oferta só na campanha configurada. Encerrar em todas as campanhas pede um `deactivate` por campanha.

### Passo 4

A pessoa entra no portal. Fora do navegador, o token vem por `BLACKZAP_TOKEN`; na página do portal, o adaptador usa a sessão dela, e o agente nunca lê o token.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Produto de campanha passada criado de novo

Se você usar o `create` para um produto que já esteve numa campanha, o portal fica com um duplicado.

1. Procure o produto antes de criar.
2. Existente: use o `activate` na campanha atual.

### Oferta inventada

Se você gravar um `offerPrice` que a pessoa não deu, a campanha vende por um valor que ninguém decidiu.

1. Leia a oferta no registro.
2. Sem ela, pergunte o valor.

### Token lido para chamar de fora

Se você copiar o token da sessão do portal, expõe uma credencial que a pessoa não entregou.

1. Chame de dentro da página, com a sessão dela.
2. Fora do navegador, o token vem por `BLACKZAP_TOKEN`.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### coloque o Colete Asa Curta na campanha de hoje

Li o código da campanha na página do canal e procurei o produto no portal: ele já esteve na campanha passada e voltou desligado. Usei o `activate` na campanha atual, sem o `create`. O registro não tinha o preço de oferta, então perguntei o valor antes de gravar o `offerPrice`.

## Casos-limite

- A campanha ativa não está registrada no canal: pergunte uma vez e recomende o campo, sem criar a propriedade.
- A subcategoria muda numa atualização: mostre a troca e espere o sim.
- O produto está em várias campanhas: um `deactivate` por campanha.

## Pegadinhas

- O portal parece ter SKU e estoque, como outros canais. Ele não tem nenhum dos dois.
- O produto de campanha passada parece inexistente. Ele existe, desligado, e entra pelo `activate`.
- Desligar a oferta parece encerrá-la. O `deactivate` vale só na campanha configurada.

## Scripts disponíveis

- `../publicar-produto-fisico/scripts/blackzap.js`: o adaptador do portal de lojistas da BlackZAP, com as operações da porta e mais `list`, `findByName` e `activate`.

1. Rode `node blackzap.js <operação>` com o token por `BLACKZAP_TOKEN`, ou, de dentro do portal, chame o adaptador com `configure({ program })`.
2. Leia `unexpected` depois de cada `update`.
