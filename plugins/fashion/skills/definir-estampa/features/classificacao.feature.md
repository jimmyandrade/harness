# Funcionalidade: Classificação, estado e versão da estampa

## Regra: a linha da marca é conferida

### Exemplo: Estampa que puxa para outra linha

- Dado que o projeto tem linhas de marca
- Quando a estampa puxa mais para outra linha
- Então a habilidade não a classifica na primeira
- E na indecisão registra Em dúvida com o motivo

### Exemplo: Estampa bloqueada

- Dado que a estampa está bloqueada para uma linha
- Quando a pessoa prepara uma simulação dessa linha
- Então a habilidade não usa a estampa

## Regra: o estado diz se a estampa pode ser simulada

### Exemplo: Cor em aberto

- Dado que a cor da estampa ainda está em teste
- Quando a habilidade registra o estado
- Então ela marca em tratamento
- Mas não a marca como pronta para simulação

## Regra: mudança grande cria versão

### Exemplo: Filtro que muda a aparência

- Dado que uma manipulação altera muito a estampa
- Quando a habilidade grava
- Então ela cria a versão nova em registro próprio
- E deixa a anterior como está

## Regra: o nome e o acabamento são registrados

### Exemplo: Estampa sem nome

- Dado que a estampa não tem nome
- Quando a habilidade cadastra
- Então ela dá um nome provisório no formato do parâmetro

### Exemplo: Acabamento pedido

- Dado que a estampa pede um efeito, como glitter floculado
- Quando a habilidade cadastra ou revisa
- Então ela registra o acabamento

## Regra: o estudo fica guardado por inteiro

### Exemplo: Estudo com várias versões

- Dado que a pessoa pede para guardar um estudo de estampa
- Quando a habilidade cadastra
- Então ela cria um registro por versão, em tratamento
- E cada registro leva os arquivos que refazem a versão

### Exemplo: Pasta do computador

- Dado que a pessoa pediu para remover a pasta do estudo
- Quando um arquivo dela ainda não foi baixado do registro e comparado
- Então a habilidade não diz que a pasta pode ser apagada

### Exemplo: Pasta já conferida

- Dado que a pessoa pediu para remover a pasta do estudo
- E cada arquivo dela foi comparado com o do registro
- Quando a habilidade responde
- Então ela pede que a pessoa apague a pasta e pode oferecer o comando
- Mas não a apaga nem a move para a Lixeira

## Regra: a receita fica em propriedades

### Exemplo: Dois motivos em duas camadas

- Dado que a estampa usa dois motivos em duas camadas
- Quando a habilidade grava a receita
- Então ela cria quatro linhas de uso do motivo
- E cada linha leva a quantidade contada no JSON das posições

### Exemplo: Motivo que já existe

- Dado que o motivo já tem um registro
- Quando outra estampa usa o mesmo motivo
- Então a habilidade liga a estampa a esse registro
- E não cria outro motivo

### Exemplo: Motivo em dois tamanhos

- Dado que uma estampa usa o mesmo motivo menor no fundo e maior na frente
- Quando a habilidade grava os arquivos
- Então o motivo fica com um arquivo só, o canônico
- E a receita diz a altura do motivo em cada camada
- Mas a cópia reduzida não entra no registro do motivo

### Exemplo: Propriedade que falta no banco

- Dado que o banco não tem uma propriedade da receita
- Quando a habilidade vai gravar
- Então ela mostra a lista do que criar e espera o sim
- Mas não muda a estrutura do banco antes dele

### Exemplo: Medida em centímetros não definida

- Dado que a pessoa não definiu o rapport em centímetros
- Quando a habilidade grava o módulo em pixels
- Então ela deixa a medida em centímetros vazia
