# language: pt

Funcionalidade: Registrar atendimento
  Todo atendimento falado a uma pessoa cliente vira uma linha no banco de atendimentos, com a transcrição bruta guardada, o áudio, um briefing que separa quem atendeu da pessoa cliente e as ligações com pessoa, peças, venda e interesses.

  Regra: a habilidade dispara por qualquer atendimento falado, mesmo sem a palavra atendimento

    Exemplo: Nota de reunião gravada num ponto de contato
      Dado que a pessoa grava uma conversa de venda com uma pessoa cliente num ponto de contato presencial
      Quando a gravação vira uma nota de reunião ou um áudio
      Então a habilidade roda antes de qualquer escrita no banco de atendimentos

    Exemplo: Conversa por escrito
      Dado que a pessoa pede para registrar uma conversa de WhatsApp com uma empresa
      Quando não há áudio nem atendimento falado
      Então a habilidade não roda e a conversa segue a habilidade de negociação

  Regra: a transcrição bruta é guardada inteira e sem correção

    Exemplo: Origem na nota de reunião
      Dado que a origem é a nota de reunião do Notion
      Quando a habilidade lê a nota
      Então ela lê também a transcrição, guarda a transcrição bruta como arquivo da linha e confere se o áudio ficou guardado

    Exemplo: Origem no áudio local
      Dado que a origem é um áudio transcrito localmente
      Quando a habilidade transcreve
      Então ela guarda a transcrição bruta e anexa o áudio à linha

    Exemplo: Correção da transcrição
      Dado que a transcrição escreveu a marca ou uma peça de forma errada
      Quando a habilidade escreve o briefing
      Então a correção vale só no briefing, a transcrição bruta continua como saiu e as correções são listadas

  Regra: quem atendeu nunca é a pessoa cliente

    Exemplo: Quem atendeu informado
      Dado que a pessoa informou quem atendeu
      Quando a habilidade escreve o briefing
      Então quem atendeu entra na propriedade de pessoa da linha e nunca como pessoa cliente

    Exemplo: Quem atendeu desconhecido
      Dado que a pessoa não disse quem atendeu
      Quando a habilidade vai gravar a linha
      Então ela pergunta quem atendeu e não deduz pela voz nem pelo nome citado

    Exemplo: Falantes trocados na transcrição
      Dado que a transcrição atribui as falas à pessoa errada
      Quando a habilidade separa quem atendeu da pessoa cliente
      Então ela confere pelo conteúdo das falas e, na dúvida, pergunta, sem gravar o briefing trocado

  Regra: as peças e a marca saem com a grafia do cadastro

    Exemplo: Peça com nome diferente na fala
      Dado que a transcrição cita uma peça com um nome que o cadastro de produtos não tem
      Quando a habilidade liga as peças apresentadas
      Então ela procura o nome mais próximo no cadastro, confere com a pessoa e não inventa a peça

  Regra: o aviso de gravação não é presumido

    Exemplo: Aviso não confirmado
      Dado que nem a conversa nem a pessoa confirmam que o cliente foi avisado da gravação
      Quando a habilidade grava a linha
      Então a propriedade do aviso fica desmarcada e a resposta diz que o aviso não foi confirmado

  Regra: o interesse nasce do atendimento sem ser duplicado

    Exemplo: Interesse mostrado na conversa
      Dado que a pessoa cliente demonstrou interesse numa peça
      Quando a habilidade registra o atendimento
      Então ela chama a habilidade de cliente da loja, que acha ou cria o interesse, e o interesse herda o ponto de contato e liga o atendimento de origem

    Exemplo: Sem interesse na conversa
      Dado que a pessoa cliente não demonstrou interesse em peça nenhuma
      Quando a habilidade registra o atendimento
      Então ela não cria interesse e diz isso na resposta

  Regra: a linha existente é atualizada, não repetida

    Exemplo: Nota já gravada no banco
      Dado que a nota de reunião já foi criada como linha do banco de atendimentos
      Quando a habilidade registra o atendimento
      Então ela atualiza essa linha em vez de criar outra

  Regra: o banco vem das instruções do projeto

    Exemplo: Banco não definido
      Dado que as instruções do projeto não nomeiam o banco de atendimentos
      Quando a habilidade precisa gravar
      Então ela chama a habilidade de procurar antes de perguntar e não grava em outro banco
