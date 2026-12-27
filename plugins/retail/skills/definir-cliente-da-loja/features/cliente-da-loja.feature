# language: pt
Funcionalidade: Definir o cliente da loja de uma pessoa
  Toda pessoa da lista tem um cliente na loja, mesmo sem compra, e o link dele fica no registro da pessoa.

  Regra: O link de um cliente da loja é pedido de cadastro

    Exemplo: Cliente novo sem pessoa na lista
      Dado que existe um cliente na loja com nome e telefone
      E que nenhuma pessoa da lista casa pelo nome nem pelo telefone
      Quando a skill recebe o link do cliente
      Então ela cadastra a pessoa por definir-pessoa com o nome e o telefone do cliente
      E grava o link do cliente no campo do cliente na loja
      E não cria outro cliente na loja

  Regra: Os links da pessoa vão aos metacampos do cliente

    Exemplo: Parâmetro de metacampos preenchido
      Dado que Metacampos de link do cliente na loja liga Página no Notion a custom.notion_page e WhatsApp a custom.whatsapp
      Quando a skill grava os links no cliente da loja
      Então o link da página da pessoa vai a custom.notion_page e o link wa.me a custom.whatsapp
      E a nota do cliente não recebe esses links

    Exemplo: Parâmetro vazio
      Dado que Metacampos de link do cliente na loja está vazio
      Quando a skill grava os links no cliente da loja
      Então os links ficam na nota do cliente

  Regra: A busca fica restrita à lista de pessoas

    Exemplo: Busca no workspace inteiro não alcança a lista
      Dado que o workspace tem marcas e reuniões que citam o nome
      Quando a skill procura a pessoa
      Então a busca é restrita à lista de pessoas, pelo nome e pelo telefone

  Regra: Cliente existente é atualizado, não repetido

    Exemplo: Pessoa com cliente já criado
      Dado que a loja tem um cliente com o telefone da pessoa
      Quando a skill precisa do cliente
      Então ela atualiza esse cliente e não cria outro

  Regra: Quem só demonstrou interesse também é cliente

    Exemplo: Pessoa que pediu retorno na loja física
      Dado que uma pessoa demonstrou interesse num produto sem comprar
      E que deixou um telefone
      Quando a skill cadastra o cliente
      Então ela cria o cliente na base da loja sem consentimento de marketing
      E grava o interesse e o combinado em comentário datado na página da pessoa

    Exemplo: Pessoa que pediu a newsletter e recusou o WhatsApp
      Dado que a pessoa demonstrou interesse num produto e passou o e-mail
      E que pediu para receber a newsletter e disse não querer mensagens por WhatsApp
      Quando a skill cadastra o cliente
      Então ela grava o consentimento de marketing por e-mail com a data do pedido
      E registra a recusa do WhatsApp em comentário datado na página da pessoa
      E não cria retorno por WhatsApp

    Exemplo: Tipo de público e perfil do WhatsApp
      Dado que a pessoa demonstrou interesse e passou o WhatsApp
      Quando a skill cadastra a pessoa
      Então o tipo de público é o que o parâmetro nomeia para quem demonstrou interesse
      E o WhatsApp entra nos perfis sociais por definir-perfil-social

  Regra: O canal só fica pendente quando a API e o painel pedem o dado que falta

    Exemplo: E-mail que só a API exige
      Dado que a pessoa deixou só o nome e o telefone
      E que a API do meio de pagamento exige o e-mail e o formulário do painel não
      Quando a skill cadastra o cliente nesse canal
      Então ela o cadastra pelo painel, com o nome e o telefone

  Regra: O banco dos canais de venda diz quais canais têm cadastro de clientes

    Exemplo: Canais com e sem cadastro
      Dado que o banco dos canais de venda marca a loja virtual e o meio de pagamento com cadastro de clientes
      E que marca o canal de mensagens sem cadastro de clientes
      Quando a skill cadastra a pessoa
      Então ela procura e cria o cliente na loja virtual e no meio de pagamento
      E não procura no canal de mensagens

    Exemplo: Canal sem resposta no banco
      Dado que a página de um canal está sem resposta ou a conferir sobre o cadastro de clientes
      Quando a skill cadastra a pessoa
      Então ela segue com os outros canais
      E avisa numa linha que esse canal falta conferir, sem presumir a resposta
