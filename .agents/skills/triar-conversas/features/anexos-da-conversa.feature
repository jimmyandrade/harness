# language: pt
Funcionalidade: Ler os anexos da conversa na triagem
  A triagem abre todo anexo pela skill de leitura de anexo, sem perguntar, e classifica a mensagem pelo que leu.

  Regra: Todo anexo é aberto na varredura

    Exemplo: Contrato em PDF numa conversa individual
      Dado que uma conversa individual traz um contrato em PDF
      Quando a skill varre a conversa
      Então o PDF é aberto e lido por `ler-anexo-da-conversa`, sem pedir o sim para baixar
      E a mensagem é classificada pelo que o contrato diz

    Exemplo: Mapa da edição mandado no grupo
      Dado que a organização manda o mapa da edição em imagem no grupo
      Quando a skill varre o grupo
      Então a imagem é lida por `ler-anexo-da-conversa`
      E o arquivo vai aos anexos da edição, com os valores e as regras nas propriedades

  Regra: O áudio apagado não recebe reação

    Exemplo: Apagar áudio transcrito em sim
      Dado que `Apagar áudio transcrito` está em `sim`
      Quando o áudio é transcrito e o texto está salvo
      Então o áudio é apagado para a pessoa
      E nenhuma reação é posta nele, mesmo com `Reação ao áudio transcrito` preenchida
