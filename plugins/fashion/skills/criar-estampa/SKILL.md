---
name: criar-estampa
description: Cria o desenho de uma estampa a partir de uma foto ou de uma base existente, do recorte ao motivo distribuído e ao raporte sem emenda. Usada quando a pessoa quer criar, repetir ou variar uma estampa, mesmo sem dizer raporte. NÃO serve para cadastrar a estampa ou o tecido.
compatibility: Precisa de Node.js e ImageMagick.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - definir-estampa
    - evoluir-habilidade
---

# Criar estampa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Entrega com IA` é `motivo distribuído` ou `raporte`. É onde a criação para quando quem a executa é a IA.
"Entrega com IA": "motivo distribuído"
"Modo de aprendizado": "perguntar"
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

Distribua os elementos variando escala, rotação, espaçamento e direção o bastante para a repetição não ser fácil de perceber. O resultado é o motivo distribuído, a composição base ainda sem filtro e sem raporte, e é uma entrega própria.

Com `Entrega com IA` em `motivo distribuído`, entregue o motivo distribuído e pare. Não feche o raporte sem a pessoa pedir.

### Passo 3

Antes de aplicar um filtro, decida com a pessoa onde ele entra: no motivo, na distribuição ou nos dois. Diga a escolha e confira que o efeito fica igual em toda a composição. A manipulação estética vem depois dos filtros.

### Passo 4

Expanda a grade antes de fechar o raporte: um módulo maior, com mais elementos, repete menos. Só depois ajuste o raporte, sem linha, coluna, bloco idêntico nem marca previsível.

Para motivos recortados, desenhe cada um nas nove posições vizinhas do módulo, para o que sai de um lado entrar pelo outro. Não misture a imagem com uma cópia deslocada para esconder o corte: num desenho de formas definidas sobram fantasmas.

Confira o resultado no módulo repetido em três por três. Se aparecer um buraco, uma fileira ou uma marca, mude a semente, a quantidade ou o tamanho do módulo e gere de novo.

### Passo 5

Guarde uma base limpa do motivo distribuído e outra do raporte. Blocos e variações saem de uma cópia da base, e a base nunca é sobrescrita.

### Passo 6

Na resposta, entregue os arquivos, a decisão de fundo, onde entrou cada filtro e o que ainda está em tratamento. Para cadastrar, siga `definir-estampa`.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Raporte fechado sem pedido

Se você fechar o raporte ao entregar o motivo distribuído, a pessoa não consegue mexer na composição base.

1. Entregue o motivo distribuído.
2. Feche o raporte só quando a pessoa pedir ou com `Entrega com IA` em `raporte`.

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

Corrigi a cor da foto, recortei a flor, perguntei o fundo e entreguei o motivo distribuído, sem raporte.

### agora fecha o raporte

Perguntei onde entrariam os filtros, expandi a grade, repeti os motivos nas nove posições, conferi o módulo em três por três e guardei a base limpa.

## Casos-limite

- A pessoa já tem o elemento recortado com a cor certa: comece no fundo.
- A pessoa pede para revisar uma estampa que já existe: trabalhe numa cópia dela e não a sobrescreva.
- O desenho é uma textura contínua, sem formas: o script não serve. Diga isso e não entregue mistura com fantasma como pronta.
- O motivo é maior que o módulo: aumente o módulo ou reduza a escala.

## Pegadinhas

- Um módulo que fecha nas bordas parece pronto. A fileira e o bloco repetido só aparecem com o módulo lado a lado.
- A cópia deslocada tira o corte e parece resolver. Em formas definidas ela deixa o desenho duplicado e translúcido.
- Uma variação de cor ainda em teste parece versão final. Com a cor em aberto, a estampa está em tratamento.

## Scripts disponíveis

- `scripts/make_repeat.js`: distribui os motivos num módulo e, com `--repeat`, fecha o raporte sem emenda. Devolve em JSON a semente e a posição, a escala e o ângulo de cada elemento. O teste é `scripts/make_repeat.test.js`.

1. Motivo distribuído: `node scripts/make_repeat.js --width <px> --height <px> --count <n> --seed <n> --background <cor ou none> --out <módulo.png> <motivo.png...>`.
2. Raporte: o mesmo comando com `--repeat --preview <três-por-três.png>`. `--scale <mín,máx>` e `--rotation <graus>` mudam a variação.
