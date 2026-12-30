# language: pt
Funcionalidade: Registrar a opção de enquete que saiu com erro de digitação
  Como pessoa que lê o resultado da enquete
  Quero o texto publicado e também o que ele queria dizer
  De forma que os votos sejam contados na resposta certa

  Cenário: A opção saiu diferente do combinado
    Dado que o combinado era "Estampa colorida" e saiu "Estampada colorida"
    Quando a habilidade registra a opção
    Então o título é o texto publicado
    E a página da opção diz o texto combinado, em um campo separado

  Cenário: A opção certa já existe no banco
    Dado que "Estampa colorida" já tem uma página de outro post
    Quando a habilidade registra "Estampada colorida"
    Então ela cria uma página só para o texto publicado
    E não junta os votos das duas

  Cenário: Não dá para saber se foi erro
    Dado que nenhuma fonte diz qual era o texto combinado
    Quando a opção parece ter um erro
    Então a habilidade registra o texto publicado e pergunta, sem supor
