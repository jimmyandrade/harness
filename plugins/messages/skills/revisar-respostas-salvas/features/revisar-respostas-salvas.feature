# language: pt

Funcionalidade: Revisão das respostas salvas
  Quem cuida do atendimento descobre, de uma vez, quais respostas salvas ainda existem nos canais, quais batem com o banco de copywriting e quais respeitam o vocabulário da marca.

  Regra: a revisão varre os dois lados e o canal

    Exemplo: Varredura completa
      Dado que a pessoa pede para revisar as respostas salvas
      Quando a habilidade começa
      Então ela lê todas as respostas salvas e todas as cópias do banco de copywriting
      E lê a lista de respostas salvas de cada canal que as instruções do projeto nomeiam

    Exemplo: Leitura do canal
      Dado que a lista do canal só se lê numa conta da pessoa
      Quando a habilidade vai ler o canal
      Então ela pede o sim da pessoa antes de abrir a conta
      E só lê, sem inserir nem enviar resposta

    Exemplo: Canal que não se alcança
      Dado que a habilidade não alcança a lista de um canal, como as respostas rápidas que só se leem no celular
      Quando devolve o relatório
      Então diz qual canal ficou sem conferir
      Mas não presume que as respostas existem

    Exemplo: Bancos não definidos
      Dado que as instruções do projeto não nomeiam o banco de copywriting, a lista de respostas salvas nem os canais
      Quando a habilidade precisa lê-los
      Então ela chama a habilidade de procurar banco de dados antes de perguntar o nome

  Regra: cada resposta passa por conferências fixas

    Exemplo: Vocabulário
      Dado que uma resposta, do banco ou do canal, tem texto
      Quando a habilidade a confere pela habilidade de tom de voz, com a classificação completa do servidor
      Então lista os termos proibidos ou desaconselhados que ela traz
      E diz se o texto mistura idiomas

    Exemplo: Gatilho
      Dado que uma resposta salva tem gatilho com sublinhado, hífen ou espaço, ou diferente entre o sugerido pela IA e o da pessoa
      Quando a habilidade confere o formato
      Então aponta a resposta com o link

    Exemplo: Canal ligado
      Dado que uma resposta salva está disponível para uso e sem canal
      Quando a habilidade a confere
      Então aponta a resposta com o link

  Regra: o vocabulário se confere pela classificação completa do servidor

    Exemplo: Lista de memória não basta
      Dado que a habilidade conhece de memória alguns termos reprovados
      Quando confere o vocabulário de um texto
      Então chama a classificação do servidor de vocabulário
      E não usa a lista de termos que o agente lembra

    Exemplo: Com e sem a etiqueta do canal
      Dado que o nível de um termo muda conforme a etiqueta do canal
      Quando a habilidade classifica um texto de um canal
      Então classifica com a etiqueta do canal e sem ela
      E mostra os termos que só reprovam numa das duas

    Exemplo: Em lotes
      Dado que a resposta do classificador é longa e há dezenas de textos
      Quando a habilidade confere o vocabulário
      Então divide os textos em lotes de cerca de dez, um subagente por lote
      E cada subagente grava o resultado de cada texto

    Exemplo: Versão do servidor no relatório
      Dado que a conferência terminou
      Quando a habilidade entrega o relatório
      Então diz a versão do servidor de vocabulário usada

  Regra: os dois lados concordam

    Exemplo: Só no canal
      Dado que o canal tem uma resposta sem cópia nem resposta salva no banco
      Quando a habilidade compara
      Então lista a resposta como existente só no canal

    Exemplo: Só no banco
      Dado que uma resposta está disponível para uso no banco e ausente do canal
      Quando a habilidade compara
      Então lista a resposta como ausente do canal

    Exemplo: Cópia e resposta salva
      Dado que há cópia sem resposta salva, resposta salva sem cópia, ou duas respostas salvas para a mesma cópia e canal
      Quando a habilidade compara
      Então lista cada caso com os links

    Exemplo: Duplicidade entre lados
      Dado que uma cópia nova repetiria uma resposta que o canal já tem
      Quando a habilidade confere pela habilidade de duplicata
      Então aponta as duas como o mesmo propósito

  Regra: o relatório não corrige sem pedido

    Exemplo: Achados com link
      Dado que a habilidade terminou as conferências
      Quando devolve o resultado
      Então entrega um relatório agrupado por tipo de achado, com o link de cada item e o que ficou sem conferir
      E sugere o próximo passo

    Exemplo: Sem correção automática
      Dado que a habilidade achou um problema
      Quando devolve o relatório
      Então não edita, não apaga, não junta nem grava no canal
      Mas oferece o ajuste e espera a pessoa pedir

  Regra: cadastrar uma resposta nova confere o canal antes

    Exemplo: Antes de cadastrar
      Dado que outra tarefa vai cadastrar cópia ou resposta salva nova
      Quando confere se o propósito já existe
      Então a habilidade manda ler antes a lista do canal, e não só o banco

  Regra: o texto do core não traz nome de negócio

    Exemplo: Nomes de bancos e canais
      Dado que a habilidade é do core
      Quando cita os bancos e os canais
      Então fala de conceitos e lê os nomes nas instruções do projeto
      Mas não escreve nome de empresa, de banco, de página nem de pessoa
