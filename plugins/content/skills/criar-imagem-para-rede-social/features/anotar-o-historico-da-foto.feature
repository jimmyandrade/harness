# language: pt
Funcionalidade: Anotar na foto o que se decidiu e onde ela saiu
  Como pessoa que escolhe fotos do mesmo acervo várias vezes
  Quero o histórico junto de cada foto
  De forma que ninguém repita uma foto nem sugira de novo a que foi reprovada

  Cenário: A pessoa avalia uma foto
    Quando a pessoa aprova ou reprova a foto
    Então a habilidade anota a avaliação, o motivo dito e a data em "Registro das fotos"
    E mantém o texto que já estava lá

  Cenário: A pessoa não diz o motivo
    Quando a pessoa pede outra foto sem explicar
    Então a anotação diz que não houve motivo, sem supor um

  Cenário: A peça foi publicada
    Quando a publicação é confirmada na rede
    Então a anotação diz a data, a hora, o canal, o formato e a posição na sequência

  Cenário: A conta não edita a descrição da foto
    Dado que outra conta compartilhou o álbum
    Quando a habilidade vai anotar e não há campo de descrição
    Então ela anota num comentário da própria foto
    E lê antes os comentários que já existem, para não repetir
