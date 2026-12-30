# language: pt
Funcionalidade: Mostrar a troca de foto antes de perguntar
  Como pessoa que aprova as peças da marca
  Quero ver a foto que sai e a que entra, com o identificador de cada uma
  De forma que eu decida olhando, sem procurar a foto no acervo

  Cenário: A habilidade sugere trocar a foto de uma peça
    Dado que a peça já tem uma foto
    Quando a habilidade sugere outra
    Então ela monta a peça com a foto nova
    E envia uma imagem de antes e depois na mesma mensagem da pergunta
    E cada lado mostra o identificador da foto, onde ela já saiu e se foi aprovada

  Cenário: A habilidade oferece várias fotos
    Dado que há mais de uma foto possível
    Quando a habilidade mostra as opções numa cartela
    Então cada foto tem o identificador escrito junto dela
    E a pergunta usa os mesmos identificadores

  Cenário: A foto já foi publicada
    Dado que a foto já saiu em outra peça, em qualquer formato
    Quando a habilidade escolhe a foto
    Então ela não usa a foto sem avisar
    E diz em que publicação e em que posição ela saiu

  Cenário: A foto nova não funciona na composição
    Dado que o texto ou a figurinha cobre o rosto na foto nova
    Quando a habilidade monta a peça
    Então ela descarta a foto antes de sugerir
