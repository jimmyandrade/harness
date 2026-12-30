# language: pt

Funcionalidade: Responder pesquisa de feedback
  A empresa responde a pesquisa de opinião de uma organização com o que a equipe já disse, e nada é enviado sem o sim da pessoa.

  Regra: o formulário é lido inteiro antes de qualquer resposta

    Exemplo: Página que só abre com a anterior respondida
      Dado que o formulário tem várias páginas e perguntas obrigatórias
      Quando a habilidade lê as perguntas
      Então ela avança com respostas provisórias e para na última página
      E limpa o formulário e fecha a aba sem enviar

    Exemplo: Formulário de inscrição
      Dado que o formulário pede os dados da empresa para uma inscrição
      Quando a habilidade lê as perguntas
      Então ela passa o caso para a habilidade de inscrição

  Regra: opinião vem do que a equipe disse

    Exemplo: Nota sem registro
      Dado que ninguém da equipe deu uma nota à experiência
      Quando a pergunta pede uma nota
      Então a habilidade propõe uma opção marcada como sugestão, com o motivo
      Mas não a apresenta como opinião da equipe

    Exemplo: Pergunta sobre a pessoa
      Dado que a pergunta é sobre o tempo no ramo de quem responde
      Quando o registro não diz isso
      Então a habilidade pergunta, do ponto de vista da pessoa que responde pela empresa

  Regra: o envio espera o sim da pessoa a todas as respostas

    Exemplo: Correção de uma resposta
      Dado que a habilidade mostrou todas as respostas e pediu o sim
      Quando a pessoa corrige uma delas
      Então a habilidade aplica a correção, diz o que mudou e pede o sim de novo
      Mas não envia

    Exemplo: Pesquisa anônima
      Dado que a pesquisa promete anonimato
      Quando a habilidade mostra as respostas
      Então ela diz o que pode identificar a empresa
      E deixa fora o nome da marca, o nome de terceiros e os números de venda

    Exemplo: Envio aprovado
      Dado que a pessoa aprovou o envio
      Quando o formulário confirma o recebimento
      Então a habilidade registra a hora e todas as respostas na página do evento e responde com o link
