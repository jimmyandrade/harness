# Funcionalidade: Marcar a participação de IA na despesa

A lista de despesas pode ter uma propriedade que diz se a IA criou ou atualizou o lançamento. Vazia, ela significa que ninguém informou.

## Regra: a marca diz o que a IA fez no lançamento

### Exemplo: Despesa criada pela IA numa gravação só

- Dado que o mapeamento da lista tem a propriedade de participação de IA
- Quando a habilidade cria uma despesa e não a muda depois
- Então a despesa fica só com a opção de criação

### Exemplo: Despesa criada e completada na mesma execução

- Dado que o mapeamento da lista tem a propriedade de participação de IA
- Quando a habilidade cria uma despesa e depois anexa o comprovante nela, na mesma execução
- Então a despesa fica com a opção de criação e a de atualização

### Exemplo: Despesa criada pela IA e atualizada depois

- Dado que uma despesa já tem a opção de criação
- Quando a habilidade muda essa despesa em outra execução
- Então ela acrescenta a opção de atualização
- E mantém a opção de criação

### Exemplo: Despesa criada por uma pessoa

- Dado que uma despesa está com a participação de IA vazia
- Quando a habilidade muda essa despesa
- Então a despesa recebe só a opção de atualização

## Regra: sem ação da IA ou sem a propriedade, nada é marcado

### Exemplo: Despesa só consultada

- Dado que a despesa procurada já está na lista com a participação de IA vazia
- Quando a habilidade só lê a despesa e entrega o link
- Então a participação de IA continua vazia

### Exemplo: Lista sem a propriedade

- Dado que o mapeamento da lista não tem a propriedade de participação de IA
- Quando a habilidade cria uma despesa
- Então a despesa é registrada sem essa marca
- E a propriedade não é criada
