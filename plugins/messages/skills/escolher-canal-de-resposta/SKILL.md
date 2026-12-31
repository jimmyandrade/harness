---
name: escolher-canal-de-resposta
description: Escolhe o canal, a conta e a forma de mandar um produto na resposta a um contato. Usada quando não está claro por onde responder ou retomar uma conversa. NÃO serve para escrever, enviar nem registrar a mensagem.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-negociacao
    - redigir-mensagem-para-uma-pessoa
    - definir-link-rastreavel
    - escrever-link
---

# Escolher canal de resposta

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Modelo da decisão` é o modelo, mais barato que o da sessão, do subagente que escolhe o canal. Vazio, a própria sessão escolhe.
"Modelo da decisão": "haiku"
```

## Instruções

Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

Junte os fatos, das fontes e do que a pessoa contou: por onde chegou a última mensagem do contato, em que conta, da empresa ou pessoal de alguém do time, quando, e o que vai na resposta. O registro da conversa segue `definir-negociacao`.

Não deduza o canal. Sem saber por onde a pessoa escreveu por último, pergunte.

### Passo 2

Com `Modelo da decisão` preenchido e ferramenta de subagente com escolha de modelo, delegue a escolha do Passo 3 a um subagente nesse modelo, uma vez. Ele não vê a conversa: mande os fatos do Passo 1 e as regras do Passo 3, sem telefone, e-mail nem outro dado que a escolha não usa. Sem a ferramenta, ou se ele falhar, escolha você.

### Passo 3

- Responda no canal da última mensagem do contato, sem levar a pessoa a outro.
- Mensagem que chegou ao perfil ou número pessoal de alguém do time: chame a pessoa pela conta da empresa na mesma rede e diga que está retomando o contato. Sem conta da empresa nessa rede, pergunte.
- Conversa parada: outro canal só como complemento, depois de dizer há quanto tempo se espera.
- Produto: use o recurso nativo do canal que mostra o produto do catálogo na conversa, quando a conta e a tela em uso o oferecem. Sem ele, mande o link da página do produto na loja, como `escrever-link` manda.
- Foto de produto nunca vai sozinha: por ela, a pessoa não chega ao produto. Cada produto citado leva o próprio link direto, já na variante do tamanho dela e com o rastreio de `definir-link-rastreavel`, do plugin `content`. A prévia do link já mostra a foto. O link da coleção é complemento e não substitui o do produto. Vale também quando a pessoa pediu fotos ou a gente as prometeu.

### Passo 4

Confira a escolha contra os fatos e responda com o canal, a conta, a forma do produto e o motivo em uma frase. O texto segue `redigir-mensagem-para-uma-pessoa`.

## Problemas comuns

### Resposta pelo canal mais fácil

Se você responder por onde a sessão consegue enviar, a pessoa não acha a conversa e recebe um contato que parece novo.

1. Volte ao canal da última mensagem dela.
2. Sem acesso a ele, entregue o texto para quem tem.

### Recurso nativo presumido

Se você prometer mandar o produto pelo catálogo sem olhar a tela, o botão não existe e o envio para.

1. Procure o recurso na conta e na tela em uso.
2. Sem ele, mande o link.

### Foto de produto sem link

Se você anexar a foto do produto, mesmo com o link da coleção na mensagem anterior, a pessoa gosta da peça e não tem onde clicar.

1. Troque cada foto pelo link direto do produto, um por mensagem, com o nome dele.
2. Confira na tela que a prévia do link mostra o produto certo.
3. A foto já saiu: pare o envio, avise quem opera a sessão e combine a correção antes de mandar mais mensagens.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a Ana Souza cobrou a bolsa no perfil pessoal do Caio

Canal: Instagram, pela conta da empresa, dizendo que retomava o contato. A tela não mostrava o envio pelo catálogo, então foi o link da loja.

## Casos-limite

- A pessoa escreveu em dois canais no mesmo dia: vale a mensagem mais recente.
- A pessoa pediu outro canal: o pedido dela vale.

## Pegadinhas

- O número salvo na conta da empresa parece indicar uma conversa ali. Contato salvo não é conversa.
- Enviar produto pela API de mensagens parece servir para retomar contato. Ela só responde quem escreveu primeiro, dentro de uma janela de tempo.

- Digitar um link na caixa do Instagram parece igual a colar. Ao digitar, o texto entre dois sublinhados vira itálico e os sublinhados somem, o que quebra `utm_source` e os outros parâmetros. Cole o texto inteiro, compare a caixa com o aprovado e confira o endereço do link depois do envio.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
