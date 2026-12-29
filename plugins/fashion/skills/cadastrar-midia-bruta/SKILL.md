---
name: cadastrar-midia-bruta
description: Cadastra cada foto como foi captada, a mídia bruta, com o arquivo original, o nome original, a origem, o tipo, o ângulo e o texto alternativo. Usada quando fotos de um álbum, da câmera ou da conversa entram no cadastro de um produto. NÃO serve para conferir o álbum, registrar a foto de moda, tratar nem publicar a imagem.
compatibility: A leitura local da foto precisa de Python e de um macOS com swiftc. O envio ao Notion precisa da linha de comando `ntn`.
metadata:
  author: jimmyandrade
  version: "0.2.1"
  related:
    - procurar-fotos-do-produto
    - cadastrar-foto-de-moda
    - definir-pessoa
    - escrever-link
    - evoluir-habilidade
---

# Cadastrar mídia bruta

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela. Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

A lista de mídias brutas do mapeamento de dados guarda cada foto como foi captada. Sem ela, pergunte e pare. Não use a lista de outro workspace.

O arquivo da mídia bruta é o original, na resolução em que foi captado. A imagem que chega pela conversa é cópia reduzida, sem o nome nem os dados da câmera: peça o álbum ou o arquivo original e cadastre esse.

Sem o original ao alcance, cadastre a cópia e diga nas observações que ela é reduzida e que falta o original.

A conferência do álbum e o sim para baixar seguem `procurar-fotos-do-produto`. Esse sim autoriza o lote inteiro do cadastro.

### Passo 2

Antes de criar um registro, leia as mídias brutas ligadas ao produto.

A mídia que guarda a mesma imagem em tamanho menor é cópia reduzida: troque o arquivo e o título no mesmo registro, atualize o tamanho, mantenha o tipo, o ângulo e o texto alternativo, e diga nas observações o nome que o registro tinha. Não crie um segundo registro da mesma imagem.

### Passo 3

O título do registro e o arquivo enviado levam o nome original, como veio da câmera ou do álbum. O nome amigável é do registro da foto de moda. Arquivo que chegou sem o nome original: leia-o na origem, como o álbum, antes de gravar.

Grave a origem de cada arquivo, como o link da foto no álbum, quando a lista tem esse campo.

### Passo 4

Leia cada arquivo com a leitura por script, que devolve a orientação, a data, o tamanho como a pessoa vê e a leitura do Vision, e gera uma miniatura já na orientação certa. Num lote, abra as miniaturas numeradas em vez dos originais.

Grave a data da captura, o tamanho e o aparelho que os dados do arquivo trazem, nos campos que a lista tem.

A autoria vem da pessoa, e o registro dela, da lista de pessoas, por `definir-pessoa`. O dono do aparelho não é quem fotografou: sem a pessoa dizer, grave o aparelho e pergunte quem fez as fotos.

### Passo 5

Na mesma execução do cadastro, preencha o tipo e o ângulo de cada mídia, pela leitura visual do arquivo, e escreva o texto alternativo. A classificação e o texto alternativo seguem `cadastrar-foto-de-moda`, com o material e a pessoa lidos no registro.

Grave o tipo e o ângulo com o cadastro. Mostre os textos alternativos inteiros, com o link de cada registro, e grave-os depois de um sim só. Só o que não tem fonte, como uma peça sem registro, volta como pergunta, com a foto anexada.

### Passo 6

Ligue cada mídia ao produto e confira a relação dos dois lados. Foto bruta nunca vai para o campo da foto tratada.

Quando a fonte de dados é o Notion, envie o arquivo e crie a página pelo envio por script, com o corpo montado com os nomes do mapeamento de dados do projeto.

### Passo 7

Valide antes de responder. Corrija e repita até passar.

- [ ] Cada registro guarda o arquivo original, ou as observações dizem que é cópia reduzida.
- [ ] O título e o arquivo levam o nome original.
- [ ] Nenhuma imagem ficou em dois registros.
- [ ] Tipo, ângulo e texto alternativo estão preenchidos, e o texto só foi gravado depois do sim.
- [ ] A autoria veio da pessoa, e não do aparelho.
- [ ] Cada mídia está ligada ao produto dos dois lados, e nenhuma está no campo da tratada.
- [ ] Cada registro citado leva o link da página, como `escrever-link` manda.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Cópia reduzida cadastrada como original

Se você cadastrar a imagem que chegou pela conversa, o registro guarda uma cópia pequena, sem o nome nem os dados da câmera, e o tratamento da foto fica sem resolução.

1. Peça o álbum ou o arquivo original.
2. Cadastre o original, com o nome original.
3. Sem ele, diga nas observações que o arquivo é cópia reduzida.

### Mídia bruta com nome amigável

Se você trocar o nome da câmera por um nome amigável, a conferência do álbum deixa de achar a foto pelo nome.

1. Mantenha o nome original no título e no arquivo.
2. Deixe o nome amigável para o registro da foto de moda.

### Mídia bruta cadastrada em branco

Se você cadastrar as mídias de um álbum sem tipo, ângulo e texto alternativo, a pessoa recebe um lote para preencher à mão.

1. Leia cada arquivo pela miniatura na orientação certa.
2. Grave o tipo e o ângulo com o cadastro e mostre os textos alternativos inteiros, para um sim só.
3. Peça só o que a imagem e o registro não dão, e mande a foto com a pergunta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastre como mídia bruta estas duas fotos da jaqueta

As duas imagens chegaram pela conversa, com 1500 × 2000 px e sem o nome da câmera. Pedi o álbum, li nele os nomes `20260102_101500.jpg` e `20260102_101512.jpg`, pedi o sim para baixar os originais e cadastrei esses, com tipo e ângulo. Mostrei os dois textos alternativos inteiros e gravei depois do sim.

## Casos-limite

- A pessoa não tem o original: cadastre a cópia e diga nas observações que é reduzida.
- O registro já existe com a cópia reduzida: troque o arquivo e o título nele, sem criar outro.
- A lista não tem campo para a origem, o aparelho ou a autoria: não crie o campo, e diga à pessoa o que ficou sem lugar.
- Falta no registro uma peça visível ou o material dela: pergunte antes de gravar o texto alternativo.
- Sem MCP conectado nem navegador para o álbum: peça o link ou os arquivos, em vez de tentar acessar o serviço.

## Pegadinhas

- A imagem colada na conversa parece o arquivo da pessoa. Ela chega reduzida, sem o nome nem os dados da câmera.
- O nome da câmera parece pior que um nome amigável. É por ele que a conferência do álbum acha a foto.
- O celular de uma pessoa parece dizer quem fotografou. Outra pessoa pode ter feito as fotos com ele.
- Uma foto girada parece deitada, e a largura e a altura do arquivo enganam. Leia a miniatura já na orientação certa.
- A leitura local falha em silêncio num sandbox e devolve rótulos vazios: rode o script fora dele.

## Scripts disponíveis

- `read_photo.py` e `notion_upload.py` são os scripts de `cadastrar-foto-de-moda`, em `plugins/fashion/skills/cadastrar-foto-de-moda/scripts/`.

1. Para ler uma foto, num macOS, fora do sandbox: `python3 -I plugins/fashion/skills/cadastrar-foto-de-moda/scripts/read_photo.py "<imagem>" --thumbnail "<miniatura.jpg>" --side 512`.
2. Para enviar um arquivo: `python3 -I plugins/fashion/skills/cadastrar-foto-de-moda/scripts/notion_upload.py upload "<arquivo>"`, que devolve o id do envio. Para criar a página: o mesmo script com `create-page "<corpo.json>"`. Sem `ntn`, use o MCP conectado da fonte de dados.
3. Para baixar o álbum, siga `procurar-fotos-do-produto`, que tem o MCP e o script do Google Fotos.
