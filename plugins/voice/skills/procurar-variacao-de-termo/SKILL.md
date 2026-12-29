---
name: procurar-variacao-de-termo
description: Use essa habilidade sempre que alguém perguntar se um termo do vocabulário do tom de voz faltou, ou quais variações de gênero, número ou grafia de um termo foram cadastradas, mesmo sem dizer variação, plural ou feminino. NÃO use para cadastrar ou atualizar o termo, escrever o texto da marca, nem inventar uma forma que a pessoa não pediu.
metadata:
  author: jimmyandrade
  version: "0.5.3"
  related:
    - definir-vocabulario
    - evoluir-habilidade
---

# Procurar variação de termo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

A pessoa quer saber se um termo faltou, ou quais formas de um termo já estão no vocabulário. O idioma é o do texto inteiro da comunicação, não o do arquivo à mão. Sem idioma ou sem termo, pare e peça. Esta habilidade só lê. O cadastro segue `definir-vocabulario`.

```mermaid
flowchart LR
  A{Pedido?} -->|faltou ou quais variações| B[Esta habilidade]
  A -->|cadastrar ou atualizar| C[definir-vocabulario]
```

### Passo 2

Liste as formas a pesquisar. Para a pergunta se um termo faltou, a forma é esse termo. Para as variações de um termo, as formas são plural, singular, feminino, masculino e outra grafia, quando a palavra tiver. Pontuação e emoji não têm essa variação.

### Passo 3

Pesquise cada forma com a consulta de Scripts disponíveis. Com terminal, rode o comando. Sem terminal, chame a ferramenta do servidor `vocabulary`. Sem os dois, como num agente sem terminal, pare. Diga que a consulta roda numa ferramenta de código com o projeto aberto. Não leia o vocabulário de memória.

Outra caixa é o mesmo termo. Acento, plural, gênero e outra palavra do mesmo assunto são linhas próprias, cada uma com o próprio estado. A mesma grafia pode ter uma linha por conjunto de tags. Quando o pedido tem contexto, como a pessoa, o canal ou o evento, passe as tags dele na consulta. Sem tags, a consulta devolve a linha sem tags, e a linha de outro contexto só aparece com a tag dele.

### Passo 4

Responda forma por forma.
Diga quais estão cadastradas e se a gente usa, evita ou não usa cada uma. Evite só perguntar qual é o "estado" da palavra, pois nem sempre o usuário entende esse jargão.
Uma forma com mais de uma linha em `rows` responde cada linha, com as tags e se a gente usa, evita ou não usa.
Se a ausente é variação de um termo que já está, diga isso também.

Sugira o cadastro das ausentes e pergunte se a gente usa, evita ou não usa cada uma. Evite só perguntar qual é o "estado" da palavra, pois nem sempre o usuário entende esse jargão.
Não grave nessa resposta.
Não copie o estado do termo vizinho.
Quando a pessoa escolher, o cadastro e o `related` entre as linhas seguem `definir-vocabulario`.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Variação sem dizer quais faltam

Se você disser que todas as formas entraram, ou gravar as ausentes com o estado do termo novo, a pessoa não diz se usa, evita ou não usa.

1. Pesquise cada forma de gênero, número e grafia.
2. Diga quais estão cadastradas e quais não estão.
3. Sugira o cadastro das ausentes e pergunte se a gente usa, evita ou não usa cada uma. Evite só perguntar qual é o "estado" da palavra, pois nem sempre o usuário entende esse jargão.
Não grave nessa resposta.

### Variação que faltou

Se você disser que a variação já está, ou gravar o ponteiro para um termo ausente, a pessoa não diz se usa, evita ou não usa essa forma.

1. Diga que o termo não existe.
2. Sugira o cadastro e pergunte se a gente usa, evita ou não usa. Evite só perguntar qual é o "estado" da palavra, pois nem sempre o usuário entende esse jargão.
3. Só depois do cadastro o `related` aponta de uma linha para a outra.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Quais variações de casa e moradias?

Casa e moradias acabaram de entrar. Pesquisei casas e moradia. Nenhuma das duas estava. Disse isso e perguntei se a gente usa, evita ou não usa cada uma. Não gravei.

### Faltou casas?

A busca não achou casas. Casa já estava. Disse que casas não existe, que é o plural de casa, e sugeri o cadastro. Não gravei.

## Casos-limite

- A pessoa pergunta se um termo faltou e ele não existe: diga isso e sugira o cadastro.
- A pessoa pergunta as variações de um termo que acabou de entrar: diga quais estão e quais não estão.
Sugira o cadastro das ausentes e pergunte se a gente usa, evita ou não usa. Evite só perguntar qual é o "estado" da palavra, pois nem sempre o usuário entende esse jargão.
- A forma só muda a caixa: é o mesmo termo. Diga que ele já está.
- A forma só muda o acento: é outro termo. Pesquise e diga se ele está.
- A pessoa responde se usa, evita ou não usa as formas ausentes: siga `definir-vocabulario`.
- Sem terminal e sem o servidor `vocabulary`: pare. Não responda de memória.

## Pegadinhas

- Uma variação ausente parece já ligada pela palavra vizinha. Ela não existe até ser cadastrada. `related` não a cria.
- O termo que acabou de entrar parece levar as variações junto. Cada forma só está se a consulta achar a linha dela. A ausente espera a pessoa dizer se a gente usa, evita ou não usa.
- Roles e rolês parecem a mesma palavra sem acento. O acento muda a palavra, como o cedilha muda casa e caça. São duas linhas.

## Scripts disponíveis

- `node node_modules/harness/vocabulary/dist/cli.js lookup --language <idioma> --term <termo>` lê um termo e devolve se ele existe e a linha guardada.
- `node node_modules/harness/vocabulary/dist/cli.js lookup-terms --language <idioma> --term <forma> --term <forma>` lê todas as formas de uma vez, na ordem enviada, e devolve `results` com o que `lookup` devolve para cada uma.
- `--glossary`, antes do comando, aponta outro vocabulário.
- `lookup_term` e `lookup_terms`, no servidor `vocabulary`, fazem as mesmas consultas quando não há terminal.

1. Com terminal, rode `lookup-terms` com todas as formas numa chamada só.
2. Sem terminal, chame `lookup_terms` com os mesmos campos.
3. Sem terminal e sem o servidor `vocabulary`, pare.
