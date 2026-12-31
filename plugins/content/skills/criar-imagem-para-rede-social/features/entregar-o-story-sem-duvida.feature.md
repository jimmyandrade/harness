# Funcionalidade: Entregar o story sem deixar dúvida para quem publica

## Regra: cada story tem um arquivo só para publicar

### Exemplo: Há versão com e sem placeholder

- Dado que o story tem uma versão com placeholder, uma sem ele e uma antiga
- Quando a habilidade registra o post
- Então a propriedade de mídias tem só a versão que vai ao ar
- E as outras ficam nas mídias de referência
- Mas nenhuma é apagada

### Exemplo: Falta a propriedade de referência

- Dado que a lista de posts não tem as mídias de referência
- Quando a habilidade registra o post
- Então ela diz que a propriedade falta
- Mas não junta as versões na propriedade de mídias

## Regra: a entrega diz o que marcar

### Exemplo: Story com figurinha de produto

- Dado que o story leva a figurinha de produto
- Quando a habilidade entrega o story
- Então ela diz o nome de cada produto, com o link da página dele

### Exemplo: Story sem produto

- Dado que nenhum produto entra no story
- Quando a habilidade entrega o story
- Então ela escreve "nenhum" em Marcar

## Regra: quem aprova vê o que está aprovando

### Exemplo: Fechar a ordem dos stories

- Dado que a pessoa já viu as artes antes
- Quando a habilidade pergunta se pode fechar a ordem e os horários
- Então ela envia a cartela na mesma mensagem da pergunta
- E a cartela mostra o identificador, a frase, o dia, a hora e o produto de cada story
