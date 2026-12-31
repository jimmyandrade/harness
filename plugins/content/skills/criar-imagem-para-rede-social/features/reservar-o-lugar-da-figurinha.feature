# language: pt
Funcionalidade: Reservar na arte o lugar da figurinha do story
  Como pessoa que põe a figurinha à mão no aplicativo
  Quero uma arte que já conte com o tamanho e o lugar dela
  De forma que nada cubra o rosto nem o texto, e a sequência fique padronizada

  Cenário: O story leva enquete, caixinha ou produto marcado
    Quando a habilidade monta a arte
    Então a figurinha fica no tamanho e no lugar de "Espaço das figurinhas nos Stories"
    E é a foto que se recompõe em volta dela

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
