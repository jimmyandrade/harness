# language: pt

Funcionalidade: Pull request sem link da conversa do Claude
  Quem lê o PR não clica numa conversa privada, e a conversa não entra no histórico do repositório.

  Regra: Nenhum PR cita o endereço de uma conversa, de um projeto ou de uma sessão

    Exemplo: Descrição que o app abre com o link do projeto
      Dado que a descrição do PR começa com um link `claude.ai/code/project` e um comentário `claude-projects-attribution`
      Quando a skill abre ou edita o PR
      Então o link e o comentário saem da descrição na mesma edição
      E a linha de atribuição da sessão fica sem endereço de conversa

    Exemplo: Atribuição da sessão em não
      Dado que `Atribuição da sessão` está em `não`
      Quando a skill escreve a descrição
      Então a descrição não tem linha de ferramenta nem link de conversa
