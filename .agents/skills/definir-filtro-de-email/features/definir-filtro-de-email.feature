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
