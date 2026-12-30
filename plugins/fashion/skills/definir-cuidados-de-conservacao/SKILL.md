---
name: definir-cuidados-de-conservacao
description: Define, corrige e revisa os cuidados de conservação de uma peça têxtil pela NBR NM ISO 3758 e responde como conservá-la. Usada quando alguém pede os símbolos ou os cuidados de lavagem, ou pergunta como lavar, secar, passar ou guardar, mesmo sem citar a norma. NÃO serve para cadastrar o tecido, montar a composição nem imprimir a etiqueta.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.2"
  related:
    - definir-aplicacao-textil
    - definir-composicao-textil
    - definir-tecido
    - evoluir-habilidade
    - procurar-fonte-de-dados
    - redigir-com-tom-de-voz
---

# Definir cuidados de conservação

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
# `Edição da NBR NM ISO 3758` é o ano da edição cujos símbolos a etiqueta usa.
"Edição da NBR NM ISO 3758": "2026"
# `Edição citada pelo regulamento técnico` é o ano da edição que o regulamento técnico de etiquetagem têxtil em vigor cita. Quando o regulamento passar a citar outra edição, mude este valor.
"Edição citada pelo regulamento técnico": "2013"
# `Agente de norma ou lei` confirma o sentido de um símbolo ou uma regra do regulamento, com o item e a fonte. Vazio, ou sem o plugin dele instalado, a dúvida volta à pessoa como ponto em aberto.
"Agente de norma ou lei": "legal:assessoria-juridica"
# Nomes de banco e de propriedade: o projeto define. Vazios, use `procurar-fonte-de-dados` antes de perguntar.
# `Onde gravar os cuidados` é `variante` ou `tecido e aplicação`. Com `variante`, a variante tem uma propriedade por processo de cuidado. Com `tecido e aplicação`, o cuidado fica no tecido e na aplicação, e o da variante é calculado das partes, com o padrão do projeto no processo que nenhuma parte define.
"Onde gravar os cuidados": "variante"
# `Banco de variantes`: com `variante` em `Onde gravar os cuidados`, a variante tem uma propriedade por processo de cuidado e a fonte de cada um.
"Banco de variantes": ""
# `Banco de cuidados` é a lista canônica de cuidados do projeto, cada um numa categoria, uma por processo. Vazio, o cuidado é gravado como o banco da peça ou do tecido já o guarda.
"Banco de cuidados": ""
# `Propriedade do cuidado padrão` marca no `Banco de cuidados` o padrão do projeto em cada categoria.
"Propriedade do cuidado padrão": ""
# `Propriedade do nível de permissividade` ordena os cuidados de uma categoria, do mais brando, 0, ao que mais aceita.
"Propriedade do nível de permissividade": ""
```

## Instruções

As habilidades do plugin `voice` citadas aqui só existem com ele instalado. Sem ele, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

O cuidado da etiqueta é da variante, não do tecido. Ache a variante pelo nome e pelas variações de nome, e leia as linhas de materiais dela, como `definir-composicao-textil` as grava, as aplicações, como `definir-aplicacao-textil` as liga, e os cuidados já gravados, na variante ou nas partes, conforme `Onde gravar os cuidados`.

Com `tecido e aplicação`, a variante não guarda cuidado: não crie nem sugira propriedade de cuidado nela. Com `Banco de variantes` vazio, use `procurar-fonte-de-dados`, dizendo que o banco guarda uma propriedade por processo de cuidado. Banco fora do workspace conectado: pare.

### Passo 2

Leia os cuidados de cada tecido e aplicação na página dele, com o link da fonte, que vem da ficha do fornecedor gravada por `definir-tecido`, ou o comentário de quem informou o cuidado. Não escreva cuidado de memória nem copie de outro tecido, mesmo do mesmo fornecedor. Tecido com o campo de cuidados vazio e o arquivo da ficha na página: abra o arquivo, leia todas as páginas e grave os cuidados que ele traz, por `definir-tecido`, sem perguntar à pessoa. Tecido sem cuidados na ficha: cobre do fornecedor por `definir-tecido`, diga que a variante fica sem cuidados gravados e pare nela.

Com `Banco de cuidados`, ligue o cuidado da lista em vez de escrever texto solto. Cuidado que a ficha pede e a lista não tem é dito na resposta, e a pessoa decide se entra na lista.

Cuidado que uma pessoa informa para uma peça, um tecido ou uma aplicação é gravado no mesmo fluxo, no campo e num comentário da página, com a data e a hora, quem informou e a orientação com as palavras dela. Responda na discussão da página, se já houver uma. Sem saber quem informou, pergunte, e não atribua à fonte mais frequente.

Ele troca só o cuidado que contradiz, e os demais ficam. Contradisse a ficha, a norma ou um risco de dano conhecido: avise antes de trocar.

### Passo 3

Monte um cuidado só, que sirva para o produto como um todo. Em cada processo, o símbolo dá o tratamento mais severo que não causa dano irreversível, então vale o mais brando entre os limites das partes: a frente aceita 40 °C e o forro 30 °C, a lavagem fica em 30 °C. Diga qual parte limitou cada processo.

- [ ] Os cinco processos, nesta ordem: lavagem, alvejamento, secagem, passadoria e cuidado têxtil profissional.
- [ ] Lavagem não permitida: indique a limpeza profissional, a seco ou úmida.
- [ ] Secagem em tambor não permitida: indique ao menos um símbolo de secagem natural.
- [ ] Todos os processos principais não permitidos: informe "produto descartável".
- [ ] Símbolo com texto junto: o texto corresponde ao símbolo.

Com a `Propriedade do nível de permissividade`, o mais brando é o de menor nível na categoria.

Processo que nenhuma parte define recebe o cuidado marcado na `Propriedade do cuidado padrão` da categoria. Nenhum marcado: peça a definição antes de preencher. Mais de um: diga o conflito e não escolha. O padrão aplicado não é orientação de pessoa e não leva autoria.

Uma aplicação, como um bordado, que pede cuidado mais brando que o resto entra no cuidado do produto. Ela pode ganhar, além disso, uma informação separada, nunca no lugar da obrigatória.

### Passo 4

Use os símbolos da `Edição da NBR NM ISO 3758`. Quando ela é diferente da `Edição citada pelo regulamento técnico`, ponha o texto correspondente junto de cada símbolo que não existe na edição citada. Com as duas edições iguais, não acrescente texto por causa da edição. Na dúvida sobre o sentido de um símbolo ou de uma regra, chame o `Agente de norma ou lei` e não escolha.

### Passo 5

Mostre os cinco processos com o símbolo, o texto quando houver, a parte que limitou e o link da fonte, e diga a edição que usou. Com `variante` em `Onde gravar os cuidados`, grave na variante e dê o link dela. Com `tecido e aplicação`, grave no tecido e na aplicação os cuidados da ficha de cada um, dê o link de cada página e diga qual processo da variante veio do padrão do projeto. Correção pedida é gravada, não só comentada.

Na revisão em lote, como recriar as etiquetas pela edição nova, monte antes um plano com cada variante cujos cuidados mudam, o que muda e por quê. Com `tecido e aplicação`, o plano lista também os tecidos e as aplicações que vão ser gravados e separa as variantes que só ganham a ficha como fonte, sem mudar o resultado. Depois, confira o plano contra as fichas e grave só depois do sim da pessoa. Entregue a lista das variantes que mudaram, para recriar as etiquetas. A impressão fica fora desta habilidade.

### Passo 6

Dúvida de cliente sobre conservar a peça, como lavagem, secadora, sol, calor, mancha, armazenamento ou uso seguro: responda com o que a peça, a ficha, o comentário registrado ou a norma sustentam. Sem fonte para o ponto perguntado, diga que não há orientação gravada e o limite da peça, sem completar com o que vale para a fibra.

O texto que a cliente lê é uma lista de itens curtos, um cuidado por item, com cada alerta, como evitar sol ou secadora, num item próprio. Só conservação e uso seguro: descrição, história, composição, preço e SEO ficam nos campos deles, e um campo de cuidado que os mistura é separado. Escreva no tom da marca, por `redigir-com-tom-de-voz`.

Termo de ofício que a cliente pode não conhecer vem no próprio item depois das palavras comuns, como “não usar alvejante nem água sanitária (não alvejar)”.

### Passo 7

Ao criar ou revisar o `Banco de cuidados`, cada cuidado fica na categoria do processo do símbolo, afirmativo ou negativo: "não secar em tambor" é de secagem em tambor, não de uma categoria de proibições. Corrija a categoria antes de usar o cuidado.

Em cada categoria, o nível começa em 0 no mais brando e sobe de um em um, sem repetir nem pular. Ao mover um cuidado de categoria, refaça a sequência das duas.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Cuidado do tecido copiado na peça

Se você copiar o cuidado do tecido da frente como o da peça, o forro ou o bordado que pede menos calor estraga na primeira lavagem.

1. Leia os cuidados de todas as partes e aplicações.
2. Em cada processo, fique com o mais brando e diga qual parte limitou.

### Propriedade de cuidado criada na variante

Se você cria uma propriedade de cuidado na variante quando o projeto grava os cuidados no tecido e na aplicação, o mesmo cuidado passa a ter duas fontes, e uma delas fica velha na próxima troca de tecido.

1. Leia `Onde gravar os cuidados`.
2. Com `tecido e aplicação`, grave nas partes e calcule o da variante.

### Lavagem proibida sem alternativa

Se você marcar a lavagem como não permitida e parar aí, a etiqueta fica fora do regulamento, que exige a limpeza profissional nesse caso.

1. Indique a limpeza profissional, a seco ou úmida.
2. Faça o mesmo com a secagem natural quando o tambor não é permitido.

### Símbolo novo sem texto

Se você usar um símbolo que só existe numa edição mais nova que a citada pelo regulamento, a fiscalização pode não reconhecê-lo.

1. Compare a `Edição da NBR NM ISO 3758` com a `Edição citada pelo regulamento técnico`.
2. Diferentes: ponha o texto correspondente junto do símbolo novo.

### Cuidado inventado

Se você completar o cuidado de um tecido sem ficha pelo que parece certo para a fibra, a etiqueta promete um tratamento que ninguém testou.

1. Abra antes o arquivo da ficha que a página do tecido guarda: o cuidado pode estar lá, sem ter sido gravado.
2. Sem ele, cobre o cuidado do fornecedor por `definir-tecido`.
3. Deixe a variante sem cuidados gravados até a ficha chegar.

### Padrão escolhido em silêncio

Se você preencher um processo sem padrão marcado, ou com dois marcados, a etiqueta leva uma escolha que ninguém fez.

1. Sem padrão, peça a definição.
2. Com dois, diga quais são e espere.

### Cuidado informado só no campo

Se você atualiza o campo sem o comentário, ninguém sabe depois quem mandou nem quando, e a próxima ficha apaga a orientação.

1. Grave o campo e o comentário no mesmo fluxo.
2. Sem autoria clara, pergunte antes.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quais são os cuidados da camisa de linho com forro de viscose?

A frente em linho aceita lavagem a 40 °C e passadoria em temperatura alta, e o forro em viscose só 30 °C e temperatura média. A etiqueta ficou com lavagem a 30 °C, não alvejar, não secar em tambor com secagem na sombra, passar em temperatura média e limpeza a seco profissional. O forro limitou a lavagem e a passadoria. Usei a edição de 2026 e dei o link da ficha de cada tecido.

### revisa os cuidados de todas as variantes pela norma nova, vamos recriar as etiquetas

Montei o plano com 12 variantes cujos cuidados mudam, quase todas pelo símbolo de passar sem vapor, que ganhou o texto junto porque o regulamento ainda cita a edição de 2013. Gravei depois do sim e entreguei a lista das 12 para recriar as etiquetas, sem imprimir nenhuma.

### posso colocar essa regata na secadora?

A resposta saiu em itens curtos, no tom da marca: não usar secadora, com o motivo na peça, e secar no varal à sombra. Sobre guardar pendurada, disse que não há orientação gravada.

## Casos-limite

- A dúvida é sobre mancha e nenhuma fonte trata dela: diga isso, e ofereça perguntar a quem fez a peça.

- Parte não têxtil, como um botão de metal: entra no cuidado do produto como um todo quando limita algum processo.
- Peça dupla face: as duas faces entram no mesmo cuidado.
- A pessoa traz a etiqueta antiga de outra peça: ela não é ficha. Leia os cuidados dos tecidos desta variante.
- O fornecedor manda os cuidados como texto, sem símbolo: traduza para o símbolo da edição do parâmetro e guarde o texto do fornecedor como fonte.

## Pegadinhas

- A ABNT NBR NM ISO 3758:2026, idêntica à ISO 3758:2023, está em vigor desde 30/10/2026 e cancelou a edição de 2013. Mesmo assim, a Portaria Inmetro nº 118/2021, que torna obrigatória a informação de cuidados, cita a NM ISO 3758:2013 com o ano. O cancelamento na ABNT não muda a referência da portaria, e só um ato novo do Inmetro a muda.
- A etiqueta emitida pela edição de 2013 continua conforme ao regulamento, antes e depois de 30/10/2026. Trocar pela edição nova é decisão do projeto, não obrigação.
- O prefácio da ISO 3758:2023 lista o que é novo: lavagem à mão em temperatura ambiente, passar sem vapor, solventes novos e a grafia alinhada à GINETEX. Esses são os símbolos que pedem texto junto enquanto o regulamento citar a edição de 2013.
- O regulamento não diz "mais restritivo". Ele pede o cuidado "adequado ou mais razoável para o produto como um todo", e a norma define o símbolo como o tratamento mais severo sem dano irreversível. Juntas, as duas regras dão o mais brando entre as partes.
- Cada símbolo precisa caber num quadrado de, no mínimo, 16 mm², sem contar a cruz, as barras e os pontos. O tamanho é da impressão, mas um símbolo com texto longo junto pode não caber na etiqueta.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
