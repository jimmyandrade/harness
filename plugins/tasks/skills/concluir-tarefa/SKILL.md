---
name: concluir-tarefa
description: Conclui uma tarefa depois de gravar nela a prova de cada item da definição de concluído. Usada quando a pessoa pede para concluir ou dar baixa numa tarefa, ou diz que ela já foi feita. NÃO serve para cadastrar ou revisar a tarefa, nem para varrer a lista.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - definir-tarefa
    - evoluir-habilidade
    - procurar-antes-de-perguntar
---

# Concluir tarefa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

A lista, o nome de cada propriedade e as opções de status vêm do mapeamento de dados do projeto, no workspace conectado. Este texto usa os conceitos: a definição de concluído, as evidências, o status, a data de conclusão e quem aprova. Se a lista não estiver nessa conexão, pare. Sem a tarefa indicada, peça.

Lista sem propriedade de evidências: proponha criar uma, de texto, e espere o sim. Sem ela, não conclua.

### Passo 2

Leia a definição de concluído, as evidências, as observações e os comentários da tarefa. Para cada item sem prova, procure nos registros relacionados e nos canais conectados, como `procurar-antes-de-perguntar` manda.

Prova é o que mostra o item feito: o registro, o comprovante, o e-mail ou a confirmação da pessoa, com a data. A memória, o prazo vencido e um registro parecido não provam. Fontes que divergem deixam o item sem prova, e a resposta mostra as duas.

### Passo 3

Grave nas evidências uma linha por item da definição de concluído, com o que prova, a data e o link da fonte, mantendo o que já está. Prova que está só noutra página, num e-mail ou na conversa é copiada como linha. Item sem prova ganha a linha `Falta:`, com o que falta e onde se confere. Dado sensível, como documento ou chave de pagamento, fica de fora.

### Passo 4

```mermaid
flowchart LR
  A{Todo item tem prova?} -->|sim| C[Grave o status concluído e a data em que o último item foi cumprido]
  A -->|não| B[Deixe o status e diga o que falta]
```

Quando outra pessoa aprova a tarefa e não há aprovação registrada, o pedido de concluir basta, e a resposta diz que a aprovação dela falta.

### Passo 5

Responda com as concluídas e as que ficaram abertas, cada uma com o link, a origem da prova e o que falta. Prova diferente da fonte que o item pede, como um e-mail no lugar do contrato, é dita.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Concluída sem prova na tarefa

Se você concluir porque a prova existe noutro lugar, quem abre a tarefa não sabe por que ela foi concluída.

1. Grave a linha nas evidências.
2. Só então mude o status.

### Item deixado de lado

Se você concluir com um item sem prova, a definição de concluído deixa de valer.

1. Grave o que há e a linha `Falta:`.
2. Deixe a tarefa aberta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### marque como concluída a tarefa de devolver a maquininha

Achei o e-mail de devolução e o comprovante de postagem, gravei uma linha para cada nas evidências e concluí com a data da postagem.

### dá baixa na tarefa do pagamento da feira

Havia o comprovante do pagamento, mas não a confirmação por escrito que um item pede. Gravei o comprovante e a linha `Falta:`, e a tarefa ficou aberta.

## Casos-limite

- Várias tarefas num pedido: cada uma é conferida e concluída por si.
- A tarefa já está concluída sem evidências: grave-as e não mude a data de conclusão.
- A tarefa não tem definição de concluído: siga `definir-tarefa` antes.

## Pegadinhas

- Um resumo ou um relatório de outra sessão diz que foi feita. Confira na fonte antes de gravar a linha.
- A prova na página relacionada parece suficiente. Ela conta depois de virar linha nas evidências da tarefa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
