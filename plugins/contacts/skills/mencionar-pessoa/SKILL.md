---
name: mencionar-pessoa
description: Use essa habilidade sempre que for citar uma pessoa ou falar dela, num texto publicado no Slack, WhatsApp, GitHub, Jira ou Confluence, ou em resposta, comentário, rascunho ou pergunta, mesmo sem dizer menção. NÃO use para cadastrar a pessoa nem para escrever o texto no tom da marca.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.2"
  related:
    - definir-pessoa
    - evoluir-habilidade
    - redigir-com-tom-de-voz
---

# Mencionar pessoa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Modo de aprendizado` diz se a habilidade pergunta antes de evoluir ou evolui sozinha.
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O registro da pessoa vem de `definir-pessoa`. Sem registro, cadastre-a antes.

Quem cita uma pessoa num texto publicado, em qualquer plataforma, marca a pessoa com menção real e não com o nome em texto.
Ache o ID no registro da pessoa e escreva a menção como a plataforma pede:

```mermaid
flowchart LR
  P{Onde o texto é publicado?} -->|Slack| S["<@ID> do Slack"]
  P -->|GitHub| G["@login"]
  P -->|Jira| J["chip com o ID da conta no Jira"]
  P -->|Confluence| C["span de menção em HTML"]
  P -->|grupo do WhatsApp| W["@ e o contato escolhido na lista"]
```

- Num grupo do WhatsApp, digite `@` e o começo do nome, e escolha o contato na lista que abre: o nome vira menção, em destaque. Confira o destaque antes de enviar, porque o nome digitado sem a escolha fica só texto e não notifica.
- Num grupo, quem o texto chama, responde ou cita é mencionado já no rascunho mostrado, inclusive quem escreveu a mensagem respondida. Quem é chamado só pelo cargo e não se sabe quem é fica pelo cargo.
- No Confluence, a menção é `<span data-type="mention" data-user-id="ID">@Nome</span>`, com o ID da conta no Jira.
- No Confluence, o corpo da página vai em HTML ao criar e ao atualizar, porque o markdown não gera menção.
- No grupo de WhatsApp, a menção sai no campo de mensagem: digite `@` e o nome como a pessoa aparece no grupo, espere a lista e escolha a pessoa certa. Confira no print que o nome ficou destacado como menção, e não como texto, antes do sim. O nome digitado sem `@` não a notifica.
- O login do GitHub vem do registro da pessoa ou do autor de pull requests recentes.
- Sem o ID no registro, procure pelo e-mail na plataforma e use só um resultado único.
- Grave o ID que achou no registro.
- Sem e-mail e com mais de um resultado, ou com dois registros de nome parecido, pergunte.
- Confira pelo assunto da fala quem é a pessoa e nunca escolha o primeiro resultado.
- A menção notifica a pessoa.
- Acrescentar menções a um texto já publicado há tempo pede o sim de quem escreve.

### Passo 2

Em qualquer texto sobre uma pessoa, na resposta, no comentário, no rascunho, na pergunta ou no botão, leia os pronomes no registro dela antes de escrever, como `definir-pessoa` grava, e use esses pronomes e o artigo dela, com as contrações: "ao" e "do" para ele/dele/o, "à" e "da" para ela/dela/a.

Confira o artigo cada vez que o nome aparece, e não o repita de uma frase ou de uma mensagem anterior sem conferir.

Sem pronome registrado, escreva sem artigo nem adjetivo de gênero marcado, com o nome, o login ou uma frase neutra, como "na revisão". Nunca deduza o pronome do nome, do apelido, do login nem da foto.

### Passo 3

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Nome em texto onde cabia menção

Se você escrever o nome de quem participou ou de quem responde por uma ação só como texto, a pessoa não é notificada e o texto não leva até ela.

1. Ache o ID no registro, como o Passo 4 manda.
2. Escreva a menção real da plataforma.
3. Sem o ID, procure pelo e-mail.
4. Sem resultado único, pergunte.

### Pronome ou artigo errado

Se você escolher o pronome pelo nome, pelo apelido ou pelo login, ou copiar o artigo de uma frase anterior, o texto erra o gênero da pessoa, num lugar público ou na resposta a quem a conhece.

1. Leia o pronome no registro, como `definir-pessoa` grava.
2. Confira o artigo e a contração em cada vez que o nome aparece, também na pergunta e no botão.
3. Sem pronome registrado, escreva sem pronome nem artigo de gênero.
4. Ao ser corrigido, ache cada texto com o erro, corrija-o e diga onde.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cite a Ana Souza no comentário do pull request

Achei o login no registro da pessoa e escrevi `@login`. Conferi pelo assunto do pull request quem era e não escolhi o primeiro resultado da busca.

### pergunte se envio a mensagem ao Pedro

Li no registro que os pronomes do Pedro são ele/dele/o e escrevi "Envio ao Pedro agora?", com "ao" também no botão. Na frase seguinte, "o texto dele", sem copiar o artigo da pergunta anterior.

## Casos-limite

- O texto cita a pessoa mais de uma vez: confira o artigo em cada citação, na pergunta e nos botões também.

- O texto já foi publicado há tempo: acrescentar a menção pede o sim de quem escreve.
- A plataforma não tem o ID no registro e há dois registros de nome parecido: pergunte.

## Pegadinhas

- O markdown não gera menção no Confluence: o texto sai com o nome puro e ninguém é notificado. Use HTML.
- Uma menção parece só um jeito de escrever o nome. Ela notifica a pessoa.
- Num grupo de WhatsApp, o primeiro nome parece chamar a pessoa. Sem o `@` e a escolha na lista, ela não é notificada e a pergunta se perde entre as mensagens do grupo.
- Um nome ou um apelido parece dizer o pronome da pessoa. Só o registro diz.
- O artigo da frase anterior parece servir à seguinte. Cada vez que o nome aparece, confira o artigo no registro.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
