---
locale: en
---

# Skills

How these skills relate is in `README.md`, in this folder.

## Features

### acompanhar-producao-de-produto
- **Stability**: experimental
- **Description**: Track what a product needs to produce and what was cut or produced, by unit and size
- **Properties**:
  - Lives at `.agents/skills/acompanhar-producao-de-produto/SKILL.md`
  - Keeps production in the product records, one row per size, and never turns it into a task
  - Reads the database and property names from the project instructions, declares no default for them, calls the database lookup skill when a database is missing, and asks once when a property is missing
  - Confirms the size of every unit, adds only the quantity said, and asks before producing more than planned
  - Relates the existing mold and base mold, and changes the pilot and production status only when the person says so
  - Tracks labels per physical unit, in the units database: one option per label type in the printed and sewn labels, and a unit counts as labeled only when every required type is sewn
  - Gives every new variation and unit the approved product photo as its icon and cover, through `anexar-arquivo-no-notion`
  - Does not write formula properties, create the product, or touch stock unless the project instructions link it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### capturar-tela-de-passo-a-passo
- **Stability**: experimental
- **Description**: Capture the screenshot of each on-screen step with the step state in view, the loading finished, and personal data covered
- **Properties**:
  - Lives at `.agents/skills/capturar-tela-de-passo-a-passo/SKILL.md`
  - Waits for the page to finish loading, looks at the capture itself, and captures again when a photo came out blank
  - Captures each state of a case side by side and the reference design, not only the steps
  - Covers names, emails, phones, and other personal data before delivering, or leaves the image out
  - Tries every browser of the session before leaving a step without a screenshot, and says which step stayed without one
  - Asks the person for a photo on a physical-device step instead of looking for a screen
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the visual proof of a pull request and uploading the image

### configurar-harness-de-negocio
- **Stability**: experimental
- **Description**: Set up a new business harness by following the core runbooks in order, including the sync of the skills with Notion, and check each screen from the person's screenshot. The core is already set up and is not a target
- **Properties**:
  - Lives at `.agents/skills/configurar-harness-de-negocio/SKILL.md`
  - Stops in the core repository and changes nothing there
  - Checks the prerequisites first: `main` as the default branch, the core pin at the current release, and the Renovate app installed
  - Follows the runbook of each tool in the `Ferramentas a configurar` parameter and copies none of its steps into the reply
  - Lets the agent operate each screen when it controls the browser, as Claude and other agents can, and falls back to the person's screenshots only without one
  - Leaves to the person the login, the yes before installing an app or granting access, and the token value, which the agent may copy with the button but never shows or reads
  - For Notion, asks to turn off user information, which Notion selects with email addresses by default, keeps content access to the skills database only, and tests the token from the clipboard before storing it, without ever seeing it
  - Gives the UTC time of the stored secret in the person's time zone
  - Opens an issue and a pull request on the runbook when a screen differs, with screenshots cropped of personal, business, workspace, teamspace and connection names
- **Test Criteria**:
  - [ ] In the core repository, the skill says it is already set up and changes nothing
  - [ ] An agent with browser control clicks and checks each screen without asking for a screenshot, and stops at a login or before a grant
  - [ ] A work branch as the default, an old core pin, or a missing Renovate app is handled before any tool runbook
  - [ ] A token test that answers `401` asks to copy again without generating a new token, and one that answers `200` stores the secret from the clipboard and clears it

### definir-artigo-da-base-de-conhecimento
- **Stability**: experimental
- **Description**: Create, review, and update the knowledge-base article that answers a practical usage question
- **Properties**:
  - Lives at `.agents/skills/definir-artigo-da-base-de-conhecimento/SKILL.md`
  - Reads the data source name, the field names, the initial status, the top notice, and the article sections from the project instructions
  - Searches the existing articles by question, variations, and topic, and updates the one that already answers
  - Keeps one question per article and links neighboring articles through the related field
  - Follows capturar-tela-de-passo-a-passo for each on-screen step, uploads the image, and places it right below the step with a caption of what the screen shows
  - Turns acceptance criteria from a skill or playbook into a checklist, a warning, or a step, never BDD inside the article
  - Writes without technical jargon, names the database, page, or property the person sees, and explains the difference between similar databases when it avoids a mistake
  - Reads the page in `Fonte de estratégia e cultura`, when the project sets one, before an article that guides a decision or a behavior
  - Sends instructions for the AI to criar-habilidade, a person's experience to definir-historia-de-usuario, and a delivery to definir-tarefa
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing a skill, a playbook, a user story, and a task

### definir-instrucoes-do-projeto
- **Stability**: experimental
- **Description**: Write and review a project's instructions file so that it holds only what every session needs, as ADR 0008 decides
- **Properties**:
  - Lives at `.agents/skills/definir-instrucoes-do-projeto/SKILL.md`, with the output model `agents-md` at `plugins/core/assets/templates/agents-md.md`, cited by name
  - Measures the instructions with the skill checker before and after, against the skill body limits
  - Classifies each passage by destination: stays, contributing guide, architecture map, design document, a new skill, product documentation, the data, or the parameters in the frontmatter
  - Sends no list of files and folders to any document, since the command line lists them
  - Writes in the language set by "Idioma das instruções do projeto", Brazilian Portuguese by default, which a project changes in its own `AGENTS.md`, one rule per line, with separate parts for Notion only and coding tools only, and no part for anywhere: every rule lives in a skill
  - Builds `metadata.parameters` in the frontmatter as a tree, a `Global` entry and one entry per skill, copying each key from the skill and listing only values that differ from the defaults
  - Creates each destination before removing the passage, then updates the references to the old location
  - Keeps every YAML a skill or a project writes valid, with short one-line parameters, and reads it with a parser before saying it is done
  - Keeps the defaults in the core frontmatter and only the changed values in a business harness, and lets a project that runs only in a coding tool keep a skill's parameters in a `config.yaml` instead, never both, as ADR 0020 decides
- **Test Criteria**:
  - [ ] Instructions over the body token limit end under it, with every moved passage reachable from its destination
  - [ ] A parameter added for two skills lands in `Global` under the exact key the skills read

### definir-preco-de-produto
- **Stability**: experimental
- **Description**: Record, change, or check the price of products, reading the price history from a configured source before asking
- **Properties**:
  - Lives at `.agents/skills/definir-preco-de-produto/SKILL.md`
  - Reads the price history from the source set by the price history source parameter (Notion database by default, Shopify, or both) and falls back to the page version history for prices older than that source, following the version history reading mode (always, never, ask, or automatic when the source has no answer), for the product and its variation but not its unit
  - Says which source it consulted and asks only what the source does not answer
  - Adds a new row for each catalog price change with product, channel, reason, who decided, previous and new price, effective date, cost on the date, and comparison price
  - Never edits or deletes an old history row: a correction goes in a new row
  - Defines a price said for a group of products by the stock of the place, removes what sold before, and waits for confirmation of the list
  - Asks the person where to record a point-of-sale price and where to read stock by place when those parameters are empty, and calls the database lookup skill when the product, variation, or price history database is empty
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The history source is read before any question about a previous price
  - [x] A price change adds a row and an old row is never edited
  - [x] A group price lists the stock of the place and waits for confirmation
  - [x] An empty destination parameter makes the skill ask and not choose

### emitir-documento-oficial
- **Stability**: experimental
- **Description**: Issue official certificates and clearances as PDFs from government portals, starting with the CCMEI
- **Properties**:
  - Lives at `.agents/skills/emitir-documento-oficial/SKILL.md`
  - Lists the documents the request needs and follows only a click path already recorded for that document
  - Reads the holder's CNPJ, CPF, and name from `Fonte dos dados do titular`, never from memory, and asks the person to type the number when the tool cannot
  - Stops at the gov.br login and asks before authorizing data sharing or accepting a term
  - Holds one section per known document, with a Mermaid click path and its traps; the CCMEI is the first
  - Does not issue a document that has no section: it asks for a recorded session or the service address and adds the section through evoluir-habilidade
  - Stores each PDF in `Onde guardar os documentos` with the issue date
  - Does not open a company, change a registration, or pay a tax slip
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A CCMEI request reads the holder from `Fonte dos dados do titular`, stops at login, asks before authorizing, and stores the PDF with the issue date
  - [ ] A request for a document without a section does not invent a click path
  - [ ] Three cases validated with the person

### evoluir-habilidade
- **Stability**: experimental
- **Description**: Change a skill or the project instructions on request or from a run's feedback, and open the pull request
- **Properties**:
  - Lives at `.agents/skills/evoluir-habilidade/SKILL.md`
  - A request to test a skill goes to testar-habilidade, which comes back here with the run's result
  - A direct request to change a skill also uses this skill: it checks where the skill comes from, edits the source repository right away, bumps the version, and in the same turn commits and opens the pull request through criar-commit and criar-pull-request, without asking whether the person wants the lesson in a commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish and the reply names the branch. It then proposes a real case, without counting the change as validated before that run. A copy installed by dependency or plugin is not edited, because the next install erases it
  - Treats the skill as a living document and iterates from feedback
  - On inconsistent results, a failed call, or a correction from the person, improves the instructions and adds error handling
  - Sends undertriggering and overtriggering to descrever-habilidade-ou-schema
  - Edits the skill that was validated in that same conversation
  - Does not test the skill, create the first version of a skill, only check whether the description triggers, only review without running, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Size and run profile follow medir-habilidade
  - Runs at the end of every core skill, following the `Modo de aprendizado` parameter (`sim`, `não`, `perguntar`, default `perguntar`): `não` stops. `perguntar` and `sim` record each lesson as a commit on an English-named branch and follow criar-pull-request, without asking whether the person wants the commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish. The command already sets the assignee and the label. With `rascunho`, the draft is marked ready when the person ends the sequence. After the push, once, the title and the description are checked against the code that went up, even when several lessons went up together
  - Takes the project instructions as a target too: feedback on the agent's behavior edits them in the format of `definir-instrucoes-do-projeto` and raises `metadata.version`, without evals or features of their own
  - Raises the version by the kind of change, and treats a rename as a breaking change, with `!`, a `BREAKING CHANGE:` footer, and every previous name in metadata.aliases
  - Reads the skill-md output model before editing a SKILL.md
  - Proposes, to validate a change, a case taken from a request or a record of the person, never one built from a session title or other data seen in passing, and asks for one when there is none
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description says it changes a skill on request or from feedback, and refuses testing, creating the first version, only checking whether the description triggers, only reviewing, and writing the skill page in Notion

### investigar-problema
- **Stability**: experimental
- **Description**: Investigate a reported problem with a task, facts, checked hypotheses, and feedback to the reporter, then offer an article and a post-mortem
- **Properties**:
  - Lives at `.agents/skills/investigar-problema/SKILL.md`
  - Finds or creates the task first, and links it in every progress update
  - Gathers facts before hypotheses, including the reporter's screenshots, and separates what was seen from what is assumed
  - Checks each hypothesis at the source and changes nothing without the person's yes
  - Records the cause, evidence, and next step on the task, and replies to the reporter with the link
  - Asks at the end whether to write each item in `Registros ao fim da investigação`, through `definir-artigo-da-base-de-conhecimento` and `definir-post-mortem`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the article, the post-mortem, and fixing code
