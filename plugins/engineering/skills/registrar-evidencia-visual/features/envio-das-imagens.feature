# language: pt
Funcionalidade: Subir as imagens pelo canal que gasta menos
  Regra: O MCP a conectar vem antes da linha de comando e da API
    Exemplo: O destino não tem MCP conectado, mas tem um servidor MCP oficial
      Dado que a pessoa disse sim ao conjunto de imagens
      E que o destino não tem MCP conectado
      E que a documentação do destino traz um servidor MCP oficial
      Quando a skill sobe as imagens
      Então ela propõe ligar esse servidor antes de tentar a linha de comando ou a API
      E só desce para a linha de comando ou a API se o MCP a conectar não funcionar

  Regra: O navegador é o último recurso
    Exemplo: Nenhum MCP nem a linha de comando sobem a imagem
      Dado que o MCP conectado, o MCP a conectar, a linha de comando e a API falharam de verdade
      Quando a skill sobe as imagens
      Então ela usa o navegador logado, com o envio de arquivo do editor da descrição
