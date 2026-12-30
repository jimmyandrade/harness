# language: pt
Funcionalidade: Renomear o perfil que trocou de nome de usuário
  Como pessoa que acompanha quem interage com a marca
  Quero que o perfil que trocou de nome continue no mesmo cadastro
  De forma que o histórico dele não se divida em dois

  Cenário: Há indícios de que é a mesma conta
    Dado que o endereço do cadastro não abre mais na rede
    E que outro perfil tem o mesmo contato na bio e a mesma foto da captura guardada
    Quando a habilidade trata o perfil
    Então ela renomeia o cadastro que já existe
    E atualiza a URL, o nome exibido, a bio e os números
    E guarda o nome anterior em Variações de nome
    E registra os indícios num comentário datado

  Cenário: O nome novo já ganhou um cadastro
    Dado que o nome novo já tem um cadastro com interações
    E que há indícios de que é a mesma conta
    Quando a habilidade renomeia o cadastro antigo
    Então as interações do cadastro novo passam para o antigo
    E o cadastro novo fica marcado como duplicata até a pessoa mandar apagar

  Cenário: Só o nome da pessoa coincide
    Dado que o endereço do cadastro não abre mais
    E que o outro perfil só tem em comum o nome da pessoa
    Quando a habilidade trata o perfil
    Então ela não renomeia
    E mostra os dois à pessoa e pergunta

  Cenário: O endereço antigo ainda abre
    Dado que os dois endereços abrem na rede
    Quando a habilidade compara os dois
    Então ela trata os dois como perfis diferentes
