---
name: cotar-hospedagem
description: Cota e compara hospedagens candidatas de uma viagem antes de decidir a data e de reservar, lendo a política de viagem, o cadastro de quem viaja e as avaliações mais baixas, e guarda cada candidata, inclusive a recusada, com o motivo. Usada quando a pessoa quer achar, comparar ou escolher onde ficar, mesmo sem dizer cotar. Não serve para responder o que a hospedagem pede depois da reserva, ler a reserva nem pagar.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - definir-empresa
    - definir-hospedagem
    - definir-perfil-social
    - definir-pessoa
    - definir-politica
    - definir-viagem
    - evoluir-habilidade
    - lancar-despesa-da-empresa
    - ler-pagamentos-da-plataforma
    - pesquisar-compra
    - realizar-compra
  models:
    - comparativo-de-hospedagens
    - registro-da-hospedagem
---

# Cotar hospedagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Política de viagem` é o link da página da política de viagem do negócio, que guarda os critérios de hospedagem. Vazio, a habilidade a procura no workspace conectado e, sem achá-la, pergunta uma vez onde ela está.
"Política de viagem": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `contacts`, `finance`, `purchases` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|achar, comparar ou escolher onde ficar| E[Esta habilidade]
  Q -->|cotar antes de decidir a data da viagem| E
  Q -->|responder o que a hospedagem pediu depois da reserva| H[definir-hospedagem]
  Q -->|achar nome, endereço ou código da reserva| V[definir-viagem]
  Q -->|comprar o item ou pagar| R[realizar-compra]
```

Esta habilidade cuida da hospedagem até a pessoa decidir reservar: cotar as datas candidatas, achar e comparar as candidatas e guardar cada uma. Depois da reserva, o registro, o pedido de dados e o acompanhamento do anfitrião seguem `definir-hospedagem`. Cotação de produto, insumo ou serviço de fornecedor segue `pesquisar-compra`.

Antes de decidir a data de uma viagem, cote a hospedagem das datas candidatas: cada opção é uma hospedagem em cotação, ligada à viagem, e a data sai da comparação.

### Passo 2

Antes de buscar, leia a política de viagem: os critérios de hospedagem são fatos do negócio e vivem nela e no cadastro de quem viaja, não aqui. Com `Política de viagem` vazio, procure a política no workspace conectado. Sem achá-la, pergunte uma vez onde ela está, em vez de buscar sem critérios.

Exigência nova que a pessoa dita durante a busca vai primeiro para a política, por `definir-politica`, e só então se aplica. Necessidade de quem viaja vai para o cadastro dela, por `definir-pessoa`.

As datas candidatas vêm das preferências de viagem: leia os dias para não viajar e os preferenciais da localidade, e os melhores dias de cada pessoa que viaja, nas propriedades que o mapeamento de dados do projeto indica. Data que cai num dia a evitar não é candidata. Sem essas propriedades no mapeamento, diga a limitação e pergunte os dias. Siga também as regras gerais da política já lida, como a antecedência e o dia da volta.

De carro, leia a placa no cadastro do veículo da viagem e confira, na fonte oficial do destino, se há restrição de circulação por final de placa, como o rodízio: o dia da semana, os horários, a área, se vale para carro de fora e se está suspensa na data. O dia em que a placa não circula no horário previsto de chegada conta como dia a evitar. Quando esse dia sairia mais barato, por ter uma noite a menos, mostre a economia ao lado do risco, com o final da placa e os horários, em vez de citar só a regra da política.

Leia também no cadastro de cada pessoa que viaja as necessidades e as preferências, como cama, climatização e sensibilidades, e pergunte uma vez só o que nem o cadastro nem a política dizem, como o transporte e a cama desta viagem. De carro, a hospedagem precisa de estacionamento e o veículo entra na viagem.

O teto por noite é o da política ou, sem ele, o que a pessoa disser. Sem os dois, não pergunte: use o maior valor por noite das hospedagens anteriores da mesma localidade, lido nas propriedades de preço e de noites que o mapeamento de dados do projeto indica, e diga que o teto veio do histórico. Sem histórico da localidade ou sem essas propriedades no mapeamento, diga a limitação e pergunte o teto.

### Passo 3

Busque pelo endereço exato do compromisso, não pelo bairro, e anote a distância de cada candidata até o local. Filtre a busca pelo que a política, o cadastro e a pessoa pedem. Candidata que quebra uma cláusula da política ou o que o cadastro exige não entra na tabela, e segue o registro da recusa do Passo 4.

Classifique cada candidata lendo primeiro as avaliações mais baixas, não as mais relevantes.

Nenhuma candidata entra na tabela, no texto ou na recomendação antes dessa leitura, nem a hospedagem em que a pessoa já ficou e avaliou como voltaria: o lugar muda, e a leitura cobre o que saiu depois da última estadia. Confira na tela que a ordem mudou para as mais baixas. Leitura que falta se faz antes de responder, não vira ressalva no fim. Se a página não abrir, a candidata fica fora da recomendação, e a resposta diz por quê.

Leia cada avaliação baixa inteira, abrindo o "Mostrar mais", porque a queixa costuma vir no fim, depois dos elogios. Uma de 4★ ou 3★ pode trazer o problema e vale tanto quanto uma de 1★. Nunca declare "sem queixa" por trecho cortado. Leia também a resposta do anfitrião a cada avaliação baixa: culpar o hóspede, ignorar a queixa ou colar texto de IA é risco.

Confira na página de comodidades de cada candidata, uma a uma, se o que a política e o cadastro tratam como necessidade existe e não aparece como indisponível: o filtro da busca não garante, e a candidata que passou no filtro pode listar a comodidade como indisponível. Avaliação que relata um problema que a política ou o cadastro tratam como motivo de recusa reprova a candidata, pela cláusula que ela quebra.

Com poucas avaliações, leia todas, diga que a evidência é pouca e confira o anfitrião novo nos outros anúncios dele. Reprove a que cair numa regra da política ou numa sensibilidade de quem viaja, lida no cadastro de cada pessoa.

Toda vez que citar uma hospedagem, na tabela ou no texto, em toda resposta, o nome dela é o link do anúncio na plataforma, e esse link leva as datas da viagem e o número de hóspedes já preenchidos, como `?check_in=AAAA-MM-DD&check_out=AAAA-MM-DD&adults=N` no Airbnb, para a pessoa abrir o preço e a disponibilidade do período. Sem esse formato, mostre o link simples e avise que as datas não vêm.

O link do registro no data source vem ao lado, com outro rótulo, como "cotação", e nunca no lugar do link do anúncio: o registro não mostra as fotos, o preço nem a disponibilidade. Antes de responder, confira linha por linha se cada hospedagem tem o link do anúncio, também quando uma mensagem anterior já o trouxe.

O preço de uma candidata é o total lido na página do anúncio, não no cartão da busca; com desconto, cite o total e o original.

### Passo 4

Guarde toda candidata lida na sessão, sem esperar pedido, no formato do `registro-da-hospedagem`: a acomodação, com o anúncio e o anfitrião, e a estadia em cotação ligada a ela, como `definir-hospedagem` manda. A que não atende um critério da política é gravada como reprovada, com o motivo na propriedade de motivo, dito pela cláusula da política que ela quebra, ou pela decisão da pessoa, com quem decidiu e quando. Esse registro é o histórico de recusas.

O estado de cada hospedagem segue a máquina de estados de `definir-hospedagem`, que lê o nome de cada opção no mapeamento de dados do projeto; sem o nome, pare e peça. Esta habilidade cria a candidata em cotação e a passa a em análise ao ler as avaliações. A pessoa a aprova, a deixa em espera ou a reprova; a habilidade também a reprova quando ela quebra uma cláusula da política. Só a pessoa decide reservar.

Cadastre o anfitrião de toda candidata lida: o perfil da plataforma, por `definir-perfil-social`, com o ID como chave, ligado à acomodação. A pessoa, por `definir-pessoa`, só entra com nome e sobrenome. Anfitrião empresa liga o perfil à empresa, por `definir-empresa`. Anfitrião conhecido: diga que é o mesmo e o que já se sabe dele.

Antes de apresentar uma candidata, procure nas acomodações já cadastradas o mesmo anúncio, o mesmo anfitrião ou o mesmo estabelecimento, e leia as estadias ligadas a ela. Havendo recusa anterior, mostre o motivo registrado e não a proponha de novo sem a pessoa pedir.

Antes de sugerir onde ficar, leia a avaliação e o motivo de todas as hospedagens anteriores, de qualquer lugar, porque um incidente de uma cidade vale para as outras. A avaliada como evitar não é sugerida, e a avaliada como talvez vem com o motivo.

### Passo 5

Com duas ou mais candidatas vivas, ofereça o `comparativo-de-hospedagens`.

Na falta de candidata boa, ou antes de buscar, procure entre as hospedagens anteriores da localidade a avaliada como voltaria, leia as avaliações dela como o Passo 3 manda e compare, lado a lado, diária, distância em km até o compromisso e avaliação.

Quem volta a uma hospedagem em que já ficou tem o endereço exato registrado na acomodação. Antes de medir a distância por um ponto aproximado, leia o endereço da acomodação, o e-mail ou o evento de agenda do check-in e, se faltar, a página da reserva. Grave o endereço na acomodação e ligue a estadia nova a ela.

O preço de uma hospedagem anterior vem da despesa dela, ligada à viagem: some as despesas de hospedagem da viagem e divida pelas noites. Sem ela, leia valor, noites e taxas com `ler-pagamentos-da-plataforma` e registre-a por `lancar-despesa-da-empresa`, com o recibo.

Antes de reservar de novo no mesmo anúncio ou anfitrião, confira se há avaliação pendente dele, em Viagens e nas Mensagens. Havendo, avalie antes, como `definir-hospedagem` manda.

Antes de reservar, leia a política de cancelamento inteira na página do anúncio, registre-a nas propriedades da política de reembolso, como `definir-hospedagem` manda, e diga-a à pessoa junto do total. Na tela de pagamento, quem paga é a pessoa, como `definir-hospedagem` manda.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Busca sem a política

Se você buscar sem ler a política, a candidata recusada volta.

1. Leia a política antes de buscar e procure o histórico de recusas.
2. Leve a exigência nova à política, por `definir-politica`, antes de aplicá-la.
3. Grave a recusa com o motivo.

### Busca pelo bairro

Se você buscar pelo nome do bairro, a distância de cada candidata até o compromisso fica sem medida.

1. Busque pelo endereço exato do compromisso.
2. Anote a distância de cada candidata.

### Queixa no trecho cortado

Se você ler só o começo da avaliação baixa, a queixa que vem depois dos elogios passa despercebida.

1. Abra o "Mostrar mais" de cada avaliação baixa.
2. Leia também a resposta do anfitrião.

### Avaliação deixada para depois

Se você apresentar a comparação e avisar no fim que não leu as avaliações de uma candidata, a pessoa decide por um preço cuja queixa ninguém viu.

1. Leia as avaliações mais baixas de toda candidata antes de montar a tabela, inclusive a da hospedagem em que a pessoa já ficou.
2. Refaça a comparação quando a leitura mudar a ordem.

### Só o link do registro

Se você ligar o nome da hospedagem só ao registro no data source, a pessoa não abre o anúncio para ver as fotos e o preço e precisa pedir o link.

1. Ligue o nome ao anúncio, com as datas e os hóspedes.
2. Ponha o link do registro ao lado, com outro rótulo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a pessoa dita uma exigência nova no meio da cotação

Levei a exigência à política por `definir-politica`, só então a apliquei e gravei como reprovadas, com o motivo, as candidatas que a quebram. Uma reprovada antes não foi proposta de novo.

### a hospedagem em que já ficamos apareceu de novo na busca

Li as avaliações mais baixas dela antes de compará-la. As que saíram depois da última estadia citavam sujeira e mofo, então ela entrou na tabela com esse risco e deixou de ser a primeira opção.

### dá para ir um dia depois e economizar uma noite?

Li a placa no cadastro do veículo e conferi a restrição do destino: o final dela não circula nesse dia da semana, de manhã cedo e no fim da tarde, e a suspensão de férias já terá acabado. Mostrei quanto a noite a menos economiza, os horários em que o carro não pode entrar e mantive o dia anterior como a data sem esse risco.

## Casos-limite

- Nenhuma política achada: pergunte uma vez onde ela está.
- A pessoa pede uma candidata recusada antes: apresente-a com o motivo e registre a nova decisão, com quem decidiu e quando.
- A reserva saiu: o resto segue `definir-hospedagem`.

## Pegadinhas

- A exigência dita no meio da busca parece valer só para esta conversa. É critério do negócio: vai à política.
- O filtro da plataforma parece garantir a comodidade. A página do anúncio pode listá-la como indisponível.
- O link do anúncio parece dispensável quando a resposta anterior já o trouxe. A pessoa decide pela mensagem que está lendo.
- O dia mais barato parece a melhor data. De carro, a placa pode não circular no destino nesse dia, e a multa entra na conta.
- Ter ficado no lugar e gostado parece dispensar a leitura. A avaliação da pessoa vale para a data em que ela ficou.
- A nota máxima com poucas avaliações parece segurança. É pouca evidência.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
