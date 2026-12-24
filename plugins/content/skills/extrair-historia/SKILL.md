---
name: extrair-historia
description: Extrai a história de uma pessoa, de quem ela atende ou de uma notícia, com perguntas até o momento de mudança aparecer, e entrega a história estruturada. Usada quando a pessoa quer contar, achar, adaptar, cortar ou diagnosticar uma história, ou traz uma cena da vida, mesmo sem dizer storytelling. NÃO serve para escrever roteiro, legenda ou carrossel, escolher o tom de voz nem publicar.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  aliases:
    - storytelling
  related:
    - criar-carrossel-do-instagram
    - definir-reel-do-instagram
    - definir-roteiro-de-video
    - escrever-copywriting
    - escrever-legenda-do-post
    - evoluir-habilidade
  models:
    - historia-estruturada
---

# Extrair história

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fontes de storytelling` lista as páginas e os arquivos da base de conhecimento com o método de contar histórias que a marca segue, como transcrições, o mapa e a folha de preenchimento. Vazio: procure na base de conhecimento por storytelling antes de perguntar.
"Fontes de storytelling": []
# `Habilidade de tom de voz` vazia quer dizer que as palavras da história seguem só esta habilidade.
"Habilidade de tom de voz": ""
# `Pessoa da narração` é `terceira` ou `primeira`. `terceira` escreve a história final em terceira pessoa, mesmo quando a cena foi contada com "eu". `primeira` mantém o "eu". Um pedido da pessoa para aquela história vale mais.
"Pessoa da narração": "terceira"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Leia as `Fontes de storytelling` antes de conduzir, inclusive os arquivos de imagem, como o mapa e a folha do método. Uma cena que chega pela conversa não dispensa essa leitura. O método vem dessas fontes e desta habilidade, nunca de uma fórmula genérica nem de conteúdo da internet. O que faltar nelas e no relato, pergunte.

Identifique de onde a história vem: da vida de quem pede, da vida de uma pessoa que ela atende, ou de uma notícia. Da vida de outra pessoa, não atribua a ela fala, intenção nem sentimento que o relato não traz. De notícia, separe o fato publicado, o contexto que a pessoa deu e a interpretação narrativa.

Escolha o modo pelo pedido, pelo estado do material, pelo público, pelo objetivo e pelo canal. A pessoa não precisa saber o nome do modo. Com mais de um modo plausível, recomende uma sequência e confirme antes de avançar.

```mermaid
flowchart LR
  M{O material é?} -->|cena, caso ou notícia crua| C[Coletar: Passo 2]
  M -->|história pronta para outro público, canal ou tamanho| A[Adaptar, cortar ou dar novo propósito: Passo 6]
  M -->|história para avaliar| D[Diagnosticar: Passo 5]
```

### Passo 2

Confira se o público está definido. Sem ele, pergunte antes de montar. Depois, a história aponta para esse público e não tenta servir a todo mundo.

Tenha também, de uma vez só:

- o que esse público já sabe de quem conta e o que ainda precisa entender;
- a ação esperada, ou que não há ação, só a história;
- onde a história vai entrar;
- o que pode e o que não pode ser contado, e que nomes, diagnósticos, valores e datas ficam preservados;
- se quem conta aceita aparecer como protagonista.

Quando a história serve a uma arrecadação, tenha ainda para que é o dinheiro, o valor, o prazo e o que acontece com a meta batida ou não.

### Passo 3

Peça uma cena concreta que ficou marcada. Ela pode ser pequena: uma conversa, uma madrugada, uma decisão. Para a cena, pergunte onde a pessoa estava, quem estava com ela, o que aconteceu, que detalhe sensorial ela lembra, o que disse ou pensou, com as palavras exatas se lembrar, e o que estava em risco.

Cave só o momento de mudança: o instante em que a pessoa entendeu algo novo e deixou de ser quem era. Use duas ou três perguntas, como o que mudou nela depois, em que segundo deixou de ser quem era, e que vínculo estava em risco. O resto da história não recebe a mesma profundidade.

Confirme que o momento é pequeno, interno e universal: quem não viveu aquilo se reconhece nele. Sem virada, o material ainda é relato, e a coleta volta à cena.

Feche o arco numa frase de trabalho: quem a pessoa era, quem é hoje e por quê. Defina primeiro o fim e só depois o começo, que é o oposto do fim.

Pergunte, cutuque e cobre o detalhe concreto até os oito elementos do Passo 4 aparecerem, começando pelas lacunas que impedem achar ou sustentar o momento de mudança. Quando pedir mais respostas, mostre quais elementos estão ausentes ou frágeis.

Fato, fala, sentimento e detalhe sensorial vêm de quem conta. Lacuna vira pergunta, nunca invenção, suposição nem "o que faria sentido".

Observe o tempo todo se há distância segura para contar. Quando o material ainda estiver cru, interrompa a coleta ou a montagem e diga: "isso ainda é relato, não conte agora". Não pressione, não cave detalhe sensível, não embeleze a dor nem busque impacto às custas da pessoa. Retome só quando houver segurança.

### Passo 4

Monte a história em volta do momento de mudança, em três partes.

O começo fisga. Ele usa um dos ganchos do método, que as `Fontes de storytelling` definem, abre o mais perto possível do momento de mudança e ancora o tempo e o lugar já nas primeiras frases. O contexto cortado da abertura volta no meio, quando quem lê já se importa.

A ponte leva do começo ao momento de mudança com estes elementos:

- zoom: a história não começa antes do necessário;
- tempo e local: cada cena tem um lugar e uma hora, numa frase;
- sensorial: um ou dois sentidos por cena, de preferência fora da visão;
- objeto simbólico: um detalhe pequeno que carrega o significado da história;
- ação: o gesto no lugar do sentimento;
- diálogo: uma fala curta, literal, na boca de quem falou;
- mostrar em vez de dizer: a emoção não é nomeada, e entra a assinatura física dela;
- o ordinário: o hábito comum em que quem lê se enxerga.

O fecho entrega a mensagem logo depois do ponto mais alto de emoção, nunca antes. Ele liga uma palavra-chave da história à mensagem e faz o convite como convite, não como venda.

A ponte prende quando fala de uma pessoa e não de uma multidão, quando uma criança a entenderia, quando a emoção vira coisa concreta e quando mostra o ponto fraco que gera confiança. Confira os quatro.

Escreva em frases curtas, na `Pessoa da narração`.

### Passo 5

Antes de entregar, e no modo de diagnóstico, rode a varredura. Corrija e repita até passar. O que só a pessoa sabe vira pergunta.

- [ ] A história está dividida nos oito elementos, e cada ausente ou frágil está nomeado.
- [ ] O momento de mudança é pequeno, interno e reconhecível.
- [ ] Os dois ou três pontos mais frágeis estão apontados, cada um com o trecho exato, o motivo, o elemento que ele compromete e opções de reescrita que preservam os fatos, a voz e o momento de mudança.
- [ ] Cada emoção nomeada, até quatro, tem duas assinaturas físicas, ligadas ao trecho, tiradas do relato ou de uma resposta da pessoa.
- [ ] A fala não tem travessão, e o texto não tem a fórmula "não é X, é Y", emoji nem clichê motivacional.
- [ ] As palavras passaram pela `Habilidade de tom de voz`.
- [ ] Nada foi inventado nem reescrito em silêncio.

### Passo 6

Para adaptar, cortar ou dar novo propósito, preserve primeiro os fatos, o momento de mudança e a mensagem. Só depois ajuste o público, o contexto, o objetivo, o tamanho ou o canal, e rode o Passo 5 na versão nova.

### Passo 7

Leia o modelo de saída `historia-estruturada` quando for gerar a saída.

Entregue a história inteira, montada. Não abra modos separados de começo, ponte e fecho, e não explique cada peça a quem pediu só a história.

Sugira poucos desdobramentos, coerentes com o público, o objetivo e os canais, cada um com o motivo e a habilidade que o faz: `definir-roteiro-de-video`, `definir-reel-do-instagram`, `criar-carrossel-do-instagram`, `escrever-legenda-do-post` ou `escrever-copywriting`. Passe a ela a história, o público, o objetivo, o momento de mudança, a mensagem e os limites de exposição.

Sugira guardar a história na lista de conteúdos do projeto. Não transforme, não cadastre e não publique sem pedido.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Relato entregue como história

Se você montar o texto sem o instante em que a pessoa mudou, a entrega é uma sequência de fatos, e quem lê não se reconhece.

1. Volte à cena e pergunte pelo momento de mudança.
2. Confirme que ele é pequeno, interno e universal.
3. Só então monte o começo, a ponte e o fecho.

### Lacuna preenchida

Se você completar o cheiro, a fala ou o sentimento que o relato não traz, a história deixa de ser de quem contou.

1. Nomeie o elemento que falta.
2. Pergunte à pessoa.
3. Sem resposta, entregue sem o elemento e diga qual faltou.

### Dor cavada

Se você insistir numa virada que ainda dói como ferida aberta, a história vira exposição.

1. Pare a coleta ou a montagem.
2. Diga: "isso ainda é relato, não conte agora".
3. Retome só com distância segura.

### Formato escrito aqui

Se você escrever o roteiro, os slides ou a legenda nesta habilidade, os critérios do formato ficam de fora.

1. Entregue a história estruturada.
2. Sugira a habilidade do formato e passe a ela a história e os limites.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quero contar como comecei a marca, mas não sei por onde

A habilidade perguntou o público e os limites de exposição, pediu uma cena pequena e cavou o instante em que a pessoa decidiu não voltar ao emprego. Entregou a história em terceira pessoa, com dois pontos frágeis e as reescritas, e sugeriu um Reel por `definir-reel-do-instagram`.

### olha essa história que escrevi, tá boa?

A habilidade diagnosticou: mapeou os oito elementos, mostrou que faltavam o objeto simbólico e uma fala literal, e fez duas perguntas. Não reescreveu.

## Casos-limite

- A pessoa pede só o gancho de uma história: entregue a história inteira e diga que o gancho de um formato é da habilidade dele.
- O material tem mais de uma história: escolha uma com a pessoa e guarde as outras como sugestão.
- A história é de uma pessoa atendida que não está na conversa: pergunte a quem pede o que essa pessoa autorizou contar.
- A notícia não traz fala literal: a história fica sem diálogo, e a resposta diz isso.
- As `Fontes de storytelling` não definem os ganchos: pergunte onde está a definição e não invente um.

## Pegadinhas

- A cena chega em primeira pessoa e parece pedir o "eu" no texto final. A `Pessoa da narração` decide, e o padrão é a terceira.
- Uma virada grande parece mais forte. O momento de mudança que prende é pequeno e interno.
- Cinco sentidos numa cena parecem riqueza. Um ou dois bastam, e a visão é o mais fraco.
- A história pronta parece pedir o post. O post só nasce com pedido.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
