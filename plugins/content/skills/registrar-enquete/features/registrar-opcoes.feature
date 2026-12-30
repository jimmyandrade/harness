# language: pt
Funcionalidade: Registrar as opções junto com o post

  Exemplo: A pessoa não cita as opções
    Dado que o print do story mostra uma enquete
    Quando a pessoa pede para cadastrar o story
    Então cada opção ganha uma página com o texto exato
    E todas ficam ligadas ao story

  Exemplo: A opção já existe em outro perfil
    Dado que o banco tem uma opção com o texto igual
    Quando a enquete é registrada em outro post
    Então a opção é reaproveitada
    E os posts que ela já tinha continuam ligados

  Exemplo: Uma opção está ilegível
    Dado que o print corta uma das opções
    Quando a enquete vai ser registrada
    Então nada é gravado
    E só a transcrição que falta é pedida

  Exemplo: O banco de opções não existe
    Dado que o negócio não tem banco de opções de enquete
    Quando a enquete vai ser registrada
    Então a criação do banco é proposta
    E ele não nasce dentro de uma página
    E a resposta traz o link do banco criado
