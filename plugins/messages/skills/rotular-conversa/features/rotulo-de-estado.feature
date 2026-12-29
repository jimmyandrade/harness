# language: pt
Funcionalidade: Rótulo de estado

  Regra: o item que espera alguém leva o rótulo de estado

    Exemplo: O rótulo de estado falta no sistema
      Dado que a habilidade de origem escolheu o rótulo de estado A pagar
      E o sistema não tem esse rótulo
      Quando a habilidade rotula a conversa
      Então o rótulo A pagar é criado e aplicado

    Exemplo: O estado muda
      Dado que a conversa tem o rótulo A pagar
      E a conta foi paga
      Quando a habilidade atualiza a conversa
      Então a conversa fica sem o rótulo A pagar
