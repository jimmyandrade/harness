# Funcionalidade: Conferir se o login já está no gerenciador de senhas

A conferência diz só se o login de um serviço está salvo. Ela nunca mostra um valor guardado.

## Regra: A resposta é só "tem" ou "não tem", e diz o meio usado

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
