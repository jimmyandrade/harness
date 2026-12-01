# Funcionalidade: Escolher as ferramentas de imagem pelo desempenho de cada combinação de modelo e stack

O banco calcula a nota, as avaliadas, as geradas e a taxa de aprovação de cada combinação pelo status das fotos ligadas a ela. A habilidade só lê.

## Regra: As combinações saem ordenadas pela taxa de aprovação

### Exemplo: Duas combinações com taxas diferentes

- Dado que uma combinação tem taxa de aprovação 60 e outra tem 40, as duas com o mínimo de fotos avaliadas
- Quando a habilidade escolhe quem gera
- Então a de taxa 60 vem primeiro
- E em empate de taxa, vem primeiro a de maior nota

## Regra: Quem tem poucos dados sempre gera

### Exemplo: Combinação abaixo do mínimo de fotos avaliadas

- Dado que uma combinação tem menos fotos avaliadas que o mínimo
- Quando a habilidade escolhe quem gera
- Então ela gera, qualquer que seja a taxa
- E a foto que ela gerar entra na taxa depois da avaliação

## Regra: Quem tem o mínimo e fica abaixo da taxa mínima sai da geração normal

### Exemplo: Taxa abaixo do limite

- Dado que uma combinação já tem o mínimo de fotos avaliadas e taxa abaixo da taxa mínima de aprovação
- Quando a habilidade escolhe quem gera
- Então ela não gera
- E só gera se a pessoa pedir pelo nome

## Regra: A escolha da pessoa muda só o status das fotos

### Exemplo: A pessoa aprova uma versão

- Dado que três versões foram geradas por três combinações
- Quando a pessoa aprova a segunda
- Então a segunda foto fica aprovada e as outras duas ficam reprovadas
- E a habilidade não grava peso, nota nem taxa

### Exemplo: Nenhuma versão serve

- Dado que a pessoa recusa todas as versões
- Quando a habilidade registra a resposta
- Então todas as fotos ficam reprovadas

## Regra: O crédito é dito antes de gerar

### Exemplo: O custo passa do teto

- Dado que a soma do custo das combinações que vão gerar passa do teto de crédito por foto
- Quando a habilidade escolhe quem gera
- Então ela avisa antes de gerar
- E propõe tirar primeiro as de pior posição
- E pede à pessoa que escolha quais ficam

## Regra: Uma combinação só não ranqueia

### Exemplo: Banco com uma combinação

- Dado que o banco tem uma combinação
- Quando a habilidade é chamada
- Então ela usa a ferramenta da sessão e diz qual
- E não ranqueia
