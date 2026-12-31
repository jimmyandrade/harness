# Funcionalidade: O caso de validação é da pessoa

## Regra: A habilidade não monta o caso com um dado visto de passagem

### Exemplo: Título de sessão

- Dado que a lição acabou de virar um pull request
- E a habilidade viu o título de uma sessão da pessoa numa lista
- Quando a habilidade propõe o caso real para validar
- Então ela não usa esse título para montar o caso
- E pede à pessoa um pedido ou um registro dela

### Exemplo: Caso dito fictício

- Dado que a pessoa não tem um caso agora
- Quando a habilidade precisa mostrar o comportamento
- Então ela diz que o caso é fictício
- E não conta a execução como validação

### Exemplo: Exemplo genérico no lugar do caso

- Dado que a mudança nasceu do bloqueio de um remetente
- E a habilidade não tem outro pedido da pessoa para citar
- Quando a habilidade diz como a mudança se valida
- Então ela não sugere bloquear "outra empresa"
- E diz que a pessoa não precisa fazer nada agora
- E diz que a mudança se valida no próximo pedido do mesmo tipo
