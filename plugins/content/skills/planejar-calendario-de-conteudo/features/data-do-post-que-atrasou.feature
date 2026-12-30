# language: pt
Funcionalidade: Dar ao post atrasado a data em que ele sai
  Como pessoa que publica o conteúdo da marca
  Quero que o post tenha a data do dia em que saiu de verdade
  De forma que o calendário e as anotações não contradigam a rede

  Contexto:
    Dado que a "Tolerância da virada do dia" é de 15 minutos

  Cenário: O post sai logo depois da meia-noite
    Dado que o post estava planejado para terça-feira
    Quando ele sai à 0h10 de quarta-feira
    Então a data dele continua sendo terça-feira

  Cenário: O post sai depois da tolerância
    Dado que o post estava planejado para terça-feira
    Quando são 2h de quarta-feira e ele ainda não saiu
    Então a data dele passa a ser quarta-feira
    E a habilidade avisa a mudança antes da publicação

  Cenário: A data aparece em mais de um lugar
    Dado que a data do post mudou
    Quando a habilidade corrige a data
    Então ela corrige o registro, o nome da pasta, a cartela e a descrição de cada foto e vídeo
    E relê o texto da arte e da legenda, para trocar "hoje", "amanhã" ou o dia da semana que ficou errado

  Cenário: O novo dia já tem outros posts
    Dado que o novo dia já tem uma sequência planejada
    Quando o post atrasado passa para esse dia
    Então a habilidade diz quantos posts o dia passa a ter e a ordem deles
