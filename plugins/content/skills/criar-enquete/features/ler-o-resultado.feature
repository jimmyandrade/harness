# language: pt
Funcionalidade: Ler o resultado contra o que se queria saber
  A enquete só termina quando a resposta volta para a dúvida, a hipótese ou a certeza que a motivou.

  Regra: A expectativa é escrita antes de publicar

    Exemplo: Pergunta que testa uma certeza
      Dado que o negócio trata como certo que o público compra roupa nova para a festa
      Quando a skill entrega a enquete
      Então ela diz que a pergunta testa essa certeza
      E diz qual resultado a apoia e qual a contradiz

    Exemplo: Enquete publicada sem hipótese escrita
      Dado que a enquete saiu sem dúvida, hipótese nem certeza registrada
      Quando a pessoa pede o que ela ensinou
      Então a skill reconstrói o que se queria saber a partir das fontes
      E marca essa parte como reconstruída depois do resultado

  Regra: Nenhuma opção puxa a resposta

    Exemplo: Só uma opção tem graça
      Dado que uma opção tem emoji e as outras não
      Quando a skill revisa as opções
      Então ela dá o mesmo tom a todas ou tira o emoji

    Exemplo: Opção que junta duas respostas
      Dado que uma opção é "a cor ou a estampa"
      Quando a skill revisa as opções
      Então ela separa as duas ou diz que o resultado não vai distingui-las

  Regra: O parecer sai sem a pessoa pedir

    Exemplo: Coleta que acabou de ser registrada
      Dado que os votos da enquete foram registrados
      Quando a coleta termina
      Então a skill entrega o parecer na mesma resposta
      E cada certeza, hipótese e dúvida recebe um veredito

  Regra: Quem respondeu pesa mais que o total

    Exemplo: Voto de quem é da equipe
      Dado que 1 dos 6 votos é de uma pessoa da equipe
      Quando a skill calcula o resultado
      Então ela conta 5 votos e diz que tirou 1

    Exemplo: Quem respondeu não é cliente
      Dado que quem votou trabalha no mesmo setor e não tem compra registrada
      Quando a skill diz o que aprendeu sobre o cliente ideal
      Então ela diz que o resultado descreve quem respondeu
      E não o apresenta como retrato de quem compra

  Regra: Poucas respostas não validam

    Exemplo: Cinco votos a favor da hipótese
      Dado que 4 de 5 votos apoiam a hipótese
      Quando a skill dá o veredito
      Então ela diz que há um sinal a favor
      E propõe como testar de novo, sem dizer que validou
