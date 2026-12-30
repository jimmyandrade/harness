---
name: enviar-comprovante-de-pagamento
description: Escolhe o canal do comprovante de pagamento, acha o endereço que a organização já mandou e envia o arquivo depois do sim. Usada quando a pessoa pagou algo e o comprovante precisa chegar a quem cobrou, mesmo sem dizer comprovante. NÃO serve para registrar o pagamento, lançar a despesa nem escrever o resto da mensagem.
metadata:
  author: jimmyandrade
  version: "0.2.1"
  related:
    - anexar-arquivo-no-whatsapp
    - enviar-email
    - evoluir-habilidade
    - enviar-mensagem-no-whatsapp
    - rotular-conversa
---

# Enviar comprovante de pagamento

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Canal do comprovante` é `e-mail na mesma conversa` (e-mail em resposta à organização, com o arquivo anexado; o WhatsApp só avisa), `WhatsApp` (arquivo na conversa) ou `e-mail e WhatsApp` (nos dois).
"Canal do comprovante": "WhatsApp"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

O comprovante de pagamento segue `Canal do comprovante`. O e-mail do comprovante é o que a organização já mandou para o pagamento, inclusive uma chave Pix em forma de e-mail: a mensagem diz para onde o comprovante vai, sem perguntar se o endereço serve. Pergunte só quando a conversa e o cadastro não trazem nenhum e-mail.

### Passo 2

O e-mail sai por `enviar-email`, com o arquivo anexado e o sim da pessoa, e o WhatsApp só avisa que foi por e-mail e pede a confirmação. Com `e-mail e WhatsApp`, o arquivo vai também na conversa, antes do aviso. Sem conversa de e-mail com a organização, mande o arquivo no WhatsApp e diga isso.

O arquivo no WhatsApp segue `anexar-arquivo-no-whatsapp`, e o texto que o acompanha segue `enviar-mensagem-no-whatsapp`.

### Passo 3

Depois do envio, rotule a conversa do e-mail do comprovante, seguindo `rotular-conversa`, e diga o rótulo que ficou.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### E-mail do comprovante perguntado

Se você perguntar à organização se o e-mail que ela mandou para o pagamento serve para o comprovante, repete o que ela já disse e atrasa a formalização.

1. Use o e-mail que a organização mandou, inclusive uma chave Pix em forma de e-mail.
2. Diga na mensagem para onde o comprovante vai.
3. Pergunte só quando a conversa e o cadastro não trazem nenhum e-mail.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### paguei o estande, manda o comprovante pra organização

A organização mandou a chave Pix `financeiro@feira.com.br`. Com `Canal do comprovante` em `e-mail na mesma conversa`, mostrei o e-mail com o comprovante anexado e, depois do sim, enviei por `enviar-email`. No WhatsApp, avisei que o comprovante foi para esse endereço e pedi a confirmação.

## Casos-limite

- A conversa e o cadastro não trazem nenhum e-mail: pergunte para onde mandar.
- Não há conversa de e-mail com a organização: mande o arquivo no WhatsApp e diga isso.

## Pegadinhas

- Uma chave Pix em forma de e-mail parece só um destino de pagamento. Quando a organização a mandou para pagar, o comprovante vai para esse endereço, e perguntar se ele serve repete o que ela já disse.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
