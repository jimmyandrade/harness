---
name: relato-de-status-da-tarefa
description: Formato do relato de status das tarefas, com o placar, uma tabela por bloco e a correção de um relato anterior errado.
metadata:
  version: "0.1.1"
---

## Contexto

Use este modelo para escrever o relato de status de tarefas, venha ele de uma habilidade ou de outra rotina, com ou sem status pedido. A habilidade `sincronizar-status-da-tarefa` lê este modelo no Passo 5, depois de montar os blocos.

## Formato

### Relato do que foi feito

- <status final>: <chave, link da tarefa e link do PR, montados do status que o retorno trouxe>
- Não feitas: <o motivo e o status real>
- Não mexi: <o motivo>

Um bloco por status final, e depois as não feitas e as não mexi.

### Placar

- <bloco>: <contagem>

Uma linha por bloco.

### Tabela de cada bloco

| Tarefa | Título curto | PR | <Etiquetas ou motivo> |
| --- | --- | --- | --- |
| <link da tarefa> | <título curto> | <link do PR> | <etiquetas, no panorama sem status, ou uma frase com o motivo, nos três blocos do panorama por status> |

## Estilo

- Número sem título não se reconhece: nunca liste só os números.
- Se um relato anterior desta conversa trouxe estado ou número errado, a primeira frase corrige: o que foi dito e o que é o certo.
