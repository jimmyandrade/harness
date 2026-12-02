---
name: gravar-texto-no-notion
description: Use essa habilidade sempre que for gravar texto numa propriedade ou no corpo de uma página do Notion, para que o valor em reais e o resto do texto saiam legíveis, mesmo sem dizer formatação. NÃO use para decidir o que gravar, criar banco ou propriedade, anexar arquivo nem editar uma página que a sincronização escreve.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - evoluir-habilidade
---

# Gravar texto no Notion

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Antes de gravar, confira se a página é escrita pela sincronização do repositório, como a de uma habilidade, a de um modelo de saída ou a das instruções do projeto. Essa página não se edita no Notion: a mudança vai no repositório.

### Passo 2

Todo texto gravado no Notion, numa propriedade ou no corpo, escreve o cifrão de um valor com barra invertida, como `R\$ 62,87`. O Notion lê o trecho entre dois cifrões sem barra como fórmula, e o texto sai ilegível.

### Passo 3

Releia o campo depois de gravar um texto com valor em reais. Se o trecho virou fórmula, grave de novo com a barra.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Valor que virou fórmula

Se você gravar "de R$ 10 a R$ 20" sem barra, o Notion mostra uma fórmula entre os dois cifrões, e o texto some.

1. Escreva `R\$` em cada valor.
2. Releia o campo depois de gravar.

### Página da sincronização editada

Se você editar no Notion a página de uma habilidade, a próxima sincronização apaga a mudança.

1. Mude o arquivo no repositório.
2. Deixe a sincronização escrever a página.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### anota na negociação que a taxa vai de R$ 150 a R$ 300

Gravei "a taxa vai de R\$ 150 a R\$ 300" e reli a propriedade: os dois valores apareceram como texto.

## Casos-limite

- O texto tem um só cifrão: a barra continua, para o próximo valor não fechar uma fórmula.
- A propriedade é de número: grave o número, sem cifrão.
- O valor vai num bloco de código: o Notion não lê fórmula ali, e a barra apareceria no texto.

## Pegadinhas

- Um texto com valores em reais parece seguro para colar no Notion. Dois cifrões na mesma linha viram uma fórmula.
- A página de uma habilidade no Notion parece editável como qualquer outra. A sincronização a reescreve.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
