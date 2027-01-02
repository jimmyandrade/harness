---
name: cadastrar-midia-bruta
description: Cadastra cada foto como foi captada, a mídia bruta, com o arquivo original, o nome original, a origem, o contexto, o tipo, o ângulo e o texto alternativo, sem repetir a que já está cadastrada. Usada quando fotos de um álbum, da câmera ou da conversa entram no cadastro de um produto. NÃO serve para conferir o álbum, registrar a foto de moda, tratar nem publicar a imagem.
compatibility: A leitura local da foto precisa de Python e de um macOS com swiftc, e a comparação das imagens, de Python e do `sips` do macOS. O envio ao Notion precisa da linha de comando `ntn`.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  related:
    - procurar-fotos-do-produto
    - cadastrar-foto-de-moda
    - escrever-texto-alternativo-da-foto
    - definir-pessoa
    - escrever-link
---

# Cadastrar mídia bruta

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto: primeiro na entrada desta habilidade, depois na `Global`. Sem valor, use o padrão abaixo.
```yaml
# `Cache das mídias brutas` é o arquivo local, fora do repositório, com a impressão digital de cada mídia bruta já cadastrada.
"Cache das mídias brutas": "~/.cache/harness/raw-media-fingerprints.json"
```

## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela. Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

A lista de mídias brutas do mapeamento de dados guarda cada foto como foi captada. Sem ela, pergunte e pare. Não use a lista de outro workspace.

O arquivo da mídia bruta é o original, na resolução em que foi captado. A imagem que chega pela conversa é cópia reduzida, sem o nome nem os dados da câmera: peça o álbum ou o arquivo original e cadastre esse.

Sem o original ao alcance, cadastre a cópia e diga nas observações que ela é reduzida e que falta o original.

A conferência do álbum e o sim para baixar seguem `procurar-fotos-do-produto`. Esse sim autoriza o lote inteiro do cadastro.

### Passo 2

Antes de criar um registro, procure cada imagem na lista inteira de mídias brutas, e não só nas ligadas ao produto: a mesma foto pode estar no cadastro de outro produto, com outro nome.

A procura roda no computador, pelo script de comparação de `Scripts disponíveis`, sem mandar imagem ao modelo. Atualize antes o `Cache das mídias brutas`: o script diz quais registros são novos ou foram editados, e só o arquivo desses é baixado.

Quando a lista tem um campo para a impressão digital da imagem, grave nele a de cada mídia que cadastrar ou trocar, e monte o cache a partir dele, sem baixar o arquivo. Sem o campo, diga que ele falta e proponha criá-lo, sem criar por conta própria.

O script devolve candidatas, do cadastro e do próprio lote. A candidata com outra data e hora de captura é outra foto, como os quadros de uma sequência. A mesma imagem, em qualquer tamanho, é a mesma mídia.

A mídia que já está cadastrada não ganha um segundo registro. Enriqueça o registro dela com o que o arquivo novo traz, como o produto, a origem, a data, o aparelho e o contexto, sem apagar o que ele já tinha.

O registro que guarda a mesma imagem em tamanho menor guarda uma cópia reduzida: troque o arquivo e o título nele, atualize o tamanho, mantenha o tipo, o ângulo e o texto alternativo, e diga nas observações o nome que o registro tinha.

Dois arquivos do lote com a mesma imagem viram um registro só, e as observações dizem o nome do outro arquivo.

### Passo 3

O título do registro e o arquivo enviado levam o nome original, como veio da câmera ou do álbum. O nome amigável é do registro da foto de moda. Arquivo que chegou sem o nome original: leia-o na origem, como o álbum, antes de gravar. No álbum do Google Fotos, o nome original e o lugar ficam no painel de informações de cada foto, lido pelo script de `procurar-fotos-do-produto`.

Quando a origem entrega outro formato, como um JPEG de um original HEIC, o título leva o nome original, o arquivo leva a extensão real, e as observações dizem a troca.

Grave a origem de cada arquivo, como o link da foto no álbum, quando a lista tem esse campo.

### Passo 4

Leia cada arquivo com a leitura por script, que devolve a orientação, a data, o tamanho como a pessoa vê e a leitura do Vision, e gera uma miniatura já na orientação certa. Num lote, abra as miniaturas numeradas em vez dos originais.

Grave a data da captura, o tamanho e o aparelho que os dados do arquivo trazem, nos campos que a lista tem.

Grave também o que a leitura local achou, nos campos que a lista tem, como a quantidade de pessoas e o texto lido na imagem: é por eles que uma busca futura acha a foto sem abrir o arquivo.

A autoria vem da pessoa, e o registro dela, da lista de pessoas, por `definir-pessoa`. O dono do aparelho não é quem fotografou: sem a pessoa dizer, grave o aparelho e pergunte quem fez as fotos.

A pergunta sobre a autoria, ou sobre quem aparece, vai com a cartela numerada das fotos, gerada no computador pelo script de cartela de `Scripts disponíveis` e enviada pela ferramenta de envio de arquivo da sessão. A descrição em texto não deixa a pessoa reconhecer a foto.

### Passo 5

Na mesma execução do cadastro, preencha o tipo e o ângulo de cada mídia, pela leitura visual do arquivo, e escreva o texto alternativo. A classificação segue `cadastrar-foto-de-moda`, e o texto alternativo, `escrever-texto-alternativo-da-foto`.

Grave em cada mídia, nas observações e nos campos que a lista tem, todo o contexto que ela traz, para quem a ler depois saber como, quando, onde, por que e por quem a peça foi usada. Entram a ocasião, o lugar, quem aparece e o que veste, o que se lê na imagem, como um letreiro, e o que a pessoa contou, com a data em que contou.

O que é deduzido vai marcado como deduzido, com a origem. Quem aparece só entra pelo nome quando a pessoa disse quem é.

Grave o tipo e o ângulo com o cadastro. Mostre os textos alternativos inteiros, com o link de cada registro, e grave-os depois de um sim só. Só o que não tem fonte, como uma peça sem registro, volta como pergunta, com a foto anexada.

### Passo 6

Ligue cada mídia ao produto e confira a relação dos dois lados. Foto bruta nunca vai para o campo da foto tratada.

Quando a fonte de dados é o Notion, envie o arquivo e crie a página pelo envio por script, com o corpo montado com os nomes do mapeamento de dados do projeto.

### Passo 7

Valide antes de responder. Corrija e repita até passar.

- [ ] Cada registro guarda o arquivo original, ou as observações dizem que é cópia reduzida.
- [ ] O título e o arquivo levam o nome original.
- [ ] Cada imagem foi procurada na lista inteira, e nenhuma ficou em dois registros.
- [ ] A mídia que já existia foi enriquecida, sem perder o que tinha.
- [ ] As observações dizem a ocasião, o lugar, quem aparece e quem contou o quê, com o deduzido marcado.
- [ ] Tipo, ângulo e texto alternativo estão preenchidos, e o texto só foi gravado depois do sim.
- [ ] A autoria veio da pessoa, e não do aparelho, e a pergunta sobre ela foi com a cartela.
- [ ] A leitura local e, quando a lista tem o campo, a impressão digital foram gravadas.
- [ ] Cada mídia está ligada ao produto dos dois lados, e nenhuma está no campo da tratada.
- [ ] Cada registro citado leva o link da página, como `escrever-link` manda.

## Problemas comuns

### Cópia reduzida cadastrada como original

Se você cadastrar a imagem que chegou pela conversa, o registro guarda uma cópia pequena, sem o nome nem os dados da câmera, e o tratamento da foto fica sem resolução.

1. Peça o álbum ou o arquivo original.
2. Cadastre o original, com o nome original.
3. Sem ele, diga nas observações que o arquivo é cópia reduzida.

### Mídia bruta repetida

Se você procurar a imagem só nas mídias do produto, ou só pelo nome, a foto que já está no cadastro de outro produto ganha um segundo registro.

1. Atualize o `Cache das mídias brutas` e compare cada arquivo com a lista inteira, pelo script.
2. Confira a data e a hora de captura de cada candidata: hora diferente é outra foto.
3. Enriqueça o registro que já existe, em vez de criar outro.

### Mídia bruta sem contexto

Se você gravar só o arquivo, o tipo e o ângulo, quem ler a mídia depois não sabe em que ocasião, onde nem por quem a peça foi usada.

1. Leia o lugar e a data na origem e o que se lê na imagem.
2. Grave o que a pessoa contou, com a data em que contou.
3. Marque o que é deduzido, com a origem.

### Pergunta sobre as fotos sem a cartela

Se você perguntar quem fez as fotos, ou quem aparece nelas, só com a descrição de cada cena, a pessoa não sabe de que foto se trata.

1. Gere a cartela numerada pelo script, no computador.
2. Envie a cartela e pergunte pelos números dela.

### Mídia bruta com nome amigável

Se você trocar o nome da câmera por um nome amigável, a conferência do álbum deixa de achar a foto pelo nome.

1. Mantenha o nome original no título e no arquivo.
2. Deixe o nome amigável para o registro da foto de moda.

### Mídia bruta cadastrada em branco

Se você cadastrar as mídias de um álbum sem tipo, ângulo e texto alternativo, a pessoa recebe um lote para preencher à mão.

1. Leia cada arquivo pela miniatura na orientação certa.
2. Grave o tipo e o ângulo com o cadastro e mostre os textos alternativos inteiros, para um sim só.
3. Peça só o que a imagem e o registro não dão, e mande a foto com a pergunta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastre como mídia bruta estas duas fotos da jaqueta

As duas imagens chegaram pela conversa, com 1500 × 2000 px e sem o nome da câmera. Pedi o álbum, li nele os nomes `20260102_101500.jpg` e `20260102_101512.jpg`, pedi o sim para baixar os originais e cadastrei esses, com tipo e ângulo. Mostrei os dois textos alternativos inteiros e gravei depois do sim.

### cadastre as fotos do álbum do colar, sem repetir as que já existem

O script comparou os 40 arquivos com a lista inteira e achou um, já cadastrado no produto da jaqueta, em cópia de 1500 × 2000 px. Troquei o arquivo desse registro pelo original, liguei o colar a ele e criei os outros 39, cada um com a ocasião, o lugar lido no álbum e o que a pessoa contou.

## Casos-limite

- A pessoa não tem o original: cadastre a cópia e diga nas observações que é reduzida.
- O registro já existe com a cópia reduzida: troque o arquivo e o título nele, sem criar outro.
- A imagem já está cadastrada em outro produto: ligue o produto novo ao mesmo registro e some o contexto novo ao que ele tinha.
- Sem macOS para o script de comparação: compare pelo nome original, pela data e hora de captura e pelo tamanho, e diga que a comparação por imagem não rodou.
- A lista não tem campo para a origem, o aparelho ou a autoria: não crie o campo, e diga à pessoa o que ficou sem lugar.
- Sem MCP conectado nem navegador para o álbum: peça o link ou os arquivos, em vez de tentar acessar o serviço.

## Pegadinhas

- A imagem colada na conversa parece o arquivo da pessoa. Ela chega reduzida, sem o nome nem os dados da câmera.
- O nome da câmera parece pior que um nome amigável. É por ele que a conferência do álbum acha a foto.
- O celular de uma pessoa parece dizer quem fotografou. Outra pessoa pode ter feito as fotos com ele.
- Uma foto girada parece deitada, e a largura e a altura do arquivo enganam. Leia a miniatura já na orientação certa.
- Os quadros de uma sequência parecem a mesma foto, e o script os devolve como candidatas. A hora de captura diferente diz que são outras.
- O nome diferente parece outra foto. A cópia que veio pela conversa e o original do álbum têm nomes diferentes e a mesma imagem.
- A leitura local falha em silêncio num sandbox e devolve rótulos vazios: rode o script fora dele.

## Scripts disponíveis

- `read_photo.py`, `notion_upload.py` e `find_duplicate_media.py` ficam em `<pasta do plugin fashion>/scripts/`, nas pastas `read-photo`, `notion-upload` e `find-duplicate-media`. `cadastrar-foto-de-moda` também usa os dois primeiros.

1. Para ler uma foto, num macOS, fora do sandbox: `python3 -I "<pasta do plugin fashion>/scripts/read-photo/read_photo.py" "<imagem>" --thumbnail "<miniatura.jpg>" --side 512`.
2. Para enviar um arquivo: `python3 -I "<pasta do plugin fashion>/scripts/notion-upload/notion_upload.py" upload "<arquivo>"`, que devolve o id do envio. Para criar a página: o mesmo script com `create-page "<corpo.json>"`. Sem `ntn`, use o MCP conectado da fonte de dados.
3. Para saber o que mudou no cadastro, num macOS: `python3 -I "<pasta do plugin fashion>/scripts/find-duplicate-media/find_duplicate_media.py" stale "<Cache das mídias brutas>" "<lista.json>"`, com a lista `[{"id", "edited"}]` lida da fonte de dados. Baixe o arquivo de cada id devolvido e grave-o com `add "<Cache das mídias brutas>" <id> <edited> "<nome>" "<arquivo>"`.
4. Para achar as repetidas: o mesmo script com `match "<Cache das mídias brutas>" "<arquivo>"...`, que devolve, por arquivo, os registros e os outros arquivos do lote com a mesma imagem.
5. Para a impressão digital de um arquivo, a gravar no registro: o mesmo script com `fingerprint "<arquivo>"...`. O registro que já a guarda entra no cache por `put "<Cache das mídias brutas>" <id> <edited> "<nome>" <impressão digital>`, sem baixar o arquivo.
6. Para a cartela numerada: `python3 "<pasta do plugin photos>/scripts/contact-sheet/contact_sheet.py" "<cartela.jpg>" <fotos> --columns 4 --per-sheet 12`, que grava `cartela-1.jpg`, `cartela-2.jpg` e assim por diante, com o nome do arquivo embaixo de cada foto.
7. Para baixar o álbum, siga `procurar-fotos-do-produto`, que tem o MCP e o script do Google Fotos.
