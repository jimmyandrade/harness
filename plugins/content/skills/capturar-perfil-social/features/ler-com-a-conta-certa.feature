# language: pt
Funcionalidade: Ler com a conta certa
  Como pessoa que cuida da rede de uma marca
  Quero que a leitura saia pela conta da marca, e não pela minha conta pessoal
  De forma que a minha conta não apareça nem limite o que a marca consegue ver

  Contexto:
    Dado que a `Conta para ler` é a conta da marca

  Cenário: O navegador está na conta pessoal e a da marca aparece na troca
    Dado que o navegador está na conta pessoal
    E que a lista de troca de conta mostra a conta da marca
    Quando a habilidade abre a rede
    Então ela troca para a conta da marca antes de abrir o perfil
    E confere o nome da conta depois da troca
    E volta à conta de antes quando termina

  Cenário: A conta da marca não aparece na troca
    Dado que o navegador está na conta pessoal
    E que a lista de troca de conta não mostra a conta da marca
    Quando a habilidade abre a rede
    Então ela não entra em nenhuma outra conta da lista
    E propõe entrar na conta da marca, com a senha digitada pela pessoa ou pelo gerenciador
    E não sai da conta pessoal

  Cenário: O navegador que tem a conta da marca não responde
    Dado que o navegador com a conta da marca está fechado ou desconectado
    Quando a habilidade tenta abrir a rede
    Então ela avisa na hora que não conseguiu abrir a conta da marca e por quê
    E pede à pessoa que abra o navegador
    E não lê nenhum perfil por outra conta enquanto espera

  Cenário: Perfil privado que a conta da marca segue
    Dado que um perfil abre como privado na conta aberta
    E que a conta aberta não é a `Conta para ler`
    Quando a habilidade lê o perfil
    Então ela não o dá como não lido antes de tentar pela `Conta para ler`

  Cenário: A pessoa prefere seguir com a conta pessoal
    Dado que a pessoa disse para seguir com a conta pessoal
    Quando a habilidade lê o perfil
    Então os limites da leitura dizem com qual conta ela leu

  Cenário: Nenhuma conta foi definida
    Dado que `Conta para ler` está vazia
    E que o projeto não diz qual é a conta da marca
    Quando a habilidade abre a rede
    Então ela diz qual conta está aberta e pergunta uma vez se é essa
