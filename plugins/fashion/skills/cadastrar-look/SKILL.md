---
name: cadastrar-look
description: Cadastra, atualiza, revisa e consulta um look e as peças que o compõem. Usada quando a pessoa quer registrar, renomear, achar ou conferir um look ou conjunto, mesmo sem dizer look. NÃO serve para criar peça, cadastrar foto nem desenhar.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - cadastrar-foto-de-moda
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Cadastrar look

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# Nomes de banco: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
# `Banco de looks` guarda um registro por composição. `Banco de produtos` é a fonte das peças.
"Banco de looks": ""
"Banco de produtos": ""
# `Mínimo de peças no look` é quantas peças confirmadas o cadastro exige para ser concluído.
"Mínimo de peças no look": 2
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Antes de criar, procure o look no `Banco de looks` pelo nome, pelas variações de nome e pelas peças relacionadas, com `identificar-duplicata`. Looks parecidos e distintos ficam separados, marcados como "não confundir" quando o banco tem essa relação.

### Passo 2

A peça só entra no look quando a pessoa a informou ou confirmou, ou quando uma evidência estruturada confiável a liga a ele. Foto, print, vídeo, descrição, nome plausível, cor, estampa, modelagem, tecido ou busca aproximada geram hipótese, nunca vínculo.

Sem as peças nomeadas, como em "cadastra esse look", procure candidatas no `Banco de produtos`, diga que são sugestões, o que bate e o que falta confirmar, e espere. Correção da pessoa vale mais que a inferência, e ela não volta.

Enquanto uma peça não está confirmada, nomes de look, nomes de arquivo e textos alternativos não a afirmam: use "look a confirmar", "camisa a confirmar". Confirmadas, atualize o look, as fotos ligadas, os nomes e os textos.

### Passo 3

Com menos peças confirmadas que o `Mínimo de peças no look`, não conclua o cadastro: peça as que faltam.

Preencha no registro o que se aplica e o banco tem: nome, peças, coleção, vertente, tamanho, ordem e variações de nome, no formato que a propriedade descreve. O valor vai na propriedade, não no corpo.

Ao atualizar, leia o registro antes: acrescente, remova ou troque só o pedido, sem apagar vínculo válido. Ao renomear, guarde o nome antigo nas variações e alinhe os registros de foto e os demais registros ligados.

As fotos ficam no registro de foto de moda, por `cadastrar-foto-de-moda`. Campos de arquivo do look, novos ou legados, não recebem foto.

### Passo 4

Antes de concluir, confira: peças confirmadas e no mínimo, sem duplicata, nome coerente com as peças, relações nos dois lados, fotos ligadas e dados ausentes. Conflito é dito, não resolvido em silêncio.

Numa consulta, responda as peças confirmadas e as fotos do look, e diga o que ainda é hipótese. Não altere o registro.

### Passo 5

Entregue o link do registro e o que ficou sem preencher ou confirmar.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Peça gravada pela aparência

Se você ligar ao look a peça que parece a da foto, o catálogo afirma uma composição que não existe.

1. Liste as candidatas e o que ainda precisa ser confirmado.
2. Grave só depois da confirmação.

### Look duplicado

Se você criar sem procurar pelas peças, o mesmo look ganha dois registros com nomes diferentes.

1. Procure por nome, variação e peças.
2. Atualize o que existe.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastra o look dessa foto

Não criei o registro. Achei duas calças parecidas e uma jaqueta, disse o que bate em cada uma e pedi a confirmação.

## Casos-limite

- Uma peça do look não existe no banco de produtos: diga qual falta e não a crie aqui.
- A pessoa quer um look com menos peças que o mínimo: diga o mínimo e não conclua.
- O banco não tem uma propriedade, como vertente: diga qual falta e não a crie sem o sim.

## Pegadinhas

- O campo de arquivo do look parece o lugar da foto. A foto vai no registro de foto de moda.
- Coleção parece o mesmo que drop. São coisas diferentes.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
