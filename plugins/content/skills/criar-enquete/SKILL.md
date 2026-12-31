---
name: criar-enquete
description: Use essa habilidade sempre que for criar ou sugerir uma enquete ou pergunta para conhecer o público de um negócio, ou disser o que as respostas ensinaram, como validar uma hipótese ou descrever quem respondeu, mesmo sem dizer enquete. NÃO use para escrever a copy final, publicar, cadastrar a ideia, coletar os votos, definir a campanha nem montar um formulário.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  aliases:
    - sugerir-enquete-de-publico
  related:
    - capturar-perfil-social
    - coletar-interacoes-do-instagram
    - enviar-mensagem-no-whatsapp
    - criar-formulario-de-pesquisa
    - criar-ideia-de-conteudo
    - definir-campanha-de-conteudo
    - definir-grafia
    - definir-localidade-geografica
    - redigir-com-tom-de-voz
    - registrar-enquete
    - usar-whatsapp-web
---

# Criar enquete

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de modelos de conteúdo` é opcional: guarda modelos que o projeto reaproveita, como a mesma peça para praças ou franquias diferentes. Vazio: não pergunte nem procure, e siga sem ele.
"Banco de modelos de conteúdo": ""
# `Banco de copy` é a fonte de textos aprovados que `redigir-com-tom-de-voz` consulta. Vazio: só o tom de voz.
"Banco de copy": ""
# `Banco de posts` e `Banco de opções de enquete` recebem o registro, só a pedido da pessoa. Vazio: pergunte uma vez antes de registrar.
"Banco de posts": ""
"Banco de opções de enquete": ""
# `Canal padrão` é o canal da enquete quando o pedido não diz. Vazio: pergunte uma vez e, sem resposta, entregue sem canal e diga isso.
"Canal padrão": ""
# `Localidade-alvo` é a praça da enquete quando o pedido não diz. `todas` usa toda a lista de localidades.
"Localidade-alvo": "todas"
# `Intervalo para repetir pergunta` é o tempo mínimo, em dias, antes de repetir uma pergunta já feita.
"Intervalo para repetir pergunta": 30
```

## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Entenda o que a pessoa quer descobrir sobre o público e a decisão que a enquete apoia: conteúdo, comunidade, demanda ou programação. O aprendizado pode ser o menor público viável, o perfil de cliente ideal, comportamento, desejo, preferência, repertório, relação com a cena ou intenção de participar. Aplique `Canal padrão` e `Localidade-alvo` quando o pedido não os traz, e diga na resposta os valores que assumiu. Canal ou praça ausente não bloqueia.

Um questionário com várias perguntas num formulário segue `criar-formulario-de-pesquisa`, do plugin `relationship`. Sem ele, diga que falta.

Antes da pergunta, separe o que o negócio já pensa sobre o assunto, com a fonte de cada item:

- **Certeza**: o que ele trata como fato e já usa para decidir.
- **Hipótese**: o que ele acha provável e ainda não conferiu.
- **Dúvida**: o que ele não sabe.

Ligue cada pergunta a um item e escreva, antes de publicar, qual resultado o apoia, qual o contradiz e o que muda na decisão em cada caso. Uma certeza sem dado que a sustente entra como hipótese.

### Passo 2

Sem objetivo informado, não pare. Com `Banco de modelos de conteúdo`, sorteie nele uma ideia aderente a conhecer o público, diga que é uma sugestão exploratória e o aprendizado provável. Sem o banco, ou sem ideia aderente, pare e peça só o dado que falta, em uma frase, como "Quero descobrir se esse público…", "A decisão que a enquete apoia é…" ou "Se quiser fugir do padrão: o canal ou a praça é…".

### Passo 3

Com `Banco de modelos de conteúdo`, consulte-o antes de propor. A ideia cadastrada e aderente vem antes de qualquer ideia nova, e a resposta diz qual usou. Sem o banco, ou sem ideia aderente, crie a ideia do zero e marque-a como ainda não consolidada. Se ela puder ser reutilizada e a pessoa a aprovar, recomende cadastrá-la com `criar-ideia-de-conteudo`. Ideia pontual ou experimental não vira padrão.

### Passo 4

Cheque se a enquete gera aprendizado acionável. Uma pergunta divertida que só move a comunidade é ajustada ou trocada, e a resposta distingue movimento de comunidade de aprendizado real. Confira o histórico de posts: não repita uma pergunta feita há menos que `Intervalo para repetir pergunta` sem variação. Se a repetição serve para comparar ao longo do tempo, diga que é escolha de medição.

### Passo 5

Monte as opções. Quando a pergunta é de cidade ou de praça, as opções saem da lista de localidades, com `definir-localidade-geografica`, do plugin `places`, ou direto dela sem o plugin, dentro de `Localidade-alvo`, e "outra cidade" é uma opção válida quando o objetivo é só conhecer o público, com a resposta aberta. Quando a enquete decide uma ação que o negócio só cumpre em certas praças, como uma entrega, entram só as praças atendidas. Remova ou troque a opção sem aderência ao repertório, à cena, ao público viável ou ao posicionamento do negócio. Não encha a lista com opção fraca.

Nenhuma opção puxa a resposta. Todas têm o mesmo tom: se só uma tem emoji, elogio ou graça, nivele. Uma opção que junta duas respostas, como "a cor ou a estampa", não deixa saber qual das duas pesou: separe-as, ou diga na entrega que o resultado não vai distingui-las. A legenda, a foto e a resposta de exemplo também não sugerem uma opção.

### Passo 6

Peça a pergunta final e as variações a `redigir-com-tom-de-voz`, com o `Banco de copy` quando houver. Esta habilidade só decide quando chamá-la: depois da ideia, do objetivo e das opções fechados. Ela não escreve a copy final. Um texto cadastrado que contradiz o que o negócio já aprendeu com o público não entra como está: peça o ajuste e diga qual aprendizado o motivou. Para apoiar a decisão com a comunidade, cabe o subagente `relationship:gestao-de-comunidade`, do plugin `relationship`. Sem o plugin, siga sem ele e diga qual falta.

### Passo 7

Entregue, nesta ordem, o objetivo de aprendizado, a certeza, a hipótese ou a dúvida que cada pergunta testa e o resultado que a apoia ou a contradiz, a ideia usada, o canal e o formato recomendados, a pergunta final, as opções, uma justificativa curta do que a enquete descobre e da decisão futura que apoia, e variações controladas quando fizerem sentido. A skill só entrega a enquete pronta, com a pergunta e as opções. O envio no WhatsApp segue `enviar-mensagem-no-whatsapp` e `usar-whatsapp-web`, e só com o sim da pessoa.

Quando a enquete serve a uma ação, como entregar algo, convidar ou organizar um encontro, a pergunta sozinha não basta. Entregue também uma mensagem de contexto, antes da enquete, com o que é oferecido, quem o fez e qual é o papel do negócio nisso, o limite (como poucas unidades), como a pessoa recebe ou participa e quando e onde. Esses fatos vêm da pessoa ou da fonte do projeto: pergunte o que faltar e não invente autoria, data, local nem quantidade. As opções podem juntar interesse e praça atendida.

Se a mensagem de contexto passar do limite de caracteres por mensagem de `enviar-mensagem-no-whatsapp`, entregue-a já dividida em mensagens, cortadas entre parágrafos e sem mudar palavra.

Nome de pessoa ou de organização na mensagem sai na grafia canônica do cadastro, conferida com `definir-grafia`. Nome que não está no cadastro: avise e não escolha a grafia pelo que a conversa escreveu.

A mensagem de contexto abre com uma saudação, mesmo quando a pessoa passa um texto próprio: o texto dela entra no corpo, e a saudação continua. A pergunta da enquete se entende sozinha, porque quem a vê sem ler a mensagem de cima não sabe do que se trata. Ela repete o objeto, como "Você quer pegar um exemplar da fanzine com a gente?", e não só o nome dele.

### Passo 8

Sem pedido de registro, só sugira e não crie página. Com o pedido, siga `registrar-enquete`, que grava o post no `Banco de posts` e cada opção no `Banco de opções de enquete`. Enquete já publicada é registrada com o texto publicado, sem reescrever nem melhorar: a melhoria vira aprendizado para a próxima. Enquete aprovada com potencial de reuso: recomende o cadastro como modelo, com título, objetivo, formato, modelo de copy e referência.

```mermaid
flowchart LR
  A{O que a pessoa pediu?} -->|sugerir| B[Entregue a enquete e pare]
  A -->|registrar| C{Já foi publicada?}
  C -->|sim| D[Grave o texto publicado como saiu]
  C -->|não| E[Grave a versão aprovada]
```

### Passo 9

A enquete termina no parecer, não na publicação nem na coleta. Quando os votos e as respostas chegam, por `coletar-interacoes-do-instagram` ou pela pessoa, entregue-o na mesma resposta, sem esperar o pedido, e antes de sugerir a próxima pergunta.

1. Retome o que se queria saber, pelo Passo 1. Se nada foi escrito antes, reconstrua a partir da campanha e das fontes do projeto e marque como reconstruído: hipótese escrita depois do resultado não conta como prevista.
2. Tire da conta os votos da equipe e diga quantos saíram. Mostre o resultado em números absolutos, como "4 de 5", nunca só em porcentagem, e quantas pessoas viram e não responderam.
3. Diga quem respondeu, um por um, pela lista abaixo.
4. Compare quem respondeu com o menor público viável e com o perfil de cliente ideal das fontes do projeto. Esse perfil, como o do canvas do negócio, é hipótese inicial, não régua: diga o que as respostas confirmam, o que contradizem e o que ele não previa.
5. Cruze as respostas da mesma pessoa em perguntas diferentes, como quem repete a roupa e quem deixa para a última hora.
6. Dê a cada certeza, hipótese e dúvida um veredito: `sinal a favor`, `sinal contra`, `sem resposta` ou `rebaixada a hipótese`, quando a certeza perdeu sustentação. Só diga que validou quando o público que respondeu é o que se queria conhecer e o resultado se repetiu.
7. Avalie o formato: a participação de cada enquete e de cada caixinha, em pessoas, e o que mais mudou entre elas, como o horário e a ordem. Recomende repetir, trocar ou parar, com o número que encerra o teste. Poucas respostas pedem conversa direta com quem respondeu, não só outra enquete.
8. Diga o que a própria pergunta atrapalhou, como opção que puxava a resposta, e o que muda agora: uma decisão e a próxima pergunta, que testa o ponto mais fraco.

Para dizer quem respondeu:

- **Relação com o negócio**: se já comprou, se é parceria ou negociação, colega de formação ou de feira, se é do mesmo setor e da praça. "Fora da equipe" também se confere.
- **Perfil sem ligação não é pessoa desconhecida**: procure o endereço do perfil e o nome nas observações, nas variações de nome e no nome salvo na agenda dos cadastros, e nas vendas, negociações, reuniões, cursos e eventos. O endereço do perfil muda. Só o nome igual não basta para dizer que é a mesma pessoa.
- **Relação entre elas**: perfis de um casal ou do mesmo negócio não são opiniões independentes.
- **Bio**: leia por `capturar-perfil-social`, que confere a conta antes, sem abrir destaque nem seguir ninguém.
- **O que não se deduz**: orientação sexual, gênero, raça, renda e idade, pelo nome, pela foto ou pelo perfil.

Proponha registrar no cadastro a relação que faltar, antes de fechar o parecer.

Pessoa só entra pelo nome na conversa com o negócio. Num texto público, use o total.

## Problemas comuns

### Pergunta que só movimenta

Se você entregar uma pergunta divertida sem objetivo de aprendizado, a resposta rende curtida e nenhuma decisão.

1. Diga o que a resposta ensina e a decisão que apoia.
2. Sem decisão, ajuste a pergunta ou troque-a.
3. Se o objetivo é só mover a comunidade, diga isso.

### Três camadas misturadas

Se você escrever a copy final ou criar página no mesmo passo em que sugere a ideia, a mecânica, o texto e o registro se confundem.

1. Sugira a ideia e a mecânica nesta habilidade.
2. Peça a escrita a `redigir-com-tom-de-voz`.
3. Registre só quando a pessoa pedir.

### Registro que melhora o publicado

Se você reescrever a enquete já publicada ao registrá-la, o banco deixa de refletir o que o público respondeu.

1. Grave o texto publicado como saiu.
2. Guarde a melhoria como aprendizado da próxima enquete.

### Resultado sem parecer

Se você registrar os votos e seguir para o próximo post, o negócio tem uma tabela e não sabe o que mudou.

1. Entregue o parecer do Passo 9 na mesma resposta da coleta.
2. Dê um veredito a cada certeza, hipótese e dúvida.
3. Feche com a decisão e a próxima pergunta.

### Voto de colega lido como voto de cliente

Se você somar quem é da equipe ou do mesmo setor e concluir sobre quem compra, a decisão segue a opinião de quem não compra.

1. Tire a equipe da conta.
2. Diga quantos dos que responderam já compraram, depois de procurar cada pessoa pelo nome e pelo contato, e não só pela ligação do perfil.
3. Sem cliente entre eles, limite a conclusão a quem respondeu.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Sugira uma enquete para saber de qual cidade a minha comunidade é

Assumi o canal padrão do projeto e todas as praças. O objetivo é saber onde está o público, para decidir onde programar a próxima ação. Não havia ideia cadastrada aderente, então criei uma ideia nova, ainda não consolidada. A pergunta é "De qual cidade você é?", com as opções Belo Horizonte, São Paulo e "outra cidade" (a pessoa diz qual). Peça o texto final a `redigir-com-tom-de-voz`. Não registrei nada nem enviei.

### O que a gente aprendeu com a enquete da feira?

Tirei 1 voto da equipe. Dos 5 que sobraram, 4 preferem ir de manhã, e 60 pessoas viram sem responder. A hipótese de que o público chega à noite tem um sinal contra, mas nenhuma das 5 tem compra registrada, então isso descreve quem respondeu, não quem compra. A opção da manhã era a única com emoji, o que pode ter puxado o voto. Eu manteria o horário e repetiria a pergunta, com opções no mesmo tom, para quem já comprou.

## Casos-limite

- Ninguém respondeu: isso não contradiz a hipótese. Diga `sem resposta` e reveja o formato, o horário e a pergunta.

- Sem `Banco de modelos de conteúdo`: ele é opcional. Não pergunte o nome nem procure, crie a ideia do zero e diga isso.
- Pedido de escrever, publicar ou cadastrar a ideia: devolva ao `redigir-com-tom-de-voz`, a `enviar-mensagem-no-whatsapp` ou a `criar-ideia-de-conteudo`.
- A pessoa quer a mesma pergunta de novo: entregue e diga se é medição ou repetição.
- Praça fora da lista de localidades: use "outra cidade" e sugira cadastrar a localidade.

## Pegadinhas

- Uma enquete divertida parece sempre boa para a comunidade. Sem decisão que ela apoie, o aprendizado é nulo.
- "Outra cidade" parece opção fraca. Para conhecer o público ela mantém a lista honesta e vira resposta aberta. Para uma entrega que só existe em certas praças, ela promete o que o negócio não cumpre.
- Uma pergunta curta parece boa para uma enquete. Quando a resposta decide uma ação, sem contexto a pessoa não sabe por que responde, nem se haverá o que receber.
- O negócio parece o autor do que distribui. Ele pode só apoiar a distribuição de um trabalho de outra pessoa ou grupo, sem fim comercial: a fonte diz quem fez e a mensagem não toma a autoria.
- A pergunta de uma enquete parece poder apoiar-se na mensagem de cima. A enquete aparece sozinha na lista de conversas e na prévia, e a mensagem pode estar fora da tela.
- O banco de copy parece o lugar da pergunta final. A escrita passa por `redigir-com-tom-de-voz`.
- O WhatsApp Web cria a enquete no menu de anexar. Esta habilidade não descreve o clique: ele fica nas habilidades do WhatsApp.

- Quem responde não é uma amostra do público: é quem quis participar. Quem já resolveu o assunto, ou não se viu nas opções, passa direto e não aparece no resultado.
- Zero votos numa opção parece dizer que ela não importa. Às vezes, a pessoa só não quis admitir, como no preço.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
