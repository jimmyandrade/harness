---
name: procurar-fotos-do-produto
description: Procura as fotos de um produto no cadastro e confere o álbum contra as mídias brutas, dizendo quantas fotos tem, quantas existem e quais faltam. Usada quando um trabalho precisa das fotos de um produto ou ele tem álbum. NÃO serve para classificar, tratar, registrar nem publicar a foto.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  related:
    - cadastrar-foto-de-moda
    - tratar-foto-de-moda
    - escrever-link
    - evoluir-habilidade
---

# Procurar fotos do produto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Quando outro trabalho precisa das fotos de um produto, como um material para um terceiro, procure antes na lista de fotos de moda do mapeamento de dados e nos campos de foto do produto, tratada e bruta. Faça isso antes de começar o material.

Se os campos estão vazios, diga na hora que o produto não tem foto no cadastro e qual é a fonte provável, como o álbum da marca num serviço de fotos, e peça à pessoa o link do álbum ou os arquivos. Não comece o material sem foto nem invente uma.

Não tente abrir um serviço que a sessão não alcança, por MCP conectado ou pelo navegador com a sessão da pessoa. Sem MCP conectado nem navegador para o álbum, peça o link ou os arquivos.

### Passo 2

Quando o produto tem um álbum de fotos, seja o link no registro do produto ou um link que a pessoa passa, grave o link no campo do álbum do produto e confira o álbum contra as mídias brutas, sem esperar o material pedir.

Liste as fotos do álbum e as mídias brutas já cadastradas do produto, e compare por nome de arquivo ou por conteúdo, sem baixar o que já existe. Só as mídias brutas ligadas ao produto contam.

Quando a página do álbum não permite contar as fotos sem rolar, conte pelo script do álbum, que rola a página até o fim. Sem ele, peça a contagem à pessoa e diga que ela pode estar incompleta.

### Passo 3

Diga à pessoa quantas fotos o álbum tem, quantas já têm equivalente nas mídias brutas e quais faltam, pelo nome do arquivo.

Cadastre a que falta como mídia bruta, ligada ao produto, só depois do sim da pessoa para baixar os arquivos, que diz o nome, a origem e o tamanho de cada um. O download e o cadastro seguem `cadastrar-foto-de-moda`, que preenche tipo, ângulo e texto alternativo de cada mídia. Foto bruta nunca vai para o campo da foto tratada.

### Passo 4

Valide antes de responder.

- [ ] Os campos de foto do produto, tratada e bruta, e a lista de fotos de moda foram lidos antes do material.
- [ ] O link do álbum está gravado no campo do álbum do produto.
- [ ] A resposta diz quantas fotos o álbum tem, quantas têm equivalente e quais faltam, pelo nome do arquivo.
- [ ] Nada foi baixado nem cadastrado sem o sim da pessoa.
- [ ] Cada registro citado leva o link da página, como `escrever-link` manda.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Foto procurada só depois do material

Se você começar um material sem olhar os campos de foto do cadastro, a falta só aparece no meio do trabalho.

1. Confira a lista de fotos de moda e os campos de foto do produto antes de começar.
2. Com os campos vazios, diga a fonte provável e peça o link do álbum ou os arquivos.
3. Não tente acessar um serviço que a sessão não alcança.

### Álbum do produto sem equivalente no cadastro

Se você confiar que o produto tem as fotos porque existe um álbum, o cadastro fica sem mídia bruta e a falta só aparece no meio de outro trabalho.

1. Grave o link do álbum no campo do álbum do produto.
2. Compare as fotos do álbum com as mídias brutas do produto e diga quantas faltam, pelo nome do arquivo.
3. Cadastre as que faltam só depois do sim para baixar os arquivos, e nunca no campo da tratada.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o colete X tem um álbum de fotos, mas o registro não tem mídia bruta

Gravei o link do álbum no registro do colete X. O álbum tem 12 fotos, 0 têm equivalente nas mídias brutas, e faltam as 12, de `colete-x-frente-01` a `colete-x-detalhe-12`. Para cadastrá-las como mídia bruta do colete preciso baixar os 12 arquivos do álbum, e peço o seu sim com o nome, a origem e o tamanho de cada um. A foto tratada ficou vazia.

## Casos-limite

- Um material precisa de fotos de produtos e os campos de foto estão vazios: diga a fonte provável, peça o link do álbum ou os arquivos e não acesse um serviço sem MCP conectado.
- O produto tem um álbum e nenhuma mídia bruta cadastrada, ou só parte: grave o link do álbum, diga quantas fotos faltam pelo nome do arquivo e cadastre só depois do sim para baixar.
- A página do álbum não deixa contar as fotos sem rolar: conte rolando pelo script do álbum, ou peça a contagem, e diga que ela pode estar incompleta.

## Pegadinhas

- Um álbum com fotos parece um cadastro completo. Só as mídias brutas ligadas ao produto contam, e a comparação por nome de arquivo ou por conteúdo diz quais faltam.
- A página da frente do álbum mostra só parte das fotos até rolar. A contagem sem rolar pode estar incompleta.

## Scripts disponíveis

- Em `cadastrar-foto-de-moda`: `google_photos.js` lista e baixa as fotos de um álbum do Google Fotos, e o receptor local em `.agents/scripts/receive-files/` recebe os arquivos.

1. O uso do script do álbum e do receptor segue `cadastrar-foto-de-moda`.
