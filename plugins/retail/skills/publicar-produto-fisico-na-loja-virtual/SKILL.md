---
name: publicar-produto-fisico-na-loja-virtual
description: Publica e corrige um produto físico na loja virtual, com título, slug, descrição, variantes e prontidão para venda e marcação em post. Usada quando o produto vai à loja virtual ou precisa de correção lá, mesmo sem dizer loja. NÃO serve para cadastrar o produto, registrar o preço, sincronizar o estoque, vender no ponto de venda físico nem escrever o post.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  aliases:
    - definir-produto-na-loja
  related:
    - registrar-preco-de-produto-fisico
    - sincronizar-estoque-dos-canais
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - redigir-com-tom-de-voz
    - consultar-vocabulario
    - definir-vocabulario
    - evoluir-habilidade
---

# Publicar produto físico na loja virtual

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Canais exigidos` lista os canais de venda onde o produto precisa estar publicado para ser marcado num post. Vazio, nenhum canal é exigido.
"Canais exigidos": []
# `Banco dos canais de venda` tem uma página por canal de venda do projeto, com o limite de fotos de produto que o canal aceita. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco lista os canais de venda.
"Banco dos canais de venda": ""
# `Propriedade do limite de fotos do canal` diz quantas fotos de produto o canal aceita. O nome dela é do negócio. Vazia: pergunte uma vez, diga que o limite não está registrado e recomende o campo, sem criar a propriedade.
"Propriedade do limite de fotos do canal": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O registro de produtos do projeto manda: nome completo, variantes e preço saem dele, e a loja é o destino. A quantidade em estoque segue `sincronizar-estoque-dos-canais`. Sem o registro, pergunte uma vez. Não invente nome, tamanho, preço nem SKU.

Ache o produto do registro pelo título e pelas Variações de nome, com `identificar-duplicata`, e pelo SKU quando houver. Produto renomeado guarda o nome antigo nas variações, e olhar só o título diz que ele não existe.

Antes de gravar, leia o produto na loja. Mostre a diferença entre o registro e a loja e grave só o que a pessoa pediu.

Antes de criar um produto, procure na loja o que pode ser o mesmo, seguindo `identificar-duplicata`: pelo nome completo, por cada palavra marcante dele, pelas variações de nome do registro, pelo slug e pelo tipo, também em rascunho e arquivado. Achado um candidato, mostre o link e pergunte antes de criar. A resposta diz o que foi buscado e o que apareceu, mesmo quando nada apareceu.

### Passo 2

O título da loja é o nome completo do produto no registro. Um título mais curto que o nome do registro é divergência: mostre e proponha o alinhamento.

O título mantém a grafia do registro, com as maiúsculas internas, como em tanGa. Um canal que normaliza o nome, como o catálogo da maquininha, fica com a grafia dele, e a resposta diz isso.

Antes de gravar o título, consulte o nome inteiro no vocabulário, com `consultar-vocabulario`. Nome proibido ou com a caixa diferente da cadastrada é divergência do registro: mostre a grafia do vocabulário e, com o sim, renomeie no registro e na loja, guardando o nome antigo nas Variações de nome. Nome sem linha no vocabulário segue `definir-vocabulario` antes da publicação.

### Passo 3

O slug é adequado quando deriva do nome completo do produto, em minúsculas, ASCII, kebab-case, sem palavra cortada, sem número de id e igual ao slug do registro, quando ele existe. Alerte antes de gravar um slug fora disso e mostre o slug proposto. Alerte também quando o slug que já está na loja diverge do nome, como o que omite uma palavra do nome.

Ao trocar o slug de um produto que já tem endereço público, crie o redirecionamento do endereço antigo para o novo na mesma chamada. Sem ele, os links já publicados quebram.

Cada endereço anterior continua valendo. Quando o slug troca de novo, aponte direto para o endereço novo os redirecionamentos que já existiam, sem cadeia de um endereço para outro. Atualize também o slug e o link do produto no registro.

### Passo 4

Cada eixo de variação, como o tamanho, é uma opção do produto. Preço e SKU de cada variante seguem o registro.

O valor do tamanho na loja é o nome do tamanho no registro, sem tradução, por extenso nem complemento. O tamanho único leva o nome que o registro dá a ele. Variante do registro sem tamanho não se publica: peça o tamanho e diga qual variante falta.

Valor de tamanho em outra grafia na loja é divergência: mostre cada valor e o que o registro diz, e renomeie só depois do sim, porque o valor renomeado vale para todas as variantes que o usam. Tamanho que o registro tem e a opção da loja ainda não tem, como um tamanho fora da grade comum, entra como valor novo da opção, com o nome do registro.

Toda variante leva SKU, o texto gravado na variante do registro, em cada lançamento e em cada correção. Variante sem SKU na loja é pendência: corrija na hora e diga o que gravou. SKU incompleto, com acento ou espaço, ou igual ao de uma variante de outro produto não é SKU: trate como sem SKU, não grave e diga o que falta no registro. SKU da loja que difere do registro não se sobrescreve em silêncio: mostre os dois. O SKU de uma variante já publicada não muda por mudança de nome, de coleção ou de composição do produto.

Preço novo ou mudança de preço seguem `registrar-preco-de-produto-fisico`.

### Passo 5

O estoque de cada variante e local segue `sincronizar-estoque-dos-canais`, inclusive na primeira publicação e na variante prevista. Não grave quantidade aqui nem pergunte qual quantidade vale.

### Passo 6

Os atributos do produto no registro, como cuidados, características e comprimento, vão para os campos de atributo da categoria na loja, com as entradas que já existem lá. Não crie entrada nova sem a pessoa. Um atributo que falta no registro é gravado primeiro no registro, ou a resposta diz que falta. Um atributo que a categoria não aceita fica na descrição, e a resposta diz qual ficou fora dos campos.

### Passo 7

O produto está pronto para venda e para marcação num post quando:

- [ ] Tem ao menos uma foto aprovada pela pessoa, e a primeira mostra o produto sozinho, do registro de fotos do produto. A foto do conjunto ou do look com outros produtos não conta. A quantidade enviada à loja não passa do limite de fotos do canal.
- [ ] A descrição foi aprovada pela pessoa. Sugestão da IA não aprovada não é gravada.
- [ ] O título e o slug passaram pelos Passos 2 e 3.
- [ ] O status está ativo, e cada variante tem preço e SKU, com o estoque gravado por `sincronizar-estoque-dos-canais`.
- [ ] O produto está publicado em cada canal de `Canais exigidos`.

A lista vale também quando a pessoa pede para ativar ou publicar. Com item faltando, não ative nem publique em canal: o produto fica em rascunho. Complete antes o que o registro já tem, como título, preço, SKU, tipo, atributos e a descrição aprovada, e diga o que falta e quem faz. Ative quando a lista estiver completa.

Antes de enviar fotos à loja, leia o limite de fotos do canal: a `Propriedade do limite de fotos do canal` na página da loja virtual em `Banco dos canais de venda`. Não presuma o número: ele é do canal e muda. Com mais fotos aprovadas que o limite, envie as primeiras até o limite, a principal antes, e diga quais usou e quais ficaram de fora. Sem limite registrado, não presuma: pergunte uma vez ou diga que o limite falta, e envie só a principal.

Diga o que falta. Um canal que um aplicativo gerencia, como o do Instagram, não publica por API: peça à pessoa que o faça no painel da loja e avise que a sincronização com a rede leva tempo.

### Passo 8

Quando a descrição do produto muda no registro, valide o texto novo contra o vocabulário, com `redigir-com-tom-de-voz`, antes de gravar, e sincronize a descrição com o produto na loja na mesma passada. Produto que ainda não está na loja: diga que não há o que sincronizar.

A descrição nunca diz os tamanhos à venda nem se um tamanho acabou. A disponibilidade muda a cada venda, cada canal tem a sua fonte, e a loja já mostra a variante esgotada riscada. Antes de gravar, tire do texto a frase sobre tamanhos.

### Passo 9

Na resposta, mande o link de cada produto criado ou alterado: o do painel da loja e, com o produto ativo, o endereço público.

### Passo 10

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Nome fora do vocabulário

Se você copiar o nome do registro sem consultar o vocabulário, a loja publica uma grafia que a marca já proibiu, como o nome sem o hífen decidido.

1. Consulte o nome inteiro no vocabulário antes de gravar o título.
2. Proibido ou com a caixa errada: mostre a grafia certa e renomeie no registro e na loja com o sim.

### Slug que corta o nome

Se você aceitar um slug sem uma palavra do nome do produto, o endereço, o link do post e o registro dizem coisas diferentes.

1. Derive o slug do nome completo.
2. Mostre o alerta e o slug proposto antes de gravar.

### Slug trocado sem redirecionamento

Se você trocar o slug de um produto já divulgado sem redirecionar, os links antigos dão erro.

1. Troque o slug com o redirecionamento do antigo para o novo.
2. Confira o endereço novo depois.

### Produto achado só pelo título

Se você buscar o produto da loja pelo título e disser que ele não está no registro, um produto renomeado fica sem par, e o histórico e o preço vão para o lugar errado.

1. Busque também nas Variações de nome e pelo SKU.
2. Só diga que o produto não existe depois dessas buscas.

### Variante sem SKU

Se você publicar ou corrigir o produto e deixar uma variante sem SKU, a loja e o registro deixam de se encontrar pelo SKU.

1. Leia o SKU da variante no registro e grave na variante da loja.
2. Releia a variante e diga o que gravou.

### Tamanho traduzido na loja

Se você publicar o tamanho traduzido ou por extenso, o mesmo tamanho aparece com grafias diferentes entre os canais, e ninguém sabe se as duas grafias são a mesma variante.

1. Use o nome do tamanho do registro, sem tradução.
2. Valor já publicado em outra grafia: mostre a divergência e renomeie só com o sim.
3. Variante sem tamanho no registro não se publica: peça o tamanho.

### SKU inválido gravado na loja

Se você gravar na loja um SKU que começa em hífen, tem acento ou repete o de outro produto, a variante se liga ao registro errado ou a nenhum.

1. Trate o SKU inválido como sem SKU e diga o que falta no registro, como a composição.
2. Não grave a sugestão de SKU do registro como se fosse o SKU.
3. SKU diferente já na loja: mostre os dois, sem sobrescrever.

### Produto marcado sem estar pronto

Se você disser que o produto pode ser marcado no post sem conferir o Passo 7, a marcação falha na hora da publicação.

1. Rode a lista do Passo 7.
2. Diga cada item que falta e quem faz.

### Descrição alterada sem sincronizar

Se você grava a descrição nova no registro e não a leva à loja, o texto da loja diz outra coisa que o do registro.

1. Valide o texto contra o vocabulário antes de gravar.
2. Leia o produto na loja e grave a descrição nova na mesma passada.
3. Produto fora da loja: diga que não há o que sincronizar.

### Tamanhos na descrição

Se você escrever na descrição os tamanhos à venda, o texto fica errado na próxima venda e contradiz a variante que a loja mostra esgotada.

1. Tire da descrição a frase sobre tamanhos e disponibilidade.
2. Deixe os tamanhos nas variantes, com o estoque de cada canal.

### Produto criado em duplicata

Se você criar um produto sem procurar o que já está na loja, a loja fica com duas páginas do mesmo produto, com estoque e links divididos.

1. Antes de criar, procure por nome, palavras do nome, variações, slug e tipo, também em rascunho e arquivado.
2. Achado um candidato, mostre o link e pergunte.
3. Diga na resposta o que buscou e o que apareceu.

### Produto ativado com a lista incompleta

Se você ativar o produto e publicá-lo em canal sem a foto aprovada, a descrição aprovada ou outro item do Passo 7, a loja mostra uma página vazia a quem compra, mesmo que a pessoa tenha pedido para ativar.

1. Rode a lista do Passo 7 antes de ativar, também quando o pedido é só ativar.
2. Com item faltando, mantenha o rascunho, complete o que o registro já tem e diga o que falta e quem faz.
3. Ative e publique quando a lista estiver completa.

### Resposta sem link

Se você disser que criou ou alterou um produto sem mandar o link, a pessoa precisa procurar o produto para conferir.

1. Mande o link do painel de cada produto.
2. Com o produto ativo, mande também o endereço público.

### Limite de fotos presumido

Se você enviar fotos pelo número que lembra ou que a skill já disse, o canal recusa as que passam do limite ou fica com menos fotos do que aceitava.

1. Leia o limite de fotos do canal no banco dos canais de venda antes de cada envio.
2. Com mais fotos aprovadas que o limite, envie a principal e as seguintes até o limite, e diga quais usou.
3. Sem limite registrado, pergunte uma vez ou diga que falta, e recomende o campo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### ativa o Cropped Nadador tanGa

Conferi o Passo 7: o produto não tinha foto aprovada nem descrição aprovada. Mantive o rascunho, completei título, preço e SKU do registro e disse que faltavam a foto e a descrição e quem aprova cada uma. Não ativei nem publiquei em canal.

### use "calca-dupla-nhee" como slug da Calça Dupla Face nhEe

Alertei que o slug omite "face", propus `calca-dupla-face-nhee`, troquei com o redirecionamento do antigo e confirmei o endereço novo. O título curto da loja ficou como divergência para a pessoa decidir.

### o registro diz P e G, e a loja tem Pequeno e G (Grande)

Mostrei cada valor da loja ao lado do nome do tamanho no registro, com as variantes que usam cada um, e propus renomear. Esperei o sim, porque o valor renomeado vale para todas as variantes que o usam. Depois de renomear, reli as variantes e disse o que mudou.

## Casos-limite

- O registro não tem slug: derive do nome completo e mostre antes de gravar.
- O slug adequado já existe em outro produto: pergunte. Não acrescente sufixo de número em silêncio.
- A pessoa insiste num slug fora da regra: grave com o alerta dito, sem repetir a objeção.
- O produto não tem foto, ou outro item do Passo 7 falta: deixe em rascunho e diga o que falta. Vale também quando a pessoa pediu para ativar.
- A busca acha um produto parecido de outra peça: mostre o link e diga por que parece outra, sem criar nem apagar.
- O produto tem mais fotos aprovadas que o limite de fotos do canal: envie até o limite, a principal antes, e diga quais usou e quais ficaram de fora.
- O canal não tem limite de fotos registrado: não presuma. Pergunte uma vez ou diga que o limite falta, envie só a principal e recomende o campo, sem criar propriedade.
- A categoria não aceita um atributo do registro: deixe o atributo na descrição e diga qual ficou fora.
- O nome da loja não bate com o título do registro: procure nas Variações de nome e pelo SKU antes de dizer que o produto não existe.
- A variante da loja não tem SKU: grave o do registro, e sem SKU válido no registro pergunte.
- O SKU da loja difere do SKU do registro: mostre os dois, com o produto e a variante, e não grave em nenhum lado. Procure antes pelas variações de nome, porque o produto pode ter sido renomeado.
- A loja usa outra grafia do tamanho, traduzida ou por extenso: mostre a divergência com o nome do tamanho do registro e renomeie só com o sim.

## Pegadinhas

- A loja aceita variante sem SKU e não acusa erro. O SKU é o que liga a variante ao registro.
- A loja aceita qualquer texto como valor de tamanho. Um valor traduzido ou com complemento cria um tamanho que o registro não tem.
- Um produto pode estar na loja sem estar à venda: o status não ativo o esconde, e a marcação em post exige o produto ativo e publicado no canal.
- O canal do Instagram é gerenciado por aplicativo: a publicação por API não acusa erro, mas também não o publica.
- O nome do canal de venda pelo campo antigo de nome está obsoleto: leia o título do catálogo.

- A loja aceitar várias fotos parece valer para todo canal. O limite é de cada canal e se lê no banco dos canais de venda, nunca de outra skill nem da memória.
- A busca pelo título exato parece bastar. A mesma peça pode estar na loja com outro nome, outra grafia ou só no conjunto: busque também pelas palavras do nome e pelo tipo.
- O campo de atributo com o mesmo nome parece valer para toda categoria. Cada categoria aceita só os seus: a gravação de um campo de outra categoria falha.

- O nome do arquivo, como "peça isolada", parece provar o que a foto mostra. Abra a imagem: ela pode mostrar o conjunto, e a mesma foto errada costuma estar em todos os canais.
- O pedido de ativar parece dispensar a lista do Passo 7. Ele não dispensa: um produto ativo e publicado sem foto nem descrição aprovadas aparece vazio na loja.
- O título da loja parece poder seguir a grafia que o canal devolve. Ele segue a do registro, como tanGa, mesmo que outro canal troque as maiúsculas.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
