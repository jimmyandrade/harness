---
name: anexar-arquivo-no-whatsapp
description: Anexa e envia um arquivo já aprovado pelo WhatsApp Web, imagem como foto e nunca como figurinha, ou documento, numa conversa, num grupo ou num canal, e confere o envio. Usada quando a pessoa aprova mandar um comprovante, um convite com imagem, uma postagem ou um documento. Não serve para redigir o texto, escolher o destino nem enviar só texto.
metadata:
  author: jimmyandrade
  version: "0.8.0"
  aliases:
    - enviar-imagem-no-whatsapp
  related:
    - anexar-arquivo
    - conversar-no-whatsapp
    - rascunhar-mensagem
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

O sim, a conferência do destino e do formato, o que vai a um terceiro e a conferência do que a imagem mostra seguem `anexar-arquivo`, que também traz os scripts de captura e restauração e o da área de transferência. Esta habilidade cuida só do que é do WhatsApp Web.
O acesso ao WhatsApp Web segue `usar-whatsapp-web`: a mesma aba, o aviso de outra janela, o QR code e a sessão dona. A aba pode estar noutra conversa: confira o cabeçalho. Use PNG ou JPEG. Converta o WebP antes, por exemplo com `sips -s format png <arquivo> --out <pasta da sessão>/<nome>.png`.

### Passo 2

O menu Anexar tem Documento, Fotos e vídeos e Nova figurinha. A única entrada de arquivo que existe na página é a da Nova figurinha: mandar por ela envia uma figurinha. A entrada de Fotos e vídeos só nasce ao clicar nessa opção, e o seletor nativo não se opera pela automação. Por isso o script de captura roda antes do clique.

- [ ] Abra o destino e o menu Anexar.
- [ ] Rode o script de captura de `anexar-arquivo`.
- [ ] Clique em Fotos e vídeos, ou em Documento para um documento.
- [ ] Confira a entrada capturada: `data-captured` preenchido e, para foto, `accept` com `video`. A que já existia, só com `image/*`, é a da figurinha: não use.
- [ ] Ache o novo `file-input` com `find` ou `read_page` e envie o arquivo a ele com `file_upload`.
- [ ] Confira a pré-visualização. Foto tem o campo de legenda e o botão de mais. Sem legenda é figurinha: feche no X e recomece.
- [ ] Envie.
- [ ] Rode o script de restauração de `anexar-arquivo`, também quando cancelar.
- [ ] Releia a lista de conversas: a prévia da linha diz "Foto" ou o nome do documento, nunca "Figurinha".

Documento e foto, sem o script de captura: copie o arquivo para a área de transferência, como `anexar-arquivo` manda, e cole com `cmd+v` no campo de mensagem do destino, que abre a pré-visualização com o campo de legenda. Este caminho serve de primeira escolha para um PDF, que a entrada de figurinhas recusa com "o arquivo não é compatível".

Confira a pré-visualização, digite a legenda no campo dela e envie. A conferência da lista de conversas do fim do Passo 2 vale igual.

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

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### mande o comprovante do Pix ao Caio, depois do sim da pessoa

Converti o WebP para PNG, capturei a entrada de Fotos e vídeos, enviei o arquivo, vi a legenda na pré-visualização e enviei. A lista do Caio passou a dizer "Foto". Restaurei a aba.

### a lista diz Figurinha depois do envio

Avisei a pessoa e propus apagar para todos e reenviar como foto. Esperei o sim e não apaguei antes.

## Casos-limite

- Documento: o PDF colado da área de transferência foi enviado de ponta a ponta. Vídeo e áudio sem teste de ponta a ponta: diga isso à pessoa antes de enviar.
- Mais de um arquivo: a entrada de foto aceita vários, e cada arquivo é uma imagem do mesmo envio.
- Status e figurinha de propósito: não são esta habilidade.

## Pegadinhas

- A imagem enviada pela entrada que já existe na página vira figurinha, mesmo com a pré-visualização aberta. O campo de legenda é o que diferencia.
- O menu de anexos fica aberto atrás da pré-visualização, e o botão de enviar continua funcionando.
- O botão "Usar nesta janela" derruba a conexão da janela da pessoa. Avise ao terminar.
- A prévia da lista de conversas mostra "Foto" no lugar do texto quando a imagem é a última mensagem.

## Scripts disponíveis

- Os scripts de captura, restauração e área de transferência estão em `anexar-arquivo`.

1. Rode os scripts de `anexar-arquivo` com a ferramenta de JavaScript do Chrome, na aba do WhatsApp Web.
