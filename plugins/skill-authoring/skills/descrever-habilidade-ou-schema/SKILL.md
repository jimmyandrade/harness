---
name: descrever-habilidade-ou-schema
description: Escolhe o nome e redige, corrige e testa se a descrição de uma skill, das instruções do projeto ou de um schema dispara, em subdisparo, sobredisparo, paráfrase ou tópico sem relação. Usada quando o nome ou a descrição é o assunto, mesmo sem dizer descrição. NÃO serve para escrever o corpo da skill, avaliar a qualidade da saída, descrever produto nem gravar a página no Notion.
metadata:
  author: jimmyandrade
  version: "0.24.1"
  related:
    - criar-commit
    - criar-pull-request
    - evoluir-habilidade
    - revisar-habilidade
    - testar-habilidade
  aliases:
    - otimizar-descricao
    - descrever-habilidade
    - descrever-habilidade-e-schema
---

# Descrever habilidade ou schema

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Tokens do catálogo": 100
"Caracteres da descrição": 1024
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Exija a descrição atual, ou o aviso de que ainda não existe, e as consultas da pessoa. Se faltar algum, peça. Não invente consulta.

```mermaid
flowchart LR
  A{O que descrever?} -->|habilidade| B[Descrição de catálogo]
  A -->|schema| C[Reescreve e mantém cada fato]
  A -->|instruções do projeto| D[Descrição que dispara em toda tarefa]
```

Nas instruções do projeto, a descrição fica no frontmatter e segue as regras de uma habilidade. Ela dispara em qualquer tarefa do espaço de trabalho, e o `NÃO serve para` cobre a mudança das próprias instruções.

No schema, leia a descrição que já está. Reescreva juntando o fato novo. Cada fato que já estava permanece, na descrição do schema e na de cada propriedade. Não substitua por uma frase mais curta. Na habilidade, a descrição segue o Passo 2. No schema, a descrição diz o que a fonte é. Sem descrição anterior, escreva a primeira com o fato que a pessoa passou.

O nome do banco e o nome da propriedade, inclusive o antigo, não entram na descrição. O nome antigo fica no mapeamento.

### Passo 2

Escreva sempre em terceira pessoa. A descrição entra no prompt do sistema, e um ponto de vista misturado atrapalha a escolha da skill. `Use essa habilidade sempre que` e `NÃO use para` são imperativo e não entram. A primeira frase diz o que a skill faz, com o verbo, como `Abre` ou `Define`. `Usada quando` vem depois e não abre a descrição.
Fale da intenção de quem pede, não da mecânica interna. Liste os contextos em que a skill vale, inclusive quando a pessoa não nomeia o domínio. Quando há o que ficar de fora, feche com `NÃO serve para`.
Não repita o nome da skill. No Notion, Usar automaticamente carrega os gatilhos da propriedade Descrição. O roteador decide por esse texto se carrega a skill. O procedimento fica no corpo, para não repetir instrução em cada conversa. Exemplo de prompt fica em `Exemplos de entrada e saída`.

O nome da skill também é catálogo. Escreva-o no idioma da skill e depois em kebab-case ASCII: sem acento, de 1 a 64 caracteres, só letras minúsculas, dígitos e hífen, sem hífen no começo, no fim nem repetido. O nome é igual à pasta da skill.
A primeira palavra é o verbo e as seguintes formam a entidade, com quantas palavras ela precisar. Para saber se algo já existe, o verbo é `procurar`. Cadastrar, revisar e editar a mesma entidade usam `cadastrar`, numa skill só. Só criar usa `criar` e só revisar usa `revisar`. Skill antiga com `definir-` mantém o nome até ser renomeada, e o nome antigo entra em `metadata.aliases`. Venda ou despesa usa `lancar`, e `lançar` vira `lancar`. Outro trabalho usa outro verbo. Apagar, excluir e deletar não ganham skill.
Quando o escopo da skill, de um script ou de um workflow muda, o nome muda junto e descreve o escopo atual. Renomear a skill segue `evoluir-habilidade`: o nome antigo fica em `metadata.aliases` e a mudança não quebra.

### Passo 3

Mantenha a descrição curta: algumas frases ou um parágrafo curto. O limite do formato é `Caracteres da descrição`. Nome e descrição, juntos, não passam de `Tokens do catálogo`. Se passar, corte a mecânica e mantenha o gatilho e o `NÃO serve para`.

### Passo 4

O teste de disparo garante que a skill carregue nos momentos certos. Peça as consultas. Não invente.
Deve disparar: a tarefa óbvia e o pedido parafraseado, a mesma intenção em outras palavras. Na paráfrase, varie o quanto a pessoa nomeia o domínio, o detalhe e o número de passos.
Não deve disparar: o tópico sem relação e o quase-acerto cuja tarefa a skill não cobre. Se o propósito inclui essa tarefa, o quase-acerto muda para o lado que deve disparar.
No total, cerca de 20 consultas, 8 a 10 de cada lado, já com esses quatro tipos.
Grave cada uma no array `evals` de `evals/evals.json`, com `id`, `prompt`, `expected_output`, `files` e `should_trigger`. `files` fica vazio quando não há arquivo. O prompt é a consulta. `should_trigger` diz se deve disparar. O resultado esperado descreve, para uma pessoa, se a skill é carregada ou não.
Prompt real traz contexto pessoal, detalhe, linguagem casual, abreviação ou erro de digitação. Um pedido simples de um passo pode não disparar mesmo com a descrição certa, porque o agente resolve com ferramenta básica. Não estique a descrição para perseguir esse pedido.

### Passo 5

Separe cerca de 60% para treino e 40% para validação. Os dois lados entram nos dois grupos, na mesma proporção. Embaralhe uma vez e mantenha o recorte.
No mesmo array, marque `split` como `train` ou `validation`. Não crie outro arquivo de eval.

### Passo 6

Rode cada consulta 3 vezes, em contexto limpo. Disparou se o agente carregou a skill. Não disparou se seguiu sem consultá-la. A taxa é a fração das rodadas em que disparou.
Passa se `should_trigger` é verdadeiro e a taxa passa de 0,5, ou se é falso e a taxa fica abaixo de 0,5.
A rodada se repete. Proponha um script testado uma vez. Com o aceite, grave em `scripts/` quando só esta skill usa, ou em `.agents/scripts/<nome>/` quando várias usam, e passe a chamá-lo. A detecção depende do cliente. Se o cliente permitir, pare assim que a skill for carregada ou o trabalho começar sem ela.

### Passo 7

Avalie treino e validação. Só a falha do treino guia a mudança. A validação fica de fora da revisão.
Subdisparo: a skill não carrega quando deveria, a pessoa liga ela à mão, ou pergunta quando usar. Acrescente detalhe e nuance, inclusive o termo técnico. Não copie palavra casual da consulta que falhou: cubra a categoria.
Sobredisparo: a skill carrega em consulta sem relação, a pessoa desliga ela, ou o propósito confunde. Aperte o `NÃO serve para` e seja específico.
Se travar, mude a estrutura da frase. Confira os limites do Passo 3.
Resultado inconsistente, falha de chamada e correção da pessoa ficam em `evoluir-habilidade`.
Repita até o treino passar ou a melhora parar. Cinco rodadas costumam bastar. Se não melhorar, a consulta pode estar fácil, difícil ou mal rotulada.
Escolha a rodada com a maior taxa de acerto na validação. Pode ser uma rodada anterior.

### Passo 8

Grave a descrição escolhida na skill. Confira os limites do Passo 3. Teste à mão alguns prompts. Para um teste mais firme, peça 5 a 10 consultas novas, dos dois lados, fora desta otimização, e rode o script.
A qualidade da saída fica em `testar-habilidade`. A revisão que só sinaliza fica em `revisar-habilidade`.
Antes de aceitar, confira:

1. A descrição está sempre em terceira pessoa e abre com o que a skill faz. `Usada quando` vem depois e não abre a descrição. `Use essa habilidade sempre que` não entra. Não repete o nome da skill nem traz exemplo de prompt.
2. Cobre o caso em que a pessoa não nomeia o domínio.
3. Quando há o que ficar de fora, fecha com `NÃO serve para`.
4. Cabe em `Caracteres da descrição`, e nome mais descrição cabem em `Tokens do catálogo`.
5. O treino passa, ou a melhora parou e a validação escolheu a rodada.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Descrição de schema substituída

Se você trocar a descrição do schema por uma frase nova, o fato que já estava sai.

1. Leia a descrição que já está, no schema e em cada propriedade.
2. Reescreva com o fato novo e com cada fato que já estava.
3. Não apague o que a frase já nomeava.

### Descrição que fala com o agente

Se você exigir `Use essa habilidade sempre que` no começo, ou fechar com `NÃO use para`, a descrição fala no imperativo.

1. A descrição fica sempre em terceira pessoa. `Use essa habilidade sempre que` é imperativo e não entra.
2. Diga em `Usada quando` a intenção de quem pede, depois da frase que diz o que a skill faz.
3. Mantenha o `NÃO serve para` quando há o que deixar de fora. Não repita o nome da skill. O exemplo de prompt fica no corpo.

### Descrição de implementação

Se você descrever a mecânica interna, o agente não casa com o pedido da pessoa.

1. Troque pela intenção de quem pede.
2. Inclua o caso em que a pessoa não nomeia o domínio.

### Descrição larga demais

Se você omitir `NÃO serve para`, a skill carregar em consulta sem relação, a pessoa desligar ela, ou o propósito confundir, a skill dispara fora do escopo.

1. Feche com o que fica de fora e seja específico.
2. Teste com o quase-acerto que não deve disparar.

### Subdisparo

Se você vir a skill fora quando deveria carregar, a pessoa ligando ela à mão, ou uma pergunta sobre quando usar, a descrição está curta demais.

1. Acrescente detalhe e nuance.
2. Inclua o termo técnico que a pessoa usa.
3. Deixe de fora a palavra casual da consulta que falhou. Cubra a categoria.

### Teste genérico

Se você testar com um prompt como "processe estes dados", ou inventar a consulta, o disparo não reflete o pedido real.

1. Peça o prompt que a pessoa escreveria.
2. Não invente essa consulta.

### Consulta fácil demais

Se você testar só a tarefa óbvia, ou deixar de fora o tópico sem relação, o teste não mostra se a skill carrega nos momentos certos.

1. No lado que deve disparar, inclua a tarefa óbvia e o pedido parafraseado.
2. No lado que não deve, inclua o tópico sem relação e o quase-acerto que a skill não cobre.
3. Peça essas consultas. Não invente.

### Palavra da falha

Se você copiar para a descrição uma palavra da consulta que falhou, a descrição acerta essa frase e falha na seguinte.

1. Tire a palavra específica.
2. Cubra a categoria que a consulta representa.
3. Meça de novo na validação, sem usá-la para reescrever.

### Validação na revisão

Se você reescrever a descrição olhando a validação, a descrição gruda nesse conjunto.

1. Reescreva só com falha do treino.
2. Deixe a validação para escolher a rodada.

### Eval separado

Se você gravar as consultas de disparo em outro arquivo, o caso sai do padrão.

1. Grave no array `evals` de `evals/evals.json`.
2. Use `id`, `prompt`, `expected_output`, `files`, `should_trigger` e `split`.
3. Apague o outro arquivo.

### Verbo errado no nome

Se você for saber se algo já existe e o nome não começar com `procurar-`, separar `criar-` e `revisar-` quando cadastrar, revisar e editar usam os mesmos critérios, lançar venda ou despesa sem `lancar-`, for só criar e o nome não começar com `criar-`, ou for só revisar e o nome não começar com `revisar-`, a skill foge dos verbos.

1. Para saber se já existe, comece com `procurar-` e termine com a entidade.
2. Quando cadastrar, revisar e editar usam os mesmos critérios, comece com `cadastrar-` e termine com a entidade. Uma skill só.
3. Para só criar, comece com `criar-`. Para só revisar, comece com `revisar-`. Venda ou despesa começa com `lancar-`.

### Nome do escopo antigo

Se você mudar o escopo e manter o nome antigo, a skill, o script ou o workflow aparece pelo que já não faz.

1. Renomeie para o escopo atual.
2. Se for o `name` da skill, siga `evoluir-habilidade`: grave o nome antigo em `metadata.aliases`.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A descrição do schema é "lista de clientes, com contato e endereço de entrega". A pessoa pede para gravar que a lista também guarda fornecedores.

lista de clientes, com contato e endereço de entrega, e lista de fornecedores, com os mesmos dados.

### a descrição é "Processa CSV." A pessoa traz "faz um gráfico das vendas desse csv", que deve disparar, e "sobe cada linha desse csv pro postgres", que não deve.

Explora, resume, limpa e gera gráfico de CSV, TSV ou planilha. Usada quando a pessoa traz esses arquivos, mesmo sem dizer análise. NÃO serve para editar fórmula de planilha nem carregar linha em banco. As falhas do treino ajustam o texto. A taxa na validação escolhe a versão.

## Casos-limite

- A descrição começa com o nome da skill, com um exemplo de prompt ou no imperativo, como `Use essa habilidade sempre que`: recomece com o verbo do que a skill faz, em terceira pessoa. O exemplo vai para o corpo.
- O pedido é de um passo e o agente já resolve sozinho: não estique a descrição para forçar o disparo.
- Nome e descrição passam de `Tokens do catálogo`, ou a descrição passa de `Caracteres da descrição`: corte a mecânica e mantenha o gatilho e o `NÃO serve para`.
- Há menos de 20 consultas, ou falta tarefa óbvia, paráfrase, tópico sem relação ou quase-acerto: peça o que falta. Não invente.
- Os dois lados não estão nos dois grupos: refaça o recorte, com mistura proporcional, e mantenha esse recorte.
- A melhor taxa está numa rodada anterior: use essa descrição.
- O cliente não mostra se a skill foi carregada: peça o registro antes de calcular a taxa.
- A descrição já passa no treino e na validação: pare. A qualidade da saída fica em `testar-habilidade`.
- A pessoa não nomeia o domínio: a descrição cobre essa formulação.
- A consulta está em outro arquivo: mova para `evals/evals.json` e apague o arquivo.
- O pedido chega por uma cópia, sincronizada ou instalada por dependência ou plugin: não edite a cópia. A escrita segue `criar-commit` e `criar-pull-request` no repositório de origem. As duas vêm do plugin `engineering`. Sem ele, siga as instruções do repositório para commit e pull request.
- A descrição do schema já existe: reescreva e mantenha cada fato. Não substitua.
- A descrição do schema ainda não existe: escreva a primeira com o fato que a pessoa passou.
- A descrição do schema nomeia um banco ou uma propriedade, inclusive um nome antigo: tire o nome. O fato permanece. O nome antigo fica no mapeamento.

## Pegadinhas

- O cedilha e o acento parecem caber no nome. Só o título e o corpo mantêm a grafia: o nome é ASCII, e `lançar` vira `lancar`.
- O nome da skill parece obrigatório na descrição. O roteador já tem o nome. A descrição começa com o verbo do que a skill faz.
- `Use essa habilidade sempre que` parece um gatilho forte. É imperativo. A descrição fica sempre em terceira pessoa. O gatilho fica em `Usada quando`, depois da frase que diz o que a skill faz. O fechamento fica `NÃO serve para` quando há o que deixar de fora.
- `Usada quando` parece o começo da descrição. A primeira frase diz o que a skill faz.
- Não invente consulta de disparo. Peça o prompt da pessoa.
- Tópico sem relação parece consulta inútil. Ele mostra que a skill fica de fora. O quase-acerto mostra a fronteira.
- Não copie para a descrição uma palavra casual da consulta que falhou. O termo técnico que a pessoa usa entra.
- A validação não guia a reescrita. Ela escolhe a rodada.
- Pedido de um passo que o agente resolve sozinho não dispara, mesmo com a descrição certa.
- Consulta de disparo entra em `evals/evals.json`, com `should_trigger` e `split`. Não crie outro arquivo.
- Pedido feito numa cópia, sincronizada ou instalada por dependência ou plugin, parece permissão para gravá-la. A cópia é só leitura. A edição vai no repositório de origem. Siga `criar-commit`.
- Uma descrição nova parece mais clara que a antiga. No schema, a frase nova entra junto. O fato que já estava permanece.
- O nome antigo do banco parece parte do que a fonte é. Ele fica no mapeamento. A descrição fica com o que o dado é.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
