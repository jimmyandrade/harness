# Funcionalidade: Ligar registros distintos que se confundem

Dois registros que geram dúvida são comparados. Quando são distintos, cada um aponta para o outro em `Não confundir com`, e as duas páginas explicam o porquê.

## Regra: a dúvida leva à comparação, e a comparação ao vínculo

### Exemplo: Duas compras da mesma loja

- Dado que a despesa do pedido 1001, de R$ 40,00, e a do pedido 1002, de R$ 65,00, geram dúvida
- E as evidências mostram que são compras distintas
- Quando a habilidade compara as duas
- Então cada página tem a outra em `Não confundir com`
- E cada página tem um comentário datado que explica a diferença
- E cada página tem um comentário datado com a alteração da propriedade

### Exemplo: Evidência que não resolve

- Dado que as evidências não dizem se os dois registros são o mesmo
- Quando a habilidade compara os dois
- Então ela pergunta à pessoa
- Mas não liga os registros

## Regra: o vínculo novo preserva os anteriores

### Exemplo: Página que já tinha um vínculo

- Dado que o pedido 1001 já tem o pedido 900 em `Não confundir com`
- Quando a habilidade o liga ao pedido 1002
- Então a relação do pedido 1001 tem o pedido 900 e o pedido 1002

## Regra: o comentário gravado é relido e conferido

### Exemplo: Comentário com dois valores em reais

- Dado que o comentário da diferença cita R$ 40,00 e R$ 65,00
- Quando a habilidade grava o comentário no Notion
- Então cada cifrão vai com barra invertida
- E ela relê o comentário e confere o texto completo, os valores e as menções

### Exemplo: Comentário que voltou truncado

- Dado que a releitura devolve o comentário sem o final
- Quando a habilidade compara o que voltou com o que escreveu
- Então ela corrige o comentário
- E relê de novo até o texto voltar completo
