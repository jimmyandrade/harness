---
name: escolher-ferramentas-de-imagem
description: Use essa habilidade sempre que for gerar uma imagem com mais de uma ferramenta de geração, para decidir quais geram, em que ordem as versões aparecem e quanto custam, e para aprender o peso de cada ferramenta com a escolha da pessoa, mesmo sem dizer peso. NÃO use para gerar, tratar ou aprovar a imagem, nem para registrar a foto.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - evoluir-habilidade
    - procurar-banco-de-dados
    - tratar-foto-de-moda
---

# Escolher ferramentas de imagem

## Parâmetros de configuração

Leia cada valor nas instruções do projeto: primeiro na entrada com o nome desta habilidade, depois na entrada `Global` ou no primeiro nível do bloco. Quando um valor não estiver lá, use o padrão abaixo.
```yaml
# `Ferramentas de geração de imagem` lista as ferramentas que a habilidade pesa. Vazia, use a ferramenta de imagem que a sessão tiver, diga qual e não aprenda.
"Ferramentas de geração de imagem": []
# `Custo por imagem` lista a ferramenta e o custo de cada imagem, como `Ferramenta: 3 créditos`. Ferramenta fora da lista é gratuita.
"Custo por imagem": []
# `Teto de crédito por foto` é o gasto máximo de uma foto, somando todas as ferramentas que vão gerar. Vazio, não há teto, e o custo ainda é mostrado antes de gerar.
"Teto de crédito por foto": ""
# `Piso de peso` é o peso abaixo do qual a ferramenta sai da geração normal e só volta a pedido da pessoa.
"Piso de peso": "0,10"
# `Banco dos pesos das ferramentas` é a lista do projeto com uma linha por ferramenta, com o peso, a contagem de escolhas e a data. Vazio, use `procurar-banco-de-dados` antes de perguntar.
"Banco dos pesos das ferramentas": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Leia `Ferramentas de geração de imagem`. Com uma só ferramenta, ou com nenhuma, não há o que pesar: use a que a sessão tiver, diga qual e pare. O peso só existe com duas ou mais, porque os pesos dividem uma fatia só e com uma ferramenta seria sempre 1.

### Passo 2

Leia os pesos no `Banco dos pesos das ferramentas`. Os pesos ficam entre 0 e 1 e somam 1. Sem linha para as ferramentas, comece todas iguais, 1 dividido pelo número de ferramentas. Uma ferramenta nova na lista entra com 1 dividido pelo novo número, e as outras diminuem na mesma proporção. Confira que a soma fecha em 1 antes de seguir, e se não fechar, pare e diga a diferença.

A conta dos pesos é do script `update_weights.py`: chame-o em vez de refazê-la.

### Passo 3

Escolha quem gera. Geram as ferramentas com peso igual ou acima do `Piso de peso`, e as que a pessoa pedir pelo nome, mesmo abaixo dele. Some o custo de cada uma pelo `Custo por imagem`. Se a soma passar do `Teto de crédito por foto`, diga isso antes de gerar e peça à pessoa que escolha quais ferramentas pagas ficam. Não gaste crédito sem dizer o custo.

### Passo 4

Devolva a lista das ferramentas que vão gerar, da de maior peso para a de menor, e a ordem em que as versões aparecem. Quem gera é a habilidade da tarefa, que mostra as versões lado a lado, com a ferramenta de cada uma.

### Passo 5

Depois da resposta da pessoa, atualize os pesos pelo script, com a ferramenta escolhida e o tipo da resposta:

- Aprovada: a escolhida recebe o empurrão inteiro.
- Aprovada com ajuste: metade do empurrão, porque nenhuma versão ficou boa de verdade.
- Recusa de todas: os pesos não mudam, para a ferramenta menos ruim não ser castigada. Conte a recusa. Três recusas seguidas pedem uma conversa com a pessoa sobre as ferramentas, e não outra conta.

Grave os pesos novos, a contagem de escolhas da ferramenta e a data no banco, depois de conferir que a soma é 1. Registre a escolha como comentário datado na linha da ferramenta escolhida, com a foto e o feedback da pessoa, e nunca no arquivo de instruções do projeto.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Soma que não fecha

Se você gravar pesos que não somam 1, a ordem e o aprendizado seguintes partem de números errados, e o erro cresce a cada escolha.

1. Use o script para calcular, e não a conta de cabeça.
2. Confira a soma antes de gravar.
3. Se o banco já tem uma soma diferente de 1, pare e diga a diferença.

### Ferramenta presa fora da geração

Se você tirar a ferramenta da lista porque o peso caiu, ela nunca mais gera e o peso não tem como voltar.

1. Abaixo do `Piso de peso`, ela sai só da geração normal.
2. O peso não chega a 0 e a pessoa pode pedi-la pelo nome, o que lhe dá nova chance.

### Recusa que castiga a ferramenta

Se você baixar o peso de todas ao mesmo tempo quando a pessoa recusar tudo, a ferramenta menos ruim cai sem motivo.

1. Não mude os pesos numa recusa de todas.
2. Conte a recusa e converse depois de três seguidas.

### Crédito gasto sem aviso

Se você gerar em todas as ferramentas pagas sem somar o custo, a pessoa descobre o gasto depois da foto.

1. Some o `Custo por imagem` das que vão gerar.
2. Passando do `Teto de crédito por foto`, avise e peça a escolha antes.

### Peso no arquivo de instruções

Se você gravar o peso nas instruções do projeto, cada escolha vira uma mudança por pull request.

1. Os pesos mudam a cada foto e ficam no banco.
2. As instruções guardam só a configuração: a lista de ferramentas, o custo, o teto e o piso.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Qual ferramenta gera a próxima foto da calça?

Havia três ferramentas, todas com 0,33. Somei o custo das três e coube no teto. Devolvi a ordem e a tratadora gerou nas três. A pessoa escolheu a segunda, e o script devolveu 0,27, 0,47 e 0,27. Gravei os pesos novos, a contagem de escolhas e um comentário datado na linha da escolhida.

## Casos-limite

- Só uma ferramenta na lista: use-a, diga qual e não grave peso.
- A pessoa recusa todas as versões: não mude os pesos, conte a recusa e, na terceira seguida, converse.
- Uma ferramenta nova entra na lista: ela começa com 1 dividido pelo novo número, e as outras diminuem proporcionalmente.
- A soma dos pesos no banco não fecha em 1: pare, diga a diferença e não grave.
- O banco dos pesos não existe: use `procurar-banco-de-dados` antes de perguntar e não crie banco sem o sim da pessoa.
- A pessoa pede uma ferramenta que está abaixo do piso: ela gera, e a escolha dela vale para o peso como a de qualquer outra.

## Pegadinhas

- O peso parece uma nota de qualidade. É uma fatia relativa: dois pesos de 0,5 dizem que as ferramentas empatam, e não que as duas são ótimas.
- Nenhum peso chega a 0, então uma ferramenta que perdeu muito ainda pode voltar a subir.
- Gerar em todas as ferramentas parece de graça. A ferramenta paga cobra a cada imagem, e o custo vem antes da geração.

## Scripts disponíveis

- `scripts/update_weights.py`: calcula os pesos. `start --tools '["A","B"]'` devolve os pesos iniciais, `add --weights '{...}' --tool C` põe uma ferramenta nova, e `update --weights '{...}' --chosen A --kind approved` devolve os pesos depois da escolha. O `--kind` é `approved`, `adjusted` ou `rejected`. Sai com erro quando a soma não é 1.

1. Rode `python3 -I scripts/update_weights.py update --weights '<pesos>' --chosen '<ferramenta>' --kind <tipo>` depois de cada resposta da pessoa.
