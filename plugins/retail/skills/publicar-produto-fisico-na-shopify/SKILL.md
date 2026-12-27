---
name: publicar-produto-fisico-na-shopify
description: Publica e corrige um produto físico na Shopify, com título, slug com redirecionamento, atributos, descrição, modelo 3D, prontidão para venda e post, e a sincronização com o TikTok Shop, com a tabela de medidas. Usada quando o produto vai à loja virtual ou precisa de correção lá. NÃO serve para cadastrar o produto, registrar o preço, sincronizar o estoque nem escrever o post.
metadata:
  author: jimmyandrade
  version: "0.18.0"
  aliases:
    - publicar-produto-fisico-na-loja-virtual
    - definir-produto-na-loja
  related:
    - publicar-produto-fisico
    - gerar-tabela-de-medidas
    - registrar-preco-de-produto-fisico
    - sincronizar-estoque-dos-canais
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - redigir-com-tom-de-voz
    - consultar-vocabulario
    - definir-vocabulario
    - evoluir-habilidade
---

# Publicar produto físico na Shopify

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade ou na de um nome de `metadata.aliases`, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Canais exigidos` lista os canais de venda onde o produto precisa estar publicado para ser marcado num post. Vazio, nenhum canal é exigido.
"Canais exigidos": []
# `Fonte da verdade dos modelos 3D` é o lugar onde o modelo 3D do produto fica e é aprovado. Vazio, vale o arquivo que a pessoa aprovar na conversa, e a resposta diz que ele não está registrado.
"Fonte da verdade dos modelos 3D": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Siga `publicar-produto-fisico` em tudo que vale para todo canal: o registro como fonte, a busca antes de criar, o SKU, o tamanho, o preço, o estoque, o limite de fotos e a conferência depois de gravar. A Shopify é o canal `shopify` dela, e esta habilidade traz só o que é da Shopify.

O acesso é pelo MCP conectado da Shopify. O adaptador `scripts/shopify.js` da `publicar-produto-fisico` monta cada operação e lê a resposta, e o agente manda a operação pelo MCP: `node shopify.js plan <operação> <argumentos>` dá a consulta e as variáveis, e `node shopify.js parse <operação>` lê a resposta. Escrever a consulta à mão, quando o adaptador já tem a operação, repete erros que ele já resolve.

Antes de criar um produto, procure também pelo nome completo, por cada palavra marcante dele, pelo slug e pelo tipo, inclusive em rascunho e arquivado. Achado um candidato, mostre o link e pergunte antes de criar. Diga o que foi buscado e o que apareceu, mesmo quando nada apareceu.

### Passo 2

O título da loja é o nome completo do produto no registro, com a grafia dele, inclusive as maiúsculas internas, como em tanGa. Um título mais curto que o nome do registro é divergência: mostre e proponha o alinhamento.

Antes de gravar o título, consulte o nome inteiro no vocabulário, com `consultar-vocabulario`. Nome proibido ou com a caixa diferente da cadastrada é divergência do registro: mostre a grafia do vocabulário e, com o sim, renomeie no registro e na loja, guardando o nome antigo nas Variações de nome. Nome sem linha no vocabulário segue `definir-vocabulario` antes da publicação.

### Passo 3

O slug é adequado quando deriva do nome completo do produto, em minúsculas, ASCII, kebab-case, sem palavra cortada, sem número de id e igual ao slug do registro, quando ele existe. Alerte antes de gravar um slug fora disso e mostre o slug proposto. Alerte também quando o slug que já está na loja diverge do nome, como o que omite uma palavra.

Troque o slug de um produto com endereço público pelo `changeHandle` do adaptador, que pede à loja o redirecionamento do endereço antigo para o novo na mesma chamada. Sem ele, os links já publicados quebram.

Cada endereço anterior continua valendo. Depois da troca, liste com `redirectsTo` os redirecionamentos que apontavam para o endereço antigo e aponte-os direto para o novo com `repointRedirect`, sem cadeia. Atualize também o slug e o link do produto no registro.

### Passo 4

Cada eixo de variação, como o tamanho, é uma opção do produto. Tamanho que o registro tem e a opção ainda não tem entra como valor novo da opção, com o nome do registro. Renomear um valor da opção vale para todas as variantes que o usam: mostre quais são e espere o sim.

Toda variante leva SKU, em cada lançamento e em cada correção. Variante sem SKU na loja é pendência: grave o do registro na hora, se ele passar na checagem da base, e diga o que gravou. O SKU de uma variante já publicada não muda por mudança de nome, de coleção ou de composição.

### Passo 5

Os atributos do produto no registro, como cuidados, características e comprimento, vão para os campos de atributo da categoria, com as entradas que já existem lá. Não crie entrada nova sem a pessoa. Um atributo que falta no registro segue o Passo 1 de `publicar-produto-fisico`: pergunte e grave a resposta no registro antes de gravar na categoria. Um atributo que a categoria não aceita fica na descrição, e a resposta diz qual ficou fora dos campos.

### Passo 6

Quando a descrição muda no registro, valide o texto novo contra o vocabulário, com `redigir-com-tom-de-voz`, e leve-o à loja na mesma passada. Produto que ainda não está na loja: diga que não há o que sincronizar.

A descrição nunca diz os tamanhos à venda nem se um tamanho acabou: a disponibilidade muda a cada venda, e a loja já mostra a variante esgotada riscada. Tire do texto a frase sobre tamanhos antes de gravar.

A descrição da Shopify aceita texto rico: o nome de cada produto e de cada coleção citado no texto vai em negrito, e a palavra estrangeira, em itálico.

### Passo 7

O produto está pronto para venda e para marcação num post quando:

- [ ] Tem ao menos uma foto aprovada pela pessoa, e a primeira mostra o produto sozinho. A foto do conjunto ou do look com outros produtos não conta.
- [ ] A descrição foi aprovada pela pessoa. Sugestão da IA não aprovada não é gravada.
- [ ] O título e o slug passaram pelos Passos 2 e 3.
- [ ] O status está ativo, e cada variante tem preço e SKU, com o estoque gravado por `sincronizar-estoque-dos-canais`.
- [ ] O produto está publicado em cada canal de `Canais exigidos`.

A lista vale também quando a pessoa pede para ativar ou publicar. Com item faltando, o produto fica em rascunho: complete antes o que o registro já tem, diga o que falta e quem faz, e ative quando a lista estiver completa.

### Passo 8

Um canal que um aplicativo da Shopify gerencia, como o do Instagram e o do TikTok Shop, não publica por API: a chamada não acusa erro e o produto não aparece. Peça à pessoa que publique no aplicativo, no painel da loja, e avise que a sincronização leva tempo.

O TikTok Shop recebe o produto pela sincronização a partir da Shopify, e só aceita o produto com a categoria, a marca e os atributos que ele exige preenchidos. Antes de pedir a sincronização, leia no aplicativo do TikTok Shop o que falta no produto e complete na Shopify o que o registro já tem, mais toda informação útil do registro que o aplicativo aceite, mesmo a que ele não exige.

O peso segue o Passo 1 de `publicar-produto-fisico` e entra também na variante da Shopify, que calcula o frete com ele. O que o registro não tem, como as medidas da embalagem, segue o mesmo passo: pergunte à pessoa, com o nome do campo, grave a resposta no registro ou num comentário datado e leve-a ao formulário.

A tabela de medidas não se pergunta: é a imagem feita por `gerar-tabela-de-medidas`, com o `Fundo da tabela de medidas` dela, que vazio é o branco da página de produto do TikTok Shop. Ela entra no campo da tabela de medidas do formulário do aplicativo, antes de Salvar e sincronizar.

O formulário do aplicativo roda num quadro de outro site dentro do painel, e nenhuma ferramenta de navegador alcança o campo de arquivo dele. Procurar o campo, soltar a imagem, colar da área de transferência e abrir o quadro sozinho numa aba não funcionam, e o aplicativo não puxa a tabela das fotos do produto. Não repita essas tentativas: preencha o resto do formulário, peça à pessoa só o envio do arquivo, com o nome e a pasta, e clique em Salvar e sincronizar depois que ela disser que enviou.

O arquivo sai da aba de exportação da story, e não de uma captura de tela, que perde resolução. Antes de gerar a imagem, leia as fotos do produto na Shopify. A tabela que já está lá é trocada sem navegador, pelo adaptador: `stageUpload` dá o endereço de envio, o arquivo vai por `curl`, com cada campo em `--form-string` e o arquivo por último, e `replacePicture` troca o conteúdo no mesmo endereço. Releia a foto e confira a largura, a altura e a imagem. Produto sem tabela nas fotos: pergunte antes de acrescentá-la, com `uploadPicture` do `resourceUrl` e `attachPicture`.

A tabela nativa do Seller Center, a de Criar tabela de tamanhos e modelos, segue `Tabela de medidas nativa do canal` de `gerar-tabela-de-medidas`: com `só a pedido`, use só quando a pessoa pedir; com `não`, não use. O motivo: na página do produto ela vira uma imagem genérica, sem a marca. Se o produto já a tem, troque no Seller Center por Carregue uma imagem. O produto continua cadastrado e corrigido pela Shopify, nunca criado no TikTok Shop.

Depois de cada sincronização, confira no aplicativo o estado do produto: sincronizado, em análise ou recusado, com o motivo. Diga o estado e, recusado, o que corrigir. Confira também no Seller Center qual tabela de medidas aparece no produto, diga o que viu e anote no comentário do produto.

### Passo 9

Na resposta, mande o link de cada produto criado ou alterado: o do painel da loja e, com o produto ativo, o endereço público.

### Passo 10

O `deactivate` arquiva o produto inteiro, com todas as variantes. Ele sai da loja e de todo canal ligado a ela, como o TikTok Shop, e fica no painel, para religar.

O fornecedor (`vendor`) é o campo que a Shopify mostra como marca, na loja e nos catálogos dos canais ligados. Ele recebe `productPort.brandName` das marcas do produto: só a parceira numa revenda, a casa e a parceira numa collab, como "Casa x Parceira", e só a casa nos outros casos. Quem fabricou a peça não entra nele.

Ao criar, mande o `vendor`. Ao atualizar, compare com `verify` e, diferente, mostre os dois e grave com `changeVendor` depois do sim.

### Passo 11

O modelo 3D vai à loja em GLB, só depois de a pessoa ver o modelo e aprovar. Ele sai de `Fonte da verdade dos modelos 3D`, na escala real da peça, e acima de 15 MB a loja o otimiza sozinha.

Antes de enviar, leia `models`: modelo igual já no produto não se envia de novo, e a troca de um que está lá pede o sim. O arquivo local segue `stageModel`, com o tamanho em bytes, o `curl` com cada campo em `--form-string` e o arquivo por último, e `attachModel`.

Releia `models` até o estado ser `READY`, porque a loja processa o modelo depois de aceitar o envio. Em `FAILED`, diga o erro que voltou. Com `READY`, abra a página do produto e confira se o tema mostra o visualizador 3D: sem ele, diga que o tema não o exibe.

O modelo 3D não conta como foto, nem no limite de fotos nem na prontidão do Passo 7. Outro canal só recebe o modelo quando o adaptador dele tiver a operação: diga que ele ficou de fora.

### Passo 12

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Nome fora do vocabulário

Se você copiar o nome do registro sem consultar o vocabulário, a loja publica uma grafia que a marca já proibiu.

1. Consulte o nome inteiro no vocabulário antes de gravar o título.
2. Proibido ou com a caixa errada: mostre a grafia certa e renomeie com o sim.

### Slug que corta o nome

Se você aceitar um slug sem uma palavra do nome, o endereço, o link do post e o registro dizem coisas diferentes.

1. Derive o slug do nome completo.
2. Mostre o alerta e o slug proposto antes de gravar.

### Slug trocado sem redirecionamento

Se você trocar o slug de um produto já divulgado sem redirecionar, os links antigos dão erro.

1. Troque pelo `changeHandle`, que pede o redirecionamento.
2. Aponte para o endereço novo os redirecionamentos que já existiam.

### Produto marcado sem estar pronto

Se você disser que o produto pode ser marcado no post sem conferir o Passo 7, a marcação falha na hora da publicação.

1. Rode a lista do Passo 7, também quando o pedido é só ativar.
2. Diga cada item que falta e quem faz.

### Descrição alterada sem sincronizar

Se você grava a descrição nova no registro e não a leva à loja, os dois textos dizem coisas diferentes.

1. Valide o texto contra o vocabulário.
2. Grave na loja na mesma passada.

### Tamanhos na descrição

Se você escrever na descrição os tamanhos à venda, o texto fica errado na próxima venda.

1. Tire a frase sobre tamanhos e disponibilidade.
2. Deixe os tamanhos nas variantes.

### Produto parado no TikTok Shop

Se você pedir a sincronização sem completar a categoria, a marca e os atributos que o TikTok Shop exige, o produto não chega lá, e nada avisa na Shopify.

1. Leia no aplicativo o que falta e complete o que o registro tem.
2. Campo que o registro não tem, como as medidas da embalagem: pergunte e grave no registro, sem inventar.
3. Confira o estado depois da sincronização e diga o motivo da recusa.

### Tabela de medidas pedida à pessoa

Se você pedir à pessoa a imagem da tabela de medidas, ou montá-la à mão, o produto fica parado à espera de um arquivo que o gerador do projeto já faz, ou sai com medidas que não são as do registro.

1. Faça a imagem por `gerar-tabela-de-medidas`, com o fundo branco.
2. Nas fotos do produto na Shopify, troque a tabela pelo adaptador, sem navegador.
3. No formulário do aplicativo, peça à pessoa só o envio do arquivo, com o nome e a pasta, sem tentar o campo de novo.

### Envio da tabela recusado pelo servidor

Se você refizer a imagem ou clicar em Salvar e sincronizar com a miniatura em falha e um erro de servidor na tela, como "Request failed with status code 503", o produto é recusado por falta da tabela.

1. Erro de 500 a 599 é do servidor do aplicativo, não do arquivo. Confira mesmo assim o formato, a largura, a altura e o peso do arquivo, e diga os números.
2. Peça à pessoa que remova a miniatura, espere alguns minutos e envie o mesmo arquivo.
3. Salvar e sincronizar só com a miniatura sem falha. Depois de três tentativas espaçadas, proponha tentar mais tarde ou pelo Seller Center.

### Tabela nativa no lugar da imagem

Se você montar a tabela pelos campos do Seller Center sem a pessoa pedir, ou não conferir a tabela depois da sincronização, a página do produto mostra uma imagem genérica, sem a marca.

1. Siga `Tabela de medidas nativa do canal`.
2. Produto que já a tem: troque no Seller Center por Carregue uma imagem.
3. Depois de cada sincronização, confira qual tabela aparece, diga o que viu e anote no comentário do produto.

### Fábrica no lugar da marca

Se você puser no fornecedor da Shopify quem fabricou a peça, a peça de uma marca parceira aparece na loja com o nome da fábrica, porque é esse campo que a Shopify mostra como marca.

1. Preencha o `vendor` com `productPort.brandName` das marcas do produto.
2. Deixe quem fabricou fora dele.

### Resposta sem link

Se você disser que criou ou alterou um produto sem mandar o link, a pessoa precisa procurar o produto para conferir.

1. Mande o link do painel de cada produto.
2. Com o produto ativo, mande também o endereço público.

### Modelo 3D dado como publicado

Se você disser que o modelo 3D está na loja logo depois do envio, a loja pode ter recusado o arquivo no processamento, ou o tema não o mostrar.

1. Releia `models` até `READY` ou `FAILED`.
2. Confira o visualizador na página do produto.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### ativa o Cropped Nadador tanGa

Conferi o Passo 7: o produto não tinha foto aprovada nem descrição aprovada. Mantive o rascunho, completei título, preço e SKU do registro e disse que faltavam a foto e a descrição e quem aprova cada uma. Não ativei nem publiquei em canal.

### use "calca-dupla-nhee" como slug da Calça Dupla Face nhEe

Alertei que o slug omite "face", propus `calca-dupla-face-nhee`, troquei pelo `changeHandle` com o redirecionamento do antigo, apontei para o novo o redirecionamento que já existia e confirmei o endereço. O título curto da loja ficou como divergência para a pessoa decidir.

### o registro diz P e G, e a loja tem Pequeno e G (Grande)

Mostrei cada valor da loja ao lado do nome do tamanho no registro, com as variantes que usam cada um, e propus renomear. Esperei o sim, porque o valor renomeado vale para todas as variantes que o usam. Depois reli as variantes e disse o que mudou.

### põe a tabela de medidas da regata no TikTok Shop

Li as medidas da regata no registro: havia P, M e G, os três à venda. Fiz a imagem no gerador, com fundo branco e a legenda de peça pronta, troquei pelo adaptador a tabela antiga que estava nas fotos do produto e pedi à pessoa o envio do arquivo no campo da tabela de medidas do formulário do aplicativo, antes de Salvar e sincronizar. Depois da sincronização, o Seller Center mostrava a imagem do projeto. Anotei num comentário datado na página do produto as medidas usadas, o arquivo e o que vi. Não usei a tabela nativa nem criei o produto no TikTok Shop.

## Casos-limite

- O registro não tem slug: derive do nome completo e mostre antes de gravar.
- O slug adequado já existe em outro produto: pergunte. Não acrescente sufixo de número em silêncio.
- A pessoa insiste num slug fora da regra: grave com o alerta dito, sem repetir a objeção.
- A busca acha um produto parecido de outra peça: mostre o link e diga por que parece outra, sem criar nem apagar.
- A categoria não aceita um atributo do registro: deixe-o na descrição e diga qual ficou fora.
- O formulário do TikTok Shop não salva sem peso e medidas da embalagem, e o registro e a Shopify não os têm: pergunte à pessoa e siga o Passo 1 de `publicar-produto-fisico`, que diz onde gravar cada um e quando o peso estimado serve.
- O campo de arquivo do formulário do aplicativo: peça à pessoa que suba a imagem, com o nome do arquivo e a pasta, e confira a tabela depois.
- O produto já tem nas fotos da Shopify uma tabela de outra versão: troque o conteúdo com `replacePicture`, sem criar uma segunda foto.
- O produto já tem no TikTok Shop a tabela nativa, que ninguém pediu: troque no Seller Center por Carregue uma imagem, com a imagem do gerador, e diga o que trocou.
- A pessoa pede a tabela nativa do Seller Center, com `Tabela de medidas nativa do canal` em `só a pedido`: monte-a com as medidas do registro e anote o pedido no comentário do produto.
- A conferência depois da sincronização mostra outra tabela que a imagem subida: diga o que viu, suba a imagem de novo e anote no comentário do produto.
- O TikTok Shop recusa o produto: diga o motivo que o aplicativo mostra e o que corrigir, sem pedir a sincronização de novo antes da correção.

## Pegadinhas

- A loja aceita variante sem SKU e não acusa erro. O SKU é o que liga a variante ao registro.
- A loja aceita qualquer texto como valor de tamanho. Um valor traduzido cria um tamanho que o registro não tem.
- Um produto pode estar na loja sem estar à venda: o status não ativo o esconde, e a marcação em post exige o produto ativo e publicado no canal.
- A publicação por API num canal de aplicativo não acusa erro, mas também não publica.
- A busca de variantes pelo SKU também acha um SKU mais longo que começa igual. O `find` do adaptador fica só com o exato.
- O preço volta da loja como texto, como "188.00". O adaptador o lê como número antes de comparar.
- O campo de atributo com o mesmo nome parece valer para toda categoria. Cada categoria aceita só os seus.
- O nome do arquivo, como "peça isolada", parece provar o que a foto mostra. Abra a imagem: ela pode mostrar o conjunto.
- A tabela que o Seller Center monta por campos parece a tabela de medidas do produto. Na página do produto ela vira uma imagem genérica, sem a marca: a do projeto é a imagem do gerador.
- A tabela subida uma vez parece ficar no produto. Confira no Seller Center depois de cada sincronização qual aparece.
- O título da loja parece poder seguir a grafia que outro canal devolve. Ele segue a do registro, como tanGa.

## Scripts disponíveis

- `../publicar-produto-fisico/scripts/shopify.js`: o adaptador da Shopify, com as operações da porta e mais `pictures`, que lista as variantes sem foto, `models`, `stageModel` e `attachModel`, do modelo 3D, `stageUpload`, `replacePicture` e `attachPicture`, que levam um arquivo local às fotos do produto, `changeHandle`, `redirectsTo` e `repointRedirect`.

1. Rode `node shopify.js plan <operação> <argumentos>` e mande a consulta e as variáveis pelo MCP conectado da Shopify.
2. Passe a resposta a `node shopify.js parse <operação>`, ou a `node shopify.js verify '<campos do registro>'` depois de gravar, e leia as diferenças.
