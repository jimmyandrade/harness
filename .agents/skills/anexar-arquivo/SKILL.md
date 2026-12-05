---
name: anexar-arquivo
description: Anexa um arquivo local a um destino, como uma página web, um formulário, um portal, uma mensagem ou o Notion, depois de conferir o que o arquivo mostra, e confere que o anexo entrou. Usada quando outra habilidade ou a pessoa precisa subir foto, PDF, comprovante ou print do computador. NÃO serve para escolher o destino, redigir o texto nem enviar o formulário sem o sim.
metadata:
  author: jimmyandrade
  version: "0.1.2"
  related:
    - anexar-arquivo-no-notion
    - anexar-arquivo-no-whatsapp
    - evoluir-habilidade
---

# Anexar arquivo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

```mermaid
flowchart LR
  Q{Destino?} -->|propriedade de arquivos do Notion| N[anexar-arquivo-no-notion]
  Q -->|conversa, grupo ou canal do WhatsApp Web| W[anexar-arquivo-no-whatsapp]
  Q -->|outra página web, formulário ou portal| P[Passo 3 desta habilidade]
```

Os Passos 1, 2 e 4 valem para todo destino. O Passo 3 é o caminho da página web que não tem habilidade própria. A habilidade do destino cuida só do que é dele.

Quem chama já tem o destino, o arquivo e o sim da pessoa a esse arquivo e a esse destino. Sem o sim, não envie. Antes de anexar, confira na página o nome do destino, como o cabeçalho da conversa ou o título do formulário.

O arquivo precisa estar numa pasta que a sessão lê. Leia na página os formatos aceitos e converta antes o que ela recusa, como o WebP, que a maioria das páginas recusa e vira PNG ou JPEG.

### Passo 2

A um terceiro, como um fornecedor, vai só o que ele pediu e que é do interesse dele. O comprovante do pagamento que a empresa fez a esse terceiro, pelo serviço dele, é do interesse dele. O comprovante de uma despesa interna, como o de uma corrida de entrega paga pela empresa a outro prestador, é controle financeiro: nunca vai ao terceiro que só pediu outra coisa. O mesmo vale para lançamento de despesa, nota e print interno.

O que o terceiro pediu e o que é interno têm nomes diferentes, e a mensagem à pessoa usa o nome exato de cada um, como "print do app" e "comprovante de pagamento", nunca a mesma palavra para os dois.

Antes de anexar qualquer imagem a um terceiro, abra-a e confira o que ela mostra: valor, conta, CPF, cartão, nome do titular, placa e rosto. Quando a imagem mostra dado interno, corte-a ou peça outra captura. A pergunta do sim diz o que será anexado, pelo nome exato, e o que ficou de fora.

### Passo 3

Numa página web, tente nesta ordem e pare no primeiro caminho que fizer a página listar o arquivo:

- [ ] Ache a entrada de arquivo com `find` ou `read_page` e envie o arquivo a ela com `file_upload`.
- [ ] A entrada só nasce ao clicar no botão de anexar: rode o script de captura antes do clique, envie o arquivo à entrada capturada com `file_upload` e rode o script de restauração depois, também quando cancelar.
- [ ] O campo aceita colar: copie o arquivo para a área de transferência do computador e cole no campo.
- [ ] A entrada não aparece para `find` nem `read_page`, como dentro de um iframe, ou o componente ignora o arquivo: sirva a pasta com o script do servidor local, para a origem da página, busque cada arquivo pela página e ponha-os na entrada. Encerre o servidor ao terminar.

O navegador do aplicativo não tem `file_upload`: o botão de anexar abre a janela do sistema, e o atalho de colar não lê a área de transferência do computador. Numa página que recusa o servidor local, como o GitHub, use a extensão do navegador da pessoa. Num login, clique você o botão que só segue o fluxo, como Continue. Peça à pessoa só a tela que pede senha, código, digital ou chave de segurança, com o print dela e o aplicativo onde ela está aberta.

Um componente de upload pode ter mais de uma entrada de arquivo. Se a página não listar o arquivo depois do evento de mudança, tente a entrada seguinte do mesmo componente antes de desistir.

Anexar não é enviar. O botão que envia o formulário, abre a ocorrência ou publica só sai depois do sim da pessoa ao formulário inteiro, com os anexos à vista.

### Passo 4

Depois de anexar, confira na página que cada arquivo aparece, pelo nome ou pela miniatura, e que os anexos que já estavam continuam lá. Não anexe de novo um arquivo que já está.

Se o destino recusar o arquivo, diga o erro exato e investigue a causa, como o tamanho, o tipo ou o jeito de anexar, antes de dizer que não consegue. O anexo só fica pendente depois de tentar cada caminho do Passo 3.

Diga à pessoa o que ficou anexado e onde, com o link quando houver. Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Arquivo que o componente ignora

Se você puser o arquivo na entrada e disparar o evento de mudança, a entrada pode contar o arquivo e a página continuar dizendo que não há anexo.

1. Confira na página, não na entrada, se o arquivo apareceu.
2. Tente a entrada seguinte do mesmo componente.
3. Diga qual entrada funcionou.

### Comprovante interno mandado ao fornecedor

Se você chamar de "o print" tanto o que o terceiro pediu quanto o comprovante de uma despesa interna, as duas imagens se confundem e o comprovante pode sair para quem não precisa saber do valor nem da conta.

1. Chame cada imagem pelo nome exato, na mensagem à pessoa e na pergunta do sim.
2. Abra a imagem e confira o que ela mostra antes de anexar.
3. Anexe só o que o terceiro pediu. O comprovante da despesa vai ao registro dela.

### Servidor deixado rodando

Se você não encerrar o servidor local, a pasta continua servida para aquela origem depois da tarefa.

1. Encerre o servidor assim que a página listar os arquivos.
2. Diga que ele foi encerrado.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### anexe as 3 fotos à ocorrência do portal do condomínio

O formulário ficava num iframe, e `find` não via a entrada. Servi a pasta das fotos para a origem do portal, busquei as 3 pela página e pus na entrada. A entrada visível contou 3 arquivos, mas a página seguiu sem anexo. Na entrada seguinte do componente, a página listou os 3 nomes. Encerrei o servidor e mostrei o formulário inteiro antes de pedir o sim para abrir a ocorrência.

### a gráfica pede o print da corrida, e a pessoa manda o comprovante bancário da corrida

Separei o print do app, que a gráfica pediu, do comprovante de pagamento, que é da despesa. Conferi que o print não mostra valor nem conta, e perguntei se podia enviá-lo, dizendo que o comprovante de pagamento ficou de fora.

## Casos-limite

- Vários arquivos: a entrada com `multiple` aceita todos de uma vez. Sem ela, anexe um por vez e confira cada um.
- A página exige login: quem entra é a pessoa ou o gerenciador de senhas. Não digite a senha.
- Vídeo e áudio sem teste de ponta a ponta no destino: diga isso à pessoa antes de enviar.

## Pegadinhas

- `find` e `read_page` não enxergam o que está dentro de um iframe. A entrada existe e se alcança pelo documento do iframe.
- A entrada que mostra os arquivos depois do evento de mudança parece ter anexado. Só a lista da página prova o anexo.
- Uma página `https` não lê arquivo de `http://127.0.0.1` sem os cabeçalhos de origem e de rede privada. O script do servidor já os envia.
- O seletor nativo de arquivos não se opera pela automação. Por isso a entrada criada no clique se captura antes do clique.

## Scripts disponíveis

- `python3 -I scripts/serve_local_files.py <pasta> <origem da página> [porta]` serve a pasta em `http://127.0.0.1:<porta>/`, com 8765 de padrão, só para essa origem. Rode em segundo plano e encerre ao terminar.
- Na página, com a ferramenta de JavaScript do Chrome, busque cada arquivo do servidor, monte um `DataTransfer` com os arquivos, atribua os arquivos dele à entrada e dispare o evento `change`.
- Captura, antes de clicar no botão de anexar. Faz a página entregar a entrada de arquivo que ela cria ao clicar:

```js
window.__capturedInputs = [];
window.__origClick = window.__origClick || HTMLInputElement.prototype.click;
HTMLInputElement.prototype.click = function () {
  if (this.type === 'file') {
    this.setAttribute('data-captured', String(window.__capturedInputs.length));
    this.style.display = 'none';
    document.body.appendChild(this);
    window.__capturedInputs.push(this);
    return;
  }
  return window.__origClick.call(this);
};
```

- Restauração, depois do envio ou do cancelamento:

```js
HTMLInputElement.prototype.click = window.__origClick;
document.querySelectorAll('input[data-captured]').forEach(e => e.remove());
```

- No macOS, `osascript -e 'set the clipboard to (POSIX file "<caminho>")'` copia o arquivo para a área de transferência.

1. Siga a ordem do Passo 3 e rode só o script do caminho que a página pede.
