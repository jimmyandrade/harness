# language: pt
Funcionalidade: História de usuário com os textos da interface e a evidência no lugar certo

  Regra: Os textos da interface seguem o tom de voz
    Exemplo: A história tem um formulário
      Dado que a história descreve uma etapa com campos
      Quando o agente escreve os textos da interface
      Então cada texto passa por redigir-com-tom-de-voz
      E o agente não inventa um tom quando o vocabulário já tem um texto parecido

  Regra: A história traz o kit completo de textos
    Exemplo: A etapa tem campos, botões e mensagens
      Dado que a história descreve uma tela com formulário
      Quando o agente preenche a seção de textos da interface
      Então a tabela traz o título, a instrução, o label, o placeholder e a ajuda de cada campo, as opções, os botões, os erros e o sucesso

    Exemplo: A funcionalidade ainda não existe
      Dado que uma opção da tela só vai existir depois
      Quando o agente escreve o texto dela
      Então o texto entra com o estado "Em breve" dito na linha

  Regra: A história vai no corpo da tarefa
    Exemplo: A história vira tarefa
      Dado que a pessoa pede para cadastrar a história como tarefa
      Quando a tarefa é criada
      Então a história inteira fica no corpo da página
      E a propriedade de contexto guarda o contexto, a definição de concluído, o impacto, o risco e as pendências

  Regra: A evidência de bug fica nas propriedades de evidência
    Exemplo: A história nasce de um print de erro
      Dado que a demanda chega com um print e um link de log
      Quando a tarefa é criada
      Então o print e o link vão para as propriedades de evidência
      E o corpo traz a história, com o relato só como contexto
