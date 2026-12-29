# language: pt
Funcionalidade: Definir filtros de e-mail sem esconder o que a pessoa quer ver
  Regra: Remetente que anuncia evento ou oportunidade fica na entrada
    Exemplo: Marca de cores que anuncia workshops
      Dado que o remetente manda newsletter e também convites para workshops e eventos
      Quando o filtro dele é criado ou editado
      Então o filtro aplica a etiqueta sem pular a entrada
      E a pessoa continua vendo os convites na entrada

  Regra: O remetente novo não apaga o antigo
    Exemplo: Remetente que mudou de domínio
      Dado que o filtro procura o endereço antigo do remetente
      E que as mensagens novas chegam de outro domínio
      Quando o filtro é ajustado
      Então o critério une o endereço antigo e o domínio novo com OR
      E as ações do filtro continuam as mesmas

  Regra: Pouco volume não exclui o filtro
    Exemplo: Filtro que ainda não pegou nenhuma mensagem
      Dado que o filtro de um remetente não atinge nenhuma conversa da caixa
      Quando a triagem revisa os filtros existentes
      Então o filtro é mantido
      E a resposta não propõe excluí-lo por causa do volume

  Regra: O filtro de código e alerta cobre todos os endereços da plataforma
    Exemplo: Plataforma que manda o código de um domínio e o alerta de outro
      Dado que a plataforma manda o código de verificação de um endereço com ".com"
      E que manda o alerta de segurança do mesmo nome com ".com.br"
      E que um filtro de domínio do ".com.br" aplica a etiqueta financeira
      Quando o filtro de código e alerta é criado
      Então o critério une os dois endereços com OR
      E o assunto inclui "alerta de segurança" além de código e verificação
      E o filtro de domínio exclui esses assuntos

  Regra: Todo aviso de segurança da plataforma fica de fora dos outros filtros dela
    Exemplo: Aviso de exclusão da conta e de incidente num fornecedor
      Dado que a plataforma manda o aviso de exclusão da conta pelo endereço de notificações
      E que manda o aviso de incidente de segurança pelo endereço de uma pessoa do mesmo domínio
      E que outros filtros dela arquivam e aplicam a etiqueta de concluída
      Quando o filtro de segurança é ajustado
      Então o assunto inclui exclusão da conta e aviso de incidente
      E o critério do remetente cobre o domínio de envio da pessoa
      E cada outro filtro da plataforma exclui a mesma lista de assuntos

  Regra: Aplicar o filtro ao histórico não troca a categoria
    Exemplo: Filtro de segurança aplicado às conversas antigas
      Dado que o filtro aplica a etiqueta de segurança e categoriza como Principal
      E que "Também aplicar filtro às conversas correspondentes" está marcada
      Quando o filtro é salvo
      Então as conversas antigas recebem a etiqueta
      E a categoria Principal é aplicada a cada conversa antiga à parte
      E a leitura de volta confere a categoria pelos rótulos da conversa

  Regra: Bloquear parte de um remetente preserva os avisos do cadastro
    Exemplo: Corretora que manda cadastro e propaganda de endereços diferentes
      Dado que os avisos de cadastro chegam de um endereço próprio
      E que outro endereço manda propaganda e também avisos de token e contrato
      Quando a pessoa pede para bloquear a corretora exceto o que é do cadastro
      Então o endereço do cadastro fica fora do filtro
      E o filtro exclui o outro endereço, com os assuntos de token e contrato em "Não tem"
      E a resposta diz que um aviso com assunto fora da lista vai para a Lixeira

  Regra: Filtro que exclui só alcança o histórico com o sim da pessoa
    Exemplo: Filtro de exclusão com "Aplicar filtro ao histórico" em sim
      Dado que o filtro exclui as mensagens de um remetente
      E que "Aplicar filtro ao histórico" está em "sim"
      Quando o filtro é salvo
      Então a opção de aplicar às conversas correspondentes fica desmarcada
      E a pergunta sobre as antigas traz a contagem exata, e não a estimativa da busca

  Regra: O filtro só está salvo depois da confirmação
    Exemplo: Filtro que exclui e etiqueta
      Dado que o Gmail abre a janela "Confirmar a criação do filtro?"
      Quando o filtro é atualizado
      Então a janela é confirmada antes de sair da página
      E o filtro é lido de volta na lista
