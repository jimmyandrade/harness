---
name: publicar-produto-fisico-no-mercado-pago
description: Cadastra e atualiza um produto físico no catálogo do Mercado Pago, usado na maquininha e no QR Code, com a foto da fonte de verdade. Usada quando um produto do registro precisa ser cobrado no ponto de venda físico. NÃO serve para cadastrar o produto, registrar o preço, lançar a venda, publicar na loja virtual nem sincronizar estoque.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  related:
    - registrar-preco-de-produto-fisico
    - publicar-produto-fisico-na-loja-virtual
    - sincronizar-estoque-dos-canais
    - lancar-venda
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Publicar produto físico no Mercado Pago

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Valor vazio: pergunte uma vez e não escolha.
```yaml
# `Fonte da verdade das fotos` é o lugar de onde a foto do produto sai, como a loja virtual. O catálogo não guarda a foto original: ela é copiada de lá, nunca baixada e subida à mão.
"Fonte da verdade das fotos": ""
# `Banco dos canais de venda` tem uma página por canal de venda do projeto, com o limite de fotos de produto que o canal aceita. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco lista os canais de venda.
"Banco dos canais de venda": ""
# `Propriedade do limite de fotos do canal` diz quantas fotos de produto o canal aceita. O nome dela é do negócio. Vazia: pergunte uma vez, diga que o limite não está registrado e recomende o campo, sem criar a propriedade.
"Propriedade do limite de fotos do canal": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O registro de produtos do projeto manda: nome, descrição, preço, custo e SKU saem dele, e o catálogo do Mercado Pago é o destino. A quantidade em estoque segue `sincronizar-estoque-dos-canais`. Ache o produto do registro pelo SKU e, sem SKU, pelo título e pelas Variações de nome, com `identificar-duplicata`: produto renomeado guarda o nome antigo nelas. Sem o registro do produto, pergunte uma vez. Não invente nome, tamanho, preço, custo nem SKU. Produto sem custo no registro entra com o custo vazio, e a resposta diz que falta.

O catálogo pede, de cada produto: nome (até 60 caracteres, obrigatório), descrição (até 2500), preço de venda (obrigatório), unidade de medida (unidade, metro, litro ou quilograma), custo, SKU, código de barras (GTIN), categoria, estoque atual e alerta de estoque mínimo. A quantidade de fotos que ele aceita vem do limite de fotos do canal, lido no Passo 2.

Diga ao fim o que o registro não tem e o catálogo aceita, como o GTIN, o alerta de estoque mínimo e a categoria. Não crie propriedade no registro para isso: informe a limitação e recomende o campo.

### Passo 2

A foto vem de `Fonte da verdade das fotos`. O catálogo aceita fotos em jpeg, png, jpg ou webp.

Antes de enviar foto, leia o limite de fotos do canal: a `Propriedade do limite de fotos do canal` na página do catálogo do Mercado Pago em `Banco dos canais de venda`. Não presuma o número a partir desta habilidade, da memória nem de um envio anterior, porque o limite é do canal e muda. Com mais fotos aprovadas na fonte que o limite, envie as primeiras até o limite, a principal antes, e diga quais usou e quais ficaram de fora. Sem limite registrado, não presuma: pergunte uma vez ou diga que o limite falta, e envie só a principal. Sem foto na fonte, cadastre sem foto e diga que falta.

O catálogo guarda cópia da foto. Foto trocada na fonte depois não chega ao catálogo sozinha: diga isso e regrave a foto quando a pessoa pedir.

### Passo 3

O formato é sempre o cadastro com variações, mesmo para um produto de uma variante só, para que uma variação nova entre depois sem refazer o produto. O produto único nunca se usa: ele não vira produto com variações, e o catálogo recusa um SKU repetido, então refazer pede excluir o produto único antes, com o sim da pessoa.

O nome do produto é o do registro, sem o tamanho. O tamanho entra como o atributo da variação, e o catálogo compõe o título de cada variante com o nome e o valor, como "Colete Asa Curta 16-bit P". Cada variante do registro que tem unidade em estoque é uma variação, com o SKU, o preço e o custo dela. O estoque de cada variação e o caso da variante prevista seguem `sincronizar-estoque-dos-canais`. O cadastro aceita até 3 atributos entre tamanho, peso, cor, sabor, voltagem, material e personalizado.

O valor do tamanho é o nome do tamanho no registro, sem tradução, por extenso nem complemento. Variante do registro sem tamanho não vira variação: peça o tamanho. Valor de tamanho já cadastrado em outra grafia é divergência: mostre e mude só depois do sim.

Cadastro por planilha e por XML também existem e não foram exploradas.

### Passo 4

```mermaid
flowchart LR
  A{Navegador logado no Mercado Pago?} -->|sim| B[Chamar a API da própria página]
  A -->|não| C[Pedir à pessoa que entre]
  B --> D{A chamada respondeu?}
  D -->|sim| E[Conferir no Passo 6]
  D -->|não| F[Usar o formulário da tela]
```

O catálogo não tem API pública com credencial: o painel chama endpoints do próprio domínio, autorizados pela sessão da pessoa. Chame-os de dentro da página do painel, sem clicar nem tirar captura de tela. Não leia nem copie o cookie da sessão para chamar de fora do navegador.

As operações abaixo já estão no script do catálogo, com a leitura antes e depois de cada atualização: carregue-o na página e chame as funções dele, em vez de escrever o código na hora. Operação que falta no script, ou que quebra, entra nele, com teste, como `evoluir-habilidade` manda.

Os endpoints, todos no domínio do painel e com a sessão: ler uma variante com `GET /products/api/products/{id}`, atualizar com `PUT /products/api/products/{id}`, listar com `POST /products/list/api/list/v1`, excluir com `DELETE /products/list/api/single-actions/products/{id}/delete` e subir a foto com `POST /products/api/file-upload`, em multipart com o campo `file`, que devolve o id da foto. A exclusão responde 202 e conclui em alguns segundos.

A lista e a leitura devolvem cada variante como um item: `type` variante, `attributes` com o tamanho, `family_id`, `family_name` com o nome do produto, `picture_id`, preço, custo, descrição, SKU, quantidade, `unit_measure` e `segment` varejo. A atualização com o mesmo corpo foi validada.

O produto com variações se cria com `POST /products/api/variations`, que responde 201 mesmo quando falha: leia o campo `status` do corpo, `SUCCESS` ou `ERROR`. O corpo leva `title`, `unit_measure` com `un`, `attributes` com `{"id":"SIZE"}` e `variations`, cada uma com `price`, `quantity`, `sku` quando houver e `attributes` com `{"id":"SIZE","value_name":"M"}`. Leva também `description` e `picture_id`, o id que a subida da foto devolveu. A criação por `POST /products/api/products` serve ao produto único, que não se usa.

A foto vai da fonte ao catálogo no mesmo script: busque o endereço dela de dentro da página, envie o arquivo pela subida e use o id no corpo, sem baixar à mão. Um `ERROR` sem detalhe, como `NO_MAPPED_ERROR`, veio num caso de uma letra fora do latim comum na descrição, o ẽ do guarani: troque por e.

A listagem devolve 50 itens por página: peça as seguintes com `{"pagination":{"page":2}}`, até `pagination.quantity_pages`. Cada criação leva alguns segundos, então grave em lotes de uns 10 produtos por script e confira a lista no fim.

A descrição é do produto e não da variante: a leitura e o `PUT` da variante não a mudam, e a de um produto já criado se muda pela tela de dados básicos da família.

O nome do produto também é da família: o `PUT` da variante aceita o `title` sem erro e a leitura seguinte o devolve como estava. Um produto já criado se renomeia só pela tela de dados básicos da família. O painel bloqueia `eval` na página da família, e cada salvamento recarrega a página e apaga o `mpCatalog`: carregue o script na página da lista e, depois de salvar, releia pelo `GET` direto.

Um `PUT` com o corpo lido e a edição da descrição pela tela da família apagaram o SKU de uma variante. Um `PUT` sem `quantity`, feito só para trocar a foto, desligou o controle de estoque: a variante pausada sem estoque voltou ativa e sem quantidade. Envie o SKU e a quantidade lida junto, ou grave o campo pela tela, e releia o SKU, a quantidade e o status depois de qualquer edição.

Uma variação nova num produto que já existe entra pela tela, com Adicionar valores no atributo Tamanho e depois Adicionar dados em cada variação, e o campo de preço da tela só aceita o valor digitado.

O catálogo normaliza o título: o nome "aGue’i" voltou como "Aguei", sem o apóstrofo e com a maiúscula no começo, e "Short rIo-Azul" voltou como "Short Rio-azul", com maiúscula só no começo de cada palavra separada por espaço, minúscula depois do hífen e sem a caixa de marca no meio da palavra. A tela mostra o nome digitado logo depois de salvar, e a leitura depois de recarregar traz o normalizado. O nome do registro continua o canônico e não muda por causa disso.

O cadastro com variações manteve as quebras de parágrafo da descrição. Releia o título e a descrição, diga o que foi gravado e avise que a caixa de marca no meio da palavra não se mantém no catálogo.

### Passo 5

Antes de criar, liste o catálogo e procure o SKU do produto. Achou: é atualização, mostre a diferença campo a campo e grave só o que a pessoa pediu. Não achou: crie, com variações. O catálogo recusa um SKU repetido, e nunca se cria um segundo produto com o mesmo SKU.

O SKU do registro só vale quando é de uma variante só: o mesmo SKU em variantes de produtos diferentes, como dois produtos com o mesmo código, o catálogo recusa ou mistura. Nesse caso grave a variação sem SKU e diga qual é o conflito, para a pessoa corrigir no registro. O mesmo vale para o SKU incompleto, que começa ou termina em hífen, e para o que tem acento ou espaço. O SKU vem do texto gravado na variante do registro, nunca da fórmula que o sugere. O catálogo que já tem um SKU diferente do registro não é sobrescrito em silêncio: mostre os dois, depois de procurar pelas variações de nome.

O preço do catálogo é o preço de etiqueta, o cheio a prazo, e nunca o preço à vista que a equipe dá na hora. Quando o registro, a loja virtual e o que a pessoa disse divergem, pergunte qual vale antes de gravar. Mudança de preço segue `registrar-preco-de-produto-fisico`.

O catálogo também tem listas de preços. Cada lista guarda, por produto, um preço na lista, com atualização em massa por porcentagem, para mais ou para menos, e arredondamento para inteiros. A opção "Preços sincronizados" muda o preço da lista na mesma proporção quando o preço base muda: um preço com final fixo deixa de terminar assim depois de uma mudança de preço.

Como a lista entra na cobrança não foi validado. Não crie lista sem pedido da pessoa, e diga que o preço à vista dela pode sair do final combinado quando o preço base mudar.

### Passo 6

Depois de gravar, releia o produto e compare cada campo com o registro. Confira a foto pelo endereço que a leitura devolve e confira o título e a descrição, porque o catálogo os normaliza. Uma diferença só de caixa entre o título gravado e o nome do registro vem dessa normalização: diga isso e não mude o nome do registro. Mostre o que gravou, com o link da lista de produtos do painel.

O estoque do catálogo segue `sincronizar-estoque-dos-canais`: diga que ele pode divergir até a próxima sincronização. Venda cobrada na maquininha segue `lancar-venda`.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Foto baixada e subida à mão

Se você baixar a foto, abrir o seletor de arquivos e subir de novo, a pessoa tem trabalho que a fonte de verdade já resolvia.

1. Copie a foto direto da fonte para o catálogo, pelo endpoint de envio.
2. Diga quais fotos usou quando a fonte tem mais que o limite de fotos do canal.

### Limite de fotos presumido

Se você enviar fotos pelo número que lembra ou que a skill já disse, o canal recusa as que passam do limite ou fica com menos fotos do que aceitava.

1. Leia o limite de fotos do canal no banco dos canais de venda antes de cada envio.
2. Com mais fotos aprovadas que o limite, envie a principal e as seguintes até o limite, e diga quais usou.
3. Sem limite registrado, pergunte uma vez ou diga que falta, e recomende o campo.

### Produto achado só pelo título

Se você buscar o produto pelo título e disser que ele não está no registro, um produto renomeado fica sem par, e o catálogo recebe um produto duplicado.

1. Busque pelo SKU e pelas Variações de nome.
2. Só diga que o produto não existe depois dessas buscas.

### Produto único criado

Se você criar o produto único, ele não vira produto com variações, e o SKU dele bloqueia o produto certo.

1. Crie sempre com variações, mesmo com uma variação só.
2. Refazer pede excluir o produto único, e a exclusão é permanente: peça o sim da pessoa e diga o que sai.

### Produto duplicado

Se você criar sem procurar o SKU, o ponto de venda mostra dois produtos iguais, com quantidades diferentes.

1. Liste o catálogo e procure o SKU antes de criar.
2. Achou: atualize e mostre a diferença.

### Cookie lido para chamar de fora

Se você copiar o cookie da sessão para chamar a API fora do navegador, expõe uma credencial que a pessoa não entregou.

1. Chame de dentro da página do painel.
2. Sem navegador logado, peça à pessoa que entre.

### Descrição recusada sem motivo

Se você receber `ERROR` sem detalhe na criação e tentar de novo com o mesmo texto, o produto não nasce.

1. Procure na descrição uma letra fora do latim comum, como o ẽ.
2. Troque por e e tente de novo, e diga o que trocou.

### Corpo lido e devolvido apaga o SKU

Se você mudar o preço com o corpo que leu, ou a descrição pela tela da família, a variante pode perder o SKU.

1. Envie o SKU junto, ou grave pela tela.
2. Releia o SKU depois de gravar.

### Tamanho traduzido no catálogo

Se você cadastrar o valor do tamanho traduzido ou por extenso, o catálogo compõe o título da variante com um tamanho que o registro não tem.

1. Use o nome do tamanho do registro como o valor do atributo.
2. Valor já cadastrado em outra grafia: mostre a divergência e mude só com o sim.
3. Variante sem tamanho no registro não entra: peça o tamanho.

### Preço escolhido em silêncio

Se você grava o primeiro preço que achou, a maquininha cobra um valor que a pessoa não decidiu.

1. Compare o registro, a loja virtual e o que a pessoa disse.
2. Divergiu: pergunte qual vale.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastre os produtos da planilha no Mercado Pago

Listei o catálogo, que tinha 5 produtos, e montei o corpo de cada produto que faltava com o preço da coluna que a pessoa indicou. Subi a foto da loja virtual quando havia e gravei em lotes pela criação de variações. Mandei sem SKU o que o registro repetia em produtos diferentes. Reli a lista inteira, por página, e diferenciei o que ficou sem foto, sem descrição e sem SKU.

### lance o Colete Asa Curta 16-bit P no Mercado Pago, com a foto do Shopify

Procurei o SKU no catálogo e não achei. Copiei a única foto da loja virtual e criei, com variações, o produto "Colete Asa Curta 16-bit" com a variação de tamanho P, com a descrição, o preço, o custo e o SKU, e reli a variante. A quantidade ficou para `sincronizar-estoque-dos-canais`. Li o limite de fotos do canal no banco dos canais de venda, que era 1, e a fonte tinha uma foto só. Disse que o registro não tem GTIN nem alerta de estoque mínimo.

## Casos-limite

- O produto tem mais fotos na fonte que o limite de fotos do canal: envie até o limite, a principal antes, e diga quais usou e quais ficaram de fora.
- O canal não tem limite de fotos registrado, ou o banco dos canais de venda não tem a página do catálogo: não presuma. Pergunte uma vez ou diga que o limite falta, envie só a principal e recomende o campo, sem criar propriedade.
- O nome passa de 60 caracteres: mostre o nome encurtado proposto e espere o sim. Não corte em silêncio.
- A descrição passa de 2500 caracteres: pergunte o que cortar.
- O SKU já existe no catálogo: atualize e mostre a diferença.
- Sem navegador logado: peça à pessoa que entre no painel.
- A pessoa pede planilha ou XML: diga que não foram validados e peça o sim.
- Um produto único já existe com o SKU: exclua-o antes, com o sim da pessoa, porque o catálogo recusa o SKU repetido.
- A variante está prevista no registro e não foi produzida: não entra no catálogo, a menos que a pessoa peça. A quantidade segue `sincronizar-estoque-dos-canais`.
- O mesmo SKU aparece em produtos diferentes do registro: grave sem SKU e diga o conflito.
- O SKU do registro é incompleto, como "-G", ou tem acento ou espaço: grave sem SKU e diga qual dado falta no registro.
- O SKU do catálogo difere do registro: mostre os dois e não grave em nenhum lado.
- O produto ainda não está no catálogo quando o preço muda: diga e pergunte se o lança, com o preço de etiqueta.

## Pegadinhas

- O limite de fotos parece fixo, porque o catálogo já aceitou só uma. O número é do canal e se lê no banco dos canais de venda a cada envio, nunca desta habilidade.
- A variante prevista parece pedir um lugar no catálogo, como na loja virtual. O catálogo cobra na hora, então só entra o que tem unidade em estoque, ou a variante que a pessoa pediu.
- O campo de preço do formulário parece aceitar o valor escrito de fora. Ele só aceita o que é digitado na tela, e a chamada de API não tem esse limite.
- A lista de preços parece o lugar do preço à vista. Com os preços sincronizados, ela segue o preço base na mesma proporção, e o final combinado se perde.
- O painel parece ter API pública para o catálogo. A documentação pública não traz um endpoint de produtos, e o painel usa endpoints do próprio domínio.
- A descrição do produto único perdeu a quebra de parágrafo, e a do cadastro com variações a manteve.
- O título volta normalizado: o apóstrofo some e a maiúscula muda, até a de marca no meio da palavra, e a tela mostra o digitado até a página recarregar.
- Título diferente do registro só na caixa parece erro a corrigir. É a normalização do catálogo, e o nome do registro fica como está.
- Renomear pelo `PUT` da variante parece funcionar, porque ele responde sem erro. O título volta o mesmo, e o nome só muda pela tela da família.
- A categoria não vem pronta: a pessoa cria as categorias no painel.
- A resposta 201 da criação parece sucesso. O sucesso está no campo `status` do corpo.
- A lista parece devolver o catálogo inteiro. Ela devolve 50 itens por página.
- Trocar só a foto parece pedir só o `picture_id` no `PUT`. O campo que falta no corpo é apagado, e a quantidade vazia tira a variante do controle de estoque.

## Scripts disponíveis

- `scripts/catalog.js`: instala `mpCatalog` na página do painel, com `getVariant(id)`, `listAll()`, `findBySku(sku)`, `uploadPictureFromUrl(url, nome)`, `updateVariant(id, mudanças)` e `createWithVariations(produto)`. `updateVariant` manda o corpo inteiro lido, com o SKU e a quantidade, relê a variante e devolve `changed` e `unexpected`.
- `scripts/catalog.test.js`: os testes, com `node --test`.

1. Sirva a pasta `scripts/` num servidor local em `127.0.0.1`, com os cabeçalhos `Access-Control-Allow-Origin` e `Access-Control-Allow-Private-Network`, e carregue o script de dentro da página com `(0, eval)(await fetch('http://127.0.0.1:<porta>/catalog.js').then(r => r.text()))`. Assim o arquivo não passa pelo agente.
2. Sem servidor local, mande o conteúdo do arquivo uma vez pela execução de JavaScript na página.
3. Chame as funções, como `await mpCatalog.updateVariant(id, { picture_id })`, e leia `unexpected`: um campo nele diz que o catálogo gravou outra coisa que a enviada.
