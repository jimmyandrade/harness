---
name: procurar-antes-de-perguntar
description: Use essa habilidade sempre que for perguntar à pessoa um fato, uma confirmação ou onde está algo, ou fazer à mão uma tarefa, para procurar antes nas fontes, na lixeira e no catálogo de habilidades, mesmo sem dizer procurar. NÃO use para achar um banco do projeto, uma tarefa ou um registro de um tipo que tem habilidade própria.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - evoluir-habilidade
    - procurar-banco-de-dados
    - procurar-tarefa
---

# Procurar antes de perguntar

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Execute as consultas e verificações permitidas que o pedido exige, sem pedir uma confirmação que a pessoa já deu.

Antes de perguntar à pessoa um fato do negócio, como um dado de cadastro, procure nas fontes conectadas, como o registro da empresa ou da pessoa. Com conhecimento, e-mail ou navegador conectado, busque neles: a tarefa e a página do assunto, a mensagem, a conta aberta da pessoa. O fato do negócio vai para o sistema de conhecimento, nunca para a memória do projeto.

Pergunte só quando o dado faltar nessas fontes ou quando faltar uma decisão humana que mude a ação. Uma pergunta pede análise, não execução: em "vale avisar?", entregue o texto, sem enviar.

### Passo 2

A primeira busca de um objeto, como um banco, uma página ou um registro, deixa de fora a lixeira e os itens arquivados. Sem resultado, proponha à pessoa uma segunda busca na lixeira e nos arquivados antes de dizer que o objeto não existe: alguém pode ter apagado ou arquivado o objeto sem avisar. O objeto achado ali não volta sem o pedido da pessoa.

### Passo 3

Uma tarefa que uma habilidade cobre, como cadastrar uma pessoa, passa por ela antes de gravar um arquivo: à mão, ela pula as fontes e os campos que a habilidade exige.

Resolva a referência da habilidade seguinte no catálogo conectado, quando as regras do ambiente permitirem. A ausência na lista inicial da sessão não prova que ela não existe. Não peça à pessoa uma referência que já está na conversa.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pergunta que a fonte responde

Se você perguntar à pessoa um dado que está no cadastro, ela procura por você e perde a confiança no resto.

1. Procure nas fontes conectadas.
2. Pergunte só o que faltar ali.

### Objeto dado como inexistente

Se você disser que o objeto não existe depois da primeira busca, um item apagado ou arquivado por engano fica perdido, e alguém cria um repetido.

1. Proponha a segunda busca na lixeira e nos arquivados.
2. Não restaure sem o pedido da pessoa.

### Tarefa feita à mão

Se você gravar à mão o que uma habilidade faz, o registro sai sem os campos e as fontes que ela exige.

1. Procure a habilidade no catálogo.
2. Siga-a antes de gravar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### qual é o CNPJ da loja?

Li o registro da empresa no sistema de conhecimento e respondi com o número e o link do registro, sem perguntar.

### vale avisar o fornecedor do atraso?

Disse que sim e por quê, e entreguei o texto pronto, com o destino. Não enviei, porque a pergunta pedia análise.

## Casos-limite

- A fonte conectada não tem o dado: pergunte, dizendo onde procurou.
- A decisão é da pessoa, como escolher entre duas opções: pergunte, mesmo com as fontes completas.
- O objeto está na lixeira: mostre onde está e pergunte se restaura.
- A habilidade não está na lista da sessão: procure no catálogo antes de dizer que não existe.

## Pegadinhas

- Perguntar parece mais rápido que procurar. A pessoa responde o que a fonte já dizia, e a próxima pergunta repete o custo.
- A lista inicial de habilidades parece completa. Ela pode não trazer uma habilidade que o catálogo tem.
- Uma pergunta como "vale avisar?" parece pedir o envio. Ela pede a análise e o texto.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
