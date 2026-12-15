---
name: anexar-arquivo-no-whatsapp
description: Anexa e envia o arquivo original já aprovado pelo WhatsApp Web, nunca um print, imagem como foto e não figurinha, ou documento, numa conversa, grupo ou canal, e confere o envio. Usada quando a pessoa aprova mandar um comprovante, convite com imagem, postagem ou documento, e depois de um pagamento que ela mandou fazer. Não serve para redigir o texto, escolher o destino nem enviar só texto.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  aliases:
    - enviar-imagem-no-whatsapp
  related:
    - conversar-no-whatsapp
    - rascunhar-mensagem
    - realizar-compra
    - evoluir-habilidade
    - redigir-com-tom-de-voz
    - usar-whatsapp-web
---

# Anexar arquivo no WhatsApp

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|enviar uma imagem ou um documento aprovado| E[Esta habilidade]
  Q -->|achar a conversa, ler ou mandar texto| C[conversar-no-whatsapp]
  Q -->|escrever o texto da marca| R[redigir-com-tom-de-voz]
```

Quem chama já tem o destino, o arquivo e o sim da pessoa a essa imagem e a esse destino. Sem o sim, não envie. A exceção é o comprovante de um pagamento que a própria pessoa mandou fazer: o pedido de pagar já é o sim a mandá-lo a quem cobrou, e `realizar-compra` manda enviá-lo no mesmo turno, também a título de conhecimento à fornecedora da mercadoria.
O acesso ao WhatsApp Web segue `usar-whatsapp-web`: a mesma aba, o aviso de outra janela, o QR code e a sessão dona. O anexo e o script que o faz são desta habilidade.
O que se envia é o arquivo original, como o PDF do comprovante ou a imagem, nunca um print do visualizador, que leva a barra dele junto e perde a nitidez. Com o arquivo fora do disco, só o baixe depois do sim da pessoa, que diz o nome, a origem e o tamanho dele.
Antes de anexar, confira no cabeçalho o nome do destino: a aba pode estar noutra conversa. Use PNG ou JPEG. Converta o WebP antes, por exemplo com `sips -s format png <arquivo> --out <pasta da sessão>/<nome>.png`.

A um terceiro, como um fornecedor, vai só o que ele pediu e que é do interesse dele. O comprovante do pagamento que a empresa fez a esse terceiro, pelo serviço dele, é do interesse dele. O comprovante de uma despesa interna, como o de uma corrida de entrega paga pela empresa a outro prestador, é controle financeiro: nunca vai ao terceiro que só pediu outra coisa. O mesmo vale para lançamento de despesa, nota e print interno. O arquivo que a pessoa manda para lançar uma despesa vai só ao registro da despesa, e só vai ao terceiro se ela pedir.

O que o terceiro pediu e o que é interno têm nomes diferentes, e a mensagem à pessoa usa o nome exato de cada um, como "print do app" e "comprovante de pagamento", nunca a mesma palavra para os dois.

Antes de anexar qualquer imagem a um terceiro, abra-a e confira o que ela mostra: valor, conta, CPF, cartão, nome do titular. Só envie o que o terceiro pediu. Quando a imagem mostra dado interno, corte-a ou peça outra captura, e não a mande como está.

A pergunta do sim diz o que será anexado, pelo nome exato, e que o dado interno ficou de fora.

### Passo 2

O menu Anexar tem Documento, Fotos e vídeos e Nova figurinha. A única entrada de arquivo que existe na página é a da Nova figurinha: mandar por ela envia uma figurinha. As entradas de Documento e de Fotos e vídeos só nascem ao clicar no item, e o seletor nativo não se opera pela automação.

Elas são criadas quando o item do menu é clicado e destruídas em seguida, então `find` não as acha antes. O script faz essa escolha pelo nome do item do menu, guarda a entrada nova e a confere pelo `accept`, nunca por posição nem por uma referência decorada. A referência da entrada de figurinha, achada antes, não serve. Documento serve para PDF e outros arquivos, e Fotos e vídeos para a foto.

- [ ] Abra o destino e confira o nome dele no cabeçalho.
- [ ] Carregue o script na aba e rode `prepare` com o tipo, `document` ou `photo`. Se devolver `ok: false`, pare sem enviar e diga o motivo.
- [ ] Mande o caminho do arquivo original à entrada que o `prepare` devolveu, com `file_upload`.
- [ ] Rode `checkPreview` com o tipo e o nome do arquivo. Documento mostra o nome do arquivo e o número de páginas, nunca uma imagem solta. Foto tem o campo de legenda, e sem ele é figurinha. Se devolver `ok: false`, feche a pré-visualização no X e não envie.
- [ ] Envie.
- [ ] Rode `restore` e `checkSent`, e confira a bolha: o nome, o tipo e o tamanho. Releia também a lista de conversas: a prévia diz "Foto" ou o nome do documento, nunca "Figurinha".

Sem o script, siga o mesmo caminho à mão: escolha o item pelo nome no menu, confira o `accept` da entrada (documento aceita qualquer arquivo e foto aceita vídeo, e a da figurinha só imagem) e as duas conferências de pré-visualização e de envio. Copiar o arquivo para a área de transferência e colar no campo de mensagem também serve para um documento: no macOS, `osascript -e 'set the clipboard to (POSIX file "<caminho>")'` copia o arquivo, e `cmd+v` abre a pré-visualização.

O arquivo precisa estar numa pasta que a sessão lê, como a pasta da sessão. Um PDF baixado do navegador fica em Downloads, com o nome que o navegador deu, como `receipt (2).pdf`: confira o nome real do arquivo antes de enviar. A entrada de figurinhas recusa o PDF com "o arquivo não é compatível".

Sem acesso à área de transferência, o PDF também entra pelo campo de mensagem sem o seletor: envie o arquivo com `file_upload` à entrada que existe, feche a pré-visualização que abrir e descarte a seleção, e cole um arquivo novo no campo com o JavaScript do Chrome: `new File([arquivo], nome, {type: 'application/pdf'})` dentro de um `DataTransfer` num `ClipboardEvent('paste')` disparado no campo de mensagem. Faça um `File` novo a cada colagem: reutilizar o mesmo objeto numa segunda conversa falhou com "o arquivo não é compatível".

Confira a pré-visualização, clique no campo de legenda, digite a legenda e confira que ela entrou ali e que não sobrou texto solto no campo de mensagem. Depois envie. A conferência da lista de conversas do fim do Passo 2 vale igual.

### Passo 3

O texto aprovado junto da imagem vai no campo de legenda. Texto que a pessoa aprovou como mensagem separada segue `rascunhar-mensagem`.
Uma legenda acima do `Limite de caracteres por mensagem` de `rascunhar-mensagem` aparece cortada com "Ler mais". Quem chama divide o texto como essa habilidade manda: a primeira parte vai na legenda e as outras saem como mensagens depois da imagem, na ordem, com o sim da pessoa às partes.
Em grupo e em canal o caminho é o mesmo, com o destino aberto.

### Passo 4

Se a lista disser "Figurinha", diga isso à pessoa, proponha apagar para todos e reenviar como foto, e só apague com o sim dela. Apagar para todos deixa "Mensagem apagada" na conversa.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Imagem enviada como figurinha

Se você enviar o arquivo à única entrada de arquivo da página, sem capturar a de Fotos e vídeos, a imagem sai como figurinha, pequena e sem legenda, e a pessoa só descobre depois.

1. Rode o script de captura antes de clicar em Fotos e vídeos.
2. Confira a pré-visualização: sem legenda, feche e recomece.
3. Depois do envio, leia a prévia da lista. Se disser "Figurinha", siga o Passo 4.

### Print do visualizador enviado no lugar do arquivo

Se você tirar um print do PDF aberto e o enviar, a mensagem leva a barra do visualizador, o texto sai ilegível e o destino não recebe o comprovante de verdade.

1. Envie o arquivo original, o PDF ou a imagem, do disco.
2. Sem o arquivo no disco, peça o sim da pessoa para baixá-lo, dizendo o nome, a origem e o tamanho.

### Campo de arquivo escolhido por tentativa

Se você escolher a entrada de arquivo por uma referência ou por chute, pode cair na da figurinha, e a pessoa só descobre depois do envio.

1. Escolha pelo item do menu, com o `prepare`, e confira o `accept`.
2. Rode `checkPreview` antes e `checkSent` depois do envio.
3. Falha em qualquer conferência para o envio.

### Página deixada com o clique alterado

Se você não rodar o `restore`, o clique de qualquer entrada de arquivo continua alterado na aba.

1. Rode o `restore` depois do envio, também quando cancelar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### mande o comprovante do Pix ao Caio, depois do sim da pessoa

Converti o WebP para PNG e rodei o `prepare` para foto, que devolveu a entrada com vídeo no `accept`. Enviei o arquivo original, o `checkPreview` achou o campo de legenda e enviei. O `checkSent` passou e a lista do Caio disse "Foto". Restaurei a aba.

### mande o PDF do comprovante, e o visualizador dele está aberto no navegador

Não tirei print da tela. Usei o PDF da pasta da sessão, rodei o `prepare` para documento e enviei o arquivo. O `checkPreview` mostrou o nome do PDF, e o `checkSent` confirmou que a bolha não era figurinha.

### a gráfica pede o nome do motorista e o print da corrida, e a pessoa manda o comprovante bancário da corrida

Separei os dois: o print do app, que a gráfica pediu, e o comprovante de pagamento, que é da despesa. Abri o print do app e conferi que não mostra valor nem conta. Perguntei se podia enviar o print do app e disse que o comprovante de pagamento ficou de fora e vai só ao lançamento da despesa.

### a lista diz Figurinha depois do envio

Avisei a pessoa e propus apagar para todos e reenviar como foto. Esperei o sim e não apaguei antes.

### Comprovante interno mandado ao fornecedor

Se você escrever ao fornecedor que vai mandar "o print", e a pessoa mandou à sessão o comprovante bancário de uma despesa interna, as duas imagens se confundem e o comprovante pode sair para quem não precisa saber do valor nem da conta.

1. Chame cada imagem pelo nome exato, "print do app" ou "comprovante de pagamento", na mensagem à pessoa e na pergunta do sim.
2. Abra a imagem e confira o que ela mostra antes de anexar.
3. Anexe só o que o terceiro pediu. O comprovante que a pessoa mandou para lançar a despesa vai ao registro dela.

### O print do app mostra dado interno

Se o print que o terceiro pediu mostra valor, conta, CPF ou cartão, enviá-lo expõe o dado interno.

1. Corte a imagem ou peça outra captura.
2. Diga na pergunta do sim o que ficou de fora.

## Casos-limite

- O arquivo só existe na tela do visualizador, sem cópia no disco: não tire print. Peça o sim para baixá-lo, com nome, origem e tamanho.
- O `prepare` devolve `ok: false`, ou uma conferência falha: não envie e diga o motivo.
- Documento: o PDF colado da área de transferência foi enviado de ponta a ponta. Vídeo e áudio sem teste de ponta a ponta: diga isso à pessoa antes de enviar.
- Mais de um arquivo: a entrada de foto aceita vários, e cada arquivo é uma imagem do mesmo envio.
- Status e figurinha de propósito: não são esta habilidade.

## Pegadinhas

- A imagem enviada pela entrada que já existe na página vira figurinha, mesmo com a pré-visualização aberta. O campo de legenda é o que diferencia.
- Um print do PDF parece o mesmo comprovante. É outra imagem, com a barra do visualizador, e o arquivo original é o que vale.
- Uma entrada de arquivo achada pela referência parece a certa. Só o item do menu e o `accept` dizem qual é.
- O menu de anexos fica aberto atrás da pré-visualização, e o botão de enviar continua funcionando.
- O botão "Usar nesta janela" derruba a conexão da janela da pessoa. Avise ao terminar.
- "O print da corrida" e "o comprovante da corrida" parecem a mesma coisa. Um é o que o terceiro pediu, o outro é controle interno, e só o primeiro sai.
- A prévia da lista de conversas mostra "Foto" no lugar do texto quando a imagem é a última mensagem.

## Scripts disponíveis

- `scripts/whatsapp_attach.js`: roda na aba do WhatsApp Web e instala `waAttach`. `prepare(tipo)` abre o menu Anexar, escolhe o item Documento ou Fotos e vídeos pelo nome, nunca o da figurinha, e confere o `accept` da entrada. Devolve o seletor da entrada. `checkPreview(tipo, nome)` confere a pré-visualização, `checkSent(tipo, nome)` confere que a bolha enviada não é figurinha e devolve o tamanho, e `restore()` desfaz a captura. Cada função devolve `ok` e, quando falha, o `reason`. O envio e o clique em Enviar ficam com o agente. O teste é `scripts/whatsapp_attach.test.js`, em Node.

1. Mande o conteúdo de `scripts/whatsapp_attach.js` à aba do WhatsApp Web pela ferramenta de JavaScript do Chrome, uma vez por página.
2. Rode `waAttach.prepare`, envie o arquivo à entrada devolvida com `file_upload`, rode `checkPreview`, envie, rode `checkSent` e `restore`.
3. Para testar, rode `node --test` na pasta `scripts/`.
