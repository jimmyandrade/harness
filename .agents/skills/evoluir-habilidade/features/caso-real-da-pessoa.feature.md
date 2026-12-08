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
