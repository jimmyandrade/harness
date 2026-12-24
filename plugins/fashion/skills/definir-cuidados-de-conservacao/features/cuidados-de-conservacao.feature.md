# Funcionalidade: Cuidados de conservação

O tratamento de cuidado para a conservação é da variante, não do tecido. Ele sai dos cuidados de cada tecido e aplicação da variante, gravado na variante ou calculado das partes conforme `Onde gravar os cuidados`, pela edição da NBR NM ISO 3758 que o projeto escolheu, nos cinco processos e na ordem que o regulamento técnico exige.

## Regra: o cuidado vem da ficha, nunca de memória

### Exemplo: Tecido com cuidados na ficha

- Dado que a variante usa um tecido cujos cuidados vieram da ficha do fornecedor
- Quando a habilidade define os cuidados da variante
- Então ela lê os cuidados do tecido com o link da fonte
- E mostra o link da fonte de cada cuidado na resposta

### Exemplo: Tecido sem cuidados na ficha

- Dado que um tecido da variante não tem cuidados na ficha
- Quando a habilidade define os cuidados da variante
- Então ela cobra os cuidados do fornecedor
- Mas não grava cuidado inventado nem copiado de outro tecido

## Regra: um cuidado só para o produto como um todo

### Exemplo: Dois tecidos com cuidados diferentes

- Dado que a frente aceita lavagem a 40 °C e o forro só a 30 °C
- Quando a habilidade define os cuidados da variante
- Então a lavagem fica a 30 °C
- E a resposta diz que o forro limitou a lavagem

### Exemplo: Cinco processos na ordem

- Dado que a habilidade definiu os cuidados da variante
- Quando ela grava
- Então os processos ficam na ordem lavagem, alvejamento, secagem, passadoria e cuidado têxtil profissional

## Regra: as regras do regulamento entram antes de gravar

### Exemplo: Lavagem não permitida

- Dado que nenhuma parte aceita lavagem
- Quando a habilidade define os cuidados da variante
- Então ela indica a limpeza profissional, a seco ou úmida

### Exemplo: Secagem em tambor não permitida

- Dado que uma parte não aceita secagem em tambor
- Quando a habilidade define os cuidados da variante
- Então ela indica ao menos um símbolo de secagem natural

### Exemplo: Nada permitido

- Dado que todos os processos principais ficam como não permitidos
- Quando a habilidade define os cuidados da variante
- Então ela informa "produto descartável"

## Regra: a edição da norma vem do parâmetro

### Exemplo: Edição na resposta

- Dado que `Edição da NBR NM ISO 3758` é 2026
- Quando a habilidade responde
- Então ela diz que usou a edição de 2026

### Exemplo: Símbolo que o regulamento ainda não cita

- Dado que `Edição da NBR NM ISO 3758` é 2026
- E `Edição citada pelo regulamento técnico` é 2013
- E um símbolo escolhido existe só na edição de 2026, como passar sem vapor
- Quando a habilidade define os cuidados da variante
- Então ela põe o texto correspondente junto do símbolo

### Exemplo: Regulamento atualizado

- Dado que `Edição da NBR NM ISO 3758` e `Edição citada pelo regulamento técnico` são iguais
- Quando a habilidade define os cuidados da variante
- Então ela não acrescenta texto só por causa da edição

## Regra: a revisão em lote passa por um plano

### Exemplo: Recriar as etiquetas pela edição nova

- Dado que a pessoa pede para revisar os cuidados de todas as variantes pela edição do parâmetro
- Quando a habilidade revisa em lote
- Então ela mostra antes um plano com cada variante cujos cuidados mudam, o que muda e por quê
- E grava só depois do sim da pessoa
- E entrega a lista das variantes que mudam, para recriar as etiquetas
- Mas não imprime nenhuma etiqueta

## Regra: o projeto escolhe onde gravar os cuidados

### Exemplo: Sem o parâmetro, grava na variante

- Dado que as instruções do projeto não definem `Onde gravar os cuidados`
- Quando a habilidade grava os cuidados
- Então ela grava na variante, uma propriedade por processo, como antes

### Exemplo: Gravação no tecido e na aplicação

- Dado que `Onde gravar os cuidados` é `tecido e aplicação`
- E a variante não tem propriedade de cuidado
- Quando a habilidade grava os cuidados
- Então ela grava no tecido e na aplicação os cuidados da ficha de cada um
- Mas não cria nem sugere propriedade de cuidado na variante

### Exemplo: Cuidado da variante calculado das partes

- Dado que `Onde gravar os cuidados` é `tecido e aplicação`
- E a frente aceita secar no varal e o forro só na horizontal
- E nenhuma parte define a limpeza a úmido
- Quando a habilidade mostra o cuidado da variante
- Então a secagem fica na horizontal e a resposta diz que o forro limitou
- E a resposta diz que a limpeza a úmido veio do padrão do projeto

### Exemplo: Lote separa o que muda do que só ganha fonte

- Dado que `Onde gravar os cuidados` é `tecido e aplicação`
- E a pessoa pede a revisão em lote
- Quando a habilidade monta o plano
- Então o plano lista os tecidos e as aplicações que vão ser gravados
- E separa as variantes cujo cuidado calculado muda das que só ganham a ficha como fonte
- E a lista para recriar etiquetas traz só as variantes que mudam

## Regra: banco vazio procura antes de perguntar

### Exemplo: Banco de variantes não definido

- Dado que as instruções do projeto não definem o banco de variantes
- Quando a habilidade precisa ler ou gravar os cuidados
- Então ela chama a habilidade de procurar antes de perguntar
- Mas não escolhe um banco de outro workspace

## Regra: o padrão do projeto preenche o que ninguém define

### Exemplo: Categoria sem padrão marcado

- Dado que nenhuma parte define a limpeza a úmido
- E nenhum cuidado dessa categoria está marcado como padrão
- Quando a habilidade define os cuidados
- Então ela pede a definição antes de preencher esse processo

## Regra: o cuidado informado por uma pessoa fica com autoria e data

### Exemplo: Orientação dada na conversa

- Dado que uma pessoa identificada informa um cuidado de um tecido
- Quando a habilidade grava
- Então ela atualiza o cuidado e registra um comentário com a data, a hora, quem informou e a orientação
- E troca só o cuidado que a orientação contradiz

### Exemplo: Autoria desconhecida

- Dado que o contexto não diz quem informou o cuidado
- Quando a habilidade vai registrar
- Então ela pergunta antes de atribuir a autoria

## Regra: a dúvida da cliente tem resposta curta e com fonte

### Exemplo: Secadora

- Dado que a cliente pergunta se a peça vai à secadora
- Quando a habilidade responde
- Então a resposta é uma lista de itens curtos, no tom da marca, com o alerta em item próprio
- E não traz descrição, composição nem preço

### Exemplo: Ponto sem fonte

- Dado que nenhuma fonte trata de como guardar a peça
- Quando a cliente pergunta
- Então a habilidade diz que não há orientação gravada

## Regra: a lista de cuidados segue o processo e o nível

### Exemplo: Cuidado negativo

- Dado que "não secar em tambor" está numa categoria de proibições
- Quando a habilidade revisa a lista
- Então ela o move para a categoria de secagem em tambor
- E refaz o nível das duas categorias, sem repetição nem lacuna
