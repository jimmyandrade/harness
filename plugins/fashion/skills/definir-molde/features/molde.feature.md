# Funcionalidade: Molde

O molde sai do método de modelagem do projeto, aplicado à peça que a pessoa pede. Uma peça de uma reunião ou de uma aula é caso de estudo, e a medida que falta é perguntada, nunca inventada.

## Regra: o raciocínio é em 1/4 de molde

### Exemplo: Medida sem fração

- Dado que a pessoa informa uma medida sem dizer a fração do molde
- Quando a habilidade calcula
- Então ela assume 1/4 de molde
- E diz que leu a medida como de 1/4
- E pergunta antes de concluir quando a leitura muda o cálculo

## Regra: exemplo não é padrão

### Exemplo: Medida de outra peça

- Dado que uma reunião registrou a largura da frente de uma jaqueta
- Quando a pessoa pede a frente de outra jaqueta
- Então a habilidade pergunta a largura da frente da peça nova
- Mas não usa a medida da reunião como padrão

## Regra: o método vem do parâmetro

### Exemplo: Projeto com método

- Dado que `Método de modelagem` aponta para uma página
- Quando a habilidade orienta um molde
- Então ela lê a página antes de responder
- E separa a referência anatômica fixa da decisão de modelagem

### Exemplo: Projeto sem método

- Dado que `Método de modelagem` está vazio
- Quando a habilidade orienta um molde
- Então ela diz que o projeto não tem método registrado
- Mas não completa com um método de memória

### Exemplo: Aprendizado de uma gravação

- Dado que a pessoa traz a gravação de alguém construindo um molde
- Quando a habilidade aprende com ela
- Então ela propõe o princípio reutilizável para a página do método
- Mas não grava o método nesta habilidade

## Regra: peça com parte de cima e de baixo confirma a construção

### Exemplo: Body ligado só na frente

- Dado que a pessoa pede um body com top em cima, sunga embaixo e ligação só na frente
- Quando a habilidade orienta o molde
- Então ela confirma a modelagem de cada parte, a junção das costas e o grau e a posição do decote
- E separa as inferências prováveis do que falta confirmar
- E diz que cada parte precisa se sustentar sozinha
- Mas não dá medida final antes da confirmação

## Regra: família improvável na transcrição é confirmada

### Exemplo: Body que parece bolero

- Dado que a transcrição diz body com manga bufante e botões na frente até a cintura
- Quando a habilidade orienta o molde
- Então ela pergunta se a família é body ou bolero
- Mas não corrige o termo em silêncio

## Regra: a norma é citada com a situação

### Exemplo: Ponto de medida

- Dado que a pessoa pergunta a norma dos pontos de medida
- Quando a habilidade responde
- Então ela cita a norma do banco de normas técnicas com a situação, a data da conferência e o link
- Mas não cita norma substituída como vigente
