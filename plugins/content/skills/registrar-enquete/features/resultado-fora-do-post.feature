# language: pt
Funcionalidade: Manter o resultado fora do post

  Exemplo: A pessoa pede o resultado nas orientações
    Dado que a enquete já tem votos
    Quando a pessoa pede para anotar o resultado no post
    Então o campo de orientações não muda
    E a resposta mostra onde o total de cada opção é calculado
