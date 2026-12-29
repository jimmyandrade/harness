# Funcionalidade: Mostrar o texto do plano antes do sim

## Regra: O campo que o agente redigiu aparece inteiro, num bloco de código

### Exemplo: Descrição redigida pelo agente

- Dado que a pessoa pede para proibir uma expressão sem dizer a descrição
- E a habilidade redigiu a `description` e a `substitution`
- Quando a habilidade pede o sim para gravar
- Então ela mostra o termo, o estado, a descrição, a substituição, quem decidiu e o dia, num bloco de código
- E não resume o campo em prosa

### Exemplo: A pessoa pergunta qual é o texto

- Dado que a habilidade escreveu "grave com a descrição acima"
- Quando a pessoa pergunta qual descrição exatamente
- Então a habilidade mostra o texto num bloco de código
- E nas próximas vezes mostra o bloco antes de pedir o sim
