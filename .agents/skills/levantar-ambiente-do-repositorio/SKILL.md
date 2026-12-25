---
name: levantar-ambiente-do-repositorio
description: Levanta o ambiente de trabalho de um repositório antes de escrever código, testes, commit ou pull request. Acha o runtime e como ativá-lo, os comandos de instalar, lint, tipos, testes e build, as habilidades do repositório que se aplicam e as pegadinhas que ele documenta. Não serve para rodar os comandos, instalar dependências nem decidir a convenção de código.
metadata:
  author: jimmyandrade
  version: "0.14.3"
  related:
    - criar-commit
    - criar-pull-request
    - escrever-codigo
    - escrever-teste
    - evoluir-habilidade
    - levantar-contexto-do-pull-request
---

# Levantar ambiente do repositório

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra.

```yaml
"Arquivos de instruções": "AGENTS.md, CLAUDE.md, CONTRIBUTING.md"
"Pastas de habilidades do repositório": ".claude/skills, .agents/skills, .cursor, .github"
"Manifestos de comandos": "package.json, Makefile, pyproject.toml, justfile"
"Modo de aprendizado": "perguntar"
# `Harness no repositório atual` é `sim` ou `não`. O repositório atual é o que está aberto nesta sessão. Cada projeto define o próprio valor. Vazio pergunta uma vez e não acrescenta a instalação. Com `não`, não acrescente nele a instalação do harness. Isso não escolhe a instalação global, nem a pasta do glossário, nem a pasta de skills.
"Harness no repositório atual": ""
# `Instalação do harness` é `repositório` ou `global`. Vazio pergunta uma vez e não escolhe. `repositório` permite a instalação no repositório atual. `global` usa a instalação única da ferramenta e o repositório atual não recebe dependência, link de skills, plugin nem servidor. Não decide a pasta do glossário nem a pasta de skills.
"Instalação do harness": ""
# `Forma do harness` é `repositório próprio`, `repositório existente` ou `próprio e repositórios`. Vazio pergunta uma vez e não escolhe a forma. `repositório próprio` é um repositório de harness do negócio. `repositório existente` instala o harness no repositório que já está aberto. `próprio e repositórios` tem os dois, e os outros repositórios instalam o harness do negócio. Não decide a pasta do glossário nem a pasta de skills.
"Forma do harness": ""
# `Papel do repositório atual` é `harness` ou `projeto`. O repositório atual é o que está aberto nesta sessão. Vazio pergunta uma vez e não escolhe. `harness` é o repositório de harness do negócio. `projeto` usa ou recebe a instalação.
"Papel do repositório atual": ""
```

## Instruções

### Passo 1

Peça o repositório, ou a cópia de trabalho em que a mudança será feita. O ambiente se levanta nessa cópia, não em outra.

### Passo 2

Antes de ler, atualize as referências do remoto e compare o clone com a branch padrão. Atrasado, leia da base atualizada, sem mexer na mudança pendente do clone, e diga quantos commits faltam: o pin e os parâmetros de um clone velho fazem uma habilidade ou um banco que já existe parecer ausente.

Leia os `Arquivos de instruções` e liste as `Pastas de habilidades do repositório`, inclusive a pasta `.github`, antes de concluir que ele não tem convenções.
Liste também as habilidades que chegam por dependência ou plugin: uma dependência dos `Manifestos de comandos` que traz habilidades, como o core harness, e os plugins habilitados nas configurações da ferramenta. Uma habilidade que a sessão não carregou é lida do `SKILL.md` dela. Quando a habilidade carregada na sessão tem `metadata.version` diferente da que o repositório fixa, no próprio repositório ou na dependência, siga o `SKILL.md` do repositório e diga que o plugin instalado está desatualizado.
Com o servidor `vocabulary` local, instalado por plugin ou dependência, consulte a versão dele com `get_version`, ou com o comando `version` da linha de comando do vocabulário, e compare com a versão do core harness que o repositório fixa. Diferente: diga que o servidor está desatualizado antes de ler ou gravar o vocabulário. Um servidor remoto, alcançado por HTTP, não se compara: quem usa não o atualiza.
Leia o nome e a descrição de cada habilidade do repositório, e abra a que trata de ambiente, de git, de pull request, de testes, de lint ou de criar o tipo de coisa que a mudança cria.

### Passo 3

Ache o runtime: a versão exigida e como ativá-la. Procure o arquivo de versão do projeto, como `.nvmrc` ou `.tool-versions`, o campo de versão do manifesto e o que as instruções dizem. Se uma instrução manda ativar o runtime na mesma chamada que roda o comando, registre isso como obrigatório, com o texto exato do comando.
Compare o runtime instalado com o exigido, pelo gerenciador de versões, como em `nvm ls`.
Versão exigida que não está instalada entra na ficha com o comando de instalar pelo gerenciador.
Quem chamou instala essa versão e avisa a pessoa, e nunca roda lint, tipos ou testes numa versão menor sem dizer.
Se não pode instalar, a resposta diz que a pessoa precisa atualizar o runtime.

Runtime ativo numa versão principal mais nova que a do projeto, como o aviso de motor incompatível do gerenciador de pacotes, entra na ficha com as duas versões.
Leia na documentação da plataforma que roda o projeto, como a hospedagem e o CI, a versão estável mais nova que ela suporta.
Quando ela é mais nova que a do projeto, proponha levar o projeto até ela, com cada arquivo que fixa a versão: o arquivo de versão, o campo do manifesto e do lock, os workflows de CI e as instruções.
Diga também o que muda no comportamento, pelas notas da versão, e onde o código usa o que muda.
A mudança é um pull request próprio de quem chamou, depois do sim da pessoa.
Leia também a versão das ferramentas de linha de comando que o trabalho usa, como `git`, `gh` e o runtime, e o que o gerenciador de pacotes do sistema lista como desatualizado e nos avisos do diagnóstico dele, como `brew outdated` e `brew doctor`.
Um aviso de versão nova que um comando imprimiu na sessão entra também.
Registre cada ferramenta desatualizada com a versão instalada, a nova e o comando de atualizar; das outras do gerenciador, diga quantas são.
Marque o que pede cuidado: a atualização que leva o runtime a uma versão principal diferente da que o projeto exige, e a fórmula obsoleta, que outro projeto pode ainda usar.
Para cada aviso do diagnóstico, diga o que conferir antes de resolver:
1. Pacote obsoleto: se algum projeto o usa, pelo arquivo de versão do runtime e pela configuração do shell, e o que depende dele.
2. Remoção: o que o gerenciador removeria junto, como em `brew autoremove --dry-run`. Um runtime que um projeto ou um ambiente virtual usa e que está instalado só como dependência sai junto; ele precisa ser instalado a pedido antes.
3. Cask desativado: se o app ainda existe. Sem o app, a remoção só limpa o registro.
4. Tap não confiável: se algum pacote dele está instalado. Sem pacote, remova o tap; com pacote, confiar nele é decisão da pessoa.
5. Aviso que pede senha de administrador ou muda uma decisão de segurança, como os certificados raiz: fica com a pessoa, que digita a senha no terminal dela. Leia antes a página que o diagnóstico cita e diga o que o fabricante recomenda, inclusive os passos opcionais e onde a correção sugerida difere. Uma atualização do sistema pode trazer o aviso de volta, então o diagnóstico roda de novo depois dela.

Depois de uma correção de segurança, confira o resultado, e não só o fim do aviso:
1. Liste o que saiu e o que ficou lendo o arquivo com a ferramenta própria, como `openssl` para certificados. Uma busca pelo nome no texto codificado não acha nada. A correção pode tirar mais do que o aviso nomeia.
2. Teste o uso, como uma conexão segura com o arquivo novo.
3. Um backup com dados inseguros pode ter outro nome no disco, como um link físico com o mesmo conteúdo: confira a contagem de links antes de dizer que apagá-lo basta. Apagar o backup tira a restauração; diga isso antes.
Não rode a atualização: ela fica com quem chamou, depois do sim da pessoa.
Depois que a pessoa atualiza, leia a versão de novo, diga se a atualização entrou e o que o gerenciador ainda lista.

Compare as dependências instaladas na cópia de trabalho com o lock do projeto. Para cada dependência principal do manifesto, como o framework, a linguagem e a biblioteca de interface, leia a versão instalada, como em `node_modules/<pacote>/package.json`, e a do lock, como em `package-lock.json`. Pasta de instalação ausente, ou versão diferente da do lock, é uma instalação desatualizada: registre cada pacote com as duas versões e diga que o comando de instalar pelo lock, como `npm ci`, roda antes de tipos, testes, build e do teste no navegador. Uma verificação rodada nessa instalação não vale para a mudança. Um worktree tem a própria pasta de instalação, que pode ser de antes da última atualização de dependências da base.

### Passo 4

Ache os comandos de instalar, de lint dos arquivos tocados, de tipos, de testes por arquivo ou afetados e de build. Pegue-os das instruções e das habilidades do repositório. Na falta delas, leia os `Manifestos de comandos`. Marque de onde veio cada comando. Não invente um comando que nenhuma fonte tem.

### Passo 5

Registre as pegadinhas do ambiente que o repositório documenta: falhas conhecidas que não são da mudança, variáveis ou credenciais necessárias, hook de pre-push e quanto ele leva, e comandos que não se deve rodar.
Leia a branch padrão do remoto, como em `refs/remotes/origin/HEAD`.
Quando ela tem nome de branch de trabalho, como `tipo/descricao`, registre isso como pegadinha: o repositório não tem a branch principal, e o próximo pull request ainda mira a branch errada.

### Passo 6

Leia `Forma do harness`, `Papel do repositório atual`, `Instalação do harness` e `Harness no repositório atual`. O repositório atual é o que está aberto nesta sessão. Qualquer um vazio: pergunte uma vez e pare. Não escolha o repositório atual, a instalação da ferramenta nem uma forma. Com os quatro preenchidos, `global` usa a instalação da ferramenta e não acrescenta arquivos aqui. `repositório` com `Harness no repositório atual` em `não` não acrescenta a instalação e não escolhe `global`. Com `repositório próprio` e papel `harness`, este repositório é o harness do negócio. Com `repositório próprio` e papel `projeto`, a instalação é `global`. Com `repositório existente`, a instalação fica neste repositório e não há outro repositório de harness. Com `próprio e repositórios` e papel `harness`, este repositório é o harness do negócio. Com `próprio e repositórios` e papel `projeto`, este repositório instala o harness do negócio e o core. Combinação diferente: pergunte uma vez e pare. Liste à parte as skills do repositório atual e as que chegam pela instalação. A pasta do glossário não faz parte dessa instalação.
Entregue a ficha, com uma seção por passo: instruções e habilidades do repositório, runtime, como ativar e se a versão exigida está instalada, ferramentas desatualizadas, dependências instaladas diferentes do lock, comandos com a origem de cada um, habilidades do repositório que se aplicam a cada tarefa e pegadinhas. Em cada seção que não achou nada, escreva "Não achei". Não rode nenhum comando além de ler arquivos e as versões e listas do Passo 3, e não instale nada.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Comando inventado

Se você escrever um comando de teste que nenhuma fonte do repositório tem, quem usa a ficha roda algo que não existe ou que faz outra coisa.

1. Procure o comando nas instruções, nas habilidades e no manifesto.
2. Se não achou, escreva "Não achei" e pergunte.

### Runtime errado

Se você ignorar a versão do runtime e a regra de ativá-la na mesma chamada, o lint e os testes falham por causa do ambiente, e parece que a mudança quebrou.

1. Leia o arquivo de versão e as instruções.
2. Entregue o comando de ativar junto com o comando de rodar.
3. Confira se a versão exigida está instalada. Se não está, registre o comando de instalar.
4. Quem chamou instala e avisa, ou diz que a pessoa precisa atualizar. A verificação que rodou numa versão menor roda de novo na certa, e a resposta diz isso.

### Dependência instalada diferente do lock

Se você rodar tipos, build ou o teste no navegador sem comparar o que está instalado com o lock, a verificação passa noutra versão principal do framework, e o build pode reescrever um arquivo versionado, como o `jsx` do `tsconfig.json`. Isso parece defeito do repositório e vira uma issue sem causa no código.

1. Compare a versão instalada de cada dependência principal com a do lock, no Passo 3.
2. Diferente: registre a instalação desatualizada e o comando de instalar pelo lock. Quem chamou instala antes de verificar.
3. Um arquivo versionado que um comando reescreveu é sinal do ambiente: confira a instalação antes de atribuir a mudança ao repositório.
4. Uma verificação que já rodou na instalação errada roda de novo depois da instalação, e a resposta diz isso.

### Habilidade do repositório ignorada

Se você só leu o arquivo de instruções, perde a habilidade do repositório que já explica como criar um componente, escrever um teste ou abrir um PR.

1. Liste as pastas de habilidades.
2. Leia o nome e a descrição de cada uma, e abra a que se aplica.

### Instalação do harness no repositório atual

Se você tratar `global` como a única forma de instalar, ou instalar o core num repositório cujo papel é receber o harness do negócio, o negócio fica com um repositório a menos ou com o harness errado.

1. Leia `Forma do harness`, `Papel do repositório atual` e `Instalação do harness`.
2. Com `repositório próprio`, o papel `harness` recebe a instalação e o papel `projeto` fica em `global`.
3. Com `repositório existente`, a instalação fica no repositório que já está aberto. Não procure outro repositório de harness.
4. Com `próprio e repositórios`, o papel `harness` é o repositório do negócio e o papel `projeto` instala esse harness e o core.
5. A pasta do glossário e a pasta de skills continuam decisões separadas.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Levante o ambiente do repositório de pedidos antes de eu mudar o formatador de datas

O repositório tem `AGENTS.md` e uma habilidade chamada `dev-environment`. O arquivo `.nvmrc` pede a versão 20, e a habilidade manda ativar a versão na mesma chamada do comando. O lint dos arquivos tocados e os testes afetados vêm do `package.json`, e o build está nas instruções. O pre-push leva uns 8 minutos. Não achei variável de ambiente obrigatória.

### Atualizei o gh, deu certo? Falta mais alguma coisa no brew?

O `gh --version` mostra a versão nova, então a atualização entrou. O Homebrew ainda lista 75 fórmulas desatualizadas, entre elas `git` e `node`. A do `node` pede cuidado: ela muda a versão principal, e o projeto exige outra. O diagnóstico avisa de uma fórmula e de um cask obsoletos. Dei o comando de cada um e não atualizei nada.

### Levante o ambiente de uma biblioteca sem instruções

Não achei arquivo de instruções nem habilidade do repositório. O `pyproject.toml` define o comando de testes e o de lint. Não achei como ativar a versão do runtime, então perguntei qual usar.

## Casos-limite

- O repositório não tem instruções nem habilidades: leia só o manifesto e diga que o resto não foi achado.
- Duas fontes dão comandos diferentes: use a habilidade do repositório e diga qual conflita.
- O repositório é um monorepo: levante os comandos do projeto afetado, e diga como escolher o projeto.
- A cópia de trabalho não existe ainda: peça o repositório e pare.
- `Forma do harness`, `Papel do repositório atual`, `Instalação do harness` ou `Harness no repositório atual` vazio: pergunte uma vez e pare. Não trate vazio como `projeto`, `repositório` nem `sim`.
- `Harness no repositório atual` em `não`, com `Instalação do harness` em `repositório`: a ficha diz para não acrescentar a instalação no repositório atual e que isso não escolhe a instalação global. A pasta do glossário não entra nessa decisão.
- `Instalação do harness` em `global`: a ficha aponta a instalação única da ferramenta e diz para não criar outra no repositório atual. `Harness no repositório atual` em `sim` não cria essa segunda cópia.
- `Forma do harness` em `repositório próprio` e papel `harness`: este repositório é o harness do negócio e recebe a instalação.
- `Forma do harness` em `repositório próprio` e papel `projeto`: a instalação é `global` e o repositório atual não recebe arquivos.
- `Forma do harness` em `repositório existente`: a instalação fica no repositório que já está aberto. As skills servem o fluxo de código e o glossário pode ficar neste repositório. Não há outro repositório de harness.
- `Forma do harness` em `próprio e repositórios` e papel `projeto`: este repositório instala o harness do negócio e o core. `global` não serve para esse papel.

## Pegadinhas

- Em novos repositórios, a branch padrão pode não ser criada como `main`. Num repositório criado vazio, o GitHub torna padrão a primeira branch enviada, mesmo que seja uma branch de trabalho. Por isso, deve-se garantir a criação da branch `main`.
- Um arquivo de instruções pode apontar para outro. Leia o que ele cita.
- O comando do manifesto roda tudo. O de arquivos tocados pode estar numa habilidade ou nas instruções.
- O hook de pre-push pode levar minutos e parece travado.
- A pasta de dependências existir parece instalação em dia. Num worktree, ela pode ter outra versão principal do framework que a do lock, e o typecheck e o build passam do mesmo jeito.
- O aviso de versão nova no fim de um comando parece ruído. Ele entra na ficha com o comando de atualizar.
- O aviso de motor incompatível com um runtime mais novo parece ruído, porque a instalação termina. Ele mostra que o projeto ficou numa versão mais antiga que a máquina e talvez que a hospedagem.
- Atualizar tudo parece seguro. A atualização do runtime pode passar da versão que o projeto exige.
- Remover um pacote parece remover só ele. O gerenciador pode levar junto as dependências que ficaram sem uso, inclusive o runtime de um ambiente virtual.
- O link do diagnóstico parece só uma referência para a pessoa. Ele traz a orientação do fabricante, que pode pedir mais passos do que a correção sugerida.
- Esta habilidade só lê. Instalar dependência, atualizar uma ferramenta ou rodar um comando é de quem chamou.
- A pasta do glossário parece ser o lugar do harness. O harness reúne o servidor, as skills, a linha de comando e a API. O glossário pode ficar dentro de um harness, e também pode ficar só no computador.
- Um valor vazio parece `sim`, `projeto` ou `repositório`. Vazio pergunta uma vez e não escolhe.
- `Harness no repositório atual` em `não` parece escolher a instalação global. Só `Instalação do harness` em `global` faz isso.
- `global` parece a única forma de poupar um repositório. Com `repositório próprio`, os outros repositórios usam `global`. Com `próprio e repositórios`, eles instalam o harness do negócio. Com `repositório existente`, o harness fica no repositório que já está aberto.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
