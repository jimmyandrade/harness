---
name: tabela-de-migracao
description: Formato da tabela que mostra, antes da migração de uma habilidade legada, o destino de cada trecho da página e o que fica de fora.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo na `migrar-habilidade-legada`, para a pessoa escolher o destino antes de qualquer mudança.

## Formato

```markdown
| Página | Trecho | Destino | Motivo |
|---|---|---|---|
| [<nome da página>](<link>) | <o que o trecho manda fazer> | <habilidade a evoluir, habilidade nova, modelo de saída, parâmetro do projeto ou fonte de dados> | <por que vai para lá> |
| [<nome da página>](<link>) | <trecho> | fica de fora | <por que não migra> |

**Habilidades e modelos novos**

- `<nome>`: <responsabilidade em uma frase>.

**Não conferido:** <histórico, comentários ou habilidade que não foi lida, ou `nada`>.
```

## Estilo

Uma linha por regra, e não por parágrafo da página. O trecho diz o que ele manda fazer, com palavras que a pessoa reconhece na página. Toda regra da página aparece, inclusive a que já está coberta, com a habilidade que a cobre.
