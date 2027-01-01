# language: pt

Funcionalidade: Feedback de cliente
  Todo feedback, reclamação, dúvida ou relato de uma pessoa cliente vira um registro na lista canônica de feedbacks, ligado à pessoa certa, e o caso de produto só avança com a peça, a composição e as fibras lidas.

  Regra: a habilidade dispara por qualquer comunicação de cliente, mesmo sem a palavra feedback

    Exemplo: Pedido de registrar
      Dado que a pessoa pede para registrar, salvar ou deixar registrado um feedback, reclamação, elogio, dúvida, relato de uso, problema de produto, pedido de solução, pós-venda ou interação
      Quando há uma pessoa cliente, lead, perfil social, canal, produto, pedido ou mensagem identificável
      Então a habilidade roda antes de qualquer escrita na lista de feedbacks

    Exemplo: Variação de linguagem
      Dado que a pessoa usa termos como retorno, relato, DM, comentário, troca, conserto, defeito, ajuste ou experiência de uso
      Quando o conteúdo mostra que uma pessoa cliente comunicou algo sobre a marca, os produtos, os canais, os eventos, as compras ou o atendimento
      Então a habilidade roda mesmo sem a pessoa dizer "registre feedback" nem o nome da habilidade

  Regra: as fontes se leem antes de gravar

    Exemplo: Lista de feedbacks e lista de pessoas
      Dado que a habilidade foi acionada
      Quando vai registrar o feedback
      Então ela lê a lista de feedbacks e a lista de pessoas antes de gravar
      E evita duplicata, liga a pessoa certa e guarda a rastreabilidade

    Exemplo: Pessoa fora da lista
      Dado que a pessoa que escreveu não está na lista de pessoas
      Quando a habilidade registra o feedback
      Então ela cadastra a pessoa pela habilidade de pessoa, sem perguntar, e liga o registro a ela

    Exemplo: Lista não definida
      Dado que as instruções do projeto não nomeiam a lista de feedbacks nem a de pessoas
      Quando a habilidade precisa lê-las
      Então ela chama a habilidade de procurar banco de dados antes de perguntar o nome

  Regra: o registro é gravado, não só respondido no chat

    Exemplo: Dados mínimos presentes
      Dado que a pessoa pede o registro e há informação para cadastrar
      Quando a habilidade acha a lista e as ligações
      Então ela cria ou atualiza o registro com o conteúdo bruto, a pessoa ou o perfil, o canal, o perfil alvo quando houver, a data e a hora, o objetivo do fechamento do loop e a sugestão de fechamento do loop
      E só depois responde, com o link do registro
      Mas não se limita a uma orientação ou a um resumo no chat

    Exemplo: Dado essencial ausente
      Dado que a habilidade não identifica com confiança a pessoa, o canal, o perfil, o produto, a origem ou o conteúdo
      Quando vai gravar
      Então ela pede o menor esclarecimento necessário
      Ou grava só o que está seguro e deixa no registro quais dados precisam de confirmação

  Regra: pedido de orientação recebe conduta, não explicação da habilidade

    Exemplo: Como proceder
      Dado que a pessoa pergunta como proceder, qual o próximo passo, como resolver ou como responder sobre um feedback
      Quando há playbooks nos parâmetros e registros nas listas
      Então a habilidade lê a lista de feedbacks, a de pessoas e cada playbook de `Playbooks de reclamação`
      E propõe ações concretas de investigação, resposta, fechamento do loop e registro
      Mas não explica quando nem por que a habilidade dispara

    Exemplo: Vários playbooks
      Dado que `Playbooks de reclamação` tem mais de um link
      Quando a habilidade orienta o caso
      Então ela lê todos os links, não só o primeiro

    Exemplo: Sem playbook
      Dado que `Playbooks de reclamação` está vazio
      Quando a habilidade orienta o caso
      Então ela orienta pelo registro e pelas listas e diz que nenhum playbook foi indicado

  Regra: problema de produto exige a peça certa

    Exemplo: Peça não identificada
      Dado que o feedback envolve uma peça ou um produto físico
      Quando a peça não está identificada com segurança por nome, link, pedido ou relação na lista de peças
      Então a habilidade para antes de criar, atualizar, orientar ou concluir
      E pergunta qual item da lista de peças está sendo citado

    Exemplo: Descrição genérica
      Dado que a pessoa fala "a camisa", "o conjunto", "a calça" ou "a peça", ou manda o link da loja de uma variação
      Quando há peças parecidas ou conjuntos que podem ser a citada
      Então ela não segue por inferência de texto
      E localiza ou pede a peça certa antes de registrar diagnóstico, sugestão de fechamento ou próximo passo

  Regra: a composição e as fibras vêm antes de diagnosticar

    Exemplo: Peça identificada
      Dado que o feedback envolve uma peça cadastrada
      Quando a peça está identificada
      Então a habilidade abre a página da peça e lê a composição de cada parte antes de sugerir diagnóstico, resposta, solução ou fechamento

    Exemplo: Look
      Dado que o feedback envolve um look cadastrado
      Quando o look está identificado
      Então a habilidade abre todas as peças do look e lê a composição de cada uma

    Exemplo: Fibras da composição
      Dado que a composição cita fibras ou filamentos
      Quando a habilidade analisa o caso
      Então ela acha cada fibra na lista de fibras e filamentos, por relação, menção, código ou denominação
      E considera as fibras, os percentuais, a parte da peça e o comportamento têxtil

    Exemplo: Página da fibra
      Dado que a fibra foi achada
      Quando a habilidade vai sugerir diagnóstico, cuidado, ajuste, conserto ou resposta
      Então ela abre a página da fibra e lê as propriedades, a descrição, a fonte normativa, o corpo e as notas de reunião ligadas
      E não promete solução incompatível com o material

    Exemplo: Problema que depende do material
      Dado que o feedback fala de caimento, encolhimento, lavagem, secagem, calor, mancha, transparência, rasgo, toque, conforto, durabilidade ou ajuste
      Quando há peça, look, composição ou fibra identificável
      Então ela não conclui o registro, não sugere fechamento nem escreve a resposta sem considerar a composição e as orientações das fibras

  Regra: a resposta ao cliente usa o tom de voz e só sai com o sim

    Exemplo: Resposta redigida
      Dado que a habilidade propõe uma resposta à pessoa cliente
      Quando escreve o texto
      Então ele passa pela habilidade de tom de voz antes de ser mostrado
      E nada é enviado sem o sim da pessoa para aquele texto

  Regra: o comentário do registro não repete o que o registro já mostra

    Exemplo: Resposta enviada sem nada novo
      Dado que a mensagem recebida e a resposta enviada já estão nas propriedades
      E que não há decisão, pendência nem correção
      Quando a habilidade registra a interação
      Então nenhum comentário é gravado no registro

    Exemplo: Resposta que deixa uma pendência
      Dado que a mensagem recebida já está nas propriedades
      E que falta responder à pessoa
      Quando a habilidade registra a interação
      Então o comentário datado traz só a pendência

  Regra: o que a pessoa conta da vida dela fica na página dela

    Exemplo: Viagem contada na conversa
      Dado que a pessoa respondeu a uma pergunta nossa dizendo para onde viajou
      Quando a habilidade registra a interação
      Então a página da pessoa recebe um comentário datado com as palavras dela e a pergunta que ela respondeu
      E saúde, dinheiro, orientação sexual e conflito de família não entram

    Exemplo: O que ela contou serve de pergunta para mais gente
      Dado que a mesma pergunta interessa a outras pessoas
      Quando a troca é registrada
      Então a ideia segue a habilidade de ideia de conteúdo na mesma execução
      E a ideia parecida que já existe recebe o que falta, sem página nova
      Mas o nome e a mensagem da pessoa não aparecem no conteúdo

  Regra: o texto do core não traz nome de negócio

    Exemplo: Nomes de listas e de playbooks
      Dado que a habilidade é do core
      Quando cita as listas, as peças, os looks e os playbooks
      Então fala de conceitos e lê os nomes e os links nas instruções do projeto
      Mas não escreve nome de empresa, de banco, de página nem de pessoa
