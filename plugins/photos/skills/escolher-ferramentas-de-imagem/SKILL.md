---
name: escolher-ferramentas-de-imagem
description: Use essa habilidade sempre que for gerar uma imagem com mais de uma combinação de modelo e stack, para decidir quais geram, em que ordem as versões aparecem e quanto custam, lendo o desempenho de cada uma no banco, mesmo sem dizer ranking. NÃO use para gerar, tratar ou aprovar a imagem, nem para registrar a foto.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  related:
    - evoluir-habilidade
    - procurar-fonte-de-dados
    - tratar-foto-de-moda
    - gerar-imagem-com-ia
---

# Escolher ferramentas de imagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco dos modelos por stack` é a lista do projeto com uma linha por combinação de modelo de geração de imagem e stack que o executa, com o custo por imagem e, calculados pelas fotos ligadas à linha, a nota, as avaliadas, as geradas e a taxa de aprovação. Vazio, use `procurar-fonte-de-dados` antes de perguntar.
"Banco dos modelos por stack": ""
# `Teto de crédito por foto` é o gasto máximo de uma foto, somando todas as combinações que vão gerar. Vazio, não há teto, e o custo ainda é mostrado antes de gerar.
"Teto de crédito por foto": ""
# `Mínimo de fotos avaliadas` é quantas fotos, aprovadas ou reprovadas, uma combinação precisa ter para a taxa de aprovação valer. Abaixo disso a combinação sempre gera, para ganhar dados.
"Mínimo de fotos avaliadas": "5"
# `Taxa mínima de aprovação` é o percentual, de 0 a 100, abaixo do qual uma combinação com o mínimo de fotos avaliadas sai da geração normal e só volta a pedido da pessoa.
"Taxa mínima de aprovação": "20"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `data` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia o `Banco dos modelos por stack`. Sem o banco, ou com menos de duas linhas, não há o que ranquear: use a ferramenta de imagem que a sessão tiver, diga qual e pare. O mesmo modelo em stacks diferentes são combinações diferentes, cada uma com a própria linha.

Um modelo novo que a ferramenta lança, ou que substitui outro, é uma combinação nova: ela ganha linha própria, com zero fotos avaliadas, e gera até alcançar o `Mínimo de fotos avaliadas`. A linha do modelo substituído fica, com as fotos e o status, porque ela é o denominador da taxa. Ela sai da geração só quando a ferramenta aposenta o modelo, na data que a documentação diz, e a decisão de arquivar a linha é da pessoa, nunca apagá-la. O desempenho do modelo antigo não vale para o novo.

### Passo 2

Ordene as combinações pela taxa de aprovação, da maior para a menor, e em empate pela nota. A nota, as avaliadas, as geradas e a taxa são calculadas pelo banco a partir do status das fotos ligadas a cada linha: leia e nunca grave. Se o banco não tem esses campos, diga a limitação e recomende cada um, sem criar propriedade.

### Passo 3

Escolha quem gera. Gera toda combinação com menos fotos avaliadas que o `Mínimo de fotos avaliadas`, porque a taxa dela ainda não vale. Das que já têm o mínimo, geram as de taxa igual ou acima da `Taxa mínima de aprovação` e as que a pessoa pedir pelo nome, mesmo abaixo dela. Some o custo por imagem de cada uma.

Quando a ferramenta mostra o custo na tela antes de gerar, leia esse valor antes de cada geração, pelo meio mais leve que as instruções do projeto mandam, e some o que a tela mostra. Se ele difere do custo por imagem do banco, diga a diferença e atualize essa propriedade, que é dado de entrada e não é calculada pelo banco.

Uma ferramenta pode limitar por cota diária de imagens por modelo e por plano, em vez de cobrar crédito, como o Google Flow: a geração custa zero crédito e a cota é o limite. Nesse caso, leia o plano da pessoa e a cota do modelo e do recurso (geração nativa em 1K ou 2K, ampliação), some as gerações da rodada com as que já correram no dia, e diga quanto da cota sobra. Um recurso que o plano não tem, como a geração nativa em 2K sem plano pago ou a ampliação em 8K fora do plano mais alto, tira a combinação dessa resolução, não da rodada: gere no que o plano oferece e diga a diferença.

Registre a fonte e a data do limite, que muda, e confira na tela.

No Help Center de dez/2026, o Nano Banana 3 do Flow dá 20 imagens por dia sem plano, 150 no Plus e no Pro e 600 no Ultra em 1K, 75 e 300 em 2K nativo nos planos pagos, e 50 por dia de 8K só no Ultra, partindo de um 2K nativo; o Nano Banana Pro, só do Ultra, é aposentado em 22/12/2026.

Se a soma passar do `Teto de crédito por foto`, diga isso antes de gerar, proponha tirar primeiro as de pior posição e peça à pessoa que escolha quais ficam. Não gaste crédito sem dizer o custo.

### Passo 4

Devolva a lista das combinações que vão gerar, da melhor posição para a pior, e a ordem em que as versões aparecem. Quem gera e registra é a habilidade da tarefa, que mostra as versões lado a lado, com a combinação de cada uma, e liga cada foto gerada à combinação que a gerou.

### Passo 5

Depois da resposta da pessoa, a habilidade da tarefa marca a foto escolhida como aprovada e cada versão não escolhida como reprovada, com o motivo no registro da foto. Se a pessoa recusa todas, todas ficam reprovadas. Uma versão aprovada com ajuste conta como aprovada, e o ajuste vai no registro da foto. Esta habilidade não grava peso, nota nem taxa: o banco recalcula quando o status muda. Releia a linha da combinação escolhida e diga a posição nova.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Ranking que premia quem gerou mais

Se você ordenar pela nota, a combinação que gerou mais fotos sobe só por ter mais chances, e a que gerou pouco nunca alcança.

1. Ordene pela taxa de aprovação e use a nota só para desempatar.
2. Faça gerar toda combinação abaixo do `Mínimo de fotos avaliadas`.

### Combinação presa fora da geração

Se você tirar a combinação da lista porque a taxa caiu, ela nunca mais gera e a taxa não tem como voltar.

1. Abaixo da `Taxa mínima de aprovação`, ela sai só da geração normal.
2. A pessoa pode pedi-la pelo nome, e a foto que ela gerar entra na taxa.

### Número gravado à mão

Se você gravar a nota ou a taxa no banco, o número fica sem a conta que o sustenta e diverge do status das fotos na próxima mudança.

1. O banco calcula nota, avaliadas, geradas e taxa pelas fotos ligadas.
2. Mude o status da foto, e não o número.

### Foto sem combinação

Se você deixar uma foto gerada sem apontar para a combinação, a taxa não a enxerga e o ranking parte de dados incompletos.

1. Ligue cada foto gerada a uma combinação só, ao registrá-la.
2. Se não souber qual gerou a foto, pergunte e não ligue por palpite.

### Revisão pendente tratada como reprovação

Se você marcar como reprovada a foto que ainda espera revisão, a taxa cai sem a pessoa ter recusado nada.

1. Só a foto aprovada ou reprovada conta como avaliada.
2. A que espera revisão fica como está até a resposta da pessoa.

### Modelo novo tratado como o antigo

Se você herdar a taxa do modelo substituído para o modelo novo, ou apagar a linha antiga, o ranking mistura desempenhos diferentes e o denominador some.

1. Dê ao modelo novo uma linha própria, com zero avaliadas, que gera até o mínimo.
2. Mantenha a linha antiga e as fotos dela, e tire-a da geração só na data da aposentadoria.

### Cota de plano contada como crédito

Se você somar só crédito numa ferramenta que limita por cota diária, a soma dá zero e a rodada para no meio.

1. Leia a cota do plano da pessoa por modelo e por recurso.
2. Diga quanto sobra antes de gerar, e gere na resolução que o plano oferece.

### Custo do banco desatualizado

Se você somar o custo do banco sem olhar o que a ferramenta mostra antes de gerar, a soma usa um valor velho e o aviso do teto sai errado.

1. Leia o custo na tela da ferramenta antes de cada geração, quando ela o mostra.
2. Se diferir do banco, diga a diferença e atualize o custo por imagem da combinação.
3. Sem meio de ler a tela, use o valor do banco e diga que não conferiu.

### Foto reprovada apagada

Se você apagar a página de uma foto reprovada para liberar espaço, as avaliadas da combinação caem e a taxa de aprovação sobe sem a ferramenta ter melhorado.

1. Apague só o arquivo da imagem e mantenha a linha com o status reprovada.
2. Só a pessoa decide apagar o arquivo, e só quando o ranking deixar de ser usado.

### Crédito gasto sem aviso

Se você gerar em todas as combinações pagas sem somar o custo, a pessoa descobre o gasto depois da foto.

1. Some o custo por imagem das que vão gerar.
2. Passando do `Teto de crédito por foto`, avise e peça a escolha antes.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Qual combinação gera a próxima foto da calça?

O banco tinha quatro combinações. Uma tinha duas fotos avaliadas, abaixo do mínimo de cinco, e entrou na rodada. As outras tinham taxas de 60, 40 e 15, e a de 15, já com oito fotos avaliadas, ficou fora. Somei o custo das três que geram, coube no teto e devolvi a ordem. A pessoa aprovou a segunda versão: marquei a segunda foto como aprovada e as outras duas como reprovadas, e a taxa da escolhida subiu no banco.

## Casos-limite

- Sem o banco, ou com uma só combinação: use a ferramenta da sessão, diga qual e não ranqueie.
- Todas as combinações com o mínimo de fotos avaliadas ficam abaixo da `Taxa mínima de aprovação`: gere nas duas melhores e converse com a pessoa sobre as ferramentas.
- O modelo de uma combinação é aposentado pela ferramenta: a combinação sai da geração na data dela, a linha e as fotos ficam, e o modelo que o substitui entra como linha nova.
- Uma combinação nova entra no banco: ela tem zero fotos avaliadas e gera até alcançar o mínimo.
- A pessoa pede uma combinação abaixo da taxa mínima: ela gera, e a escolha dela vale para a taxa como a de qualquer outra.
- O banco não tem a nota ou a taxa: diga a limitação, recomende a propriedade e ordene só pelo que existe.

## Pegadinhas

- A taxa parece uma nota de qualidade. É a parte das fotos avaliadas que a pessoa aprovou: 100 com uma foto avaliada diz muito menos que 70 com vinte, e por isso existe o mínimo.
- A foto que espera revisão não é reprovada. Ela só entra na taxa quando a pessoa a aprova ou a recusa.
- Gerar em todas as combinações parece de graça. A paga cobra a cada imagem, e o custo vem antes da geração.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
