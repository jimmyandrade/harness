---
name: registrar-pesquisa
description: Registra no banco de pesquisas uma pesquisa em formulário que a empresa respondeu ou criou, com o link, a data, as perguntas e as respostas ou o resultado. Usada quando a pessoa pede para guardar ou cadastrar uma pesquisa ou um questionário. NÃO serve para responder ou montar a pesquisa, registrar enquete de rede social nem feedback de cliente.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - criar-formulario-de-pesquisa
    - definir-feedback-de-cliente
    - definir-fonte-de-dados
    - procurar-fonte-de-dados
    - registrar-enquete
    - responder-pesquisa-de-feedback
  models:
    - registro-de-pesquisa
---

# Registrar pesquisa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Banco de pesquisas` guarda as pesquisas que a empresa respondeu e as que ela criou. Vazio: ache-o com `procurar-fonte-de-dados`.
"Banco de pesquisas": ""
```

## Instruções

`registrar-enquete` só existe com o plugin `content` instalado. Sem ele, diga que o plugin falta e não invente a regra dela.

### Passo 1

```mermaid
flowchart LR
  A{O que guardar?} -->|formulário que a empresa respondeu| B[Registro de respondida]
  A -->|formulário que a empresa criou| C[Registro de criada]
  A -->|enquete de story, post ou grupo| D[registrar-enquete]
  A -->|o que um cliente disse| E[definir-feedback-de-cliente]
```

Ache o `Banco de pesquisas` e leia as propriedades dele e as páginas que já existem. Se não houver banco, diga isso e pergunte onde guardar. Não crie banco nem propriedade sem o sim da pessoa.

### Passo 2

Procure a pesquisa pelo link do formulário e pelo nome. Se ela já está no banco, atualize a página. A mesma pesquisa em outro ano ou outra edição ganha página própria.

### Passo 3

Quando esta habilidade é chamada por `responder-pesquisa-de-feedback` ou `criar-formulario-de-pesquisa`, use o que elas já leram. Senão, junte os fatos na fonte de cada um:

- Respondida: o comentário ou a mensagem que registrou o envio, com as respostas como saíram. O rascunho mostrado antes da aprovação pode ter mudado.
- Criada: o formulário publicado, e não o texto que o preparou. As duas versões divergem com facilidade, como numa escala planejada de 1 a 5 e publicada de 1 a 10.

Sem a fonte de um campo, deixe-o como "não consta" e diga isso na resposta.

### Passo 4

Leia o modelo de saída `registro-de-pesquisa` quando for gerar a saída. O que serve para filtrar ou ordenar vai em propriedade: o tipo, quem perguntou, a data de envio da resposta e o link do formulário. As perguntas e as respostas vão no corpo. Cite evento, organização e pessoa com menção à página de cada um.

Se falta uma dessas propriedades, proponha criá-la, com o nome escolhido como o Passo 5 de `definir-fonte-de-dados` manda. Até o sim da pessoa, o dado fica no corpo. Depois, preencha a propriedade em todas as páginas do banco e tire do corpo a linha repetida.

Deixe fora o dado pessoal de quem respondeu, como o gênero, a escolaridade e a renda. Numa pesquisa criada, deixe fora também o nome e o contato de quem respondeu.

### Passo 5

Ligue os registros. A página do evento, da compra ou do parceiro ganha um comentário datado com a menção à pesquisa, e a página da pesquisa ganha um com a data, o motivo e a fonte das respostas.

Releia as duas páginas e confira se as menções abrem, se a contagem de perguntas bate com o formulário e se nenhum dado pessoal passou. Só então responda, com o link de cada página criada ou alterada, o que ficou de fora e a propriedade que faria falta no banco.

## Problemas comuns

### Registro só em comentário

Se você deixar as respostas só num comentário da página do evento, a próxima pesquisa da mesma organização não as encontra.

1. Crie a página no `Banco de pesquisas`.
2. Mantenha no comentário a menção a ela.

### Resultado longe da pesquisa

Se você guardar as respostas recebidas junto das personas ou numa planilha solta, ninguém sabe de qual questionário elas vieram.

1. Procure as respostas pelo texto de uma pergunta.
2. Ponha o link delas em `Resultado`, na página da pesquisa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### guarda essas duas pesquisas no nosso banco

O banco só tinha a propriedade do nome e uma pesquisa criada pela empresa. Criei uma página para cada pesquisa respondida, com os dados e as respostas copiadas do registro do envio. Três respostas eram dado pessoal e ficaram fora. Comentei nas páginas do evento e do parceiro, reli tudo e mandei os links. Propus quatro propriedades e, com o sim, criei e preenchi todas. A pessoa não aceitou o nome "Data", que não dizia de quê, e ele virou "Data de envio da resposta".

## Casos-limite

- A pesquisa foi respondida há tempo e ninguém guardou as respostas: registre o que consta e diga que faltam as respostas. Não as reconstrua de memória.
- O formulário já fechou: mantenha o link e escreva que ele fechou, com a data da conferência.
- A pesquisa ainda não foi enviada ou publicada: só registre se a pessoa pedir, com a situação de rascunho.
- A página existe e está vazia: o conteúdo pode ter ido para outra página. Procure pelo texto de uma pergunta e pergunte antes de preencher.

## Pegadinhas

- Um banco chamado de pesquisas parece guardar só as que a empresa criou. Ele pode guardar também as que ela respondeu.
- Uma pesquisa anônima parece poder ser registrada com todas as respostas. O formulário é anônimo para quem o recebe, e a página do banco diz de quem é o ponto de vista.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
