---
name: conferir-login-salvo
description: Use essa habilidade sempre que for saber se o login de um serviço já está salvo no gerenciador de senhas, como o 1Password, mesmo sem dizer cofre. NÃO use para entrar no site, preencher senha ou cartão, criar ou trocar a senha, nem para mostrar um valor guardado.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  aliases:
    - conferir-credencial-no-gerenciador-de-senhas
  related:
    - evoluir-habilidade
---

# Conferir login salvo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Gerenciador de senhas` é o programa onde a pessoa guarda os logins.
"Gerenciador de senhas": "1Password"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Receba o serviço pelo endereço raiz do site. Sem o endereço, pergunte e pare. A resposta é só "tem" ou "não tem". Nunca leia, mostre nem copie senha, usuário ou código, nem na resposta, nem num comando, nem no registro da execução.

### Passo 2

Use o primeiro meio que existir, nesta ordem: a linha de comando do `Gerenciador de senhas`, a API, um MCP e, por último, o Claude in Chrome, que gasta mais token.

Pelo Claude in Chrome, peça só o login do site, por `request_credentials`, com o objetivo da conferência, um motivo específico e palavras-chave do serviço. A pessoa aprova no aplicativo do gerenciador. Aprovado quer dizer que há item para o site, e uma resposta sem correspondência quer dizer que não há. Ao terminar, libere a autorização por `release_credentials`.

Não navegue até o site, não chame `autofill_credential` e não repita o pedido depois de uma recusa da pessoa.

### Passo 3

Diga o resultado e o meio usado. Diga também o que o meio não prova: pelo Claude in Chrome, a resposta não dá a data em que o item foi salvo nem diz se é o item do cadastro mais recente. Peça à pessoa que confira a data de modificação no aplicativo quando isso importar. Pela linha de comando, a data de modificação do item entra na resposta.

### Passo 4

Sem o meio mais barato, como a linha de comando não instalada, proponha instalá-la, uma vez por serviço, e siga pelo próximo meio.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Valor lido ou mostrado

Se você buscar o item com o campo da senha ou do usuário, o valor passa pelo registro da execução e pela resposta.

1. Consulte só a existência do item e, quando houver, a data de modificação.
2. Descarte qualquer outro campo antes de responder.
3. Diga apenas "tem" ou "não tem".

### Entrar no site para conferir

Se você abrir o site ou preencher o login para testar a senha, a conferência vira uma entrada no serviço, que ninguém pediu.

1. Não navegue nem preencha.
2. A conferência acaba na resposta do gerenciador.

### Autorização esquecida

Se você terminar sem liberar a autorização aprovada, o item fica liberado para as próximas chamadas da sessão.

1. Chame `release_credentials` ao fim.
2. Sem autorização aprovada, a chamada é inofensiva.

### Aprovado lido como item certo

Se você disser que a senha mais recente está salva só porque a pessoa aprovou, pode ser um login antigo do mesmo site.

1. Diga que há um item para o site.
2. Peça a data de modificação quando for preciso saber se é o item atual.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Será que já salvamos a senha do site do fornecedor, exemplo.com.br, no 1Password?

A linha de comando não estava instalada. Pelo Claude in Chrome, pedi o login de `exemplo.com.br`, e a pessoa aprovou no 1Password. Respondi que tem um item para o site, que a resposta não dá a data em que ele foi salvo, e liberei a autorização. Não entrei no site.

## Casos-limite

- O pedido pelo Claude in Chrome volta sem correspondência: responda "não tem" e diga que o item pode estar salvo sob outro endereço.
- O aplicativo do gerenciador está fechado: peça à pessoa que o abra e repita uma vez.
- A organização desligou a integração: não tente de novo e diga que a conferência só vale pelo aplicativo.
- O serviço entra por uma empresa-mãe: use o endereço da empresa-mãe.

## Pegadinhas

- O Claude in Chrome só responde se a pessoa estiver com o navegador aberto e aprovar no aplicativo. Sem ela, não há como conferir.
- A linha de comando do gerenciador não vem instalada por padrão.
- Aprovar um item não prova que a senha mais recente foi salva.

## Scripts disponíveis

- `op item list --categories Login --format json`: lista os logins do cofre. Filtre pelo endereço do site e guarde só a contagem e a data de modificação.

1. Use o comando só quando a linha de comando estiver instalada e a conta estiver aberta nela.
