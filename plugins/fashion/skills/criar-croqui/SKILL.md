---
name: criar-croqui
description: Desenha o croqui-base, o croqui de uma peça e o editorial de um look. Usada quando a pessoa quer criar, refinar ou posar um croqui, mesmo sem dizer croqui. NÃO serve para registrar no banco, tratar foto nem traçar molde.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  aliases:
    - croqui
  related:
    - cadastrar-croqui
    - tratar-foto-de-moda
    - gerar-imagem-com-ia
    - definir-molde
    - procurar-antes-de-perguntar
    - evoluir-habilidade
  models:
    - croqui-base
---

# Criar croqui

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de personas` guarda as personas que podem inspirar um croqui-base.
"Banco de personas": ""
# `Persona-base padrão` é a persona usada quando o pedido não indica nenhuma. Vazio, pergunte.
"Persona-base padrão": ""
# Nomes de banco: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
"Banco de produtos": ""
"Banco de looks": ""
"Banco de moldes": ""
# `Poses do croqui-base` são as poses do conjunto de croquis-base de uma persona.
"Poses do croqui-base":
  - "neutra frontal"
  - "3/4"
  - "costas"
  - "movimento"
  - "agachada de lado"
# `Imagem de persona gerada por IA` é `sim` ou `não`. `sim` permite gerar a imagem foto realista de uma persona, só para uso interno.
"Imagem de persona gerada por IA": "sim"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Leia o pedido e as imagens. Peça, look e acessório vêm do que a pessoa enviou, do `Banco de produtos`, do `Banco de looks` ou do `Banco de moldes`.

- "Modelo" pode ser a pessoa que veste: confirme qual sentido. "Modelagem" é o estilo da peça, nunca a pessoa.
- Ambiguidade, como camiseta ou regata, é confirmada antes de desenhar.
- Sem gênero no pedido, o desenho da peça é agênero.
- Quem não sabe como pedir recebe um exemplo para copiar: "Crie o croqui de um look com camiseta regata nadador, bermuda casual e estampa floral, em uma pessoa modelo de pele parda."

### Passo 2

```mermaid
flowchart LR
  Q{O pedido é?} -->|corpo ou pose| B[Croqui-base]
  Q -->|peça desenhada à mão| R[Refinar: textura, referência de tecido e acabamentos]
  Q -->|look| E[Editorial: dizer se as peças funcionam juntas ou o que adaptar]
  Q -->|imagem de uma persona| F[Foto realista, pelo Passo 4]
```

### Passo 3

Leia o modelo de saída `croqui-base` quando for gerar a saída.

O croqui-base de uma persona mantém o corpo, o rosto e o cabelo dela. Sem persona no pedido, use a `Persona-base padrão`, e a pessoa pode escolher outra, ou mais de uma. O conjunto de uma persona tem uma imagem para cada uma das `Poses do croqui-base`, com a mesma identidade e as mesmas proporções.

Outra pose vem da descrição ou de uma referência: copie só a pose e a proporção, nunca roupa, marca, cenário ou assinatura. Busque referências de pose na internet só quando a pessoa pedir, e prefira as que ela enviar. Referência sem os pés: avise antes de gerar que o croqui-base é de corpo inteiro e que os pés serão completados.

Uma peça vai por cima do croqui-base que já existe, com linhas mais evidentes que as do corpo.

### Passo 4

Cada pose é um arquivo de imagem, nunca uma folha com várias, inclusive quando a referência traz várias juntas. Nenhuma imagem leva assinatura.

A imagem de uma persona a partir de um croqui é foto realista, não ilustração, e só com `Imagem de persona gerada por IA` em `sim`. Ela é referência interna de desenho: não vai para loja, rede social nem anúncio, e não passa por foto de produto. A foto de produto com pessoa segue `tratar-foto-de-moda`.

### Passo 5

Entregue os arquivos, a persona usada e o que foi deduzido. Para registrar, siga `cadastrar-croqui`. O traçado de molde segue `definir-molde`.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Várias poses numa imagem só

Se você entregar uma folha de poses, cada pose precisa ser recortada à mão e não se registra sozinha.

1. Gere uma imagem por pose.
2. Separe também as poses de uma referência que veio junta.

### Croqui-base carregado

Se você desenhar roupa, sombra ou cabelo sobre os ombros no croqui-base, a peça desenhada por cima não se lê.

1. Siga o modelo `croqui-base`.
2. Prenda ou simplifique o cabelo que cobre ombros e colo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### faz o croqui-base dessa persona

Gerei cinco arquivos, um por pose, com o mesmo rosto e as mesmas proporções, em linha preta sobre branco.

## Casos-limite

- A persona não tem referência de rosto ou de corpo: desenhe pela descrição dela e diga o que foi deduzido.
- `Imagem de persona gerada por IA` em `não`: entregue o croqui e diga que a foto realista está desligada.

## Pegadinhas

- "Modelagem" parece a pessoa modelo ou o molde. No pedido de um croqui, é o estilo da peça.
- A foto realista da persona parece foto de divulgação. É referência interna.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
