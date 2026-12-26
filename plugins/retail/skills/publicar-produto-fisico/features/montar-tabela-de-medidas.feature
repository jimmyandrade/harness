# language: pt
Funcionalidade: Montar a tabela de medidas do produto
  Como pessoa que vende peças com as medidas guardadas no registro
  Quero a tabela com a medida arredondada pela regra do projeto e com o aviso de variação
  De forma que quem compra leia um número simples e o registro continue com o valor exato

  Regra: a medida é arredondada só na tabela

    Esquema do Cenário: Regra que leva até 0,5 para baixo e acima de 0,5 para cima
      Dado que o registro tem a medida <exata>
      E `Arredondamento da tabela de medidas` leva até 0,5 para baixo e acima de 0,5 para cima
      Quando a habilidade gera a tabela de medidas
      Então a tabela mostra <tabela>
      E o registro continua com <exata>

      Exemplos:
        | exata | tabela |
        | 24,1  | 24     |
        | 82,5  | 82     |
        | 24,6  | 25     |
        | 30    | 30     |

    Exemplo: Projeto sem regra de arredondamento
      Dado que `Arredondamento da tabela de medidas` está vazio
      E o registro tem a medida 24,5
      Quando a habilidade gera a tabela de medidas
      Então a tabela mostra 24,5

    Exemplo: Fórmula do registro que não segue a regra
      Dado que `Propriedade da medida arredondada` devolve 83 para a medida 82,5
      E a regra do projeto dá 82
      Quando a habilidade gera a tabela de medidas
      Então ela mostra os dois valores à pessoa antes de gerar a imagem

  Regra: toda tabela leva o aviso do projeto no rodapé

    Exemplo: Projeto com aviso de variação
      Dado que `Aviso da tabela de medidas` diz que a peça pode variar até 1 cm em relação à tabela
      Quando a habilidade gera a tabela de medidas
      Então o rodapé traz o texto do aviso, palavra por palavra

    Exemplo: Projeto sem aviso
      Dado que `Aviso da tabela de medidas` está vazio
      Quando a habilidade gera a tabela de medidas
      Então a tabela não leva aviso
