# language: pt
Funcionalidade: Recriar o produto a partir de duas fotos
  Como pessoa que publica fotos de moda
  Quero o produto isolado recriado das fotos da peça aberta e no manequim
  De forma que a imagem preserve o que a peça tem, sem simplificar nem inventar

  Cenário: O pedido diz qual foto governa cada detalhe
    Dado que a peça aberta e a peça no manequim diferem num detalhe
    Quando o pedido de geração é escrito
    Então ele diz qual foto governa esse detalhe
    E escreve esquerdo e direito com os dois pontos de vista

  Cenário: O plano barra a geração
    Dado que todas as ferramentas da lista barraram a geração
    Quando a geração para
    Então a resposta diz quais peças ficaram sem foto
    E nenhuma peça é gerada só por texto

  Cenário: A revisão conta o que a miniatura esconde
    Dado que há uma imagem recriada fiel à primeira vista
    Quando ela é revisada em tamanho real
    Então botões, bolsos e aplicações são contados e comparados com a referência
    E a imagem fica Precisa revisar até a comparação humana

  Cenário: Uma ferramenta falha e a pessoa escolhe entre as versões das outras
    Dado que uma ferramenta barrou a geração pelo limite do plano
    Quando as outras ferramentas geram a mesma peça com as mesmas fotos
    Então as imagens saem lado a lado, na ordem de escolher-ferramentas-de-imagem, com a ferramenta de cada uma
    E só a escolhida avança, e as outras ficam nas observações de fidelidade
    E a escolhida fica aprovada e as outras ficam reprovadas, como escolher-ferramentas-de-imagem manda

  Cenário: A apresentação é escolhida antes de gerar
    Dado que a peça vai ser mostrada vestida
    Quando o pedido de geração é escrito
    Então a silhueta e a proporção vêm da foto no manequim
    E um detalhe que só existe com a peça aberta fica de fora

  Cenário: As versões aparecem numa cartela só
    Dado que há duas versões geradas da mesma peça
    Quando elas vão para a revisão
    Então uma imagem só mostra a foto real e todas as versões lado a lado, com os detalhes que diferem ampliados
    E a resposta diz em palavras o que muda e qual versão a peça real confirma

  Cenário: O reforço do bolso é travete e não rebite
    Dado que a foto ampliada mostra travete em linha no canto do bolso
    Quando uma versão gerada traz rebite de metal nesse canto
    Então a versão é reprovada por falha de fidelidade
    E o novo pedido nomeia o travete com a cor da linha

  Cenário: O amarrotado é da foto e não da peça
    Dado que a foto real mostra a peça amarrotada
    Quando a imagem do produto isolado é gerada
    Então os amarrotados saem suavizados
    E a lavagem, o desgaste e a textura da peça ficam
