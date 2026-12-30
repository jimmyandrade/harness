# language: pt
Funcionalidade: Ligar a campanha aos posts dela
  Como pessoa que acompanha uma campanha
  Quero que cada post aponte para a campanha dele por uma relação
  De forma que eu veja os posts na campanha e a campanha no post, sem depender de link no texto

  Cenário: Post de campanha registrado
    Dado que o mapeamento tem a relação entre posts e campanhas
    Quando um post da campanha é registrado
    Então ele é ligado à campanha pela relação

  Cenário: Bancos sem a relação
    Dado que nem o mapeamento nem o esquema tem a relação
    Quando a habilidade registra ou acompanha uma campanha
    Então ela propõe criá-la, com vários posts por campanha e no máximo uma campanha por post
    E com o sim da pessoa cria a relação, põe no mapeamento e liga os posts que já existem

  Cenário: Relação que só falta no mapeamento
    Dado que o esquema tem a relação e o mapeamento não
    Quando a habilidade procura os posts da campanha
    Então ela usa a relação que existe e propõe completar o mapeamento
    E não cria uma segunda relação

  Cenário: Post que já é de outra campanha
    Dado que o post já aponta para outra campanha
    Quando a habilidade vai ligá-lo
    Então ela mostra as duas e pergunta antes de trocar
