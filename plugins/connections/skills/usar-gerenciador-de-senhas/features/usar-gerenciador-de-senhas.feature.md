# Funcionalidade: Usar o gerenciador de senhas para conferir ou entrar

A habilidade confere se o login de um serviço está salvo e preenche o login numa tela de entrada. Ela nunca mostra um valor guardado.

## Regra: A conferência responde só "tem" ou "não tem", e diz o meio usado

### Exemplo: Sem a linha de comando

- Dado que a linha de comando do gerenciador não está instalada
- Quando alguém pergunta se o login de um site já está salvo
- Então a skill pede o login pelo Claude in Chrome
- E responde "tem" ou "não tem" e diz o meio
- E não mostra usuário nem senha

## Regra: A conferência não entra no site

### Exemplo: A pessoa aprova o item

- Dado que a pessoa aprovou o item no aplicativo do gerenciador
- Quando a skill termina a conferência
- Então ela não navega até o site nem preenche o login
- E libera a autorização aprovada

## Regra: Aprovado não prova o item mais recente

### Exemplo: A senha foi criada há pouco

- Dado que a resposta do Claude in Chrome é só "aprovado"
- Quando a skill responde
- Então ela diz que há um item para o site
- E diz que a data em que ele foi salvo não aparece
- E pede à pessoa que confira a data de modificação no aplicativo

## Regra: Diante da tela de login, o gerenciador preenche antes de a pessoa entrar

### Exemplo: O navegador cai numa tela de login que a pessoa pediu para abrir

- Dado que a pessoa pediu uma tarefa que só funciona dentro da conta dela
- E que o navegador mostra a tela de login do serviço
- Quando a skill trata a tela
- Então ela pede a credencial ao gerenciador e preenche com ele
- E não pede à pessoa que entre antes de tentar o preenchimento
- E libera a autorização no fim

### Exemplo: A tela de login está no navegador embutido do app

- Dado que a tela de login está no navegador embutido
- Quando a skill trata a tela
- Então ela tenta o preenchimento pelo Claude in Chrome, no mesmo endereço
- E só pede à pessoa que entre se o preenchimento falhar

### Exemplo: A tela pede um código de verificação

- Dado que o login foi preenchido
- E que a tela pede um código enviado por SMS ou e-mail
- Quando a skill trata o código
- Então ela foca o campo e usa a ferramenta de código de verificação
- E não pede o código à pessoa na conversa

## Regra: A pessoa entra só quando o gerenciador não resolve

### Exemplo: O preenchimento falha

- Dado que o gerenciador não está conectado ou o preenchimento falhou
- Quando a skill trata a tela
- Então ela diz o motivo e pede à pessoa que entre no próprio navegador
- E continua a tarefa quando a pessoa avisa que entrou

### Exemplo: A tela veio de um link de e-mail ou mensagem

- Dado que o endereço da tela veio de um link de e-mail ou mensagem, não do pedido da pessoa
- Quando a skill vai tratar a tela
- Então ela não preenche
- E pergunta à pessoa se o endereço é o esperado
