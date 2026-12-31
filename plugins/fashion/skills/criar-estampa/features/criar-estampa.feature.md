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
- E confere de longe, para não entregar um leque nem uma fileira que ninguém desenhou

### Exemplo: Desenho contínuo

- Dado que o desenho é contínuo, sem motivos recortados
- Quando a habilidade fecha o raporte
- Então ela divide o módulo em quatro partes e troca as opostas na diagonal
- E preenche o centro sem encostar nas bordas
- Mas não mistura a imagem com uma cópia deslocada

## Regra: camadas criam profundidade num único raporte

### Exemplo: Fundo e frente

- Dado que a pessoa pede uma camada de fundo e uma de frente
- Quando a habilidade monta a estampa
- Então os elementos do fundo ficam menores e mais apagados que os da frente
- E cada camada segue o próprio arranjo
- E as duas saem num único módulo, que repete no reto quando os arranjos são diferentes

### Exemplo: Vários motivos

- Dado que a pessoa envia mais de um motivo
- Quando a habilidade monta as camadas
- Então o motivo fixado numa camada só aparece nela
- E o motivo distribuído aparece em todas
- E motivos iguais ficam longe um do outro

### Exemplo: Mesmo motivo em dois tamanhos

- Dado que o motivo entra menor numa camada, ou junto de outro com arquivo de tamanho diferente
- Quando a habilidade monta a estampa
- Então ela usa o arquivo canônico e diz a altura dele
- Mas não cria uma cópia reduzida do motivo

### Exemplo: Versão que pode ser refeita

- Dado que a habilidade terminou uma versão da estampa
- Quando ela guarda os arquivos
- Então guarda o JSON das posições e os motivos com a imagem
- Mas não conta só com a semente

### Exemplo: Opacidade da camada

- Dado que o design system tem tokens de opacidade
- Quando a habilidade escolhe a opacidade de uma camada
- Então ela usa um token e diz o nome dele
- Mas usa o número que a pessoa disser, ou um número sugerido quando nenhum token serve

## Regra: uma estampa pronta muda só onde a pessoa pede

### Exemplo: Motivo movido

- Dado que a pessoa quer mudar um motivo de uma estampa já gerada
- Quando a habilidade desenha as posições editadas
- Então só o motivo pedido e o gêmeo dele mudam
- E o que sai por uma borda entra pela oposta
- Mas nada é sorteado de novo

## Regra: a base limpa é preservada

### Exemplo: Variação

- Dado que a pessoa pede uma variação em blocos
- Quando a habilidade a cria
- Então ela trabalha numa cópia da base
- Mas não sobrescreve a base do motivo nem a do raporte
