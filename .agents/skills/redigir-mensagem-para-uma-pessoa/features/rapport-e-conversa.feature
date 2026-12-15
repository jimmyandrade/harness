# language: pt
Funcionalidade: Mensagem que continua a conversa

  Regra: a mensagem sai de uma pessoa e devolve o rapport dela

    Exemplo: tratamento carinhoso e saudação já enviada
      Dado que a pessoa abriu com "Oieee, meu querido!"
      E que uma mensagem nossa já saudou hoje
      Quando a resposta é rascunhada
      Então ela devolve o "Oieee" com o mesmo alongamento
      E devolve o tratamento carinhoso na mesma medida
      E não repete o bom dia

    Exemplo: pedido de outra pessoa do time
      Dado que o pedido veio de outra pessoa do time
      Quando a mensagem para uma pessoa é rascunhada
      Então ela sai como a `Pessoa que fala`
      E não abre com "aqui é a empresa"

    Exemplo: apelido que a equipe já usa e o cadastro não tem
      Dado que as nossas mensagens e as notas já chamam a pessoa de "Beto"
      E que o cadastro só tem "Roberto"
      Quando a mensagem para ela é rascunhada
      Então ela abre com "Beto"
      E a resposta diz que o cadastro não tem o apelido
      E propõe registrá-lo em `definir-pessoa`
