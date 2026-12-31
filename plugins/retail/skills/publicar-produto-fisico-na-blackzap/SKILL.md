---
name: publicar-produto-fisico-na-blackzap
description: Publica, atualiza e tira do ar um produto físico no portal de lojistas da BlackZAP, com a campanha, a subcategoria única e o preço de oferta. Usada quando o produto do registro vai ao portal ou precisa de correção lá. NÃO serve para cadastrar o produto, registrar o preço, sincronizar estoque nem publicar em outro canal.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.2"
  related:
    - publicar-produto-fisico
    - cadastrar-foto-de-moda
    - tratar-foto-de-moda
    - recortar-fundo-de-imagem
    - registrar-preco-de-produto-fisico
---

# Publicar produto físico na BlackZAP

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na de `publicar-produto-fisico`, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Propriedade da campanha ativa do canal` diz o código da campanha em que o canal vende agora. O nome dela é do negócio. Vazia: pergunte uma vez e recomende o campo, sem criar a propriedade.
"Propriedade da campanha ativa do canal": ""
```

## Instruções

As habilidades dos plugins `fashion` e `photos` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Siga `publicar-produto-fisico` em tudo que vale para todo canal: o registro como fonte, a informação do registro levada ao canal, o campo vazio perguntado, a busca antes de criar, o tamanho, o preço, o limite de fotos e a conferência depois de gravar. A BlackZAP é o canal `blackzap` dela, e esta habilidade traz só o que é da BlackZAP.

### Passo 2

A BlackZAP vende por campanha, e a mesma loja serve a todas. Leia o código da campanha na `Propriedade da campanha ativa do canal`, na página do canal, e passe-o ao adaptador. Produto de campanha passada volta desligado na nova: é existente, e entra pelo `activate`, nunca pelo `create`.

Cada produto aceita uma só subcategoria, que decide onde a oferta aparece no bot. Escolha com a pessoa, entre as da categoria, e mostre a troca antes de gravar.

O `price` é o preço cheio e o `offerPrice` é o da oferta, com o `discountPercent` entre os dois. A oferta é da campanha: pergunte o valor quando o registro não o tiver.

O portal mostra a foto sobre o fundo da página da loja, então ela é um PNG com fundo transparente: nenhuma foto com fundo, nem a principal do registro, segue ao portal. Escolha na fonte das fotos a de produto isolado com `transparente` no nome, como `cadastrar-foto-de-moda` registra, e confira o canal alfa antes de enviar. Produto sem essa versão fica sem foto no portal: diga que falta e peça o PNG transparente a `tratar-foto-de-moda`.

Com o PNG em mãos, suba-o você mesma, sem deixar o passo com a pessoa nem esperar o pedido: na aba do portal em que ela já está logada, abra a edição do produto (o lápis em Ações), selecione a imagem e salve as alterações. Um produto que já tem foto a troca pelo mesmo caminho.

Depois de gravar, abra a página pública da loja e confira que cada produto mostra a foto e que o fundo dela se mistura ao da página. O ícone de caixa no lugar da imagem é produto sem foto gravada.

O nome tem até 120 caracteres, e o portal não tem SKU nem estoque.

### Passo 3

O `deactivate` desliga a oferta só na campanha configurada. Encerrar em todas as campanhas pede um `deactivate` por campanha.

### Passo 4

A pessoa só entra no portal: o login é dela, e tudo o que vem depois, como subir a foto, é do agente. Fora do navegador, o token vem por `BLACKZAP_TOKEN`; na página do portal, o adaptador usa a sessão dela, e o agente nunca lê o token.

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

### Foto com fundo no portal

Se você enviar a foto principal do registro, ela aparece na loja como um retângulo de fundo diferente do da página.

1. Use o PNG transparente de produto isolado.
2. Sem ele, não envie outra: diga que falta, siga `recortar-fundo-de-imagem` e, se o recorte não passar, peça o tratamento.

### Foto deixada para a pessoa subir

Se você terminar dizendo que a pessoa precisa subir o PNG e avisar, a vitrine fica sem foto até ela lembrar, e ela precisa pedir o que a skill já manda.

1. Suba o PNG pela edição do produto, na aba do portal em que ela já está logada.
2. Abra a página pública e confira cada produto.
3. Sem sessão logada, peça só o login e continue depois dele.

### Foto que falha sem aviso

Se você repetir o envio no mesmo endereço do portal, a foto não entra: a tela salva sem mostrar erro, porque o armazenamento recusa a página daquele endereço, e pela API a resposta é só `Failed to fetch`.

1. Depois de salvar, abra a página pública. O ícone de caixa diz que a foto não entrou.
2. Abra o mesmo produto no outro endereço do portal, `https://portal.blackzapbh.com.br`, e envie por lá.
3. Cada endereço tem a própria sessão. Se ele mostrar a tela de login, diga à pessoa o endereço exato em que falta entrar.

### Produto sem foto na vitrine

Se você disser que o produto foi gravado sem abrir a página pública, ele pode aparecer com o ícone de caixa no lugar da foto.

1. Abra a página pública depois de gravar.
2. Sem foto, envie o PNG transparente ou diga que falta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### coloque o Colete Asa Curta na campanha de hoje

Li o código da campanha na página do canal e procurei o produto no portal: ele já esteve na campanha passada e voltou desligado. Usei o `activate` na campanha atual, sem o `create`. O registro não tinha o preço de oferta, então perguntei o valor antes de gravar o `offerPrice`.

## Casos-limite

- A campanha ativa não está registrada no canal: pergunte uma vez e recomende o campo, sem criar a propriedade.
- A subcategoria muda numa atualização: mostre a troca e espere o sim.
- O produto está em várias campanhas: um `deactivate` por campanha.
- O produto tem só foto com fundo: não a envie; diga que falta o PNG transparente e ofereça o recorte.

## Pegadinhas

- O portal parece ter SKU e estoque, como outros canais. Ele não tem nenhum dos dois.
- O produto de campanha passada parece inexistente. Ele existe, desligado, e entra pelo `activate`.
- A foto principal do registro parece servir ao portal. Ele a mostra sobre o fundo da página, e só o PNG transparente se integra.
- Subir a foto parece passo da pessoa, porque o portal exige login. O login é dela, e a edição do produto na aba que ela já abriu é do agente.
- O endereço novo de uma campanha parece equivaler ao antigo, porque abre o mesmo portal. A sessão é outra, e o envio de foto pode funcionar só no antigo.
- Gravar o produto parece terminar a publicação. A vitrine pública mostra se a foto entrou.
- Desligar a oferta parece encerrá-la. O `deactivate` vale só na campanha configurada.

## Scripts disponíveis

- `<pasta do plugin retail>/scripts/sales-channels/blackzap.js`: o adaptador do portal de lojistas da BlackZAP, com as operações da porta e mais `list`, `findByName` e `activate`.

1. Rode `node blackzap.js <operação>` com o token por `BLACKZAP_TOKEN`, ou, de dentro do portal, chame o adaptador com `configure({ program })`.
2. Leia `unexpected` depois de cada `update`.
