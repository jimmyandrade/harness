# language: pt
Funcionalidade: Procurar o perfil da feira antes de perguntar
  Quem pede a análise de uma feira quer o perfil achado, não uma pergunta sobre onde ele está.

  Regra: A pergunta só sai depois de procurar nas fontes e no canal

    Exemplo: O grupo da feira não traz o perfil oficial
      Dado que o grupo de oportunidades não tem o perfil oficial da feira
      Quando a skill vai analisar o perfil da feira
      Então a skill procura na página da oportunidade e na nota do grupo
      E procura no post que citou a feira e na busca do canal com a conta logada
      E procura na web
      E analisa o perfil que bate com o nome, a cidade e as datas, dizendo qual escolheu
      E só pergunta à pessoa se nada disso achar o perfil
