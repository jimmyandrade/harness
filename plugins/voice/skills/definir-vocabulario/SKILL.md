---
name: definir-vocabulario
description: Use essa habilidade sempre que for cadastrar ou atualizar um ou mais termos do vocabulário do tom de voz, mesmo sem dizer glossário, lote ou estado. NÃO use para escrever, revisar ou aprovar o texto da marca, classificar uma frase, perguntar quais variações de gênero, número ou grafia foram cadastradas, nem inventar um termo que a pessoa não enviou.
metadata:
  author: jimmyandrade
  version: "0.44.0"
  related:
    - classificar-estado-do-termo
    - definir-empresa
    - definir-pessoa
    - gravar-termos-no-vocabulario
    - identificar-duplicata
    - procurar-variacao-de-termo
    - redigir-com-tom-de-voz
    - validar-plano-de-vocabulario
---

# Definir vocabulário

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Categorias": {}
"Validação dos campos": "warn"
"Domínio do e-mail de quem decide": ""
```

## Instruções

As habilidades dos plugins `contacts` e `data` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

A pessoa responsável pelo tom de voz quer cadastrar ou atualizar termos. Perguntar se um termo ou uma variação faltou segue `procurar-variacao-de-termo`. Monte o plano com idioma, modo e a lista. Cada item tem `state`, `term`, `categories` e os campos desse nível. Use o que a pessoa enviou. O texto que você monta a partir disso, como o `reason`, vai marcado como seu.

Nome de pessoa ou de empresa, inteiro ou em parte, nunca entra no vocabulário, nem como apelido, termo permitido ou proibido. Antes de montar o plano, procure cada termo na lista de pessoas e na lista de empresas do mapeamento de dados do projeto, pelo nome, pelas variações de grafia e por trecho do nome, como faz `identificar-duplicata`.

O termo que é nome ou parte de um nome sai do plano. A desambiguação dele, como "é parte do nome de uma empresa, não apelido de pessoa", vai para o cadastro dessa pessoa ou empresa por `definir-pessoa` ou `definir-empresa`, no campo de desambiguação que o mapeamento liga.

Sem esse campo no mapeamento, ela vai nas notas da empresa ou nas observações da pessoa, e a resposta sugere o campo.

Mudança de nome de produto, como um produto que passa a se chamar de outro jeito, também nunca entra no vocabulário. O nome antigo vai para as grafias alternativas do registro do produto no data source do projeto, o nome novo vira o título dele, e a troca fica num comentário datado do registro, para auditoria. Sem a propriedade de grafias alternativas no mapeamento, diga a limitação e recomende o campo, sem criar a propriedade.

Busca sem resultado e termo que pode ser nome, como uma palavra com maiúscula que não é palavra comum: pergunte se é nome antes de gravar.

Quando a pessoa manda um par rotulado de antes e depois, cada lado é um termo no mesmo lote. O antes fica `forbidden`, e `substitution` e `alternatives` são o depois, com o texto que ela escreveu. O depois fica `allowed`. `related` liga os dois. Não invente outra alternativa. "Nunca use uma palavra, use outra" tem o mesmo formato, sem `when` e sem `tags`. A frase inteira, com a pontuação e com um símbolo no fim, é um termo. Termo novo entra em minúsculas.

Quando a pessoa cita só um trecho de uma frase que você escreveu, como "não gosto do `se der…`", pergunte se recusa o trecho, a frase inteira ou os dois, e grave o que ela disser, sem ampliar a recusa por suposição. Se ela der depois um substituto para um termo recusado que ficou sem alternativa, atualize esse termo com `update`.

Um par rotulado enviado como uma mensagem inteira, com várias frases, vira um par por frase. Pareie cada frase do antes com a frase do depois que a substitui, mostre o pareamento e grave só depois do sim. A frase sem par fica de fora, como a saudação que só muda com o horário e a decisão de não perguntar algo, que pertence ao texto e não ao vocabulário. O par não leva `tags`: o vocabulário recusa uma linha com tags que seja `forbidden` ou `allowed`.

Quando os termos vêm de uma conversa, de um comentário ou de uma página, guarde com cada um a frase real em que ele apareceu e leve-a no plano, como `validar-plano-de-vocabulario` diz. Mostre os exemplos junto dos termos, antes do sim, e não depois do cadastro.

O idioma de cada linha é o da comunicação inteira, não o do arquivo que já existe. Comunicação inteira em inglês, como um e-mail, uma review ou uma mensagem, grava o termo e a frase em `en`. Comunicação principalmente em português que só leva um termo em inglês no meio, como `header`, grava em `pt-BR`. Idioma ambíguo: pergunte. Sem idioma ou sem termo, pare e peça.

```mermaid
flowchart LR
  A{Pedido?} -->|cadastrar ou atualizar| B[Esta habilidade]
  A -->|perguntar a variação| D[procurar-variacao-de-termo]
  A -->|escrever o texto| C[redigir-com-tom-de-voz]
  B --> E[classificar-estado-do-termo]
  E --> F[validar-plano-de-vocabulario]
  F --> G[gravar-termos-no-vocabulario]
```

Feedback da pessoa sobre um termo, como recusar uma palavra, estranhar uma expressão ou pedir outra forma, também é pedido de cadastro, mesmo dado enquanto outra tarefa corre. Não pergunte se ela quer gravar.

Quando o feedback chega aos poucos, as entradas podem ser acumuladas e gravadas num lote só. Enquanto houver termo sem gravar, a lista pendente vai em cada resposta, e a sessão não é encerrada nem arquivada. Antes do que arquiva a sessão, como mesclar o pull request dela num app que arquiva sozinho, ou quando a pessoa encerra o assunto, grave o lote.

### Passo 2

Classifique cada termo com `classificar-estado-do-termo`: ele lê as fontes da marca e decide o `state`, as `tags`, o `allowed_in` e o `forbidden_in`. Contexto ainda ambíguo: ele pergunta. Não responda e não grave. Um par rotulado de antes e depois não é contexto ambíguo: o antes é `forbidden` e o depois é `allowed`.

### Passo 3

Cadastrar o que ainda não está usa `insert`. Corrigir o que já está usa `update`. Gravar novos e corrigir os que já estão usa `upsert`. Se a pessoa pedir para cadastrar e não disser o modo, use `insert`. Uma grafia guarda uma linha por conjunto de tags: a regra de um contexto para uma grafia que já tem linha de outro contexto, ou sem tags, entra como outra linha, com as tags dela. Corrigir uma linha com tags manda as tags dela. Apagar uma linha, ou tirar a tag de uma que já existe, é com `gravar-termos-no-vocabulario`, depois do sim da pessoa.

### Passo 4

Valide o plano com `validar-plano-de-vocabulario`. Passe `Categorias`, `Validação dos campos` e `Domínio do e-mail de quem decide`. Validação falha: corrija e valide de novo. Não grave.

Quando o plano traz um campo que você redigiu, como `description`, `substitution` ou `alternatives`, mostre cada campo exatamente como será gravado, num bloco de código, e espere o sim. Nomear o campo em prosa ou dizer "a descrição acima" não mostra o texto.

### Passo 5

Grave com `gravar-termos-no-vocabulario`. Passe `Validação dos campos`. Ele corrige sem apagar o resto da linha, pesquisa a grafia, testa com dry run e grava o plano inteiro numa escrita só. Não confirme o cadastro sem a resposta dele. Se `incomplete` voltar com itens, preencha agora e grave de novo com `update`, e diga a redação que é sua. Nunca termine com `incomplete` sem dizer o que falta.

## Problemas comuns

### Feedback de termo só corrigido no texto

Se você corrigir o texto e não atualizar o vocabulário, o termo volta no próximo texto e a pessoa repete o feedback.

1. Corrija o texto.
2. Grave o termo, agora ou no lote acumulado.
3. Não encerre nem arquive a sessão com termo pendente.

### Idioma pelo arquivo à mão

Se você gravar no arquivo que já existe sem olhar o idioma da comunicação inteira, a frase em inglês entra no vocabulário errado.

1. Leia o texto inteiro: em inglês, `en`; em português com um termo em inglês, `pt-BR`.
2. Texto ambíguo: pergunte.
3. Sem o arquivo do idioma, crie-o com `{}` e grave.

### Forma curta do substituto sem decidir

Se você gravar o par de uma palavra proibida e deixar a forma curta do substituto sem regra, o texto continua com a forma curta onde a pessoa queria a completa, e ela descobre ao reler.

1. Antes de gravar, procure no texto a forma curta do substituto, como o termo sozinho sem a palavra que o completa.
Confira cada palavra do substituto com `classify-text`, na CLI, ou `classify_text`, no servidor `vocabulary`: a palavra sem registro é candidata a forma curta.
2. Pergunte se a forma curta vale ou se vira a completa, e em que contexto cada uma vale.
3. Grave a resposta na linha da forma curta, com o `when`.
4. Anote nas `notes` do substituto o gênero e a concordância, como o artigo e o pronome que acompanham a troca.

### Par antes e depois numa frase só

Se você gravar o par como um termo só, ou só o depois, o antes continua valendo e a pessoa repete a correção.

1. O antes entra como `forbidden`, com `substitution` e `alternatives` iguais ao depois.
2. O depois entra como `allowed` no mesmo lote, e os dois ficam em `related`.
3. Não invente outra alternativa.

### Nome de produto trocado gravado como termo

Se você gravar no vocabulário que o produto não se chama mais de um jeito, o nome antigo vira regra de texto e deixa de ser achado no registro do produto, onde a pessoa audita.

1. Tire o par do plano.
2. Ponha o nome antigo nas grafias alternativas do registro do produto e o novo no título.
3. Registre a troca num comentário datado do registro, e só então proponha corrigir os textos que ainda citam o antigo.

### Nome gravado como termo

Se você gravar um nome, ou um trecho dele, como apelido ou termo, o vocabulário passa a tratar uma empresa como pessoa, e a desambiguação some do cadastro onde ela serve.

1. Procure o termo nas listas de pessoas e de empresas antes do plano, também por trecho do nome.
2. Achou: tire do plano e grave a desambiguação no cadastro achado, por `definir-pessoa` ou `definir-empresa`.
3. Não achou e o termo pode ser nome: pergunte antes de gravar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Cadastre `i'll refund the order` e `kind regards`, de um e-mail inteiro em inglês que pede um reembolso.

A comunicação inteira era em inglês: as duas frases foram para `en`, não para `pt-BR`. O `en.json` não existia: criei `{}` e gravei.

### Cadastre `header`, de uma mensagem em português.

A mensagem era em português e só levava uma palavra em inglês. A linha ficou em `pt-BR`.

### A pessoa manda o antes `se faltar algo, reabre.` e o depois `vc pode reabrir essa conversa se eu tiver deixado alguma coisa pra trás`, numa mensagem em português.

A comunicação era em português. O antes ficou proibido e a substituição foi o depois. O depois ficou permitido. Os dois ficaram ligados no mesmo lote.

### Cadastre `Brisa` como apelido de uma pessoa.

A busca achou `Brisa` como parte do nome de uma empresa na lista de empresas. O termo não entrou no vocabulário. A desambiguação "parte do nome da empresa, não apelido de pessoa" foi para o cadastro da empresa, por `definir-empresa`.

## Casos-limite

- Permitidos, proibidos e situacionais juntos: um lote e um modo.
- Um termo do lote é nome de pessoa ou de empresa, ou parte dele: só ele sai do plano e vai como desambiguação ao cadastro. O resto do lote segue.
- A pessoa manda pares antes e depois: os dois entram no mesmo lote, o antes proibido e o depois permitido, ligados entre si.
- A mesma palavra vale de um jeito num contexto e de outro no resto: uma linha sem tags e uma com as tags do contexto, no mesmo lote.
- A pessoa pergunta se um termo ou uma variação faltou: `procurar-variacao-de-termo`.
- O pedido é escrever a frase: `redigir-com-tom-de-voz`.
- O pedido é saber se a frase pode: não é esta habilidade.
- Sem terminal e sem o servidor `vocabulary`: pare. `gravar-termos-no-vocabulario` explica o motivo.

## Pegadinhas

- Uma palavra em inglês dentro do texto em português parece termo do vocabulário em inglês. Ela mora no vocabulário desse texto.
- O par antes e depois parece uma frase só, ou só o depois. Cada lado é um termo, e o antes aponta para o depois que a pessoa escreveu.
- A mensagem inteira enviada como antes e depois parece um par só. Cada frase pareada é um par, e a que não tem par fica fora.
- Trocar a palavra proibida parece só trocar o substantivo. O artigo, o pronome e o adjetivo concordam com o gênero do substituto: "o toggle ligado" vira "a feature toggle ligada".
- Um `pt-BR.json` à mão parece o lugar de tudo. O e-mail inteiro em inglês mora em `en`, com a frase inteira.

- O nome novo de um produto parece termo permitido, e o antigo, proibido. Os dois são cadastro do produto, não vocabulário.
- Um apelido parece palavra do tom de voz. Apelido de pessoa e trecho do nome de empresa são cadastro, não vocabulário.
- A tag de contexto de quem fala, como `maria-silva`, parece nome no vocabulário. Ela filtra a consulta e continua valendo. O que não entra é o nome como termo.

## Scripts disponíveis

- Nenhum.
