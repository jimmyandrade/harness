---
name: consultar-responsavel-pela-oportunidade
description: Pergunta ao responsável por uma oportunidade o que o regulamento não diz e a logística exige, pelos canais dele, e grava a resposta na oportunidade, no ponto de contato e nas notas do grupo. Usada quando a análise do regulamento deixa uma lacuna, ou antes de perguntar à organização sobre espaço ou formato. NÃO serve para ler o regulamento, redigir no tom da marca nem acompanhar resposta já pedida.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - prospectar-oportunidades
    - enviar-mensagem-no-whatsapp
    - acompanhar-retornos-pendentes
    - analisar-regulamento-da-oportunidade
    - definir-agenda
    - definir-empresa
    - definir-grupo-de-oportunidades
    - definir-negociacao
    - definir-pessoa
    - definir-viagem
    - enviar-email
    - evoluir-habilidade
    - redigir-com-tom-de-voz
    - sincronizar-cronograma
---

# Consultar responsável pela oportunidade

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Sugestões ao responsável` é `sim`, `perguntar` ou `não`. Depois da oportunidade, `sim` e `perguntar` mandam a ele a lista do que faltou no regulamento, para o próximo, com o sim da pessoa a esse texto.
"Sugestões ao responsável": "perguntar"
# `Página de apresentação da marca` é a página do projeto que diz como a marca se apresenta a uma organização ou a outra marca, e quem fala por ela. Vazio, pergunte à pessoa como apresentar a marca antes de escrever a um responsável novo.
"Página de apresentação da marca": ""
# `Pergunta de segmento` é a pergunta que a marca faz a toda organização que ainda não a aceitou antes de pedir espaço ou formato, porque a organização pode encaixá-la num segmento que não é o da marca e limitar o espaço que ela contrata. Diz o segmento em que a organização costuma encaixar a marca e o espaço que a marca quer. Vazio, a mensagem não leva essa pergunta.
"Pergunta de segmento": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `travel` e `voice` citadas aqui só existem com eles instalados. Sem `travel`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Receba as lacunas de `analisar-regulamento-da-oportunidade`, ou da pessoa, cada uma com a pergunta e o motivo.
O responsável é quem decide ou informa pela oportunidade: o organizador de uma feira, a comissão de um edital, o gestor do local, o órgão público ou o suporte da plataforma.
Ache-o nas páginas da oportunidade e do ponto de contato, nos e-mails e nas conversas, e cadastre pessoa e empresa que faltem por `definir-pessoa` e `definir-empresa`.
Use o canal que a organização declara como oficial, como o e-mail do manual ou o grupo de expositores.
Sem o responsável identificado, pergunte à pessoa quem é. Não escreva ao primeiro contato que achar.

### Passo 2

Antes de listar qualquer pergunta, levante o que a marca já sabe desta organização, e pergunte só o que ainda não se sabe. Leia as notas do grupo de oportunidades, as páginas das edições anteriores, o histórico e os comentários da negociação, as despesas, as tarefas e a inscrição, e a conversa de cada pessoa da organização em cada canal, inteira. Uma edição em que a marca já participou responde como a organização seleciona, o que ela fornece, o que a marca levou, quanto pagou e quem atendeu.
Tire a pergunta que o manual, o grupo, o convite, o registro ou a conversa já responderam. Sobrando só o que mudou nesta edição, como o local, o formato ou a regra de seleção, a mensagem diz que pergunta só isso.
O grupo de expositores costuma ser um canal só de comunicados da organização, em que a marca não escreve. A pergunta de uma marca vai no e-mail ou na conversa individual com o responsável.
Só a conversa nova com quem não conhece a marca abre com a marca se apresentando, na primeira pessoa de quem a representa, como a `Página de apresentação da marca` manda: quem é, o que faz e o que liga a marca à causa ou ao público da organização, sem exagerar. Com histórico, quem conhece a marca não ouve a apresentação nem a descrição do que ela faz.

Quando a oportunidade vem de `prospectar-oportunidades`, a apresentação leva também o posicionamento e o ticket médio que o Passo 7 dela manda.

Com `Pergunta de segmento` preenchida, a mensagem a uma organização que a marca ainda não conhece, sobre espaço, formato ou inscrição, leva essa pergunta como o primeiro item da lista, mesmo quando o convite já mostra os espaços e os valores: o convite quase nunca diz se o segmento da marca cabe em cada espaço. A resposta de uma organização vale para ela, e a próxima pergunta de novo.

A pergunta de segmento sai se a organização já respondeu, no manual, no formulário ou na conversa, ou se já aceitou a marca no mesmo espaço. Para quem já aceitou a marca, pergunte só se o espaço novo, ou o maior, está disponível.

Antes de pedir que a marca participe de uma parte dos dias, leia a regra de participação por dia da edição. Regra de todos os dias: não peça a exceção sem a pessoa decidir, e diga a ela a regra e a fonte. Regra não informada: confira o regulamento e o formulário, e só sem resposta neles pergunte, nomeando os dias.

Cada pergunta diz só o que a marca precisa saber. Não repita o valor nem outro dado que a organização já informou, e não junte ao item uma oração de outro assunto, como o mobiliário. A pergunta sobre o espaço nomeia o espaço, como "existe a possibilidade de a gente expor num espaço 3x3?".

Reúna as lacunas numa mensagem por canal, em lista numerada, uma pergunta curta e concreta por item.
O prazo da resposta vem uma vez, no fim, na frase cuidadosa do vocabulário, nunca como cobrança.
A pergunta que depende de um prazo vencido diz isso sem culpa e pede mesmo assim, citando o material que a empresa já enviou.
Numa conversa já aberta, a mensagem não diz de novo quem escreve.

### Passo 3

Passe o texto por `redigir-com-tom-de-voz`.
Mostre o rascunho inteiro de cada canal, o WhatsApp por `enviar-mensagem-no-whatsapp` e o e-mail por `enviar-email`, e envie só com o sim da pessoa.
Com mais de um canal, pergunte se vai em todos. Um sim vale para um texto.
Antes de enviar, diga a pessoa o que a mensagem pede e o que a empresa ainda não fez, como um formulário vencido.

### Passo 4

Depois do envio, registre a espera por `acompanhar-retornos-pendentes`, sem criar rotina nova: uma linha no registro e a etiqueta de aguardando retorno.
Registre o prazo pedido e o canal.

### Passo 5

Quando a resposta chegar, compare cada item com a lacuna.
Resposta parcial: pergunte só o que faltou, no mesmo canal.
Resposta completa: grave a resposta onde ela serve a quem organiza.

1. Na página da oportunidade ou do ponto de contato, na propriedade que o mapeamento de dados indica. Sem propriedade para isso, diga a limitação e recomende a propriedade. Não crie nem renomeie propriedade em banco já cadastrado.
2. Na regra de participação por dia da edição, quando a resposta fala dela, com quem respondeu e a data num comentário.
3. No cronograma, na viagem e na agenda, quando a resposta muda um horário, por `definir-viagem`, `sincronizar-cronograma` e `definir-agenda`.
4. Como lição nas notas do grupo de oportunidades, por `definir-grupo-de-oportunidades`, para a próxima edição.
5. No histórico da negociação, por `definir-negociacao`.

Documento, senha e número pessoal nunca vão para o registro.
A resposta vale para esta oportunidade e diz isso, até a pessoa dizer que vale para as outras.

### Passo 6

Cada lacuna que o responsável respondeu vira uma sugestão para o próximo regulamento: o que a empresa precisou perguntar e o texto não trazia.
Com `Sugestões ao responsável` em `sim` ou `perguntar`, depois da oportunidade, redija uma mensagem cordial com a lista, sem cobrança, e envie só com o sim da pessoa a esse texto.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pergunta no grupo da organização

Se você escrever a pergunta da marca no grupo de expositores, ela fica exposta a todos e, quando só administradores escrevem, nem sai.

1. Leia as regras do grupo.
2. Mande a pergunta no e-mail ou na conversa individual.
3. Use o grupo só para o que o manual manda.

### Resposta que fica na conversa

Se você ler a resposta e não a gravar, a próxima edição e as outras sessões voltam a perguntar a mesma coisa.

1. Grave a resposta na oportunidade e no ponto de contato.
2. Atualize o cronograma se o horário mudou.
3. Leve a lição às notas do grupo de oportunidades.

### Pergunta já respondida

Se você perguntar o que o manual, o grupo, a edição anterior ou a conversa já responderam, o responsável percebe que a mensagem não foi lida, e quem já trabalhou com a marca se sente tratado como desconhecido.

1. Leia as notas do grupo, as edições anteriores, a negociação e a conversa de cada pessoa da organização, inteiras, antes de listar uma pergunta.
2. Tire a pergunta que o registro responde, como a seleção, o que a organização fornece e o que a marca levou.
3. Pergunte só o que mudou ou nunca foi dito, e diga isso na mensagem.

### Pergunta sem apresentação

Se você abrir a primeira mensagem a quem não conhece a marca com a pergunta, a organização não sabe quem escreve nem por que importa, e a mensagem soa direta demais.

1. Leia a `Página de apresentação da marca`.
2. Abra com a marca, na primeira pessoa de quem a representa.
3. Só depois faça a pergunta, com cuidado.
4. Quem já conhece a marca, por edição anterior ou conversa, não recebe a apresentação.

### Pergunta de segmento esquecida

Se você escrever a lista de perguntas sobre espaço a uma organização nova sem a `Pergunta de segmento`, ela responde dentro do segmento em que já encaixou a marca, e a marca não sabe se podia contratar o espaço maior.

1. Com a pergunta preenchida, ponha-a como o primeiro item, também quando o convite já traz espaços e valores.
2. Tire-a se a organização já respondeu ou já aceitou a marca no mesmo espaço.
3. Releia a lista antes de mostrar o rascunho.

### Contato errado

Se você escrever ao primeiro contato que achar, a pergunta cai com quem não decide.

1. Confirme na oportunidade quem responde.
2. Sem essa informação, pergunte à pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o manual não diz se o carro entra na desmontagem, e o prazo da energia já passou

Li o manual e o grupo e vi que o grupo só aceita mensagem da organização. Redigi, para o e-mail e o WhatsApp do organizador, uma lista com o acesso do carro na montagem e na desmontagem e a necessidade de energia, dizendo que o prazo de sete dias úteis passou e citando o PDF que já tinha ido. Mostrei os dois textos e esperei o sim. Registrei a espera, com o prazo pedido.

### o convite da feira mostra três espaços e três valores, e `Pergunta de segmento` está preenchida

Mesmo com os valores à vista, abri a lista com a pergunta de segmento e só depois perguntei qual espaço serve e o prazo. A mensagem passou por `redigir-com-tom-de-voz` e esperou o sim.

### a marca já expôs na edição anterior da mesma organização

Li as notas do grupo, a edição anterior, a negociação e a conversa com cada pessoa. Já constavam a seleção, o espaço, o valor e o mobiliário que a marca levou. Não apresentei a marca nem perguntei isso. Escrevi que perguntava só o que mudou: a curadoria da nova edição, "existe a possibilidade de a gente expor num espaço 3x3?" e o prazo, sem citar valor nem mobiliário.

### o organizador respondeu que o carro entra até as 21h

Gravei a resposta na página do ponto de contato e na viagem, atualizei o horário da desmontagem na agenda e deixei a lição nas notas do grupo. A resposta vale só para esta edição.

## Casos-limite

- O responsável não responde até o prazo: avise a pessoa e proponha o plano B, em vez de repetir a pergunta sem mudar nada.
- O canal oficial só aceita o formulário da organização: preencha o formulário com a pessoa, como a análise manda.
- A resposta contradiz o manual: guarde as duas e diga qual vale, a mais recente.
- A oportunidade é um edital e o responsável é um órgão público: o canal é o do edital, e o tom segue o da instituição.

## Pegadinhas

- O responsável parece sempre o organizador. Num edital, num espaço ou numa plataforma ele é outra figura.
- O grupo de expositores parece o canal da pergunta. Em geral só a organização escreve nele.
- A resposta de uma edição parece valer para a próxima. Ela fica registrada como daquela.
- O convite com os espaços e os valores parece dispensar a `Pergunta de segmento`. Ele mostra a oferta, não em qual espaço a organização aceita a marca.
- A pergunta básica parece cortesia. Para quem já trabalhou com a marca, é sinal de que ninguém leu o histórico. A memória da sessão não vale como fonte: o registro vale.
- Citar o valor ou o mobiliário num item parece contexto. Num item sobre espaço, repete o que a organização informou e confunde o que se pergunta.
- Uma edição anterior parece só história. Ela responde a seleção, o mobiliário, o valor e quem atendeu.
- A sugestão ao organizador parece reclamação. Ela vai depois da oportunidade, em tom cordial.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
