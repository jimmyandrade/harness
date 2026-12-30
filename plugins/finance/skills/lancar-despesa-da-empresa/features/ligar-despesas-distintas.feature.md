# Funcionalidade: Ligar despesas distintas que se confundem

A lista de despesas guarda em `Não confundir com` as compras parecidas que não são a mesma.

## Regra: a lista sem a relação a recebe

### Exemplo: Lista sem a propriedade

- Dado que duas despesas distintas geram dúvida
- E a lista de despesas não tem `Não confundir com`
- Quando a habilidade confirma que são distintas
- Então ela cria a autorrelação `Não confundir com` na lista sem pedir o sim
- E liga as duas despesas

### Exemplo: Lista que já tem a propriedade

- Dado que a lista de despesas já tem `Não confundir com`
- Quando a habilidade liga duas despesas distintas
- Então ela usa a relação que já existe
- Mas não cria outra
