# language: pt

Funcionalidade: Projetar o layout de uma feira

  Regra: AC1 — Todas as baias devem ter a mesma visibilidade

    Exemplo: mais de uma marca expositora no espaço
      Dado que existe mais de uma marca expositora no espaço
      Quando eu gerar opções de layout
      Então eu devo distribuir araras, mesas e cadeiras de modo que todas as baias tenham visibilidade equivalente a partir do corredor de acesso, sem privilegiar uma marca com destaque desproporcional

  Regra: AC2 — Nenhum expositor deve ficar escondido atrás de pilastras

    Exemplo: planta com pilastras
      Dado que a planta do espaço possui pilastras ou colunas estruturais
      Quando eu posicionar baias, araras e mesas
      Então eu não devo colocar nenhum expositor em áreas de sombra visual, atrás ou imediatamente colado às pilastras
      E devo garantir linhas de visão claras a partir do corredor

  Regra: AC3 — Todas as baias devem ter a mesma área em m²

    Exemplo: baias de formatos diferentes
      Dado que o espaço total deve acomodar mais de uma baia para marcas expositoras
      Quando eu dividir a planta em baias
      Então eu devo garantir que cada marca expositora receba a mesma área total em m², mesmo que o formato geométrico de cada baia seja diferente, como retângulo, "L" ou trapézio

  Regra: AC4 — Varanda: alinhamento ao parapeito e padrão de araras

    Exemplo: varanda com expositoras
      Dado que existe uma varanda com baias ou posições para marcas expositoras
      Quando eu posicionar as expositoras na varanda
      Então eu devo alinhar as baias e araras com o parapeito, em linha, mantendo um eixo visual contínuo
      E eu devo especificar e usar apenas araras na mesma medida já assinalada na Arara padrão

  Regra: AC5 — A resposta deve vir pronta para apresentação

    Exemplo: layout final pedido
      Dado que o usuário solicitou um layout final para a feira
      Quando eu entregar a resposta final
      Então eu devo incluir expositores numerados, como Expositora 1, 2 e 3
      E as medidas de cada baia, em largura × profundidade, e os vãos relevantes
      E a área útil de cada baia em m²
      E os corredores cotados, com a faixa de máximo aproveitamento, confortável ou evento premium, quando se aplica
      E o posicionamento de araras, mesas e cadeiras por baia, com quantidades e o padrão de medida já assinalado
      E o acesso aos banheiros e a rota de circulação até eles, quando se aplica
      E um layout final consolidado, pronto para apresentação, sem lacunas essenciais

  Regra: dado que falta vem da pessoa

    Exemplo: a oportunidade não diz quantas marcas
      Dado que a oportunidade informada tem 0 na quantidade de marcas expositoras
      Quando a habilidade junta os dados
      Então ela pergunta quantas baias acomodar antes de dividir a planta

  Regra: o móvel padrão vem dos registros do negócio

    Exemplo: a política de expografia aponta a arara padrão
      Dado que `Arara padrão` está vazia nas instruções do projeto
      E que a política de expografia aponta uma arara como padrão do layout
      Quando a habilidade monta o mobiliário de cada expositora
      Então ela usa a medida dessa arara, lida no cadastro do bem
      Mas não pergunta qual arara usar

    Exemplo: duas araras em uso e nenhuma apontada como padrão
      Dado que a lista de ativos tem duas araras em uso e a política não aponta a padrão
      Quando a habilidade monta o mobiliário de cada expositora
      Então ela pergunta qual vale e grava a resposta na política
      Mas não grava o nome da arara nas instruções do projeto
