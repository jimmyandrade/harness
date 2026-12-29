---
name: corrigir-mensagem-enviada
description: Corrige uma mensagem de WhatsApp que já foi enviada, editando-a dentro do prazo de 15 minutos e marcando a palavra corrigida, ou oferecendo manter a mensagem ou mandar outra quando o prazo passou. Usada quando a pessoa pede para corrigir, editar ou consertar uma mensagem já enviada. NÃO serve para escrever a mensagem, enviar uma nova nem apagar mensagem.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  related:
    - enviar-mensagem-no-whatsapp
    - usar-whatsapp-web
    - evoluir-habilidade
---

# Corrigir mensagem enviada

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Para corrigir uma mensagem já enviada, edite-a e marque a palavra corrigida com um asterisco no fim, como `Chegaremos*`. Não mande outra mensagem só para corrigir. A edição também pede o sim da pessoa, depois de mostrada.

### Passo 2

O WhatsApp só deixa editar nos primeiros 15 minutos depois do envio. Antes de prometer a edição, leia o relógio por comando, confira o horário da mensagem e abra o menu dela.

Sem o item Editar, ou passado esse prazo, diga que a edição não é mais possível. A pessoa escolhe entre manter a mensagem e mandar uma nova com a correção, enviada só com o sim ao texto. Apagar para todos também só com o sim.

### Passo 3

Mostre o texto da correção como `enviar-mensagem-no-whatsapp` manda e, depois de editar, leia a conversa de novo e confirme que a mensagem aparece corrigida. A sessão que só rascunha entrega o texto, e a dona do WhatsApp Web edita, como `usar-whatsapp-web` manda.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Edição prometida fora do prazo

Se você prometer editar uma mensagem sem conferir o horário dela, a pessoa espera a correção e o menu não oferece Editar.

1. Compare o horário da mensagem com o relógio de agora e abra o menu dela.
2. Passados 15 minutos, ou sem o item Editar, diga que a edição não é mais possível.
3. Deixe a escolha entre manter e mandar outra com a pessoa, e não apague sem o sim.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### escrevi chegamos, mas a gente ainda não chegou

Mostrei a edição "Chegaremos*" e editei depois do sim, sem outra mensagem.

### a saudação que mandei às 18h44 saiu fora do vocabulário, edita

O relógio marcava 19h03 e o menu da mensagem não tinha Editar. Disse que a edição não era mais possível e pedi a escolha entre manter a mensagem e mandar uma nova com a correção. Não apaguei nem enviei nada.

## Casos-limite

- A mensagem a corrigir tem mais de 15 minutos: não há edição. Pergunte se mantém ou manda outra, e não apague sem o sim.
- A correção troca mais que uma palavra: a edição marca cada palavra corrigida com um asterisco no fim.

## Pegadinhas

- Corrigir parece sempre possível editando. A edição some do menu depois de 15 minutos, e o menu aberto é a prova.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
