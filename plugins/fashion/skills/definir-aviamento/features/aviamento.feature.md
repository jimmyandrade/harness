# Funcionalidade: Aviamento

O aviamento tem um registro canônico no banco `Aviamentos`. A peça se liga a ele pela relação `Usado em`, e a medida, a empresa e as grafias ficam nas propriedades próprias.

## Regra: o banco Aviamentos é a fonte da verdade

### Exemplo: Aviamento que já existe

- Dado que um produto usa o aviamento "zíper invisível"
- E o banco `Aviamentos` já tem esse aviamento
- Quando a habilidade registra o uso no produto
- Então ela relaciona o registro existente por `Usado em`
- Mas não cria outro registro

### Exemplo: Aviamento que não existe e tem o mínimo

- Dado que um produto usa um aviamento que o banco `Aviamentos` não tem
- E há nome, descrição curta, responsável, empresa que desenhou e empresa produtora
- Quando a habilidade registra o uso no produto
- Então ela cria o registro com `Nome do aviamento`, `Descrição curta`, `Usado em`, `Responsável`, `Empresa que desenhou`, `Empresa produtora` e as dimensões conhecidas
- E só depois relaciona o aviamento ao produto

### Exemplo: Informação que falta

- Dado que a empresa produtora do aviamento ainda não está confirmada
- Quando a habilidade cria o registro
- Então ela preenche o que é seguro
- E diz de forma objetiva o que ficou pendente

### Exemplo: Ambiguidade sobre qual aviamento

- Dado que dois registros de `Aviamentos` combinam com "botão de pressão"
- Quando a habilidade precisa relacionar o aviamento
- Então ela pede a confirmação antes de criar ou relacionar

### Exemplo: Texto solto na página da peça

- Dado que a relação estruturada `Usado em` existe
- Quando a habilidade registra o uso do aviamento
- Então ela não grava o aviamento só como texto no corpo da página da peça

## Regra: Usado em é a relação com o que usa o aviamento

### Exemplo: Nome da relação

- Dado que um aviamento é usado em uma ou mais peças
- Quando a habilidade nomeia ou usa a relação
- Então a relação se chama `Usado em`
- E a relação inversa se chama `Aviamentos` ou `Aviamentos utilizados`
- Mas ela não se chama `Peças` nem `Produtos`

## Regra: a descrição curta não tem medida

### Exemplo: Descrição sem medida

- Dado que o aviamento é um mosquetão dourado com mola
- Quando a habilidade escreve a `Descrição curta`
- Então a descrição traz formato, aplicação, acabamento ou recursos
- E não traz largura, altura, profundidade, `cm`, `mm` nem expressões como `3 x 3`

### Exemplo: Medida vinda junto da descrição

- Dado que o texto de origem diz "tag NFC redonda de 25 x 25 mm"
- Quando a habilidade cadastra o aviamento
- Então ela grava 25 em `Largura (mm)` e 25 em `Altura (mm)`
- E a `Descrição curta` fica "tag NFC redonda"

### Exemplo: Descrição que já tem medida

- Dado que a `Descrição curta` de um registro existente tem "2,5x2,5 cm"
- Quando a habilidade atualiza o registro
- Então ela tira a medida da descrição
- E grava 25 em `Largura (mm)` e 25 em `Altura (mm)`

### Exemplo: Descrição que não troca outras propriedades

- Dado que o aviamento tem nome, medida, responsável e empresas conhecidos
- Quando a habilidade escreve a `Descrição curta`
- Então ela não repete o nome, a medida, o responsável nem as empresas

## Regra: as medidas são em milímetros e o resto é fórmula

### Exemplo: Só as dimensões conhecidas

- Dado que só a largura e a altura do aviamento são conhecidas
- Quando a habilidade grava as medidas
- Então `Largura (mm)` e `Altura (mm)` recebem números inteiros
- E `Profundidade (mm)` fica vazia

### Exemplo: Fórmulas não se editam

- Dado que `Largura (cm)`, `Altura (cm)`, `Profundidade (cm)` e `Medidas` são fórmulas
- Quando a habilidade cadastra ou atualiza uma medida
- Então ela não escreve em nenhuma dessas propriedades
- E confere que `Largura (cm)` é `Largura (mm)` dividida por 10

### Exemplo: Medida não vai no corpo

- Dado que o aviamento tem dimensões conhecidas
- Quando a habilidade escreve a página
- Então o corpo da página não repete a medida

## Regra: quem desenhou e quem produz são propriedades separadas

### Exemplo: Empresas diferentes

- Dado que uma empresa desenhou o aviamento e outra o fabrica
- Quando a habilidade preenche as empresas
- Então a que desenhou vai em `Empresa que desenhou`
- E a que fabrica vai em `Empresa produtora`

### Exemplo: Mesma empresa

- Dado que a mesma empresa desenha e produz o aviamento
- Quando a habilidade preenche as empresas
- Então ela preenche as duas propriedades com essa empresa

### Exemplo: Só uma das duas é conhecida

- Dado que só se sabe quem fabrica o aviamento
- Quando a habilidade preenche as empresas
- Então ela preenche `Empresa produtora`
- E não preenche `Empresa que desenhou` por dedução
- E diz que a empresa que desenhou ficou pendente

### Exemplo: A marca desenha ou produz por dentro

- Dado que a marca desenhou o aviamento internamente
- Quando a habilidade preenche as empresas
- Então `Empresa que desenhou` recebe a própria marca

## Regra: as variações de nome seguem o formato da lista

### Exemplo: Grafia incorreta vinda de transcrição

- Dado que a transcrição trouxe "ilhós" como "ilios"
- Quando a habilidade cadastra ou atualiza o aviamento
- Então ela acrescenta "ilios" a `Variações de nome`
- E não muda `Nome do aviamento`

### Exemplo: Formato da lista

- Dado que o aviamento tem os alias "olhal" e "ilhós metálico"
- Quando a habilidade grava `Variações de nome`
- Então a lista é em bullets, com cada termo entre aspas
- E cada item termina em ponto e vírgula, menos o último, que termina em ponto final

### Exemplo: Alias fora do nome e da descrição

- Dado que o aviamento tem um alias
- Quando a habilidade grava o registro
- Então o alias não entra em `Nome do aviamento` nem em `Descrição curta`

## Regra: a compra do aviamento é despesa da empresa

### Exemplo: Consultar a despesa

- Dado que a pessoa pergunta quanto custou um lote de botões
- Quando a habilidade procura a compra
- Então ela consulta a despesa pela habilidade de despesa da empresa
- E não cria a despesa por conta própria

### Exemplo: Propor o cadastro da despesa

- Dado que a compra do aviamento ainda não tem despesa registrada
- Quando a habilidade encontra o comprovante
- Então ela propõe o cadastro da despesa pela habilidade de despesa da empresa
- E espera a confirmação

### Exemplo: Aviamento esgotável

- Dado que o aviamento é um item esgotável com saldo
- Quando a compra entra
- Então a habilidade encaminha o saldo a `gerenciar-estoque`

### Exemplo: Impacto de custo

- Dado que o aviamento pesa no custo do produto
- Quando a habilidade registra o uso
- Então ela garante o registro em `Custos de produtos`
- E mantém a relação canônica em `Aviamentos`

## Regra: a versão sobe com os critérios

### Exemplo: Critério alterado

- Dado que a pessoa pede para mudar um critério da habilidade
- Quando a habilidade é atualizada
- Então `metadata.version` sobe uma vez no mesmo fluxo
- E a atualização não é dada como concluída sem a versão nova
