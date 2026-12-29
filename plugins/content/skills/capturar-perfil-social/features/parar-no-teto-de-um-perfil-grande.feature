# language: pt
Funcionalidade: Parar no teto quando o perfil é grande demais para ler por inteiro
  Como pessoa que decide com base na leitura de um perfil com milhares de posts
  Quero que a habilidade pare num teto e diga o quanto cobriu
  De forma que o `sempre` não seja descumprido em silêncio

  Cenário: Leitura em `sempre` num perfil acima do teto
    Dado que `Leitura do feed inteiro` está em `sempre` e o perfil tem mais posts que o `Teto de posts por leitura`
    Quando a habilidade lê o grid
    Então ela varre do mais recente para trás até o teto e para
    E não escreve que cumpriu o `sempre`

  Cenário: Limites de uma leitura que o teto parou
    Dado que o teto parou a leitura
    Quando a habilidade devolve os limites da leitura
    Então eles dizem o total de posts do perfil, quantos cobriu e que foi o teto que parou
    E dizem que um tema fora do que cobriu não está provado ausente

  Cenário: Abertura de todos os posts acima do teto
    Dado que `Abertura dos posts` está em `todos` e o perfil tem mais posts que o teto
    Quando a habilidade abre os posts
    Então ela abre até o teto e lista o que ficou fechado
