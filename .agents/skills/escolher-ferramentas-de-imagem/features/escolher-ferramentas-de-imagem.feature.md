# Funcionalidade: Escolher as ferramentas de imagem e aprender o peso de cada uma

Os pesos das ferramentas ficam entre 0 e 1 e somam 1. A escolha da pessoa muda os pesos, e a conta é do script.

## Regra: Os pesos somam 1 antes e depois de cada escolha

### Exemplo: Aprovada

- Dado que duas ferramentas têm peso 0,5 cada uma
- Quando a pessoa aprova a versão da primeira
- Então os pesos viram 0,6 e 0,4
- E a soma continua 1

### Exemplo: Aprovada com ajuste

- Dado que duas ferramentas têm peso 0,5 cada uma
- Quando a pessoa aprova a versão da primeira com ajuste
- Então os pesos viram 0,55 e 0,45

## Regra: A recusa de todas não muda os pesos

### Exemplo: Nenhuma versão serve

- Dado que a pessoa recusa todas as versões
- Quando a habilidade registra a resposta
- Então os pesos ficam como estavam
- E a recusa é contada
- E na terceira recusa seguida a habilidade conversa com a pessoa

## Regra: O crédito é dito antes de gerar

### Exemplo: O custo passa do teto

- Dado que a soma do custo das ferramentas que vão gerar passa do teto de crédito por foto
- Quando a habilidade escolhe quem gera
- Então ela avisa antes de gerar
- E pede à pessoa que escolha quais ferramentas pagas ficam

## Regra: Uma ferramenta só não aprende

### Exemplo: Lista com uma ferramenta

- Dado que a lista tem uma ferramenta
- Quando a habilidade é chamada
- Então ela usa a ferramenta e diz qual
- E não grava peso
