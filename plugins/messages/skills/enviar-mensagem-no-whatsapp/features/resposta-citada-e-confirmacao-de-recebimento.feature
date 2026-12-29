# language: pt

Funcionalidade: Resposta citada e confirmação de recebimento

  Regra: a resposta a uma mensagem específica cita essa mensagem

    Exemplo: contato manda só um "?"
      Dado que o contato mandou "?" e o assunto não está claro
      Quando a habilidade rascunha a resposta
      Então a mensagem sai pelo Responder do WhatsApp, citando o "?"
      E o texto não repete a mensagem citada
      E o texto vai direto ao motivo da dúvida, em uma frase

  Regra: o aviso de arquivo enviado pede a confirmação de recebimento

    Exemplo: comprovante enviado
      Dado que o comprovante foi enviado, ou vai ser, à organização
      Quando a habilidade rascunha o aviso
      Então o texto fecha com um pedido de confirmação de recebimento
      E o pedido vai em mensagem separada, como "Por favor, confirma se você recebeu o comprovante."
