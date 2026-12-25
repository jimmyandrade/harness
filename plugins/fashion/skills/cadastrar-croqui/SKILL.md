---
name: cadastrar-croqui
description: Registra o croqui no banco, com imagens, dados e vínculos com peça, persona e croqui-base. Usada quando um croqui é finalizado ou ganha nova pose, mesmo sem dizer registro. NÃO serve para desenhar nem cadastrar foto.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - criar-croqui
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Cadastrar croqui

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# Nomes de banco e de propriedade: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
# `Banco de croquis` guarda um registro por croqui.
"Banco de croquis": ""
# `Propriedade das imagens enviadas` recebe o que a pessoa mandou. `Propriedade das imagens da IA` recebe o que a IA gerou ou atualizou.
"Propriedade das imagens enviadas": ""
"Propriedade das imagens da IA": ""
# `Propriedade da imagem final` guarda a imagem canônica, um arquivo. Vazio ou ausente no banco, não se preenche.
"Propriedade da imagem final": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Depois de criar ou refinar um croqui, registre a versão finalizada no `Banco de croquis`. Antes, procure o registro do mesmo croqui: nova pose entra na mesma página, sem abrir outra.

### Passo 2

Imagens ficam nas propriedades, não só no corpo da página: as da pessoa na `Propriedade das imagens enviadas`, as da IA na `Propriedade das imagens da IA`, e a canônica na `Propriedade da imagem final`. Acrescente ao que já existe e nunca sobrescreva um anexo.

### Passo 3

Os dados vão nas propriedades do banco, não no corpo. Preencha as que se aplicam e que o banco tem:

- [ ] Poses, uma ou mais.
- [ ] Marca de roupa de banho.
- [ ] Peça, persona (uma ou mais) e croqui-base de origem.
- [ ] Com imagem gerada ou atualizada por IA: versão da geração, que só aumenta, data da última atualização e o pedido usado.

A coleção vem da peça, por propriedade calculada, nunca de um vínculo direto. Peça sem coleção é aceita. O croqui derivado aponta o croqui-base, e o croqui-base lista todos os derivados.

Propriedade ou opção que o banco não tem: diga qual falta e não a crie sem o sim da pessoa.

### Passo 4

Entregue o link do registro e o que ficou sem preencher.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Página nova para cada pose

Se você criar um registro por pose, o croqui fica espalhado e o histórico se perde.

1. Ache o registro do croqui.
2. Acrescente a imagem nele.

### Anexo trocado

Se você gravar só o arquivo novo na propriedade, os anteriores somem.

1. Leia os anexos atuais.
2. Grave os atuais junto do novo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### registra essa pose de costas no croqui da jaqueta

Achei o registro do croqui, acrescentei a imagem às da IA, marquei a pose e aumentei a versão da geração.

## Casos-limite

- A peça ainda não existe no banco: registre o croqui sem ela e diga que o vínculo falta.
- A imagem é foto realista de persona: registre no croqui de origem, nunca na lista de fotos do produto.

## Pegadinhas

- A imagem no corpo da página parece anexada. Sem a propriedade, ela não aparece nas visualizações nem se filtra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
