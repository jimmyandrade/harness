# language: pt
Funcionalidade: Reservar na arte o lugar da figurinha do story
  Como pessoa que põe a figurinha à mão no aplicativo
  Quero uma arte que já conte com o tamanho e o lugar dela
  De forma que nada cubra o rosto nem o texto, e a sequência fique padronizada

  Cenário: O story leva enquete, caixinha ou produto marcado
    Quando a habilidade monta a arte
    Então a figurinha fica no tamanho e no lugar de "Espaço das figurinhas nos Stories"
    E é a arte que se recompõe em volta dela

  Cenário: O print mostra a figurinha em cima do rosto
    Dado que a pessoa já pôs a figurinha no tamanho normal
    Quando a habilidade vê no print que ela cobre o rosto
    Então ela refaz a arte com espaço para a figurinha
    Mas não pede para a pessoa diminuir a figurinha

  Cenário: A figurinha tem opções de cor
    Dado que a pessoa ainda não escolheu a cor de fundo da figurinha
    Quando a habilidade mostra a arte para aprovar
    Então ela mostra as cores lado a lado e diz qual indica
    E a cor escolhida vai no bloco de entrega do story

  Cenário: O placeholder aparece para quem não vê a figurinha
    Dado que a rede pode não mostrar a figurinha na web
    Quando a habilidade desenha o placeholder
    Então o placeholder é discreto, um pouco menor que a figurinha e sem palavra dentro
    E o nome do arquivo termina em "placeholder"
    E a versão sem placeholder fica como referência

  Cenário: Ainda não há medida da figurinha
    Dado que "Espaço das figurinhas nos Stories" não tem a medida dela
    Quando a habilidade monta o primeiro story
    Então ela diz que a medida é estimada e pede um print da prévia no aplicativo
    E usa a medida do print nos stories seguintes
