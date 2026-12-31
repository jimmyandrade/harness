---
name: anexar-arquivo-no-notion
description: Anexa arquivo local a uma página do Notion, sem apagar o anexo que já está, e põe foto como ícone e capa, como a do produto nas páginas dele. Usada quando comprovante, foto, PDF ou print vai para o Notion, ou quando uma página está sem a foto que a identifica. NÃO serve para ler a página, criar o banco nem anexar em e-mail ou mensagem.
compatibility: O envio de arquivo precisa de terminal, Python 3 e da linha de comando `ntn`.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - anexar-arquivo
---

# Anexar arquivo no Notion

## Parâmetros de configuração

Esta habilidade não tem parâmetros.

## Instruções

### Passo 1

A habilidade que cadastra a página chama esta quando o arquivo está no computador e precisa ir para uma propriedade de arquivos do Notion.
O sim, o formato e a conferência do que o arquivo mostra seguem `anexar-arquivo`. Esta habilidade cuida só do envio ao Notion.
Se a sessão é a IA do próprio Notion, ela sobe o arquivo pela ferramenta que tem. Toda outra IA, como as de código, é quem precisa subir o arquivo, com o `ntn`.
O anexo só fica pendente depois de tentar o `ntn`. Com o `ntn` ausente, diga isso e peça a instalação: não instale sem o sim da pessoa.

O arquivo que a sessão viu num canal e ainda não está no computador, como a foto de um cupom numa conversa de WhatsApp, é baixado na mesma execução pelo meio que alcança o canal, como a sessão que opera o WhatsApp, e depois anexado. Ter lido a foto não basta. O anexo só fica pendente com o erro exato do download ou do envio, ou enquanto espera o sim que o download exige.

### Passo 2

Envie o arquivo com `ntn files create`, dando o nome e o tipo, com o arquivo na entrada padrão. O comando devolve o id do envio.
O arquivo sobe por upload e entra numa atualização da página depois de criá-la: a criação não aceita o arquivo enviado.

### Passo 3

Ponha o envio na propriedade de arquivos com `ntn api -X PATCH v1/pages/<id>`. Rode o `ntn api` com a entrada padrão em `/dev/null`, senão ele trava.
Leia a propriedade antes. Para somar a um anexo que já existe, mande no `PATCH` a lista que a leitura da página devolveu mais o arquivo novo, senão o antigo some.
Leia a página depois e confira que o anexo novo e os antigos estão lá.

O script de `Scripts disponíveis` faz o envio, a soma e a conferência para um ou vários arquivos. Sem Python, siga o Passo 2 e este à mão.

Num banco que parece não ter propriedade de arquivos e mídia, avise a pessoa, recomende criá-la e pergunte se os arquivos podem ir no corpo da página. Pergunte também antes de pôr no corpo muitos arquivos de um material, como um estudo. Diga quais são e em que página, e espere o sim.

Com o sim, use o script do corpo. A legenda de cada bloco é o nome do arquivo. Ele baixa cada arquivo de volta e o compara com o local. Só com `missing` e `different` vazios diga que o arquivo do computador pode ser apagado. Quem apaga é a pessoa: não o apague nem o mova para a Lixeira.

### Passo 4

A página de um produto se reconhece pela foto. A foto aprovada é o ícone e a capa da página do produto, da de cada variante e da de cada unidade, em qualquer produto. Ponha-a na mesma passada em que cadastrar ou mudar uma dessas páginas, sem esperar o pedido.

A foto é a principal entre as aprovadas na lista de fotos do projeto, de preferência a do produto isolado, de frente. A variante que difere na cor ou na estampa usa a própria, e a unidade, a da variante dela. Sem foto aprovada, deixe a página como está e diga que falta: foto bruta ou em revisão só entra com o sim da pessoa.

```mermaid
flowchart LR
  A{A foto já tem endereço público que não vence?} -->|sim| M[Grave o endereço no ícone e na capa pelo MCP conectado]
  A -->|não| N[Envie o arquivo e use o envio no ícone e na capa]
```

O endereço público é o de um lugar em que a foto já está publicada, como a loja virtual. Não publique a foto só para ter o endereço. No ícone, use a versão menor da imagem, quando o endereço a oferece.

Emoji, ícone padrão e capa padrão dão lugar à foto. A foto aprovada anterior do mesmo produto também. Outra imagem que já está lá, mostre e pergunte antes de trocar.

Leia cada página depois e confira o ícone e a capa. Comente em cada uma, com a data, a foto que entrou, com a menção à página dela, e o motivo. Quando a imagem vem de um endereço da loja, o comentário diz que ela some se a foto sair de lá.

Preencher o catálogo inteiro é outro trabalho: diga quantas páginas com foto aprovada estão sem ela e espere o sim da pessoa.

### Passo 5

Diga o link da página e o que está anexado. Se o `ntn` recusar o arquivo, diga o erro exato e investigue a causa, como o tamanho, o tipo ou o nome da propriedade, antes de dizer que não consegue.

## Problemas comuns

### Anexo antigo que some

Se você mandar no `PATCH` só o arquivo novo, a propriedade perde o que já estava nela.

1. Leia a propriedade antes.
2. Mande a lista da leitura mais o arquivo novo.
3. Leia depois e confira os dois.

### Comando que trava

Se você rodar o `ntn api` sem fechar a entrada padrão, ele espera o que nunca vem e a sessão para.

1. Rode o `ntn api` com a entrada padrão em `/dev/null`.
2. Se travou, interrompa e rode de novo assim.

### Comprovante lido num canal e não baixado

Se você ler a foto numa conversa e deixar o anexo como pendência, a despesa fica sem comprovante.

1. Baixe o arquivo pelo meio que alcança o canal.
2. Anexe-o na mesma execução.
3. Só deixe pendente com o erro exato ou à espera do sim do download.

### Anexo deixado pendente sem tentar

Se você disser que não consegue anexar sem rodar o `ntn`, a pessoa sobe o arquivo à mão.

1. Tente o `ntn` antes.
2. Só diga que o anexo ficou pendente com o erro exato do `ntn`.

### Página do produto sem a foto

Se você cadastrar a variante ou a unidade e deixar o ícone e a capa vazios, a pessoa precisa abrir cada página para saber de que peça ela fala.

1. Ponha a foto aprovada nos dois, como o Passo 4 manda, no produto, nas variantes e nas unidades.
2. Sem foto aprovada, diga que ela falta.

### Ícone que some depois de uma hora

Se você usar no ícone ou na capa o endereço que o Notion dá para baixar um arquivo, ele vence, e a imagem quebra.

1. Envie o arquivo, ou use o endereço público da foto na loja.
2. Leia a página depois e confira que o endereço gravado não é temporário.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Anexe o PDF do comprovante à despesa que acabei de criar.

Li a propriedade de arquivos da despesa, que estava vazia. Enviei o PDF com `ntn files create`, pus o envio na propriedade com `ntn api -X PATCH` e li a página depois: o PDF estava lá. Respondi com o link da página.

### A despesa já tem um comprovante e chegou o segundo.

Li a lista da propriedade e mandei no `PATCH` o comprovante que já estava mais o novo. Na leitura depois, os dois apareciam.

### Você nunca está colocando o ícone nem o cover na página do produto, das variantes e das unidades.

A foto aprovada da camisa já estava na loja virtual, com endereço público. Gravei esse endereço no ícone e na capa do produto, das 4 variantes e das 2 unidades, reli as 7 páginas e comentei em cada uma qual foto entrou e que ela some se sair da loja.

## Casos-limite

- O banco parece não ter propriedade de arquivos e mídia: avise, recomende criá-la e só ponha o arquivo no corpo da página com o sim da pessoa. Sem o sim, o anexo fica pendente.
- A sessão é a IA do Notion e tem a ferramenta de upload: use a ferramenta, sem o `ntn`.
- O `ntn` não está instalado: diga isso e peça o sim para instalar.
- O arquivo é grande ou de um tipo que a propriedade recusa: diga o erro exato e investigue a causa antes de desistir.
- O arquivo já está anexado na página: não anexe o mesmo arquivo de novo.
- A foto aprovada não tem endereço público e o `ntn` não está instalado: deixe o ícone e a capa como estão, diga isso e peça o sim para instalar.
- O produto tem foto aprovada só com pessoa usando a peça: ela serve, porque já passou pela aprovação.

## Pegadinhas

- Subir o arquivo parece parte de criar a página. A criação não aceita o arquivo enviado: a página nasce primeiro e o anexo entra numa atualização.
- Um `PATCH` com o arquivo novo parece somar. Ele troca a lista inteira, então o antigo some se não vier junto.
- O `ntn api` parece terminar sozinho. Sem a entrada padrão em `/dev/null`, ele trava.
- O MCP do Notion parece aceitar no ícone e na capa o arquivo que já está numa propriedade. Ali ele só aceita um endereço público.
- A IA de código parece poder deixar o anexo para a pessoa. É ela quem sobe o arquivo.

## Scripts disponíveis

- `scripts/attach_files.py <id da página> <propriedade> <arquivos...>`: envia, soma aos anexos que já estão, pula o que tem o mesmo nome e confere. Devolve em JSON o que entrou e o que faltou.
- `scripts/attach_to_body.py <id da página> <arquivos...>`: envia os arquivos para o fim do corpo da página, pula o que já está lá e compara cada um com o que o Notion devolve. A imagem aparece na página, e a de mais de 20 MB vai como arquivo. Devolve em JSON `added`, `different` e `missing`.
- `scripts/set_icon_and_cover.py [--replace] <imagem ou endereço público> <ids das páginas...>`: envia a imagem uma vez, põe no ícone e na capa de cada página e confere. Mantém a imagem que já está lá, em `kept`, e só a troca com `--replace`. Recusa endereço que vence. Devolve em JSON o que entrou, o que ficou e o que falhou.
- `ntn files create --filename <nome> --content-type <tipo> < <arquivo>` envia o arquivo e devolve o id do envio.
- `ntn api -X PATCH v1/pages/<id> -d <json> < /dev/null` põe o envio na propriedade de arquivos da página.

1. Para um anexo, rode `python3 scripts/attach_files.py` com a página, a propriedade e os arquivos.
2. Para o corpo da página, depois do sim da pessoa, rode `python3 scripts/attach_to_body.py` com a página e os arquivos.
3. Para o ícone e a capa, rode `python3 scripts/set_icon_and_cover.py` com a imagem e as páginas do produto, das variantes e das unidades que usam a mesma foto. Com `kept`, mostre a imagem à pessoa antes de rodar com `--replace`.
