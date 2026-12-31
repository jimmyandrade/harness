---
name: criar-formulario-de-pesquisa
description: Monta um questionário em formulário para conhecer clientes ou público, como pesquisa de persona ou satisfação, com cada pergunta ligada a uma decisão, e lê as respostas. Usada quando a pessoa quer ouvir o público com várias perguntas. NÃO serve para enquete de rede social, inscrição nem responder pesquisa de outra organização.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  models:
    - perfil-de-pessoa
    - questionario-de-persona
  related:
    - consultar-vocabulario
    - criar-enquete
    - definir-feedback-de-cliente
    - procurar-fonte-de-dados
    - redigir-com-tom-de-voz
    - registrar-pesquisa
    - responder-pesquisa-de-feedback
---

# Criar formulário de pesquisa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Banco de pesquisas` guarda as pesquisas que a empresa respondeu e as que ela criou. Vazio: ache-o com `procurar-fonte-de-dados`.
"Banco de pesquisas": ""
# `Ferramenta de formulário` é onde o questionário é publicado. Vazio: pergunte uma vez e, sem resposta, entregue o texto pronto para copiar.
"Ferramenta de formulário": ""
# `Origem das opções do negócio` diz de onde vêm as opções que são do negócio, como a cidade, as regiões e as faixas de valor: `sempre perguntar` ou `sempre puxar da pesquisa mais recente`.
"Origem das opções do negócio": "sempre perguntar"
```

## Instruções

`criar-enquete` só existe com o plugin `content` instalado. Sem ele, diga que o plugin falta e não invente a regra dela.

### Passo 1

```mermaid
flowchart LR
  A{O que a pessoa quer?} -->|várias perguntas num formulário| B[Siga aqui]
  A -->|uma pergunta em story, post ou grupo| C[criar-enquete]
  A -->|responder a pesquisa de outra organização| D[responder-pesquisa-de-feedback]
  A -->|guardar uma pesquisa pronta| E[registrar-pesquisa]
```

Pergunte qual decisão a pesquisa apoia e quem precisa responder. Separe a certeza, a hipótese e a dúvida do negócio como o Passo 1 de `criar-enquete` manda.

### Passo 2

Leia no `Banco de pesquisas` as pesquisas já feitas e, no cadastro de personas ou de perfis de cliente, o que já se sabe. O que já tem resposta não volta como pergunta.

Para comparar com uma pesquisa anterior, repita a pergunta com o mesmo texto, as mesmas opções e a mesma escala. Qualquer mudança acaba com a comparação.

### Passo 3

Numa pesquisa de persona, o questionário parte de um modelo, e não do zero. Leia o modelo de saída `questionario-de-persona` quando for gerar a saída. Cada pergunta dele ainda passa pelas regras deste passo.

As opções que são do negócio, como a cidade, as regiões e as faixas de valor, seguem `Origem das opções do negócio`:

- `sempre perguntar`: pergunte à pessoa quais usar. Com uma pesquisa de persona no `Banco de pesquisas`, mostre as opções da mais recente junto da pergunta.
- `sempre puxar da pesquisa mais recente`: use as opções dela sem perguntar e diga de qual pesquisa vieram. Sem pesquisa de persona no banco, pergunte.

Grave as opções usadas na página da pesquisa, com `registrar-pesquisa`, e nunca num parâmetro.

Escreva cada pergunta com o tipo, as opções, o limite, se é obrigatória e o que ela alimenta: um campo da persona ou uma decisão. A pergunta que não alimenta nada sai.

- As opções não se repetem nem se sobrepõem, e a lista tem "Outro" quando pode faltar alguma.
- A instrução, como "marque até três", fica no enunciado e nunca vira opção.
- O limite do enunciado também entra na validação do formulário, que sozinho aceita mais.
- A escala diz o que significa cada ponta.
- A pergunta que só vale para alguns fica numa seção que só eles veem. Se ela for obrigatória para todos, quem não se encaixa trava ou inventa.
- Nenhuma opção puxa a resposta, como o Passo 5 de `criar-enquete` manda.

O texto segue `redigir-com-tom-de-voz` e `consultar-vocabulario`.

### Passo 4

Peça dado pessoal só quando a decisão depende dele. Idade, gênero, orientação sexual e renda têm "prefiro não responder", e a pessoa se declara: não peça que ela confirme uma suposição.

Só prometa anonimato se o formulário não coleta e-mail nem exige login e se nenhuma combinação de respostas aponta para alguém. Para entrar em contato depois, use uma pergunta opcional no fim, que diga para que serve o contato. Com ela, a pesquisa não é anônima para quem o deixou.

### Passo 5

Mostre à pessoa a abertura, com quem pergunta e para quê, todas as perguntas numeradas e o que cada uma alimenta. Ligue a pergunta ao campo pelo texto, porque o número muda quando uma pergunta entra ou sai.

Com a aprovação, monte o formulário na `Ferramenta de formulário` ou entregue o texto pronto para copiar. Publicar e mandar o link pedem um sim próprio.

### Passo 6

Antes de divulgar, abra o link de resposta numa janela sem login e percorra todas as páginas, sem enviar.

- [ ] Cada pergunta, opção e escala está como foi aprovada.
- [ ] O limite de opções trava.
- [ ] Quem não se encaixa numa pergunta consegue avançar.
- [ ] O formulário não pede login nem e-mail que a abertura não avisou.

Registre a pesquisa com `registrar-pesquisa`, copiando o que foi publicado.

### Passo 7

Quando as respostas chegarem, leia-as e entregue o parecer como o Passo 9 de `criar-enquete` manda: em números absolutos, sem as respostas da equipe e com um veredito para cada certeza, hipótese e dúvida.

O que se aprendeu sobre a persona ou sobre uma pessoa sai num resumo de formato fixo. Leia o modelo de saída `perfil-de-pessoa` quando for gerar a saída.

A persona que nasce de poucas respostas é hipótese: diga de quantas ela veio. A resposta que é uma crítica ou um elogio à marca vai também para `definir-feedback-de-cliente`.

Ponha o resultado na página da pesquisa, com `registrar-pesquisa`, e feche com a decisão que ele muda.

## Problemas comuns

### Formulário diferente do aprovado

Se você registrar o texto planejado sem abrir o formulário, a página diz escala de 1 a 5, as respostas chegam de 1 a 10 e ninguém sabe ler a nota.

1. Percorra o formulário publicado.
2. Registre o que está no ar e corrija a página.

### Pergunta sem uso

Se você juntar toda pergunta interessante, o questionário cresce e as perguntas abertas voltam vazias.

1. Tire a pergunta que não alimenta um campo nem uma decisão.
2. Deixe opcional a que pede texto.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quero uma pesquisa pra entender quem compra da gente

A decisão era qual persona a próxima coleção atende. O banco já tinha um questionário de persona, então reaproveitei as perguntas e tirei as que o cadastro respondia. Duas opções estavam repetidas, e a pergunta do bairro era obrigatória até para quem mora em outra cidade: juntei as opções e levei a pergunta para uma seção própria. Mostrei tudo com o campo que cada pergunta alimenta e parei antes de publicar.

## Casos-limite

- A pessoa só tem uma pergunta: siga `criar-enquete`.
- A pesquisa promete brinde ou sorteio: confirme a regra e o prazo com a pessoa antes de escrever a promessa.
- O público inclui menores de idade: não peça dado pessoal e avise a pessoa.
- A pessoa quer mudar uma pergunta com o formulário já no ar: as respostas anteriores são da versão antiga. Diga isso e registre a data da mudança.
- Ninguém respondeu: isso não contradiz a hipótese. Reveja o tamanho, a abertura e por onde o link chega.

## Pegadinhas

- O "até dois" no enunciado parece limitar a resposta. No Google Formulários e no Microsoft Forms, caixas de seleção aceitam quantas a pessoa marcar, até alguém configurar o limite.
- Uma pesquisa sem campo de nome parece anônima. A coleta de e-mail pode estar ligada na configuração da ferramenta, e um grupo pequeno se reconhece pelas respostas.
- Quem monta o formulário parece vê-lo como o público. Ele está com login: só a janela sem login mostra o que o público encontra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
