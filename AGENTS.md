---
metadata:
  version: "1.78.4"
  parameters:
    "Global":
      "Organização": "jimmyandrade"
      "Licença obrigatória": "não"
      "Idioma do Gherkin": "pt"
      "Palavras": 5000
      "Linhas": 500
      "Tokens do catálogo": 100
      "Tokens do corpo": 5000
      "Caracteres por parágrafo": 600
      "Direção dos fluxogramas": "LR"
      "Ícone das páginas no Notion": "magic-wand"
      "Cor do ícone das páginas no Notion": "gray"
      "Ícone dos modelos no Notion": "script"
      "Cor do ícone dos modelos no Notion": "gray"
      "Símbolo da pasta no macOS": "wand.and.sparkles"
      "Considerar grupos de oportunidades": "sim"
      "Cópia de trabalho": "worktree"
      "Idioma da issue": "português do Brasil"
      "Idioma das instruções do projeto": "português do Brasil"
      "Idioma das respostas": "português do Brasil"
      "Idioma das decisões de arquitetura": "inglês"
      "Idioma da mensagem de commit": "inglês"
      "Idioma do PR": "inglês"
      "PR que depende de outro": "sempre"
      "Ordem dos canais de execução":
        - "conector"
        - "linha de comando"
        - "API"
        - "MCP"
        - "navegador do app"
        - "extensão do navegador"
    "preparar-tarefa-do-pull-request":
      "Onde ficam as tarefas": "issues do GitHub"
      "Projeto da tarefa por repositório": "issues do próprio repositório"
    "sincronizar-status-da-tarefa":
      "Consulta das tarefas": "gh issue list --state open --assignee @me --json number,title,url"
      "Registro da ligação": "No pull request aberto, acrescente `Closes #<número>` ao corpo. No pull request já mesclado, comente na tarefa com o link do pull request."
    "publicar-resposta-de-revisao":
      "Idioma da resposta à revisão": "o idioma do comentário"
---

# Instruções do projeto

## Instruções do projeto

- A sincronização escreve a página das instruções do projeto no Notion a partir do `AGENTS.md`, como decide a ADR 0008, com a descrição e o `metadata.version` do frontmatter, e os parâmetros num bloco de código YAML no fim da página. Nunca edite essa página à mão: mude o `AGENTS.md` no harness de negócio.

## Execução

- Execute as consultas e verificações permitidas que o pedido exige sem pedir uma confirmação que a pessoa já deu. Antes de perguntar à pessoa um fato do negócio, como um dado de cadastro, procure nas fontes conectadas, como o registro da empresa ou da pessoa. Com conhecimento, e-mail ou navegador conectado, busque neles antes de perguntar: a tarefa e a página do assunto; a mensagem; a conta aberta da pessoa. Fato do negócio vai para o sistema de conhecimento, nunca para a memória do projeto. Pergunte só quando o dado faltar nessas fontes ou quando faltar uma decisão humana que mude a ação. Pergunta pede análise, não execução: em "vale avisar?", entregue o texto, sem enviar.
- Senha, código de verificação e login são da pessoa: o agente nunca os digita, e usa o preenchimento do gerenciador de senhas quando a sessão o tem.
- A primeira busca de um objeto, como um banco, uma página ou um registro, deixa de fora a lixeira e os itens arquivados. Sem resultado, proponha à pessoa uma segunda busca na lixeira e nos arquivados antes de dizer que o objeto não existe: alguém pode ter apagado ou arquivado o objeto sem avisar. O objeto achado ali não volta sem o pedido da pessoa.
- Resolva a referência da habilidade seguinte no catálogo conectado quando as regras do ambiente permitirem. A ausência na lista inicial não prova que ela não existe. Não peça à pessoa uma referência que já está na conversa.
- Todo texto gravado no Notion, em propriedade ou no corpo, escreve o cifrão de um valor com barra invertida, como `R\$ 62,87`. O Notion lê o trecho entre dois cifrões sem barra como fórmula e o texto sai ilegível. Releia o campo depois de gravar um texto com valor em reais.
- Tarefa que uma habilidade cobre, como cadastrar pessoa, passa por ela antes de gravar arquivo: à mão, pula as fontes e os campos que ela exige.
- Um comando em segundo plano não encerra o turno. Quando o próximo passo depende do resultado dele, como uma instalação, uma suíte de testes, um build ou um check, leia antes o estado atual uma vez: o resultado pode já ter saído, ou o gatilho pode nem disparar. Para esperar, acompanhe em segundo plano, com intervalos que dobram a partir de 10 segundos, e dê o status à pessoa a cada mudança. Passado o tempo esperado, confira por outro caminho, como o navegador, ou pergunte à pessoa se já terminou. Siga com o resultado no mesmo turno. Encerre o turno só quando o trabalho terminar ou quando faltar uma decisão da pessoa.
- Diante de uma tela de login no navegador, siga `usar-gerenciador-de-senhas` antes de pedir que a pessoa entre. A senha nunca passa pela conversa.

## Sincronização com o Notion

- Não edite as páginas de skill nem o banco delas no Notion: a sincronização é a única que escreve. Como ela funciona está no `CONTRIBUTING.md`.
