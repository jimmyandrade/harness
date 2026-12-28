---
name: escrever-press-release
description: Escreve e revisa o release de música, álbum, show ou artista a partir de fatos confirmados. Usada quando a pessoa quer divulgar um lançamento à imprensa ou a uma premiação, mesmo sem dizer press release. NÃO serve para texto que vende, biografia, nem enviar o release.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - escrever-copywriting
    - evoluir-habilidade
    - extrair-historia
    - redigir-com-tom-de-voz
  models:
    - press-release
---

# Escrever press release

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fontes do release` lista onde o projeto guarda os fatos do artista e do lançamento: ficha da música, do show, prêmios, matérias e números das redes.
"Fontes do release": []
# `Contato para a imprensa` é o nome, o e-mail e o telefone que entram no release.
"Contato para a imprensa": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Release divulga, não vende. Para um texto que vende, siga `escrever-copywriting`.

Quando o destino é quem contrata shows e eventos, avise que o release é a última coisa a enviar a essa pessoa.

Defina o que está sendo divulgado, uma música, um álbum, um show ou um artista, e para quem o release vai. O texto se adapta ao público e ao veículo que o recebe.

### Passo 2

Leia as `Fontes do release` e responda com elas antes de perguntar. O que faltar, pergunte de uma vez só.

Para qualquer release: o que esperar deste semestre, do próximo ou dos dois?

Para uma música, também:

- Como ela nasceu e sobre o que fala?
- Ela estará em algum EP, álbum ou coletânea?
- Há videoclipe em vista?
- Que influências a pessoa cita para ela, e que artistas a inspiraram?
- Como a arte da capa se encaixa com o single?
- De quem é a capa, e de quem é a foto?

Confira também se já existe a foto de divulgação. Sem ela, peça que a pessoa faça uma para usar em todos os lugares.

### Passo 3

Anote a fonte de cada prêmio, número, citação, data e colaboração. O que não tem fonte vira pergunta e não entra no texto.

Quando a história do artista ou do projeto ainda não está estruturada, siga `extrair-historia` antes de escrever. O release usa a história que ela entrega.

### Passo 4

Leia o modelo de saída `press-release` quando for gerar a saída.

Comece forte: as 2 ou 3 primeiras linhas decidem se a leitura continua. Depois, revele os detalhes aos poucos, para cada parágrafo dar vontade de ler o próximo.

Ao falar de estilo musical e de influências, explique com palavras que o público do veículo conhece, sem perder o envolvimento.

A filiação a uma entidade do setor, como uma associação de autores, e quem cuida da produção fonográfica são dados de cadastro, não motivo para divulgar. Eles só entram quando a oportunidade ou o veículo que recebe o release exige.

### Passo 5

Passe o texto por `redigir-com-tom-de-voz`. O registro continua formal e acessível.

Depois, confira cada item, corrija e repita até passar:

- [ ] É claro, conciso e direto, e cada palavra conta.
- [ ] É modesto: mostra quem é o artista de forma honesta.
- [ ] Não tem elogio, como "ícone" ou "voz marcante", fora de citação da imprensa.
- [ ] Cada citação está entre aspas, com quem citou e a publicação.
- [ ] Não tem palavra rebuscada, texto prolixo nem bloco longo e denso.
- [ ] A informação crucial está no título e no resumo.
- [ ] Nenhum título está todo em maiúsculas.
- [ ] Não tem erro de ortografia, gramática nem concordância.
- [ ] Todo fato tem fonte.
- [ ] Não tem filiação a entidade do setor nem responsável pela produção fonográfica, salvo exigência de quem recebe.
- [ ] Está adaptado ao público e ao veículo.

### Passo 6

Entregue o release e, à parte, a lista `Sem conferir`, com as perguntas que faltam. O envio à imprensa só acontece com o sim da pessoa, para aquele texto e aquele destino.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Elogio no título

Se você abrir com "dona de um vozeirão marcante", o release elogia quem ele deveria apresentar, e o veículo descarta o texto como propaganda.

1. Troque o elogio por um fato com fonte, como uma colaboração, um prêmio ou o lançamento.
2. Se um veículo de imprensa escreveu o elogio, use-o como citação, com quem citou e a publicação.

### Prova social inventada

Se você preencher as realizações com um prêmio, um número ou uma citação que nenhuma fonte traz, o veículo publica um erro com o nome do artista.

1. Tire o que não tem fonte.
2. Pergunte em `Sem conferir`.
3. Se nada sobrar, a parte sai do release.

### Release que virou biografia

Se você contar a vida do artista em ordem, o lançamento aparece tarde e quem lê para antes de chegar a ele.

1. Volte ao que está sendo lançado e ponha isso no título e no resumo.
2. Deixe da história só o que explica este projeto.

### Dado de cadastro no release

Se você fechar as realizações com a associação a que o artista é filiado, ou com quem cuida da produção fonográfica dele, a frase ocupa o lugar de uma conquista e não diz nada a quem lê.

1. Leia o que a oportunidade ou o veículo pede.
2. Sem essa exigência, tire a frase, mesmo com fonte.
3. Com a exigência, ponha só o dado pedido.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### escreve o release do primeiro álbum dele

O título ficou "O músico que já tocou com Elza Soares e Lenine lança seu primeiro álbum": um fato confirmado na ficha, sem elogio. A resposta perguntou, em `Sem conferir`, quem fez a foto da capa.

### faz o release do EP da Fulana, ela tem um vozeirão marcante

O elogio não tinha fonte na imprensa e ficou de fora. O título ficou "A compositora Fulana se prepara para lançar seu primeiro EP autoral".

## Casos-limite

- O release é para uma indicação ou um prêmio: inclua a formação. Nos outros casos, ela fica de fora.
- O edital exige filiação a uma entidade do setor ou o responsável pela produção fonográfica: o dado entra, na forma que o edital pede.
- Não há prêmio, matéria nem número que ajude: a parte de realizações sai, sem aviso no texto.
- O texto já existe e a pessoa quer a revisão: rode a conferência do Passo 5 e mostre o que mudou e por quê.
- O mesmo release vai para veículos diferentes: os fatos ficam iguais, e o resumo e o destaque mudam para cada um.
- Falta uma resposta e há urgência: entregue com o que está confirmado e deixe o resto em `Sem conferir`.

## Pegadinhas

- O release parece material de venda para quem contrata show. Ele divulga, e para essa pessoa é o último envio.
- O elogio parece dar força ao título. No release, ele só vale na boca de um veículo de imprensa.
- A história parece pedir uma biografia. Ela conta só a jornada até este projeto.
- A formação parece obrigatória, porque tem lugar no modelo. Ela só entra quando valida a pessoa.
- A filiação a uma associação de autores parece dar credibilidade. É cadastro, e só entra quando quem recebe exige.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
