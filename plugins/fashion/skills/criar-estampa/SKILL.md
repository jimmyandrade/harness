---
name: criar-estampa
description: Cria o desenho de uma estampa a partir de uma foto ou de uma base existente, do recorte ao motivo distribuído e ao raporte sem emenda. Usada quando a pessoa quer criar, repetir ou variar uma estampa, mesmo sem dizer raporte. NÃO serve para cadastrar a estampa ou o tecido.
compatibility: Precisa de Node.js e ImageMagick.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  related:
    - definir-estampa
---

# Criar estampa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Entrega com IA` é `motivo distribuído` ou `raporte`. É onde a criação para quando quem a executa é a IA.
"Entrega com IA": "motivo distribuído"
```

## Instruções

### Passo 1

Siga as etapas na ordem e não pule nenhuma.

O ponto de partida é uma foto ou uma base existente, como um motivo já recortado, uma composição ou uma estampa que vai ser revisada. Com uma base, confira cada etapa anterior à dela, a começar pela cor, e refaça só a que falta.

```mermaid
flowchart LR
  F[Foto original] --> C[Cor e ajustes base] --> R[Recorte e tratamento do elemento] --> B[Fundo] --> D[Motivo distribuído] --> I[Filtros] --> G[Grade expandida] --> P[Raporte] --> V[Blocos e variações]
```

Comece pela correção de cor e pelos ajustes base da foto, antes do recorte e da composição. Depois recorte o elemento principal, o que vira o motivo, e aplique nele os tratamentos que ele precisa.

Decida o fundo com a pessoa: PNG com fundo transparente ou o fundo que faz sentido para essa estampa. Diga a decisão na resposta, para ela ser registrada.

### Passo 2

Distribua os elementos variando escala, rotação, espaçamento e direção o bastante para a repetição não ser fácil de perceber. O resultado é o motivo distribuído, a composição base ainda sem filtro e sem o raporte ajustado, e é uma entrega própria.

As bordas do motivo distribuído já se completam: o que sai pela direita entra pela esquerda, e o que sai por baixo entra por cima. A pessoa repete o módulo para ver a estampa, e um motivo cortado na borda parece erro.

A cartela mostra a estampa repetida em três por três e, ao lado, a mesma repetição com o contorno de cada módulo e o módulo inteiro do meio destacado. Sem o contorno, a pessoa não sabe onde a repetição começa e não consegue conferir a emenda. Os arquivos da estampa saem sem o contorno.

Com `Entrega com IA` em `motivo distribuído`, entregue o motivo distribuído com a cartela e pare. Os filtros, a grade expandida e o arranjo da repetição esperam a pessoa pedir o raporte.

### Passo 3

Antes de aplicar um filtro, decida com a pessoa onde ele entra: no motivo, na distribuição ou nos dois. Diga a escolha e confira que o efeito fica igual em toda a composição. A manipulação estética vem depois dos filtros.

### Passo 4

Expanda a grade antes de fechar o raporte: um módulo maior, com mais elementos, repete menos. Só depois ajuste o raporte, sem linha, coluna, bloco idêntico nem marca previsível.

Escolha o arranjo da repetição. No reto, os módulos ficam lado a lado. No meio-salto, cada coluna desce meio módulo, o que esconde melhor a repetição. No tijolinho, cada fileira anda meio módulo para o lado. O módulo fechado num arranjo só repete nele: diga qual é ao entregar o arquivo.

Com motivos espalhados, comece pelo meio-salto: no reto, as fileiras e os vazios se alinham e a repetição aparece. Com mais de um arranjo em dúvida, faça uma cartela para cada um.

Para motivos recortados, desenhe cada um nas nove posições vizinhas do módulo, no arranjo escolhido. Não misture a imagem com uma cópia deslocada para esconder o corte: num desenho de formas definidas sobram fantasmas.

Para um desenho contínuo ou feito à mão, siga o método das quatro partes, que fecha o raporte infinito:

1. Desenhe no centro, sem encostar nas bordas.
2. Divida o módulo em quatro partes iguais e troque as opostas na diagonal, sem girar nem espelhar. As bordas de fora se encontram no meio e passam a se completar.
3. Preencha o vazio do centro, sem encostar nas bordas.
4. Repita o módulo e confira.

A mesma troca serve de conferência em qualquer módulo reto: ela leva as emendas para o centro, onde um corte aparece. Trocar de novo devolve o módulo original.

Confira o resultado na cartela, dos dois lados, e abra a imagem antes de entregar: o contorno mostra onde olhar a emenda, e o lado sem contorno mostra se a repetição salta aos olhos. Um motivo cortado ou uma linha na emenda reprova o módulo. Se aparecer um buraco, uma fileira ou uma marca, mude a semente, a quantidade ou o tamanho do módulo e gere de novo.

### Passo 5

Guarde uma base limpa do motivo distribuído e outra do raporte. Blocos e variações saem de uma cópia da base, e a base nunca é sobrescrita.

### Passo 6

Na resposta, entregue os arquivos, a decisão de fundo, onde entrou cada filtro e o que ainda está em tratamento. Para cadastrar, siga `definir-estampa`.

## Problemas comuns

### Motivo cortado na borda

Se você entregar um módulo com motivos cortados nas bordas e sem a outra metade do lado oposto, a pessoa o repete e a estampa não continua, nem na vertical nem na horizontal.

1. Gere o módulo pelo script, que completa as bordas também no motivo distribuído.
2. Olhe as emendas na cartela, em cima de cada contorno.
3. Mande a cartela junto do módulo.

### Raporte ajustado sem pedido

Se você aplicar filtro, expandir a grade ou trocar o arranjo ao entregar o motivo distribuído, a pessoa perde a composição base para mexer.

1. Entregue o motivo distribuído, com as bordas completas.
2. Ajuste o raporte só quando a pessoa pedir ou com `Entrega com IA` em `raporte`.

### Elemento com cara de carimbo

Se você repetir o elemento com o mesmo tamanho e ângulo, a estampa parece carimbada.

1. Varie escala, rotação, espaçamento e direção.
2. Olhe o módulo repetido em três por três antes de entregar.

### Base sobrescrita

Se você aplicar filtro ou mover bloco no único arquivo, não há como voltar nem comparar.

1. Copie a base.
2. Trabalhe na cópia.

### Ajuste de cor no fim

Se você recortar antes de corrigir a cor, cada recorte precisa ser corrigido de novo.

1. Corrija a cor da foto.
2. Só então recorte.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### monta uma estampa com essa flor

Corrigi a cor da foto, recortei a flor, perguntei o fundo e entreguei o motivo distribuído com as bordas completas e a cartela dele.

### agora fecha o raporte

Perguntei onde entrariam os filtros, expandi a grade, propus o meio-salto para esconder a repetição, conferi a cartela e guardei a base limpa.

## Casos-limite

- A pessoa já tem o elemento recortado com a cor certa: comece no fundo.
- A pessoa pede para revisar uma estampa que já existe: trabalhe numa cópia dela e não a sobrescreva.
- O desenho é uma textura contínua, sem formas: o script não serve. Siga o método das quatro partes do Passo 4 e não entregue mistura com fantasma como pronta.
- O motivo é maior que o módulo: aumente o módulo ou reduza a escala.

## Pegadinhas

- O motivo cortado na borda parece normal no módulo sozinho. Só é normal quando a outra metade está no lado oposto.
- Um módulo reto parece servir também no meio-salto. As bordas dele não se encontram com o vizinho deslocado.
- Um módulo que fecha nas bordas parece pronto. A fileira e o bloco repetido só aparecem com o módulo lado a lado.
- A cópia deslocada tira o corte e parece resolver. Em formas definidas ela deixa o desenho duplicado e translúcido.
- Uma variação de cor ainda em teste parece versão final. Com a cor em aberto, a estampa está em tratamento.

## Scripts disponíveis

- `scripts/make_repeat.js`: distribui os motivos num módulo que sempre repete sem emenda. Devolve em JSON o arranjo, a semente, a maior sobreposição, o maior vazio e a posição, a escala e o ângulo de cada elemento. Com `--card`, faz a cartela. O teste é `scripts/make_repeat.test.js`.

1. Motivo distribuído: `node scripts/make_repeat.js --width <px> --height <px> --count <n> --seed <n> --tries <n> --background <cor ou none> --out <módulo.png> --card <cartela.png> <motivo.png...>`. `--preview <três-por-três.png>` grava só a repetição, no tamanho original. `--tries` testa sementes seguidas e fica com a de menos sobreposição e menos vazio: comece com 2000.
2. Raporte: o mesmo comando com `--layout <straight, half-drop ou brick>`, que é o reto, o meio-salto ou o tijolinho. `--scale <mín,máx>` e `--rotation <graus>` mudam a variação.
3. Troca das quatro partes: `magick <módulo.png> -roll +<metade da largura>+<metade da altura> <trocado.png>`. O mesmo comando desfaz a troca.
