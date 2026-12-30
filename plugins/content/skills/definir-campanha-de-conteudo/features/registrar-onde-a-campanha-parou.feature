# language: pt
Funcionalidade: Registrar na campanha onde ela parou
  Como pessoa que toca a campanha em mais de uma sessão ou conta
  Quero que o estado e as decisões fiquem na página da campanha e nos posts dela
  De forma que outra sessão, em outra conta ou computador, retome sem perguntar o que já foi decidido

  Cenário: Peça pronta que a pessoa decide não publicar agora
    Dado que a campanha tem uma peça pronta que só existe na pasta do computador
    Quando a pessoa diz que não vai publicá-la por enquanto
    Então a peça entra na lista de posts como design existente, sem data, com o arquivo anexado
    E as observações dizem quem decidiu, quando, e que publicar pede um novo sim
    E a página da campanha a mostra em espera

  Cenário: Peça publicada fora da sessão
    Dado que a pessoa publicou uma peça da campanha e pediu para conferir
    Quando a habilidade confirma que ela está no ar
    Então o post recebe a data e a hora da postagem e a prova na mesma rodada
    E o que não deu para conferir fica escrito como não conferido

  Cenário: Peça em espera com texto que vence
    Dado que a peça em espera tem um prazo ou uma data no texto
    Quando a habilidade registra a espera
    Então ela escreve até quando o texto vale

  Cenário: Plano antigo na mesma página
    Dado que o corpo da campanha descreve uma verba ou um criativo que já mudou
    Quando a habilidade registra onde a campanha parou
    Então a seção nova diz que ela vale onde o resto divergir
    E o texto antigo não é apagado

  Cenário: Trabalho feito em mais de uma sessão
    Dado que outra sessão também trabalhou na campanha
    Quando a habilidade registra onde a campanha parou
    Então ela lê o que essa sessão fez antes de escrever
    E confere na fonte o que ainda está pendente

  Cenário: Outra conta retoma a campanha
    Dado que a sessão não tem acesso à pasta nem à conversa em que a campanha foi feita
    Quando a pessoa pede para continuar a campanha
    Então a habilidade lê a seção Onde paramos e os posts antes de propor algo
    E não publica nem envia nada que a página diz estar sem aprovação
