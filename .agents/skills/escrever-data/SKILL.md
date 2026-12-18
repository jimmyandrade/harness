---
name: escrever-data
description: Escreve data e hora em qualquer texto no fuso da pessoa, com o dia da semana calculado, o período com início e fim e a data relativa resolvida. Usada sempre que uma resposta, tabela, mensagem ou agendamento traz data, hora, "hoje" ou "amanhã", mesmo sem dizer data. NÃO serve para criar o evento, contar prazo de regulamento nem escolher a data.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - evoluir-habilidade
---

# Escrever data

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fuso horário` é o fuso da pessoa, como `America/Sao_Paulo`. Vazio, use o fuso do computador.
"Fuso horário": ""
# `Formato da data com dia da semana` é o formato de uma data que leva o dia da semana.
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Antes de dizer "hoje", "ontem" ou comparar com um prazo, leia por comando a data e a hora locais, no `Fuso horário`.

Uma data ou hora em UTC, como a do `gh`, de uma API ou de um comprovante, entra no texto no `Fuso horário`, com o dia local. O dia nunca se lê direto do carimbo: 01h00 em UTC ainda é o dia anterior no Brasil.

### Passo 2

Toda data escrita com dia da semana, em qualquer texto, tem o dia calculado antes de escrever, no `Formato da data com dia da semana`. Calcule pelo script de dia da semana do core. Sem comando, conte a partir de uma data de dia conhecido e avance pelo resto da divisão por 7.

Nunca deduza o dia de cabeça nem o copie de uma mensagem anterior. Ao achar um dia errado, corrija na hora e diga qual era o certo.

### Passo 3

Uma tabela com o período de um evento, uma feira, uma inscrição ou um compromisso tem uma coluna de início e outra de fim, nunca uma só de dias, como "19 e 20/12". Uma data única se repete nas duas. A data segue a fonte, com o ano quando cruza o ano ou é ambígua, e o dia da semana só entra calculado.

Um texto que trata de mais de uma data, como uma edição de feira e uma confraternização, separa cada data num parágrafo ou marcador próprio, em qualquer canal. A ordem vai da data mais próxima para a mais distante, e cada uma leva o dia da semana calculado.

### Passo 4

Um pedido com data relativa, como "hoje" ou "amanhã", se resolve pela data e hora da pessoa no momento da mensagem, lidas por comando.

```mermaid
flowchart LR
  A{Hora local da mensagem} -->|entre 00h00 e 05h59| B[Diga as duas datas, com o dia da semana, e pergunte qual vale]
  A -->|fora desse intervalo| C[Resolva sem perguntar]
```

Entre 00h00 e 05h59, a pessoa pode estar no dia anterior e chamar de "amanhã" o dia que já começou: pergunte antes de agendar, enviar ou gravar. Se o texto a enviar cita um dia, como "no domingo", confira se ele combina com a data escolhida.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Dia lido do carimbo em UTC

Se você ler o dia direto de um carimbo em UTC, o merge das 22h de uma segunda vira terça na resposta.

1. Converta o instante para o `Fuso horário`.
2. Só então escreva o dia.

### Dia da semana de cabeça

Se você escrever o dia da semana sem calcular, ou copiá-lo de uma mensagem anterior, a pessoa marca o compromisso no dia errado.

1. Calcule pelo script.
2. Corrija na hora o dia errado que achar, e diga o certo.

### Período numa coluna só

Se você escrever "19 e 20/12" numa coluna, a tabela não ordena nem filtra pelo fim.

1. Separe em início e fim.
2. Repita a data única nas duas.

### Datas misturadas na mesma frase

Se você escrever "a feira é em 19 e 20/12 e a confraternização, em 05/12" numa frase só, e com a data mais distante primeiro, a pessoa lê duas datas sem separação e na ordem contrária à do calendário.

1. Faça um parágrafo ou marcador por data.
2. Ponha primeiro a data mais próxima de hoje.
3. Calcule o dia da semana de cada data antes de escrever.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quando foi mesclado o PR?

O `gh` trouxe 01h12 em UTC de 2 de dezembro. No fuso da pessoa, foi às 22h12 de terça-feira, 01/12/2026, e a resposta disse isso.

### agenda pra amanhã às 10h, mandado à 01h30

A mensagem chegou de madrugada. Mostrei quarta-feira, 02/12/2026, e quinta-feira, 03/12/2026, e perguntei qual valia antes de criar o evento.

## Casos-limite

- O texto não tem dia da semana: o script não é preciso, mas o fuso continua valendo.
- A fonte traz a data sem ano e o período cruza o ano: escreva o ano.
- O evento é em outro fuso: converta para o fuso do evento antes de calcular o dia, e diga o fuso.
- Não há comando na ferramenta: conte a partir de uma data de dia conhecido.

## Pegadinhas

- O dia de um carimbo do `gh` parece o dia da pessoa. Ele é UTC, e no Brasil a noite já é o dia seguinte.
- O dia da semana que outra mensagem trouxe parece conferido. Ele pode estar errado, e a cópia repete o erro.
- "Amanhã" dito de madrugada parece o dia seguinte ao do relógio. Para quem ainda não dormiu, é o dia que já começou.
- Seguir a ordem em que os assuntos surgiram na conversa parece natural. A ordem das datas no texto é a do calendário, da mais próxima para a mais distante.

## Scripts disponíveis

- `python3 .agents/scripts/weekday/weekday.py <AAAA-MM-DD>...`: o dia da semana de cada data, no Passo 2. Com `--extenso`, a data por extenso. Num projeto que instala o core, o script fica em `node_modules/harness/.agents/scripts/weekday/`.
- `TZ=<Fuso horário> date '+%Y-%m-%d %H:%M %A'`: a data e a hora locais, nos Passos 1 e 4.

1. Leia a data e a hora locais, converta cada carimbo para o fuso e calcule o dia da semana de cada data antes de escrever.
