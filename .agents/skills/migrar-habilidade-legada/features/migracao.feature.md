# Funcionalidade: Migração de uma habilidade legada

## Regra: a página é lida inteira, em qualquer estrutura

### Exemplo: Regra que só está na descrição apagada

- Dado que o histórico da página tem uma descrição que foi apagada
- Quando a habilidade lê a página
- Então a regra dessa descrição entra na tabela
- E quando o histórico não alcança o período, a resposta diz até onde ele foi

### Exemplo: Página sem histórias nem critérios

- Dado que a página é um texto solto com trechos de reunião
- Quando a habilidade a separa
- Então cada regra vira uma linha da tabela
- E o trecho que não é regra aparece como fora, com o motivo

## Regra: nada muda antes da escolha

### Exemplo: Pedido para migrar uma página

- Dado que a pessoa pede para migrar uma página legada
- Quando a habilidade termina a comparação com as habilidades que existem
- Então ela mostra a tabela com o trecho, o destino e o motivo
- E não cria, não edita, não risca e não grava nada antes da escolha

## Regra: só o que foi migrado é riscado

### Exemplo: Página migrada em parte

- Dado que um trecho ficou de fora
- Quando a habilidade risca a página
- Então esse trecho continua sem risco
- E a página não é apagada

## Regra: o status da migração acompanha o trabalho

### Exemplo: Começo e fim

- Dado que a pessoa escolheu o destino dos trechos
- Quando o trabalho começa
- Então a página fica em andamento
- E só vira migrada com o pull request mesclado e todo trecho migrado riscado

## Regra: o que é dado não vira regra de habilidade

### Exemplo: Nome de item do negócio

- Dado que a página cita itens bloqueados pelo nome
- Quando a habilidade monta a tabela
- Então o destino deles é a fonte de dados do negócio
- E o texto da habilidade não os cita
