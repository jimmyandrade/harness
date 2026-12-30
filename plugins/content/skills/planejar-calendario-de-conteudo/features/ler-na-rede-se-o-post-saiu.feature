# language: pt
Funcionalidade: Ler na rede se o post saiu e a que horas
  Como pessoa que publica o conteúdo da marca
  Quero que a habilidade leia na rede o que já saiu
  De forma que ninguém me pergunte o que a própria conta mostra

  Cenário: A conta da marca abre na rede
    Dado que falta saber se um post saiu ou a que horas
    Quando a habilidade precisa desse dado
    Então ela lê a data e a hora na rede, pela conta que publicou
    E não pergunta à pessoa

  Cenário: A rede mostra só o tempo decorrido
    Dado que a tela diz "10 h"
    Quando a habilidade lê o horário
    Então ela usa a data e a hora exatas da página, no fuso da pessoa

  Cenário: A conta que publicou não abre
    Quando a habilidade não consegue ler pela conta que publicou
    Então ela avisa na hora o que impede a leitura e até quando o story fica no ar
    E só então pede o horário ou um print

  Cenário: Outra sessão já anotou a publicação
    Dado que o registro da peça já tem o horário ou uma decisão de não publicar
    Quando a habilidade diz o que falta publicar
    Então ela parte do registro relido na hora, e não do que lembra da conversa
