---
name: diagnosticar-funil
description: Diz em que etapa do funil um caso está e qual evidência sustenta isso, na venda para empresas, na venda ao cliente final e na experiência do cliente. Usada quando a pessoa aborda, responde, revisa ou acompanha uma venda ou uma pessoa cliente, mesmo sem dizer funil. NÃO serve para cadastrar a oportunidade, redigir a mensagem, criar a tarefa nem contar visitas num estande.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - abordar-contato
    - atender-cliente
    - definir-feedback-de-cliente
    - definir-negociacao
    - definir-recurso-de-aprendizado
    - registrar-funil-da-expografia
---

# Diagnosticar funil

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# Cada funil tem a sua lista de páginas de recurso de aprendizado, que descrevem as etapas dele. Vazia, procure os recursos daquele funil na lista de recursos de aprendizado, proponha gravá-los aqui e, sem achar, peça-os e pare. Não invente as etapas.
# `Recursos de aprendizado do funil` é a lista da venda para empresas.
"Recursos de aprendizado do funil": []
"Recursos do funil de venda ao cliente final": []
"Recursos do funil de experiência do cliente": []
```

## Instruções

### Passo 1

Diga primeiro de que funil é o caso, por quem está do outro lado e pelo que a pessoa quer saber:

```mermaid
flowchart LR
  Q{O caso é?} -->|vender para uma organização| E[Venda para empresas]
  Q -->|vender a uma pessoa, para ela ou para presente| C[Venda ao cliente final]
  Q -->|como vai a relação com quem já é cliente| X[Experiência do cliente]
  Q -->|quantas pessoas pararam ou compraram num estande| R[registrar-funil-da-expografia]
```

A rede social é um canal, e não um funil: a mensagem direta de quem quer comprar é venda ao cliente final, e a de uma organização é venda para empresas.

Quando o caso cabe em dois funis, como a pessoa cliente que pergunta o preço de outro produto, diga a etapa em cada um, sem juntá-los. Sem saber qual é o funil, pergunte.

`registrar-funil-da-expografia` só existe com o plugin `retail` instalado. Sem ele, diga que o plugin falta.

### Passo 2

As etapas vêm só da lista de recursos do funil escolhido, nos parâmetros. Leia cada recurso, por `definir-recurso-de-aprendizado`, do plugin `opportunities`, ou direto na página dele sem o plugin, e use só as etapas que ele descreve.

Lista vazia: procure na lista de recursos de aprendizado do projeto os que descrevem aquele funil, diga quais usou e proponha gravá-los no parâmetro. Sem achar, ou com o recurso fora do workspace conectado, peça os recursos e pare. Abra os recursos a cada diagnóstico, mesmo que outra conversa já os tenha lido.

Quando dois recursos do mesmo funil dividem as etapas de modo diferente, diga a etapa em cada um, com o link, sem misturar as duas divisões. Não use as etapas de memória, as de outro funil nem as de outro negócio.

### Passo 3

Leia o que já aconteceu no caso, e não só a última mensagem. A negociação fica em `definir-negociacao`, e a reclamação, o elogio e a objeção de quem é cliente, em `definir-feedback-de-cliente`.

Escolha a etapa e justifique com a evidência disponível:

- Venda para empresas: o primeiro contato, a resposta recebida, o fit percebido, a objeção, a abertura para conversa, a negociação, a inscrição em andamento, a aprovação, a perda ou o acompanhamento que falta.
- Venda ao cliente final: a pergunta sobre preço, tamanho, prazo ou pagamento, a comparação com outro produto, o pedido de prova, a reserva, a desistência ou o silêncio depois da nossa resposta.
- Experiência do cliente: a compra, a entrega, o uso contado pela pessoa, a troca, a reclamação, o elogio, a volta para comprar ou a indicação a outra pessoa.

```mermaid
flowchart LR
  E{A evidência sustenta uma etapa?} -->|sim| A[Diga a etapa e a evidência]
  E -->|não| B[Diga que a etapa é incerta, o que falta e a próxima pergunta ou ação]
```

O funil, a etapa e a evidência entram na resposta final sempre que esta habilidade é usada, mesmo quando a entrega principal é só uma mensagem pronta para copiar e enviar. Na etapa incerta, diga também o que falta saber.

## Problemas comuns

### Etapa sem evidência

Se você escolher a etapa porque a conversa parece estar nela, a pessoa age sobre um diagnóstico que ninguém conferiu.

1. Aponte a evidência de cada etapa escolhida, como a resposta recebida ou a objeção.
2. Sem evidência, diga que a etapa é incerta e o que falta saber.
3. Sugira a pergunta ou a ação que destrava o diagnóstico.

### Etapa que só você leu

Se você entregar a mensagem pronta sem dizer a etapa, a pessoa não sabe por que aquela abordagem foi escolhida.

1. Ponha a etapa e a evidência na resposta final.
2. Faça isso mesmo quando a entrega é só o texto para enviar.

### Etapa de memória

Se você usar as etapas de um funil que não está nos recursos do negócio, o diagnóstico fala de um processo que ele não tem.

1. Leia os recursos do funil do caso.
2. Sem eles nos parâmetros, procure na lista de recursos de aprendizado. Sem achar, peça e pare.

### Etapa do funil errado

Se você usar as etapas da venda para empresas com uma pessoa que quer comprar para si, a próxima ação não serve para ela.

1. Diga de que funil é o caso antes de ler os recursos.
2. Leia só os recursos desse funil.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a organização respondeu que vai olhar o portfólio, em que etapa estamos?

O funil é o de venda para empresas, e li os recursos dele. A organização abriu a conversa e pediu material, sem confirmar nada, e a evidência é essa resposta de ontem. Estamos na etapa de abertura para conversa, antes da negociação. A próxima ação é mandar o portfólio.

### a Lia disse que gostou, mas não falou mais nada

A evidência é uma frase de interesse, sem pedido nem objeção. A etapa é incerta: falta saber se há abertura para conversa. A próxima pergunta é o que a Lia pretende fazer com o interesse.

### a cliente recebeu o vestido e contou que usou numa festa, em que ponto ela está?

O funil é o de experiência do cliente, e li os recursos dele. A evidência é o relato de uso, que ela mandou sem ninguém pedir. Na descrição do negócio, isso é a etapa de uso, antes da indicação. A próxima ação é agradecer e perguntar como o tecido se comportou.

## Casos-limite

- Os recursos do funil do caso não estão nos parâmetros nem na lista de recursos de aprendizado, ou estão fora do workspace conectado: peça-os e pare.
- Duas etapas cabem na mesma evidência: diga as duas, com o que falta para escolher.
- O pedido é só uma mensagem pronta: entregue a mensagem e, junto dela, a etapa e a evidência.

## Pegadinhas

- Uma curtida ou uma reação parece interesse de compra. Sozinha, ela não sustenta etapa nenhuma.
- Uma resposta educada parece avanço de etapa. Sem pedido, objeção ou abertura, a etapa é incerta.
- A mensagem pronta parece bastar como resposta. A etapa e a evidência vão junto dela.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
