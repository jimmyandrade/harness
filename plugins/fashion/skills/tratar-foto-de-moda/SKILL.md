---
name: tratar-foto-de-moda
description: Melhora uma foto de moda que já existe, com recorte, fundo, luz, alinhamento e limpeza, sem criar outra imagem. Usada ao tratar, corrigir ou revisar uma foto de peça ou look. NÃO serve para gerar imagem nova, registrar ou classificar a foto nem publicá-la.
metadata:
  author: jimmyandrade
  version: "0.23.0"
  related:
    - gerar-foto-de-moda
    - gerar-imagem-com-ia
    - cadastrar-foto-de-moda
    - cadastrar-midia-bruta
    - procurar-fotos-do-produto
    - recortar-fundo-de-imagem
    - enquadrar-foto-de-produto
    - escrever-link
  models:
    - revisao-de-foto-de-moda
---

# Tratar foto de moda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Preparo local da foto` vale `sim` ou `não`. `sim` permite trocar o fundo, limpar e ajustar a foto no computador, com recorte, Apple Vision ou Foundation Models, antes da geração ou no lugar dela. `não` leva toda foto à geração.
"Preparo local da foto": "sim"
# `Feedbacks até a aprovação` nomeia a propriedade da foto que guarda quantas rodadas de feedback ela precisou até ser aprovada. Vazia, procure no banco das fotos o equivalente antes de perguntar.
"Feedbacks até a aprovação": ""
# `Fundo do produto isolado`: `transparente` (PNG com alfa; branco só em canal sem alfa) ou `branco`.
"Fundo do produto isolado": "transparente"
# `Fonte dos tipos de fotografia de moda` aponta a lista dos tipos e das orientações de cada um. Vazia, pergunte e pare.
"Fonte dos tipos de fotografia de moda": ""
```

## Instruções

As habilidades dos plugins `photos` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Exija a foto da peça enviada pela pessoa, como anexo, do produto isolado ou de alguém usando. Sem ela, siga `procurar-fotos-do-produto` e peça os anexos antes de devolver uma imagem. A foto amadora é matéria-prima, não a imagem final: não a reprove por fundo, luz, parede, enquadramento, simetria ou caimento no manequim, e não assuma que há estúdio, manequim ideal ou fotógrafo.

Antes de tratar ou gerar, confira que cada foto que entra no trabalho já está cadastrada como mídia bruta, ligada ao produto: a de origem e cada referência, inclusive a que vem do álbum de outro produto, como o detalhe de uma etiqueta. A que falta é cadastrada primeiro, por `cadastrar-midia-bruta`, e o tratamento só começa depois. A foto tratada aponta, na relação de origem, cada mídia bruta usada.

Diga se a foto serve de referência e o que será corrigido. Peça uma foto complementar só do trecho que impede a leitura fiel da peça, com uma orientação simples e viável.

Quando a foto pedida ainda não existe, como o produto isolado sem manequim ou outro cenário com pessoa modelo, siga `gerar-foto-de-moda`.

### Passo 2

Preserve cor, estampa, textura, escala, posição, fechamento e o lado de cada assimetria. O nome e o material de cada peça vêm do registro do produto e do que a pessoa disse, nunca só da imagem.

Na imagem de produto isolado, use o `Fundo do produto isolado` e remova parede marcada, tomada, cabo, objeto, sombra dura e luz irregular. Não peça nova foto só por causa de parede ou sombra.

Com `Preparo local da foto` em `sim`, escolha o nível do tratamento pela foto e diga qual escolheu e por quê. Foto boa: só o recorte resolve. Foto mediana: o preparo local básico resolve, com recorte, fundo, limpeza, luz e alinhamento. Foto ruim: o preparo local limpa e a geração trata. Foto que nem o preparo local melhora: só a geração resolve.

Nenhum nível passa sem a revisão do modelo de saída. Borda dura, manequim e luz amadora à vista, ou uma apresentação que não foi reconstruída, reprovam o resultado local e o levam a `gerar-foto-de-moda`. Com `não`, toda foto vai a `gerar-foto-de-moda`.

Foto aprovada que só está na proporção, no tamanho ou na posição errados não se gera nem vai a ferramenta de IA: siga `enquadrar-foto-de-produto`, que mantém a peça inteira e não muda o original. Ela segue aprovada.

Aceite o manequim preto como suporte. Torne o manequim e a sombra interna o menos visíveis possível sem confundi-los com a transparência real da peça: a trama, os vazados e a profundidade continuam legíveis, e a área vazada não vira preto sólido.

Para tirar o fundo de uma imagem pronta, siga `recortar-fundo-de-imagem`. Para tirar um objeto da cena sem criar outra foto, use o editor de imagem, como `gerar-imagem-com-ia` manda.

### Passo 3

Com pessoa modelo, a identidade é a restrição primária: não mude rosto, cabelo, barba, maquiagem, acessórios, tatuagem, marca corporal nem proporção reconhecível. Preserve o ambiente original e troque o cenário só a pedido ou quando ele impedir a leitura fiel.

A foto real no lugar de uso, como a praia, vira estilo de vida só pelo enquadramento, sem geração:

- parta do original em resolução cheia, não da cópia reduzida;
- corte para a pessoa preencher o quadro, com a peça inteira e longe da borda, e o corte da perna no meio da coxa ou abaixo do joelho, nunca na articulação;
- meça a inclinação do horizonte e gire a foto até nivelá-lo, mesmo que sejam 2°: a foto torta faz o corpo parecer jogado para trás e o ombro, distorcido, e isso se resolve sem IA;
- clareie de leve a sombra, sem luz de campanha nem retoque no corpo ou no rosto;
- leia antes o que a `Fonte dos tipos de fotografia de moda` diz do tipo.

### Passo 4

Leia o modelo de saída `revisao-de-foto-de-moda` quando for gerar a saída. Revise por ele antes de salvar como aprovada e registre por ele. Uma imagem que a ferramenta só consegue recortar sem deformar a peça fica `Precisa gerar`.

## Problemas comuns

### Recorte vendido como foto profissional

Se você entregar só o recorte de uma foto que pedia mais, sem a revisão do modelo de saída, a peça segue torta e amadora, e a pessoa reprova a imagem.

1. Escolha o nível do tratamento pela foto, como o Passo 2 manda.
2. Reconstrua a apresentação sem mudar a modelagem, por `gerar-foto-de-moda`, quando o preparo local não passa na revisão.
3. Recorte que não passa fica `Precisa gerar`, não se mostra como candidata a foto principal, capa ou ícone, e serve de referência de fidelidade da geração.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### trate esta foto da calça no manequim preto

Aceitei o manequim preto, alinhei o enquadramento e a luz sem mudar a modelagem e deixei o fundo transparente. O recorte não passou na revisão, segui `gerar-foto-de-moda` e a foto ficou `Precisa revisar` até a comparação humana.

## Casos-limite

- A foto vem sem anexo, só descrita: peça o anexo antes de tratar.
- O preparo local não passa na revisão: siga `gerar-foto-de-moda`, sem vender o recorte como foto final.

## Pegadinhas

- Uma referência emprestada de outro álbum, como o detalhe de uma etiqueta, parece só um apoio. Ela também é mídia bruta: sem o cadastro, a foto tratada fica sem a origem inteira.
- A foto amadora parece motivo para pedir nova foto. Só um trecho que impede a leitura fiel pede foto complementar.
- Uma imagem bonita parece pronta. Fidelidade e apresentação são avaliadas à parte.

## Scripts disponíveis

- `crop_garment.py`: recorta a peça num JPEG novo e imprime a caixa e o método. Compila `crop_garment.swift`, num macOS.

1. `python3 -I scripts/crop_garment.py "<foto>" --part lower --out "<recorte.jpg>"`.
