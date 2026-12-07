---
name: anexar-arquivo-no-whatsapp
description: Anexa e envia um arquivo já aprovado pelo WhatsApp Web, imagem como foto e nunca como figurinha, ou documento, numa conversa, num grupo ou num canal, e confere o envio. Usada quando a pessoa aprova mandar um comprovante, um convite com imagem, uma postagem ou um documento, e depois de um pagamento que ela mandou fazer. Não serve para redigir o texto, escolher o destino nem enviar só texto.
metadata:
  author: jimmyandrade
  version: "0.8.0"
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
O acesso ao WhatsApp Web segue `usar-whatsapp-web`: a mesma aba, o aviso de outra janela, o QR code e a sessão dona. O anexo e os scripts de captura e restauração são desta habilidade.
Antes de anexar, confira no cabeçalho o nome do destino: a aba pode estar noutra conversa. Use PNG ou JPEG. Converta o WebP antes, por exemplo com `sips -s format png <arquivo> --out <pasta da sessão>/<nome>.png`.

A um terceiro, como um fornecedor, vai só o que ele pediu e que é do interesse dele. O comprovante do pagamento que a empresa fez a esse terceiro, pelo serviço dele, é do interesse dele. O comprovante de uma despesa interna, como o de uma corrida de entrega paga pela empresa a outro prestador, é controle financeiro: nunca vai ao terceiro que só pediu outra coisa. O mesmo vale para lançamento de despesa, nota e print interno. O arquivo que a pessoa manda para lançar uma despesa vai só ao registro da despesa, e só vai ao terceiro se ela pedir.

O que o terceiro pediu e o que é interno têm nomes diferentes, e a mensagem à pessoa usa o nome exato de cada um, como "print do app" e "comprovante de pagamento", nunca a mesma palavra para os dois.

Antes de anexar qualquer imagem a um terceiro, abra-a e confira o que ela mostra: valor, conta, CPF, cartão, nome do titular. Só envie o que o terceiro pediu. Quando a imagem mostra dado interno, corte-a ou peça outra captura, e não a mande como está.

A pergunta do sim diz o que será anexado, pelo nome exato, e que o dado interno ficou de fora.

### Passo 2

O menu Anexar tem Documento, Fotos e vídeos e Nova figurinha. A única entrada de arquivo que existe na página é a da Nova figurinha: mandar por ela envia uma figurinha. A entrada de Fotos e vídeos só nasce ao clicar nessa opção, e o seletor nativo não se opera pela automação. Por isso o script de captura roda antes do clique.

- [ ] Abra o destino e o menu Anexar.
- [ ] Rode o script de captura.
- [ ] Clique em Fotos e vídeos, ou em Documento para um documento.
- [ ] Confira a entrada capturada: `data-wa-captured` preenchido e, para foto, `accept` com `video`. A que já existia, só com `image/*`, é a da figurinha: não use.
- [ ] Ache o novo `file-input` com `find` ou `read_page` e envie o arquivo a ele com `file_upload`.
- [ ] Confira a pré-visualização. Foto tem o campo de legenda e o botão de mais. Sem legenda é figurinha: feche no X e recomece.
- [ ] Envie.
- [ ] Rode o script de restauração.
- [ ] Releia a lista de conversas: a prévia da linha diz "Foto" ou o nome do documento, nunca "Figurinha".

Documento e foto, sem o script de captura: copie o arquivo para a área de transferência do computador e cole no campo de mensagem do destino. No macOS, `osascript -e 'set the clipboard to (POSIX file "<caminho>")'` copia o arquivo, e `cmd+v` no campo abre a pré-visualização com o campo de legenda.

Sem acesso à área de transferência, o PDF também entra pelo campo de mensagem sem o seletor: envie o arquivo com `file_upload` à entrada que existe, feche a pré-visualização que abrir e descarte a seleção, e cole um arquivo novo no campo com o JavaScript do Chrome: `new File([arquivo], nome, {type: 'application/pdf'})` dentro de um `DataTransfer` num `ClipboardEvent('paste')` disparado no campo de mensagem. Faça um `File` novo a cada colagem: reutilizar o mesmo objeto numa segunda conversa falhou com "o arquivo não é compatível".

O arquivo precisa estar numa pasta que a sessão lê, como a pasta da sessão. Este caminho serve de primeira escolha para um PDF, que a entrada de figurinhas recusa com "o arquivo não é compatível".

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

### Página deixada com o clique alterado

Se você não rodar o script de restauração, o clique de qualquer entrada de arquivo continua alterado na aba.

1. Rode o script de restauração depois do envio, também quando cancelar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### mande o comprovante do Pix ao Caio, depois do sim da pessoa

Converti o WebP para PNG, capturei a entrada de Fotos e vídeos, enviei o arquivo, vi a legenda na pré-visualização e enviei. A lista do Caio passou a dizer "Foto". Restaurei a aba.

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

- Documento: o PDF colado da área de transferência foi enviado de ponta a ponta. Vídeo e áudio sem teste de ponta a ponta: diga isso à pessoa antes de enviar.
- Mais de um arquivo: a entrada de foto aceita vários, e cada arquivo é uma imagem do mesmo envio.
- Status e figurinha de propósito: não são esta habilidade.

## Pegadinhas

- A imagem enviada pela entrada que já existe na página vira figurinha, mesmo com a pré-visualização aberta. O campo de legenda é o que diferencia.
- O menu de anexos fica aberto atrás da pré-visualização, e o botão de enviar continua funcionando.
- O botão "Usar nesta janela" derruba a conexão da janela da pessoa. Avise ao terminar.
- "O print da corrida" e "o comprovante da corrida" parecem a mesma coisa. Um é o que o terceiro pediu, o outro é controle interno, e só o primeiro sai.
- A prévia da lista de conversas mostra "Foto" no lugar do texto quando a imagem é a última mensagem.

## Scripts disponíveis

- Captura, antes de clicar em Fotos e vídeos. Faz o WhatsApp entregar a entrada de arquivo que ele cria ao clicar:

```js
window.__waInputs = [];
window.__origClick = window.__origClick || HTMLInputElement.prototype.click;
HTMLInputElement.prototype.click = function () {
  if (this.type === 'file') {
    this.setAttribute('data-wa-captured', String(window.__waInputs.length));
    this.style.display = 'none';
    document.body.appendChild(this);
    window.__waInputs.push(this);
    return;
  }
  return window.__origClick.call(this);
};
```

- Restauração, depois do envio:

```js
HTMLInputElement.prototype.click = window.__origClick;
document.querySelectorAll('input[data-wa-captured]').forEach(e => e.remove());
```

1. Rode cada script com a ferramenta de JavaScript do Chrome, na aba do WhatsApp Web.
