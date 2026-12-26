# Funcionalidade: Criar um estereograma de textura

## Regra: as entradas e o modo de visão são confirmados antes de gerar

### Exemplo: Só o logo

- Dado que a pessoa tem um logo e uma textura
- Quando a habilidade começa
- Então ela deriva o mapa de profundidade do logo, com branco perto e preto longe
- E pergunta se a pessoa vê em visão paralela ou com os olhos cruzados
- E diz na resposta qual modo foi usado

## Regra: a primeira faixa não leva profundidade

### Exemplo: Forma colada à borda

- Dado que a forma do mapa começa dentro da primeira faixa
- Quando a habilidade gera o estereograma
- Então ela lê o aviso do script
- E move a forma ou alarga o mapa antes de entregar

## Regra: o efeito depende do arquivo final

### Exemplo: Avatar recomprimido

- Dado que a pessoa vai usar o resultado como avatar
- Quando a habilidade entrega
- Então ela gera no tamanho final e entrega PNG
- E avisa que redimensionar ou comprimir quebra o efeito
- E entrega o texto alternativo e uma versão plana da marca
