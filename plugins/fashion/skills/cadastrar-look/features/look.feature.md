# Funcionalidade: Cadastrar look

O look guarda só peças confirmadas, num registro por composição.

## Regra: semelhança não é vínculo

### Exemplo: Foto sem as peças nomeadas

- Dado um pedido de cadastro com uma foto e nenhuma peça nomeada
- Quando a habilidade encontra peças parecidas
- Então ela as apresenta como sugestões
- E não cria o look antes da confirmação

## Regra: o look tem um mínimo de peças

### Exemplo: Uma peça só

- Dado que o mínimo de peças no look é 2
- Quando a pessoa pede o cadastro com uma peça
- Então a habilidade não conclui o cadastro
- E pede a peça que falta
