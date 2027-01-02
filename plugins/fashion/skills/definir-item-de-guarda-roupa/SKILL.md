---
name: definir-item-de-guarda-roupa
description: Cadastra, atualiza e consulta os itens do guarda-roupa de uma pessoa, da marca ou de outra, como roupa, sapato e acessório, e liga à unidade o item que é da marca. Usada quando a pessoa quer registrar ou saber o que alguém tem para vestir numa foto ou num editorial, mesmo sem dizer guarda-roupa. NÃO serve para cadastrar produto, look ou foto, nem para controlar estoque.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - cadastrar-foto-de-moda
    - cadastrar-look
    - definir-pessoa
    - identificar-duplicata
    - procurar-fonte-de-dados
---

# Definir item de guarda-roupa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# Nomes de banco: o projeto define. Vazios, use `procurar-fonte-de-dados` antes de perguntar.
# `Banco de itens de guarda-roupa` guarda um registro por item que uma pessoa tem para vestir. `Banco de unidades` tem um registro por unidade produzida da marca, com a situação dela, como acervo.
# `Banco de marcas` tem um registro por marca, a do projeto e as outras.
"Banco de itens de guarda-roupa": ""
"Banco de unidades": ""
"Banco de marcas": ""
# `Banco de tipos de produto`, `Banco de cores` e `Banco de mídias brutas` são os que os produtos e as fotos do projeto já usam.
"Banco de tipos de produto": ""
"Banco de cores": ""
"Banco de mídias brutas": ""
# `Banco de partes` é a lista de partes de uma peça, como gola e cava. `Banco de cores por parte` tem uma linha por par de parte e cor, como "gola branca", que vários itens usam.
"Banco de partes": ""
"Banco de cores por parte": ""
```

## Instruções

### Passo 1

O item de guarda-roupa é uma roupa, um sapato ou um acessório que uma pessoa tem para vestir, seja da marca do projeto, seja de outra. Ele não é um produto: não leva preço, produção, etiqueta nem canal de venda.

Exija a pessoa dona e o item. A dona vem da lista de pessoas, nunca de um usuário do espaço de trabalho. Sem cadastro, siga `definir-pessoa` antes.

Sem o `Banco de itens de guarda-roupa` no projeto, não o crie nem grave o item em outro banco: diga que ele falta, mostre os campos do Passo 2 e espere a pessoa criá-lo.

### Passo 2

Antes de criar, procure o item no guarda-roupa da mesma dona pelo tipo, pela cor, pela marca e pelo nome, com `identificar-duplicata`. Dois itens iguais da mesma dona, como duas camisetas brancas, ficam separados só quando ela diz que são dois.

Preencha o que se aplica e o banco tem: nome, pessoa dona, marca, tipo, cor, composição, forma, como o decote ou o comprimento, e foto. O valor vai na propriedade, não no corpo.

O tipo, a cor e a foto reaproveitam os bancos que o projeto já tem, por relação, e não ganham lista própria: o tipo aponta o `Banco de tipos de produto`, a cor, o `Banco de cores`, e a foto, uma ou mais mídias do `Banco de mídias brutas`. Valor que falta num desses bancos: diga qual e pergunte antes de criá-lo.

O nome descreve o item em palavras comuns, com o tipo, a cor e o detalhe que o distingue, como "regata preta de decote redondo". A marca pode entrar no nome quando ajuda a reconhecer o item, como "regata preta de decote redondo da Marca X", e continua ligada no campo da marca: o nome não substitui a relação.

A marca é uma relação com o registro dela no `Banco de marcas`, e não um texto: assim a lista de uma marca mostra todos os itens dela. Marca que não está no banco: diga qual falta e pergunte antes de criá-la.

A composição é o que a etiqueta do item diz das fibras, como "100% algodão", e não uma palavra solta como "malha".

A marca, a composição e a dona vêm da pessoa, da etiqueta ou de um registro, nunca só da imagem. O que a imagem sugere é hipótese: diga o que falta confirmar e deixe a propriedade vazia.

A forma, como o decote, também não se grava por uma foto só: o ângulo faz um decote redondo parecer em V. Confirme com a pessoa ou com outra foto.

O endereço do item num aplicativo de guarda-roupa, quando o banco tem esse campo, só entra depois de abrir o item lá e comparar o nome, a marca e o material com o registro. Um item da mesma cor e do mesmo tipo, com outra marca, não serve: deixe o campo vazio, mostre a diferença e pergunte se o aplicativo está com a marca errada ou se falta cadastrar a peça nele.

A descrição que o aplicativo sugere, como "regata preta com gola e cavas brancas", é hipótese, porque ele a tirou da imagem. Confira cada parte com uma foto ou um vídeo real da peça, ou com a pessoa: a imagem gerada não comprova nada.

Conferida, separe a descrição em valores e ponha cada um na propriedade dele: o tipo, cada cor, e a forma. O item de mais de uma cor aponta todas, com a principal primeiro. A frase inteira não vai para o corpo nem para o nome no lugar dos campos.

A lista de cores não diz onde cada uma fica. Quando o lugar distingue a peça, como a gola e as cavas de outra cor, ligue o item a uma linha do `Banco de cores por parte` para cada parte, e reaproveite a linha que já existe. A linha que falta é criada com a parte do `Banco de partes` e a cor do `Banco de cores`.

Duas propriedades soltas, uma com as cores dos acabamentos e outra com as partes, não servem: com a gola branca e as cavas vermelhas, elas perdem qual cor vai em qual parte.

Sem o `Banco de cores por parte`, ou sem lugar para outro detalhe, procure por `procurar-fonte-de-dados` um banco do projeto que já guarde esse tipo de valor. Só depois proponha a estrutura, com o nome e os valores, e espere o sim antes de criá-la.

### Passo 3

Quando o item é da marca do projeto, ligue-o à unidade exata que a pessoa tem, no `Banco de unidades`, e não ao produto: a situação da unidade, como acervo, comprova de onde o item veio. O produto se lê da unidade, num campo calculado, e o item não repete o que o produto já guarda, como o material e a coleção.

Unidade ou produto que ainda não existe: diga qual falta, não o crie aqui e deixe o item sem a ligação até o cadastro.

O item de outra marca não vira produto nem fica ligado a um produto parecido.

### Passo 4

Numa consulta, como a de quem monta uma foto, um editorial ou um texto alternativo, liste os itens da pessoa, com o tipo, a cor, a marca e o link de cada um, e diga quais são da marca do projeto. Não altere nenhum registro.

Quando o item procurado não está no guarda-roupa, diga isso e pergunte se ele entra. Não o cadastre só porque aparece numa imagem.

Ao atualizar, leia o registro antes e troque só o pedido. Item que a pessoa não tem mais não é apagado sem ordem: marque-o como fora do guarda-roupa, quando o banco tem esse campo, ou diga que o campo falta.

### Passo 5

Valide antes de responder.

- [ ] A dona está na lista de pessoas e ligada ao item.
- [ ] A marca e a composição vieram da pessoa, da etiqueta ou de um registro, e a marca é uma relação com o banco de marcas.
- [ ] O item da marca está ligado à unidade, e o de outra marca, a nenhuma.
- [ ] O tipo, a cor e a foto apontam os bancos que o projeto já tem.
- [ ] O endereço no aplicativo de guarda-roupa abre o mesmo item, com a mesma marca, ou o campo ficou vazio.
- [ ] Cada parte da descrição sugerida pelo aplicativo foi conferida e está numa propriedade, ou a resposta diz o que não coube.
- [ ] Nenhum item repetido foi criado.
- [ ] Cada registro citado leva o link da página.

Entregue o link do registro e o que ficou sem preencher ou confirmar.

## Problemas comuns

### Item de outra marca cadastrado como produto

Se você cadastrar como produto a roupa de outra marca que a pessoa usa, o catálogo passa a oferecer o que a marca não vende.

1. Cadastre-a como item de guarda-roupa, ligada à marca dela no banco de marcas.
2. Não a ligue a nenhuma unidade nem a um produto.

### Marca deduzida pela imagem

Se você gravar a marca ou a composição pelo aspecto da foto, o guarda-roupa afirma o que ninguém confirmou.

1. Pergunte à pessoa, com a foto junto.
2. Deixe a propriedade vazia até a resposta.

### Banco criado por conta própria

Se você criar o banco, ou gravar o item no banco de produtos porque o do guarda-roupa falta, a estrutura do projeto muda sem a pessoa decidir.

1. Diga que o banco falta e mostre os campos.
2. Espere a pessoa criá-lo e informar o nome.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a regata preta que a Ana usa na foto é dela, de outra marca

Procurei no guarda-roupa da Ana e não achei regata preta. Criei o item "regata preta de decote redondo", com a Ana como dona, ligado à marca que a pessoa disse, sem ligação com unidade nem produto. A composição ficou vazia, e perguntei o que a etiqueta diz.

### o aplicativo sugeriu "regata preta com gola e cavas brancas", guarde isso

Conferi num vídeo da peça que a gola e as cavas são brancas. Acrescentei o branco ao preto no campo de cor. Depois liguei o item às linhas "gola branca" e "cava branca" do banco de cores por parte, e criei a segunda, que faltava, com a parte e a cor que já existiam.

### o que o Caio tem de sapato?

Listei os três sapatos do guarda-roupa do Caio, com a cor, a marca e o link de cada um. Um deles é da marca do projeto e está ligado à unidade de acervo. Não alterei nada.

## Casos-limite

- O item é da marca e a unidade ou o produto não existe: diga qual falta e deixe o item sem a ligação.
- O item é emprestado ou de acervo da marca, e não da pessoa: a dona é quem o guarda, e a resposta diz que é empréstimo, quando o banco tem o campo.
- A pessoa não sabe a marca: grave o item sem a marca e diga que ela falta.
- A marca não está no banco de marcas: não a escreva como texto, diga que falta e pergunte antes de criá-la.
- O banco não tem uma propriedade, como o detalhe de forma: diga qual falta e não a crie sem o sim.
- O pedido é o look inteiro de uma foto: os itens entram aqui, e a composição segue `cadastrar-look`.

## Pegadinhas

- O item da marca parece pedir os campos do produto, ou a ligação direta com ele. Ele aponta a unidade, que leva ao produto e diz se é de acervo.
- A cor e o tipo parecem um texto livre. Eles apontam os bancos que os produtos já usam, para a mesma lista servir aos dois.
- A roupa que aparece numa foto parece ser de quem a veste. Ela pode ser emprestada ou do acervo: a dona vem da pessoa.
- O decote parece em V numa foto tirada de lado. Um ângulo só não confirma a forma.
- A única regata preta do aplicativo parece ser a do registro. A da marca do projeto pode estar lá e a de outra marca não.
- Um detalhe sem campo parece pedir uma propriedade nova. O projeto pode já ter a lista dele em outro banco, como o de partes que a composição usa.
- A descrição do aplicativo parece confirmar a cor. Quando o cadastro lá partiu de uma imagem gerada, ela só repete o que a geração desenhou.
- O guarda-roupa parece um estoque. Ele diz o que uma pessoa tem para vestir, e não quantas unidades a marca tem para vender.

- A marca no nome parece repetir o campo da marca. Ela ajuda a achar o item numa lista, e o campo é que liga o item ao banco de marcas.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
