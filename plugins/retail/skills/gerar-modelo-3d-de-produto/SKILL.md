---
name: gerar-modelo-3d-de-produto
description: Gera o modelo 3D de um produto físico a partir de fotos, em GLB para a loja, conferindo cada peça contra elas. Usada quando pedem a malha ou o 3D de um produto. NÃO serve para foto nem publicação.
metadata:
  author: jimmyandrade
  version: "0.6.1"
  related:
    - publicar-produto-fisico-na-shopify
    - gerar-tabela-de-medidas
    - evoluir-habilidade
---

# Gerar modelo 3D de produto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fonte da verdade dos modelos 3D` é o lugar onde o modelo 3D do produto fica e é aprovado, com a descrição do projeto 3D. Vazio: entregue o arquivo e a descrição na conversa e diga que não estão registrados.
"Fonte da verdade dos modelos 3D": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Ache as fotos no registro do produto e nas pastas de fotos do projeto, antes de pedi-las à pessoa: o produto inteiro de frente, de verso e de lado. Cada ferragem, costura, alça, nó ou fecho pede também um close de frente e um inclinado.

A foto de frente esconde a profundidade: um arame que abraça as duas faces parece um risco só. Sem o close inclinado de uma peça, peça-o antes de modelá-la.

### Passo 2

Antes de modelar, escreva para cada peça como ela é construída: o que passa por onde, quais faces ela ocupa, a espessura, a seção, onde dobra e onde é costurada. Confira cada frase numa foto e pergunte o que nenhuma mostra.

A medida sai do registro do produto. Sem ela, estime só a proporção do modelo e diga que é estimada, sem informar centímetros. Medida de roupa não se estima, como `gerar-tabela-de-medidas` manda.

Essas frases são a descrição do projeto 3D, que fica junto do modelo. Antes de modelar, leia a que já existe. Cada instrução e cada correção da pessoa entra nela no mesmo turno, reescrevendo a frase que mudou.

O que dá para validar, como medida, peças, altura do relevo e posição de um componente interno, como uma tag, fica em campos numa seção separada do texto, com os nomes do mapeamento de dados. Campo que não existe se propõe à pessoa antes de criar.

O que vale para todas as variantes é do produto. Cor, tecido e textura que mudam são da variante.

### Passo 3

Modele uma malha por peça, na escala real e em metros. O contorno sai da foto de frente, a profundidade sai das inclinadas, e a textura sai das próprias fotos.

Textura só de cor fica chapada. Veja nas fotos o que é mais alto, como um fio sobre o fundo de um jacquard: o relevo que muda o contorno entra na malha, por deslocamento, e a trama fina entra num mapa de normais, porque o GLB não tem mapa de bump nem de deslocamento.

O modelo é uma reconstrução, não um escaneamento: diga o que foi inferido.

### Passo 4

Renderize cada peça dos mesmos ângulos das fotos e ponha o render ao lado da foto. Compare o contorno, a profundidade, o que passa por onde, a dobra e a costura, corrija e renderize de novo antes de entregar.

Feche a conferência com a lista das peças, cada uma conferida ou com a diferença que ficou.

### Passo 5

Entregue o GLB para a web, com as normais, e a imagem das vistas. Arquivo de impressão é outro pedido: parede fina e arame precisam ser engrossados e as peças unidas.

A aprovação é da pessoa, peça a peça. Peça apontada como errada volta ao Passo 2, com foto nova quando a que há não decide. O modelo aprovado e a descrição do projeto vão para `Fonte da verdade dos modelos 3D`, e a publicação segue `publicar-produto-fisico-na-shopify`.

### Passo 6

No vídeo do produto, o modelo se mexe: gira, se aproxima e vira de lado no momento em que algo o toca ou encosta nele. Vídeo só de frente esconde que ele tem volume.

Fonte, cores, fundos, cards e formatos são os que o design system da marca já define, lidos nele antes de desenhar: uma cor lisa escolhida à parte não é a identidade. Página ou aplicativo real que aparece no vídeo entra como captura de tela da própria página, porque a tela redesenhada parece falsa.

O que o vídeo usa como exemplo e a pessoa compradora pode trocar, como o endereço que uma tag abre, aparece na tela como exemplo, junto do que dá para escolher.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Peça desenhada de frente só

Se você modelar uma ferragem pelo contorno da foto de frente, o fecho vira um arame chato e a espessura some.

1. Abra o close inclinado e veja em quais faces a peça está.
2. Sem ele, peça a foto antes de modelar.

### Alça ou laço chapado

Se você modelar a alça como fita plana, o laço perde a abertura, a espessura e a calha que o tecido faz ao passar pela ferragem.

1. Veja no close onde o laço começa a abrir, quanto abre e como a seção muda até a ferragem.
2. Compare o render de lado com a foto inclinada.

### Entregue sem comparar

Se você conferir o render sem a foto ao lado, a diferença de construção passa e a pessoa a encontra.

1. Ponha cada peça ao lado da foto, no mesmo ângulo.
2. Entregue só depois de corrigir o que diverge.

### Tecido chapado

Se você entregar o tecido só com a cor, o relevo do fio e da trama some, e o produto parece uma impressão.

1. Pergunte ou veja num close que partes são mais altas.
2. Confira o relevo com luz lateral, para ver se o alto ficou alto.

### Vídeo parado ou com tela desenhada

Se você mostrar o modelo sempre de frente, ou desenhar a página que o produto abre, o vídeo parece uma ilustração plana e falsa.

1. Gire o modelo e vire-o de lado quando algo se aproxima dele.
2. Capture a página real e use a fonte, as cores, os fundos e os cards do design system.
3. Diga na tela o que é só exemplo.

### Correção que fica só na conversa

Se você corrigir a malha e não a descrição do projeto, a próxima versão repete o erro.

1. Reescreva na descrição a frase da peça corrigida.
2. Confira o modelo novo contra a descrição inteira.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### faz uma malha 3D do chaveiro do álbum

A primeira versão saiu das fotos de frente, verso e lado, com a alça e o mosquetão simplificados. Com os closes, o fecho passou a ser um U de arame preso nas duas faces do mosquetão, e o laço da alça ganhou abertura e espessura.

## Casos-limite

- Só há fotos de frente e verso: entregue como prévia, dizendo que a profundidade foi estimada.
- A pessoa aprova o corpo e aponta erro numa peça: refaça a peça e preserve o resto.

## Pegadinhas

- Uma malha fechada passa em qualquer validador e continua com a peça montada errada: só a comparação com a foto mostra.
- O corpo certo parece bastar. As ferragens e os laços são pequenos e é neles que a reconstrução erra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
