---
name: registrar-enquete
description: Registra as opções de uma enquete junto com o post, uma página por opção, com o texto exato e a ligação entre elas. Usada quando a pessoa pede para cadastrar um story ou post que tem enquete, votação ou quiz, mesmo sem citar as opções. NÃO serve para sugerir a enquete nem coletar os votos.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  aliases:
    - registrar-opcoes-de-enquete
  related:
    - coletar-interacoes-do-instagram
    - criar-enquete
    - definir-fonte-de-dados
  models:
    - registro-de-enquete
---

# Registrar enquete

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de posts` guarda o post que tem a enquete. Vazio: pergunte uma vez antes de registrar.
"Banco de posts": ""
# `Banco de opções de enquete` guarda uma página por opção. Vazio: procure-o e, se não existir, siga o Passo 2.
"Banco de opções de enquete": ""
# `Campo de orientações do post` guarda o briefing e as notas internas. O nome muda em cada negócio.
"Campo de orientações do post": "Orientações"
```

## Instruções

```mermaid
flowchart LR
  A[Ler as opções] --> B{Todas legíveis?}
  B -->|não| C[Pedir a transcrição]
  B -->|sim| D[Gravar o post]
  D --> E{Existe opção com o texto igual?}
  E -->|sim| F[Reaproveitar e ligar ao post]
  E -->|não| G[Criar e ligar ao post]
  F --> H[Conferir os dois lados]
  G --> H
```

### Passo 1

Procure opções de enquete, votação, quiz ou resposta clicável no print ou no que a pessoa informou, mesmo que ela não as cite. Elas são dados obrigatórios do post, e não texto de orientação.

Copie cada opção como foi publicada. Se alguma estiver ilegível, cortada ou ambígua, pare antes de gravar e peça só a transcrição dela. Não complete a enquete com uma opção suposta.

Compare a opção publicada com o texto combinado, no post ou na campanha. Se saiu com erro de digitação, o título continua sendo o texto publicado, e o texto combinado vai no campo próprio do modelo, com a nota do erro. Sem fonte do texto combinado, pergunte e não suponha.

### Passo 2

Ache o `Banco de opções de enquete`. Se ele não existir, diga isso e proponha criá-lo com os campos do modelo, ligado ao banco de posts e ao de interações. Crie-o com o sim da pessoa. O lugar do banco e o link que a pessoa recebe seguem `definir-fonte-de-dados`, do plugin `data`. Sem o plugin, crie o banco fora de qualquer página e mande o link dele na mesma resposta.

### Passo 3

Leia o modelo de saída `registro-de-enquete` quando for gerar a saída. Crie ou atualize o post no `Banco de posts` e, na mesma rodada, as opções. O post não está registrado enquanto as opções não existirem e não estiverem ligadas a ele.

### Passo 4

Antes de criar cada opção, consulte o banco pelo texto exato, comparando também maiúsculas e emoji.

- [ ] Existe com o texto igual: reaproveite a página e acrescente o post à relação, sem tirar os que já estão nela.
- [ ] Não existe: crie uma página só para ela.

A mesma opção serve a vários perfis e cidades. Não crie uma cópia por praça, como "Claro (cidade A)" e "Claro (cidade B)": o post de cada voto já faz essa separação.

### Passo 5

O resultado não vai para o `Campo de orientações do post`, para a legenda nem para o corpo do post. Cada voto é uma interação, registrada por `coletar-interacoes-do-instagram`, e o total de cada opção é calculado no banco. Se a pessoa pedir o resultado no post, explique onde ele fica e mostre o link.

### Passo 6

Releia o que gravou e só então diga que terminou:

- [ ] O post existe ou foi atualizado.
- [ ] Cada opção tem a própria página, com o texto exato.
- [ ] Todas aparecem no post pela relação inversa.
- [ ] Nenhum resultado foi escrito no post.

Responda com o link do post e o de cada opção, e diga quais foram criadas e quais reaproveitadas.

## Problemas comuns

### Opção corrigida no cadastro

Se você ajustar a maiúscula, o emoji ou a pontuação da opção, o cadastro deixa de ser o que o público viu, e os votos param de achar a opção.

1. Copie o texto do print.
2. Compare caractere por caractere depois de gravar.

### Post registrado sem as opções

Se você gravar o post e deixar as opções na legenda ou nas orientações, ninguém consegue somar os votos depois.

1. Crie as opções na mesma rodada.
2. Só diga que terminou com todas ligadas.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Cadastre esse story

O print mostra uma enquete com "trabalhando 💻" e "Na praia". Registrei o story com as duas opções. "Na praia" já existia, de um story de outra cidade, então só a liguei a este. "trabalhando 💻" é nova. As duas aparecem no story. Os votos ainda não foram coletados.

## Casos-limite

- **Duas opções com o texto igual no banco**: não escolha sozinho. Mostre as duas e pergunte qual fica.
- **Opção que só difere pela maiúscula**: é outra opção. Crie-a como foi publicada e avise da semelhança.
- **Quiz**: a resposta certa é uma opção como as outras. Diga qual é nas orientações do post, porque isso é briefing e não resultado.
- **Votos já registrados sem a opção**: `coletar-interacoes-do-instagram` os liga depois que a opção existe.
- **A opção com erro parece uma que já existe**: crie a página do texto publicado e não junte os votos no banco. O parecer da enquete a lê pelo texto combinado e diz que ela saiu com erro.

## Pegadinhas

- Buscar pelo texto no banco costuma ignorar maiúsculas: confira o título devolvido antes de reaproveitar.
- Gravar uma relação pode substituir a lista inteira. Leia os posts que a opção já tem e grave todos.
- Um print mostra o percentual ao lado da opção: ele é resultado, e não faz parte do texto.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
