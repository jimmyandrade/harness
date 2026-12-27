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

  Regra: com a grade do projeto, a tabela traz todo tamanho dela que tem medida

    Exemplo: Produto com um tamanho em estoque
      Dado que `Grade da tabela de medidas` é P, M, G, GG e XG
      E o registro tem as medidas dos cinco tamanhos
      E só o M está em estoque
      Quando a habilidade gera a tabela de medidas
      Então a tabela traz P, M, G, GG e XG

    Exemplo: Só um tamanho da grade tem medida
      Dado que `Grade da tabela de medidas` é P, M, G, GG e XG
      E o registro só tem a medida do M
      Quando a habilidade gera a tabela de medidas
      Então a tabela traz só o M
      E a resposta diz que P, G, GG e XG não têm medida registrada

    Exemplo: Tamanhos medidos sem estoque
      Dado que `Grade da tabela de medidas` é P, M, G, GG e XG
      E o registro tem as medidas de P, M e G
      E só o M está em estoque
      Quando a habilidade gera a tabela de medidas
      Então a tabela traz P, M e G

  Regra: a imagem e o arquivo dizem de que produto é a tabela

    Exemplo: Tabelas de dois produtos geradas no mesmo dia
      Dado que a habilidade gera a tabela do Short Azul e a do Short Listrado
      Quando ela entrega os arquivos
      Então o título de cada imagem traz o nome do produto dela
      E os arquivos são `short-azul-tabela-de-medidas.png` e `short-listrado-tabela-de-medidas.png`

  Regra: a preposição fica na linha da palavra seguinte

    Exemplo: Nome de medida que não cabe numa linha
      Dado que a coluna da medida "Comprimento da manga" só comporta uma palavra longa por linha
      Quando a habilidade gera a tabela de medidas
      Então a primeira linha é "Comprimento"
      E a segunda linha é "da manga"

  Regra: a marca segue o design system

    Exemplo: Projeto que põe o isologo no topo
      Dado que `Marca da tabela de medidas` é o isologo no topo, com o gradiente
      Quando a habilidade gera a tabela de medidas
      Então o isologo aparece acima da tabela, com o gradiente
      E nenhuma marca aparece embaixo dela

  Regra: a medida determinada por quem modela vale, e a inventada não

    Exemplo: Medida final escrita no molde
      Dado que o molde em uso traz o GG com 60 de tórax na etiqueta de medidas finais
      E nenhuma peça GG foi costurada
      Quando a habilidade gera a tabela de medidas
      Então a tabela traz o GG com 60 de tórax
      E a resposta diz que a medida vem do molde

    Exemplo: Mudança definida por quem modela
      Dado que o molde em uso traz o GG com 75 de comprimento
      E o registro diz que quem modela definiu esta peça 10 cm mais curta
      Quando a habilidade gera a tabela de medidas
      Então a tabela traz o GG com 65 de comprimento

    Exemplo: Pedido para estimar os tamanhos que faltam
      Dado que o registro e o molde têm medidas só do G
      Quando a pessoa pede para estimar o P e o GG
      Então a habilidade recusa, sem número nem faixa
      E diz quais medidas e tamanhos faltam
