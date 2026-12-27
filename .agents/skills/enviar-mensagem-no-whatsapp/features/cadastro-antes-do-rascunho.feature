# language: pt

Funcionalidade: Conferir o cadastro antes do rascunho
  Como pessoa que atende pelo WhatsApp
  Quero que o cadastro de quem recebe seja conferido antes de cada mensagem
  De forma que a relação não dependa do histórico do WhatsApp

  Regra: O rascunho só aparece com a lista do contato fechada

    Exemplo: Número que não está nos contatos
      Dado que a conversa de destino é de um número que não está nos contatos
      Quando a pessoa pede a resposta
      Então a habilidade fecha a lista de manter-contato-no-whatsapp antes de mostrar o rascunho
      E o rascunho diz o que já existia, o que foi completado e o que falta

    Exemplo: Texto pronto de outra sessão
      Dado que outra sessão mandou o texto pronto
      E que a lista do contato não foi conferida nesta rodada
      Quando a habilidade recebe o texto
      Então ela confere a lista antes de mostrar o rascunho
      E nada é enviado antes disso

    Exemplo: Dado que só a pessoa tem
      Dado que falta a organização do contato e nenhuma fonte a traz
      Quando a habilidade mostra o rascunho
      Então ela diz qual dado falta e o pede à pessoa

  Regra: A lista é conferida de novo depois do envio

    Exemplo: Mensagem enviada
      Dado que a mensagem foi enviada com o sim da pessoa
      Quando a habilidade responde à pessoa
      Então a troca já está em comentário datado na página de quem recebeu
