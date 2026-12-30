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

  Regra: Perfil sem ligação não prova que a pessoa é desconhecida

    Exemplo: Cliente que trocou o endereço do perfil
      Dado que quem votou não está ligado a nenhuma pessoa cadastrada
      E que o contato na bio é o mesmo de uma pessoa que já comprou
      Quando a skill diz quem respondeu
      Então ela conta essa pessoa como cliente
      E propõe ligar o perfil ao cadastro dela

    Exemplo: Os cadastros citam a relação, mas o perfil não está ligado
      Dado que o cadastro de uma pessoa cita o perfil de quem votou nas observações
      Quando a skill diz quem respondeu
      Então ela usa a relação que o cadastro descreve
      E propõe ligar o perfil a essa pessoa

    Exemplo: Duas respostas da mesma casa ou do mesmo negócio
      Dado que quem votou é casado ou sócio de quem cuida de outro perfil que votou
      Quando a skill conta quantas pessoas responderam
      Então ela diz que os dois perfis são ligados e que não são opiniões independentes

    Exemplo: A pessoa corrige quem é quem
      Dado que a pessoa contou uma relação que o cadastro não tinha
      Quando a skill recebe a correção
      Então ela propõe registrar a relação no cadastro antes de refazer o parecer

    Exemplo: Só o nome coincide
      Dado que quem votou tem o mesmo nome de uma pessoa cadastrada e nenhum outro dado em comum
      Quando a skill diz quem respondeu
      Então ela diz que pode ser a mesma pessoa e não junta os cadastros

  Regra: O perfil do cliente ideal também é hipótese

    Exemplo: O canvas descreve um público e outro responde
      Dado que o canvas do negócio descreve um público
      E que quem respondeu é diferente dele
      Quando a skill compara os dois
      Então ela trata o canvas como hipótese inicial
      E diz o que confirma, o que contradiz e o que ele não previa

  Regra: O formato também é avaliado

    Exemplo: Pouca participação
      Dado que poucas pessoas responderam
      Quando a skill fecha o parecer
      Então ela compara a participação de cada formato e o que mais mudou entre eles
      E recomenda repetir, trocar ou parar, com o número que encerra o teste
