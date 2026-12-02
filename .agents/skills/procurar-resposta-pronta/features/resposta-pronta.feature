# language: pt

Funcionalidade: Resposta pronta
  Quem atende clientes e parcerias por mensagem direta reaproveita as respostas que já existem e só redige o que falta, sem deixar os dois bancos divergirem.

  Regra: primeiro se procura no banco de copywriting

    Exemplo: Mensagem que uma cópia atende
      Dado que chega uma mensagem de uma pessoa por DM ou WhatsApp
      Quando a habilidade procura no banco de copywriting
      Então ela compara a mensagem com a situação de uso, o objetivo, o canal e o idioma de cada cópia
      E considera achada a cópia que atende àquela mensagem

    Exemplo: Cópia em outro idioma
      Dado que a única cópia que atende está em outro idioma que o da mensagem
      Quando a habilidade decide se ela atende
      Então não a usa como se fosse a resposta
      E segue para redigir no idioma da pessoa

    Exemplo: Bancos não definidos
      Dado que as instruções do projeto não nomeiam o banco de copywriting nem a lista de respostas salvas
      Quando a habilidade precisa lê-los
      Então ela chama a habilidade de procurar banco de dados antes de perguntar o nome

  Regra: achada a cópia, confere-se a resposta salva

    Exemplo: Cópia e resposta salva existem
      Dado que a cópia foi achada
      Quando a habilidade procura a resposta salva dessa cópia para o canal da mensagem
      Então ela devolve o link da cópia e o da resposta salva

    Exemplo: Cópia existe e a resposta salva não
      Dado que a cópia foi achada
      Quando não há resposta salva dessa cópia para o canal
      Então a habilidade cria a resposta salva, ligada à cópia e ao canal, no estado inicial da lista
      E devolve o link da cópia e o da resposta salva criada

  Regra: sem cópia, redige-se e cadastra-se nos dois bancos

    Exemplo: Nenhuma cópia atende
      Dado que nenhuma cópia atende à mensagem
      Quando a habilidade segue
      Então ela redige a resposta pela habilidade de tom de voz
      E cadastra a cópia no banco de copywriting e a resposta salva na lista, ligadas entre si

    Exemplo: Texto redigido pela IA
      Dado que a habilidade cadastrou uma cópia nova
      Quando grava o texto
      Então ele entra como sugestão da IA, com o gatilho sugerido, e nunca no campo da pessoa
      E a resposta salva fica no primeiro estado da lista, nunca como disponível para uso

    Exemplo: Fato que ninguém confirmou
      Dado que a resposta redigida precisaria de preço, prazo, desconto ou outro fato que nenhuma fonte confirma
      Quando a habilidade escreve
      Então ela deixa o dado como pergunta à pessoa e não o afirma

  Regra: os bancos não ganham duplicata nem ficam inconsistentes

    Exemplo: Cópia parecida já existe
      Dado que existe uma cópia com o mesmo propósito e outro nome
      Quando a habilidade vai cadastrar
      Então ela segue a habilidade de identificar duplicata e usa a cópia existente

    Exemplo: Gatilho repetido
      Dado que o gatilho sugerido já é de outra cópia
      Quando a habilidade vai gravar
      Então ela não repete o gatilho e sugere outro

    Exemplo: Inconsistência achada
      Dado que a habilidade vê uma cópia sem resposta salva, uma resposta salva sem cópia ou duas respostas salvas para a mesma cópia e canal
      Quando devolve o resultado
      Então diz o que achou, com os links
      Mas não apaga nem junta nada sem a pessoa pedir

    Exemplo: Resposta salva sem canal ou gatilho fora do formato
      Dado que a habilidade vê uma resposta salva sem canal, ou um gatilho com sublinhado, hífen ou espaço, ou diferente entre o sugerido pela IA e o da pessoa
      Quando devolve o resultado
      Então diz o que achou, com os links
      Mas não corrige sem a pessoa pedir

  Regra: a cópia achada também respeita o vocabulário

    Exemplo: Cópia com termo desaconselhado
      Dado que a cópia achada traz termo proibido ou desaconselhado pelo vocabulário da marca
      Quando a habilidade a confere pelo tom de voz
      Então diz quais termos reprovaram e entrega uma versão ajustada como sugestão
      E não muda a cópia do banco nem cria resposta salva para ela até a pessoa decidir

  Regra: o texto sai preenchido e só é enviado com o sim

    Exemplo: Campos da cópia
      Dado que a cópia traz o nome da pessoa ou o evento entre chaves ou colchetes
      Quando a habilidade entrega o texto
      Então ela preenche com o que a conversa e o cadastro dizem
      E pergunta o que não souber, sem inventar

    Exemplo: Envio
      Dado que a resposta está pronta
      Quando a habilidade termina
      Então ela entrega o texto e os links
      Mas não envia a mensagem sem o sim da pessoa para aquele texto

  Regra: o texto do core não traz nome de negócio

    Exemplo: Nomes de bancos
      Dado que a habilidade é do core
      Quando cita o banco de copywriting e a lista de respostas salvas
      Então fala de conceitos e lê os nomes nas instruções do projeto
      Mas não escreve nome de empresa, de banco, de página nem de pessoa
