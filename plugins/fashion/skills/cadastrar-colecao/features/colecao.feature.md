# Funcionalidade: Cadastrar coleção

Coleção e drop são registros diferentes, e toda mudança de arquitetura deixa um comentário.

## Regra: coleção tem um conceito, começo e fim

### Exemplo: Peças de coleções antigas para uma ação

- Dado um pedido de coleção nova com peças de outras coleções
- Quando a habilidade lê a descrição
- Então ela aponta que se trata de um drop
- E confirma antes de cadastrar

## Regra: mudança de arquitetura deixa trilha

### Exemplo: Renomear uma coleção

- Dado um pedido para renomear uma coleção
- Quando a habilidade grava o nome novo
- Então ela guarda o nome antigo nas variações
- E comenta na página com o valor anterior, o novo, o motivo e quem pediu
