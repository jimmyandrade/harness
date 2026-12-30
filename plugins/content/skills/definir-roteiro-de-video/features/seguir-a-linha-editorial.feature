# language: pt
Funcionalidade: Seguir a linha editorial da marca no vídeo
  Como pessoa que publica o conteúdo da marca
  Quero que o vídeo siga o que a marca decidiu mostrar
  De forma que ele não pareça um anúncio quando ela não quer isso

  Cenário: A marca vende um estilo de vida, e não a peça
    Dado que "Linha editorial das peças" pede cena com pessoa, sem preço nem nome de produto
    Quando a habilidade escreve o roteiro
    Então a cena mostra alguém vivendo o momento
    E nenhum texto na tela traz preço nem nome de produto

  Cenário: A marca não definiu a linha editorial
    Dado que "Linha editorial das peças" está vazia
    Quando a habilidade escreve o roteiro
    Então ela segue só a estratégia de conteúdo
