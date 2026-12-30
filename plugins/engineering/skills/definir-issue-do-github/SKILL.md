---
name: definir-issue-do-github
description: Abre, revisa, edita e traduz issues do GitHub pelo modelo e no idioma do projeto, com os artifacts de apoio. Usada quando a demanda técnica vira issue, inclusive a de um achado, mesmo sem dizer issue. Não serve para tarefa fora do GitHub, para o pull request nem para triar a demanda.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.11.5"
  aliases:
    - definir-issue
  related:
    - criar-pull-request
    - evoluir-habilidade
    - levantar-ambiente-do-repositorio
  models:
    - issue-do-github
---

# Definir issue do GitHub

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Repositório` vem do remoto `origin` quando as instruções não dizem.
"Repositório": ""
"Idioma da issue": "português do Brasil"
# `Material sem artifact` é `perguntar`, `descrição` ou `comentário`: onde vai o material de apoio quando não dá para criar artifact.
"Material sem artifact": "perguntar"
# `Agente de norma ou lei` é o agente que confirma uma regra de norma, lei ou regulamento, com o item e a fonte. Vazio, ou sem o plugin dele instalado, a regra entra na issue como ponto em aberto.
"Agente de norma ou lei": "legal:assessoria-juridica"
"Modo de aprendizado": "perguntar"
```
## Instruções

### Passo 1

Receba a demanda técnica e o `Repositório`. Sem repositório nas instruções nem remoto `origin`, pergunte e pare.

### Passo 2

Antes de abrir, procure issues abertas e fechadas com o mesmo assunto. Se uma cobre a demanda, mostre o número, o título, o estado e o link, e pare. Não abra outra.

### Passo 3

Escreva o título em Conventional Commits, `tipo: descrição`, e a descrição no `Idioma da issue`. Se o repositório documenta outro idioma para issue, ou as issues recentes dele estão todas em outro, esse vence o parâmetro, e a resposta diz qual idioma usou. O tipo vem do efeito da entrega, não da palavra do pedido: `feat` para o que a pessoa passa a poder fazer, `fix` para o que estava errado, `perf`, `refactor`, `docs`, `test`, `ci`, `build` ou `chore`. Uma issue é uma entrega só.

### Passo 4

Leia o modelo de saída `issue-do-github` antes de escrever ou editar qualquer issue, inclusive a que nasce de um achado no meio de outro trabalho. O corpo tem as seções do modelo, na ordem, e o título segue `tipo: descrição`.

### Passo 5

Escreva o corpo inteiro no `Idioma da issue`: problema com o caso real, proposta e critério de pronto verificável. Nome de arquivo, de comando e de parâmetro fica como no código. As seções ficam no idioma da issue: em inglês, Problem, Proposal e Done when.

Quando a entrega depende de uma regra de norma, lei ou regulamento, como o tamanho mínimo que uma portaria exige ou como ele é medido, confirme a regra com o `Agente de norma ou lei` antes de escrever. A issue traz a resposta com o item e o link da fonte. A proposta não pede à pessoa que confirme a norma. O que o agente não confirmou entra como ponto em aberto, com o que ele achou.

### Passo 6

Ao revisar ou editar, mostre a mudança antes de gravar. Uma issue fora do modelo ganha título e corpo no modelo, e uma em outro idioma, no idioma que vale pelo Passo 3, sem perder link nem referência.

### Passo 7

Abra a issue no GitHub.

```mermaid
flowchart LR
  A{Dá para abrir a issue?} -->|pelo gh| B[Abra com o gh]
  A -->|sem o gh, por um MCP conectado ou MCP a conectar| C[Abra por essa conexão]
  A -->|não| D[Entregue o título e o corpo prontos]
```

O título e o corpo prontos só saem quando a pessoa não consegue abrir a issue.
Um agente sem terminal alcança o GitHub por um MCP conectado ou por um MCP a conectar.
Mostre o número e o link.
O pull request que resolve cita a issue com `Closes #<número>`, seguindo `criar-pull-request`.
A issue não fecha por uma varredura das abertas.
Ela fecha quando esse pull request, ainda aberto, é mesclado, e o `Pronto quando` está cumprido.
Um pull request já mesclado recebe o link num comentário da issue, e a issue continua aberta até a pessoa fechar.
Quando uma issue espera outra, marque em Relationships como bloqueada por ela.
Quando esta issue segura a outra, marque como bloqueando.
Quando só se relacionam, use relates to.
Pai e filha usam parent.
Não grave a dependência num comentário.
Quando a issue nova substitui outra, o corpo dela abre com um alerta `> [!NOTE]` do GitHub com o link da antiga, antes da primeira seção.
A antiga recebe um comentário que abre com um alerta `> [!IMPORTANT]` com o link da nova, e fecha.

### Passo 8

O material de apoio que não cabe no corpo vai como artifact da issue, não colado no corpo nem num comentário.
O plano de implementação entra como `plan`, a pesquisa ou a nota de design como `generic`, o diagrama ou o protótipo como `embedded_html`, e a conversa ou a página de fora como `link`.
O corpo continua no modelo e cita o artifact só quando ele explica a proposta.
O artifact segue o `Idioma da issue` e, em repositório público, a mesma regra da issue.
O nome do artifact, depois do `#`, só aceita letras, números, espaços, pontos, hífens e sublinhados, e começa e termina em letra ou número. Qualquer outro sinal, como parênteses, faz o `gh` recusar esse anexo.
Para mudar um artifact, edite o mesmo, que guarda a versão. Não apague para criar outro: a exclusão leva o histórico.
Se a linha de comando do GitHub, o `gh`, estiver abaixo da 2.103 ou não estiver disponível, e não houver outra conexão que crie artifact, avise a pessoa e siga `Material sem artifact`. Com `perguntar`, proponha pôr o material na descrição, num comentário ou nos dois, e espere a escolha. Com `descrição` ou `comentário`, ponha o material lá.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Tipo pela palavra do pedido

Se você escolher o tipo pela palavra "erro" ou "melhoria", a issue nasce com o tipo errado.

1. Pergunte o que muda para quem usa.
2. Escolha o tipo por esse efeito.

### Issue com duas entregas

Se você juntar duas entregas numa issue, o pull request não consegue fechá-la sozinho.

1. Separe em duas issues.
2. Marque a dependência em Relationships. Não comente "Depende de".

### Norma deixada para a pessoa confirmar

Se você escrever na proposta "confirmar na portaria como a regra é medida", a pessoa recebe uma pesquisa que o agente de norma ou lei já faz, e a issue nasce sem o critério de pronto fechado.

1. Antes de escrever, chame o `Agente de norma ou lei` com a regra e o caso real.
2. Escreva na issue a regra com o item e o link da fonte.
3. Só o que o agente não confirmou fica como ponto em aberto, com o que ele achou.

### Issue escrita sem o modelo

Se você escrever a issue pelo hábito, com título solto e seções próprias como Context ou Acceptance criteria, ela sai fora do padrão e a pessoa tem de pedir a reescrita.

1. Leia o modelo `issue-do-github` antes de escrever.
2. Use o título `tipo: descrição` e as seções do modelo, na ordem, com bullets em Proposta e em Pronto quando.
3. Vale também para a issue que nasce de um achado no meio de outro trabalho.

### Nome de artifact recusado

Se você der ao artifact um nome com parênteses ou outro sinal, como "Script (protótipo)", o `gh` recusa só esse anexo e os outros entram, e a issue fica com o material incompleto.

1. Use só letras, números, espaços, pontos, hífens e sublinhados, começando e terminando em letra ou número.
2. Confira com `gh issue artifact list <número>` que cada anexo entrou.
3. Crie de novo o anexo recusado, com o nome certo. Não apague os que entraram.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### O agente do Notion não abre o modelo de saída citado pela skill

`feat: publicar os modelos de saída no Notion e citá-los nas páginas das skills`, com problema, proposta e critério de pronto em português do Brasil.

## Casos-limite

- O repositório é público: a issue não cita empresa, workspace, base, pessoa nem segredo.
- A demanda é de negócio, sem entrega no código: não abra issue.
- O comentário de revisão pede outra issue: ela segue os mesmos passos.
- A issue nasce de um achado no meio de outro trabalho: o modelo vale do mesmo jeito.
- O achado é um comando que reescreveu um arquivo versionado ou falhou só nesta máquina: reproduza com o ambiente do lock, como manda `levantar-ambiente-do-repositorio`, antes de abrir. Se some, a causa é a instalação local: não abra a issue e explique à pessoa que a causa é a instalação local.
- O repositório documenta, ou usa nas issues recentes, um idioma diferente do `Idioma da issue`: esse idioma vence, e a resposta diz qual usou.

## Pegadinhas

- Issue de um achado parece pequena demais para o modelo. O modelo vale por issue, não por tamanho.
- O `Idioma da issue` parece valer sempre. A convenção do repositório vence o parâmetro.
- Commit e pull request seguem os próprios idiomas. O `Idioma da issue` vale só para a issue.
- O título em inglês parece obrigatório por causa do Conventional Commits. Só o tipo é fixo. A descrição segue o `Idioma da issue`.
- Um plano ou uma pesquisa longa parece caber num comentário. O comentário não tem nome nem versão. O artifact tem os dois.
- O nome do artifact parece livre, como o título da issue. Ele aceita só letras, números, espaços, pontos, hífens e sublinhados, e o anexo com parênteses é recusado enquanto os outros entram.
- O artifact parece visível só para quem tem acesso ao repositório. Em repositório público, qualquer pessoa vê o artifact, como vê a issue.
- A busca só nas abertas parece bastar. A issue fechada também conta, e reabrir é melhor que duplicar.
- Uma varredura das issues abertas parece dizer quais fechar. A issue fecha quando o pull request que a cita, ainda aberto, é mesclado, e o `Pronto quando` está cumprido.
- Um comentário "Depende de #2" parece registrar a dependência. O GitHub usa Relationships. O comentário só repete o fato.

## Scripts disponíveis

- Nenhum.

1. Busca: `gh issue list --repo <Repositório> --state all --search "<assunto>"`.
2. Abrir: `gh issue create --repo <Repositório> --title "<título>" --body-file <arquivo>`.
3. Editar: `gh issue edit <número> --repo <Repositório> --title "<título>" --body-file <arquivo>`.
4. Bloqueada por: `gh api --method POST repos/<Repositório>/issues/<número>/dependencies/blocked_by -F issue_id=<id da outra>`. O `issue_id` é o id numérico da issue, não o número. Bloqueando troca `blocked_by` por `blocking`.
5. Artifact: `gh issue artifact create <número> --repo <Repositório> '<arquivo>#<nome>'`, com `--type plan` para o plano. Um link: troque o arquivo pela URL. O `.html` vira `embedded_html` sozinho.
6. Editar artifact: `gh issue artifact edit <número> <número do artifact> --repo <Repositório> --body-file <arquivo>`. `gh issue artifact list <número>` mostra o número.
7. Quando a pessoa não consegue abrir a issue: entregue o título e o corpo prontos.
