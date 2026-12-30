---
name: formatar-texto-no-navegador
description: Formata o texto que vai a um aplicativo web pelo navegador, só depois de esgotar os outros canais de execução, pelos comandos do editor da página, confere o HTML antes e depois de enviar e corrige pela edição o formato que não pegou. Usada por qualquer habilidade que envia, comenta ou edita texto pelo navegador. NÃO serve para redigir o texto, decidir se envia nem outras tarefas do navegador.
metadata:
  author: jimmyandrade
  version: "0.2.2"
  related:
    - enviar-mensagem-no-slack
    - escrever-link
    - mencionar-pessoa
    - usar-whatsapp-web
    - evoluir-habilidade
---

# Formatar texto no navegador

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

O navegador é o último meio. Antes dele, tente cada meio do aplicativo na `Ordem dos canais de execução` das instruções do projeto: o MCP conectado, o MCP a conectar, a linha de comando e a API, como a API Web do Slack com um token que a pessoa já autorizou.
O MCP a conectar se pede à pessoa antes, dizendo onde ligar.
Só quando todos falharam ou não existem na sessão esta habilidade entra, e a resposta diz o que cada meio devolveu.

A habilidade da tarefa redige o texto e pede o sim. Esta cuida só de como ele chega formatado pelo navegador.
Antes de começar, leia em `Pegadinhas` as do aplicativo: elas trazem os atalhos e as armadilhas daquele editor.

### Passo 2

Antes de digitar, clique na caixa do editor e confira pela página que o elemento com o foco é essa caixa, editável e vazia, ou com o texto que já estava nela. Digitar sem foco espalha as teclas pela página: elas viram atalhos, abrem posts e somem do texto. Separe os parágrafos com a quebra de linha do editor, como `shift+Enter`, porque o Enter costuma enviar.

O editor rico de um aplicativo web não converte markdown: asterisco, `[texto](url)`, `1.` e `@nome` digitados saem como texto.
Digite o texto puro e formate com os comandos do editor:

1. Negrito e itálico: selecione o trecho e use o atalho do editor.
2. Link: selecione o identificador e abra o diálogo de link do editor, com o endereço que `escrever-link` manda.
3. Menção: digite `@` e o nome, espere a sugestão e escolha a pessoa certa, como `mencionar-pessoa` manda.
4. Lista: use o botão ou o atalho de lista do editor, nunca o número digitado.

A seleção por clique e arrasto erra o trecho. Selecione pelo texto, com um intervalo montado sobre o nó que contém o trecho, e confira a seleção antes do atalho.

### Passo 3

Antes de enviar, leia o texto inteiro da caixa e compare-o com o texto aprovado, do começo ao fim. Falta uma palavra ou sobra uma: apague, digite de novo e confira outra vez.

Antes de enviar, leia o HTML do editor e confira cada negrito, link, menção e lista. Sinal de markdown que sobrou, espaço antes da pontuação ou menção que virou texto se corrige antes do envio.
Antes de enviar, confira também que a sugestão da menção e qualquer janela do editor estão fechadas: a janela aberta cobre o botão de enviar, e o Enter escolhe uma sugestão em vez de enviar.

### Passo 4

Depois de enviar, leia o HTML da mensagem publicada e confira o mesmo. Leia também o aviso que o aplicativo mostra abaixo dela: uma mensagem com aviso de que não foi entregue não chegou, e a resposta diz isso, sem dar o envio por feito.
Formato que não pegou se corrige na hora, editando a mensagem pelo menu de ações dela, com os mesmos comandos e sem mudar nenhuma palavra. O sim ao texto cobre essa correção. Mudar uma palavra pede outro sim.
Diga à pessoa o que corrigiu, com o link da mensagem. Quando o destino está sincronizado com outra ferramenta, como uma thread ligada a uma tarefa, a edição também chega lá: diga isso.

### Passo 5

Uma armadilha nova de um aplicativo, como um atalho que não funciona, entra em `Pegadinhas` com o nome do aplicativo no começo. O que vale para qualquer editor vai nos passos.
Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Markdown digitado no editor

Se você digitar `*rótulo*` ou `[título](url)` no editor do navegador e enviar, quem lê vê os sinais crus.

1. Digite o texto puro e formate com os comandos do editor.
2. Confira o HTML antes de enviar.
3. Já enviado: edite a mensagem sem mudar o texto e diga o que corrigiu.

### Formato conferido só pela captura

Se você conferir o formato só pela captura de tela, o negrito sem marca e o link sem endereço passam despercebidos.

1. Leia o HTML do editor e da mensagem publicada.
2. Procure a marca de negrito, o elemento de link com o endereço e o elemento de menção.

### Texto digitado sem foco

Se você digitar logo depois do clique, sem conferir o foco, o começo do texto cai na página, abre o que estiver embaixo e a mensagem sai sem a primeira frase.

1. Confira pela página que o foco está na caixa do editor.
2. Digite e leia o texto inteiro da caixa antes de enviar.
3. Já enviado com falta: diga à pessoa o que saiu e o que a página abriu ou mudou, como uma curtida.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a mensagem com rótulos em negrito saiu com asteriscos pelo navegador

Li o HTML da mensagem publicada e os rótulos estavam com asteriscos. Abri a edição pelo menu de ações, selecionei cada rótulo, tirei os asteriscos, apliquei o negrito pelo atalho e salvei. Conferi o HTML de novo e disse à pessoa o que corrigi, com o link da mensagem.

## Casos-limite

- O MCP conectado, a linha de comando ou a API do aplicativo funciona: use esse meio, com a formatação dele, e esta habilidade não entra.
- O aplicativo não tem edição de mensagem: diga à pessoa o que saiu errado e pergunte se apaga e reenvia, com o sim dela.
- O editor é um campo de texto simples, sem formatação: o texto vai puro, sem sinal de markdown.

## Pegadinhas

- O markdown que o MCP conectado aceita parece valer no navegador. No editor da página só os comandos dele formatam.
- Slack: o negrito é `cmd+b` sobre o trecho selecionado, e o link é `cmd+shift+u` sobre o identificador, com o endereço e Return.
- Slack: a sugestão da menção deixa um espaço depois do nome, que antes da pontuação aparece como `@Nome ,`. Apague-o com Backspace, com o cursor logo depois dele: Delete não apaga. A sugestão aberta cobre o botão de enviar, e Escape a fecha.
- Slack: a seta para cima na caixa vazia pode não abrir a edição da última mensagem. O menu `Mais ações` da mensagem, depois `Editar mensagem` e `Salvar`, abre.
- Slack: no HTML, o negrito é `<strong>`, a menção é `ts-mention` e o link é `a` com o endereço. O link da mensagem é o do carimbo de hora.
- Slack: a lista de respostas da thread só mostra as que estão na tela. Role a área dela para ler todas.
- Slack: numa thread ligada a uma tarefa, a resposta e a edição chegam à tarefa como comentário.
- Instagram: `Enviar mensagem` para uma conta que não segue a marca abre a escolha entre `Enviar mensagem prioritária`, de parceria, e `Enviar solicitação de contato`, a mensagem comum. No direct, `shift+Enter` quebra a linha e Enter envia.
- Instagram: a conta que não aceita solicitação de qualquer pessoa recebe a mensagem só na sua tela, com o aviso `This account can't receive your message`. Ela não chegou: tente outro perfil da mesma pessoa ou outro canal.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
