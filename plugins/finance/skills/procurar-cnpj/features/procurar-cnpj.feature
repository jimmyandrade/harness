# language: pt

Funcionalidade: Procurar CNPJ
  A habilidade acha o CNPJ de uma empresa ou de um MEI pelo nome e o confirma pelo número, sem cadastrar nada.

  Regra: a busca vem antes da pergunta

    Exemplo: CNPJ achado numa API de busca
      Dado que falta o CNPJ de uma empresa e a chave de uma API de busca existe
      Quando a habilidade procura pelo nome e pela UF
      Então confirma o CNPJ pelo número numa API de consulta
      E a resposta diz que meio respondeu

    Exemplo: Sem a chave da API de busca
      Dado que a variável da chave da API de busca não existe
      Quando a habilidade procura o CNPJ
      Então abre o site de busca no navegador
      E a resposta diz que a chave faltou

    Exemplo: Nada achado
      Dado que nenhum meio achou a empresa
      Quando a habilidade responde
      Então diz onde procurou e se a busca foi completa
      E só então pede o CNPJ à pessoa

  Regra: o CNPJ só sai confirmado

    Exemplo: Razão social diverge
      Dado que a API de consulta devolve outra razão social
      Quando a habilidade compara com a empresa procurada
      Então não devolve esse CNPJ
