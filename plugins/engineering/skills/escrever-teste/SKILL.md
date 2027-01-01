---
name: escrever-teste
description: Escreve ou altera testes de unidade antes do código, em TDD, só para a lógica do próprio projeto, seguindo a convenção de testes do projeto, com o Better Specs como padrão. Usada quando uma mudança precisa de teste novo, quando um teste existente muda ou quando uma revisão pede um teste. Não serve para rodar a suíte inteira nem refatorar testes antigos.
metadata:
  author: jimmyandrade
  version: "0.12.0"
  related:
    - criar-commit
    - escrever-codigo
    - levantar-ambiente-do-repositorio
---

# Escrever teste

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra. Se as instruções do projeto ou de usuário têm uma seção com o nome desta habilidade, leia-a e aplique cada regra no passo que ela cita.
```yaml
# `Abordagem de testes` é `TDD` ou `teste depois do código`.
"Abordagem de testes": "TDD"
# `Convenção de testes` é o nome do guia que os títulos e a estrutura seguem, e `Endereço da convenção de testes` é onde lê-lo.
"Convenção de testes": "Better Specs"
"Endereço da convenção de testes": "https://www.betterspecs.org/"
"Idioma dos títulos dos testes": "inglês"
# `Alcance da mudança` é `só as linhas tocadas` ou `arquivo inteiro`.
"Alcance da mudança": "só as linhas tocadas"
# `Comando de testes` roda os testes do arquivo afetado.
"Comando de testes": ""
```
## Instruções

### Passo 1

Numa tarefa de código, esta habilidade é chamada antes do código. Ler este arquivo começa a chamada e não a encerra. Chame `levantar-ambiente-do-repositorio` para achar a convenção de testes, os comandos e o runtime, nas instruções do projeto e nas habilidades do próprio repositório. Ela vale mais que a `Convenção de testes`.

Leia um teste vizinho do mesmo tipo para copiar o jeito de montar e de limpar. Os títulos e a estrutura seguem o Passo 2, mesmo quando o vizinho usa outro padrão, como "should".

Sem `Comando de testes`, o resultado da chamada é dizer isso, depois de ler o manifesto do projeto. Não invente um runner. A habilidade seguinte só começa depois desse resultado.

### Passo 2

Teste só a lógica que o projeto escreveu, como um parser, uma regra de elegibilidade, uma regra de mesclagem ou um montador de endereço.
Não teste texto fixo, como uma mensagem de interface ou um arquivo de tradução, nem a saída de uma biblioteca de terceiros, como o plural que o `intl-messageformat` formata.
Esse teste repete a biblioteca e quebra quando alguém só troca o texto.
Quando o código chama a biblioteca, troque-a por um mock e teste o que o projeto faz com o resultado.
Não confira cor, espaço nem outro valor de estilo num teste de unidade quando o projeto tem história e evidência visual: o teste confere o comportamento.
Um componente interativo, como um acordeão, um menu ou um diálogo, ganha teste do que a tecnologia assistiva lê: o papel, o estado, a relação entre o botão e o painel e o que fica fora da árvore de acessibilidade quando está fechado.

Escreva os títulos e a estrutura pela `Convenção de testes`. Com o Better Specs:

- `describe` leva o nome do que é testado: a função, o componente ou o método.
- Cada contexto começa com "when", "with" ou "without" e descreve a condição.
- `it` é curto, na terceira pessoa do presente, e nunca usa "should".
- Cada teste de unidade tem uma expectativa.
- O corpo segue Arrange, Act, Assert, nessa ordem.
- Variações do mesmo caso entram em `it.each`, não em testes copiados.

Os títulos ficam no `Idioma dos títulos dos testes`.

A preparação que se repete entre arquivos de teste, como subir um servidor e montar o endereço dele, vai para um helper compartilhado, fora do build.
Um valor que o código já tem como constante, como o host, vem dessa constante, não de um texto escrito no teste.
O nome de uma constante, de um dado de teste ou de um arquivo de teste segue a regra do repositório, achada como o Passo 1 de `escrever-codigo` manda. Diga de onde veio a escolha.

Antes de chamar uma função no teste, leia a assinatura dela e copie a chamada de um teste vizinho: o tipo de cada argumento, como um caminho ou um objeto já carregado.

### Passo 3

Respeite o `Alcance da mudança`. Com `só as linhas tocadas`, o padrão vale para o teste que você escreve ou altera e para o caso novo dentro de um arquivo antigo. Não renomeie, não reagrupe e não reescreva teste que a mudança não tocou, mesmo que ele use "should" ou várias expectativas.

### Passo 4

Rode o `Comando de testes`, ou o que `levantar-ambiente-do-repositorio` achou, nos arquivos afetados. Com `TDD`, escreva o teste antes do código, rode-o e confirme que ele falha pelo motivo esperado, não por erro de chamada. Só então siga `escrever-codigo`, e rode de novo até passar. Com `teste depois do código`, se o teste cobre uma correção, confirme que ele falha sem a correção e passa com ela. Se a convenção do repositório tem lint de testes, rode-o.

Quando o CI roda os testes, cada falha aparece como anotação no pull request, na linha que falhou e em cada arquivo que a mensagem cita. Sem um reporter que faça isso, diga e proponha acrescentá-lo.

O comentário no arquivo de teste segue o Passo 2 de `escrever-codigo`: o que explica um teste ou um auxiliar vai num bloco de documentação acima dele. O commit segue `criar-commit`.

## Problemas comuns

### Habilidade lida e não chamada

Se você ler esta habilidade e seguir para o código porque não há comando de teste, a tarefa fica sem a chamada.

1. Chame esta habilidade antes do código.
2. Sem comando de teste, diga isso como o resultado. Não invente um runner.
3. A habilidade seguinte só começa depois desse resultado.

### Teste antigo reescrito

Se você renomear os testes que já estavam no arquivo para o padrão novo, o diff cresce e a revisão perde o que de fato mudou.

1. Volte os títulos que você não precisava tocar.
2. Aplique o padrão só ao que você escreveu ou alterou.

### Várias expectativas num teste

Se você juntar três verificações num `it`, uma falha esconde as outras e o título deixa de dizer o que quebrou.

1. Separe em um teste por expectativa.
2. Se o Arrange for caro, divida num contexto com a preparação comum.

### Teste de texto fixo ou de biblioteca

Se você testar o texto de uma tradução ou o resultado que uma biblioteca de terceiros formata, o teste falha numa troca de texto e não protege nada que o projeto escreveu.

1. Apague o teste que só confere o texto.
2. Troque a biblioteca por um mock e teste o que o código do projeto faz com o resultado.
3. Se não sobrar lógica do projeto, não escreva o teste.

### Teste de valor de estilo

Se você conferir uma cor ou um espaço num teste de unidade, o teste falha a cada ajuste do desenho e repete o que a história mostra.

1. Apague a conferência do valor de estilo.
2. Cubra a aparência com a história e a evidência visual.
3. Teste o comportamento e o que a tecnologia assistiva lê.

### Título com "should"

Se você escrever `it("should return the total")`, o título repete a convenção que o projeto quer evitar.

1. Reescreva na terceira pessoa do presente: `it("returns the total")`.
2. Mantenha o contexto em "when", "with" ou "without".

### Variações copiadas

Se você copiar o mesmo teste mudando só o valor, a manutenção multiplica.

1. Use `it.each` com a tabela de casos.
2. Deixe o título dizer o que varia.

### Teste só com dado no formato antigo

Se você montar o dado do teste à mão no formato que o código já lia, o teste passa e o comportamento falha com o registro real, que usa o campo atual.

1. Leia um registro real, do formato atual, e use esse formato no teste.
2. Quando um campo tem o nome antigo e o atual, cubra os dois.
3. Depois de expor o comportamento, confira com um registro real antes de dizer que funciona.

### Argumento do tipo errado

Se você passar um caminho onde a função espera um objeto já montado, o teste falha pela chamada, não pelo comportamento.

1. Leia a assinatura da função.
2. Copie a chamada de um teste vizinho.
3. Rode o teste novo sozinho antes da suíte inteira.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Escreva o teste da função que soma o total de um pedido

Li um teste vizinho e copiei o jeito de montar os dados. Criei `describe("calculateOrderTotal")`, com o contexto "when the order has a discount" e o contexto "without items". Cada `it` tem uma expectativa, como `it("returns the discounted total")`. Os descontos de 10% e de 20% entraram num `it.each`. Rodei os testes do arquivo e passaram.

### Adicione um caso ao arquivo de testes do formatador de datas

O arquivo antigo usa "should" nos títulos. Escrevi só o caso novo no padrão, `it("returns an empty string for an invalid date")`, dentro de um contexto "with an invalid date". Não mexi nos títulos antigos.

## Casos-limite

- O repositório define outra convenção: ela vale mais que o Better Specs.
- O arquivo é novo: o arquivo inteiro segue o padrão.
- O teste é de integração ou de tela, com várias verificações por natureza: siga a convenção do repositório para esse tipo, e aplique o Better Specs aos títulos.
- Não existe `Comando de testes`: a habilidade ainda é chamada antes do código. Diga que o comando não existe, depois de ler o manifesto do projeto. Não invente um runner e não pule a chamada.
- A revisão aponta um teste antigo fora do padrão: não o reescreva, a menos que a mudança o tenha tocado.

## Pegadinhas

- O Better Specs nasceu em RSpec. Em Jest ou Vitest valem os mesmos princípios, sem `let` nem `subject`.
- "Só as linhas tocadas" inclui um `it` novo num arquivo antigo, e o contexto novo que o abriga.
- Mudar o título de um teste antigo conta como tocá-lo e aparece no diff.
- O teste vizinho parece o modelo dos títulos, porque é o que o arquivo já usa. Ele dá o jeito de montar e de limpar. O título do teste novo segue a `Convenção de testes`, mesmo num arquivo cheio de "should".

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
