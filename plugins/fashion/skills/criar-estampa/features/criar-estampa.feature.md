# Funcionalidade: Criar o desenho de uma estampa a partir de uma foto

## Regra: a criação segue a ordem das etapas

### Exemplo: Foto nova

- Dado que a pessoa envia uma foto para virar estampa
- Quando a habilidade começa
- Então ela corrige a cor e faz os ajustes base antes do recorte
- E recorta e trata o elemento principal antes da composição
- E diz qual fundo foi decidido

### Exemplo: Base existente

- Dado que a pessoa envia uma base existente em vez de uma foto
- Quando a habilidade começa
- Então ela confere as etapas anteriores, a começar pela cor
- E refaz só a que falta
- Mas não sobrescreve a base recebida

## Regra: o motivo distribuído é uma entrega própria

### Exemplo: IA monta a composição

- Dado que a entrega com IA está em motivo distribuído
- Quando a habilidade distribui os elementos
- Então ela varia escala, rotação, espaçamento e direção
- E completa cada motivo cortado na borda no lado oposto
- E entrega o motivo distribuído com a cartela, que mostra a repetição sem e com o contorno de cada módulo
- Mas não ajusta o raporte sem a pessoa pedir

## Regra: o raporte não tem repetição óbvia

### Exemplo: Fechar o raporte

- Dado que a pessoa pede o raporte
- Quando a habilidade o constrói
- Então ela decide onde entra cada filtro e diz a escolha
- E expande a grade antes de fechar o raporte
- E diz em qual arranjo o módulo repete
- E desenha os motivos nas nove posições vizinhas do módulo
- E confere na cartela o módulo repetido em três por três

### Exemplo: Desenho contínuo

- Dado que o desenho é contínuo, sem motivos recortados
- Quando a habilidade fecha o raporte
- Então ela divide o módulo em quatro partes e troca as opostas na diagonal
- E preenche o centro sem encostar nas bordas
- Mas não mistura a imagem com uma cópia deslocada

## Regra: a base limpa é preservada

### Exemplo: Variação

- Dado que a pessoa pede uma variação em blocos
- Quando a habilidade a cria
- Então ela trabalha numa cópia da base
- Mas não sobrescreve a base do motivo nem a do raporte
