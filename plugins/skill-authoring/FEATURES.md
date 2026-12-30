---
locale: en
---

# skill-authoring

Skills of the `skill-authoring` plugin, to write skills: creating, changing, describing, reviewing, testing, measuring, and migrating them, and to start a harness: the project instructions and the setup of a business harness. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### configurar-harness-de-negocio
- **Stability**: experimental
- **Description**: Set up a new business harness by following the core runbooks in order, including the sync of the skills with Notion, and check each screen from the person's screenshot. The core is already set up and is not a target
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/configurar-harness-de-negocio/SKILL.md`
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

### criar-habilidade
- **Stability**: production
- **Description**: Write the smallest skill that still triggers
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/criar-habilidade/SKILL.md`
  - Treats the skill as a living document and repeats while feedback asks for it
  - Brings a skill from a business harness to the core one at a time, after an audit that removes every company, business rule, workspace, and database name, keeping the name, the version, and `metadata.aliases`, and only when one text serves both businesses
  - Says "instruções do projeto" in the skill text, never a file, path, workspace, or page
  - Sends undertriggering and overtriggering to descrever-habilidade-ou-schema, and inconsistent results, failed calls, and corrections to evoluir-habilidade
  - Keeps the skill test as Portuguese Gherkin in features/
  - Reads the skill-md output model for the shape of SKILL.md, and follows descrever-habilidade-ou-schema for the name and evoluir-habilidade for the version
  - Does not create a skill that only gathers good practices. Each practice goes into the skill of the task where it applies, and a new skill is proposed only for a task that no skill covers, named after that task
  - Before proposing a new skill, measures the existing skill of the subject with medir-habilidade and shows the numbers, since every new skill's catalog entry loads on every turn; with room, the lesson goes into that skill
  - When a step routes to another skill, or routes more than one outcome, that step contains a Mermaid flowchart in the direction from mermaid.flowchart_direction
  - An empty placeholder stays on 0.0.x and its body may be only the title
  - Does not store a person, a date, or an alias in SKILL.md except inside Exemplos de entrada e saída, which opens with "Estes exemplos ilustram fatos. Eles podem não estar no data source."; the checker requires that sentence in every skill; the fact stays in the data source, and a test in features/ or evals.json may use it
  - Keeps the folder and the frontmatter name in ASCII kebab-case, and writes the level-1 title and the body in natural language with correct spelling and every diacritic. The title is in sentence case: a capital letter only at the start and in proper nouns, as in "Procurar e-mail" or "Publicar no Notion"
  - Writes each input example as a level-3 heading and its output as the next paragraph, with a blank line between pairs. The checker rejects `dl`, `dt`, and `dd`, which Notion does not show
  - Ends every skill with Scripts disponíveis, naming each script and the command that runs it
  - Does not edit code, write a non-skill page, only tune a description, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Cites another skill by its name between backticks, or in a Mermaid diagram node, so the checker and the skill graph recognize the citation
  - Gives a new skill no parameter and no step about learning from a run, which the project instructions say once for every skill; the checker rejects both
  - Groups the sentences of one theme on a line and separates themes with a blank line, so the text reads easily and a change shows in the diff, and keeps a command out of the step
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses code edits, a non-skill page, description-only work, and writing the skill in Notion
  - [ ] A request for a skill of good practices sends each practice to the skill of its task instead

### definir-arquivos-da-habilidade
- **Stability**: experimental
- **Description**: Place the scripts, references, templates, and tests of a skill, and write Scripts disponíveis
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/definir-arquivos-da-habilidade/SKILL.md`, split from criar-habilidade, which points to it
  - Has a script find the project through `HARNESS_ROOT` or the working folder and the core through its own location, never reading a core file the project has its own of
  - Keeps a skill's data in a folder named after it, and creates the skill before moving the data there
  - Keeps a script used by one skill in its `scripts/`, and a script used by several in `plugins/<plugin>/scripts/<nome>/`, or in `scripts/<nome>/` when it is of the core or the repository. A business harness uses `.agents/scripts/<nome>/`
  - Names scripts and shared script folders in `Idioma do nome dos scripts`, English by default and overridable in the project instructions
  - Keeps input and output templates out of the body, with one sentence that says when to read them
  - Opens a cited output model from the project's or the core's models folder, or in Notion from `Banco de modelos no Notion` or by its exact title, and says it is missing instead of inventing the format
  - Keeps commands out of the steps and lists them only in Scripts disponíveis, with a path for Notion, where the script may be missing
  - Keeps a case decision the skill learns from the person in a Mermaid decision tree in a `.mmd` file next to `config.yaml`, read top to bottom
  - Regenerates the skill graph in the skills `README.md` after `metadata.related` changes, and does not commit while the Lefthook check fails
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-instrucoes-do-projeto
- **Stability**: experimental
- **Description**: Write and review a project's instructions file so that it holds only what every session needs, as ADR 0008 decides
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/definir-instrucoes-do-projeto/SKILL.md`, with the output model `agents-md` at `plugins/skill-authoring/assets/templates/agents-md.md`, cited by name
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

### descrever-habilidade-ou-schema
- **Stability**: experimental
- **Description**: Write or correct a skill or schema description, and test whether a skill description triggers, even when the person does not say description
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/descrever-habilidade-ou-schema/SKILL.md`
  - Does not write the skill body, grade output quality, describe a product, or write the skill page in Notion
  - Writes every description in the third person, always. The first sentence says what the skill does. "Usada quando" follows with the intent of whoever asks and does not open the description. "Use essa habilidade sempre que" is an imperative and does not belong. "NÃO serve para" closes the description when there is something the skill must not do
  - Keeps the triggers in the description, because Notion automatic use loads that property and decides from it whether to load the skill
  - Requires a trigger suite with an obvious task and a paraphrased request that should load the skill, and an unrelated topic plus a near miss the skill does not cover that should not
  - On undertriggering, when the skill does not load, the person enables it by hand, or asks when to use it, adds detail and the technical term
  - On overtriggering, when the skill loads for an irrelevant query, the person disables it, or the purpose is confusing, tightens the negative triggers
  - Leaves the skill name and the prompt examples out of the description; the examples stay in the body
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Rewrites a schema description and each property description that already has text, and keeps every fact already there
  - Writes the description of the project instructions too, in their frontmatter: it fires on any task of the workspace, and `NÃO serve para` covers changing the instructions themselves
  - Names the skill in ASCII kebab-case with the verb first: `procurar` to know whether something exists, `definir` when creating, reviewing, and editing share the same criteria, `criar` only to create, `revisar` only to review, and `lancar` for a sale or an expense; the entity may be more than one word, up to 64 characters, and deleting a resource gets no skill
  - Renames the skill, a script, or a workflow when its scope changes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the body, grading output, describing a product, and writing the skill page in Notion

### evoluir-habilidade
- **Stability**: experimental
- **Description**: Change a skill or the project instructions on request or from a run's feedback, and open the pull request
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/evoluir-habilidade/SKILL.md`
  - A request to test a skill goes to testar-habilidade, which comes back here with the run's result
  - A direct request to change a skill also uses this skill: it checks where the skill comes from, edits the source repository right away, bumps the version, and in the same turn commits and opens the pull request through criar-commit and criar-pull-request, without asking whether the person wants the lesson in a commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish and the reply names the branch. It then proposes a real case, without counting the change as validated before that run. A copy installed by dependency or plugin is not edited, because the next install erases it
  - Treats the skill as a living document and iterates from feedback
  - On inconsistent results, a failed call, or a correction from the person, improves the instructions and adds error handling
  - Sends undertriggering and overtriggering to descrever-habilidade-ou-schema
  - Edits the skill that was validated in that same conversation
  - Does not test the skill, create the first version of a skill, only check whether the description triggers, only review without running, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Size and run profile follow medir-habilidade
  - Runs after any skill, as the output style and the project instructions say, following the `Modo de aprendizado` parameter (`sim`, `não`, `perguntar`, default `perguntar`): `não` stops. `perguntar` and `sim` record each lesson as a commit on an English-named branch and follow criar-pull-request, without asking whether the person wants the commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish. The command already sets the assignee and the label. With `rascunho`, the draft is marked ready when the person ends the sequence. After the push, once, the title and the description are checked against the code that went up, even when several lessons went up together
  - Takes the project instructions as a target too: feedback on the agent's behavior edits them in the format of `definir-instrucoes-do-projeto` and raises `metadata.version`, without evals or features of their own
  - Raises the version by the kind of change, and treats a rename as a breaking change, with `!`, a `BREAKING CHANGE:` footer, and every previous name in metadata.aliases
  - Reads the skill-md output model before editing a SKILL.md
  - Proposes, to validate a change, a case taken from a request or a record of the person, never one built from a session title or other data seen in passing, and asks for one when there is none
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description says it changes a skill on request or from feedback, and refuses testing, creating the first version, only checking whether the description triggers, only reviewing, and writing the skill page in Notion

### medir-habilidade
- **Stability**: experimental
- **Description**: Measure a skill's size and the profile of a run
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/medir-habilidade/SKILL.md`
  - Reports body tokens and their share of the body limit, plus lines, words, body characters, and catalog tokens
  - Uses the same body slice and token encoding as the skill check
  - Reads the limits from the project of the measured skill, with the core configuration as fallback
  - Treats a body or a line count at the limit as failing, and a word or catalog count at the limit as passing
  - Profiles a run that already happened: duration and the step that spent the time
  - Does not decide whether the skill met the case, and does not write the eval JSON
  - Runs in Claude, Cursor, or another harness
  - A session without a terminal stops before looking for the script, does not open the repository to run it, and does not estimate numbers
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses a session without a terminal, opening the repository from it, testing whether the skill met the case, evolving the skill, and writing the eval
  - [x] A limit missing from the project comes from the harness that ships the skill, and a limit in the project wins

### migrar-habilidade-legada

Moves what a legacy skill page teaches into the harness skills.

- Lives at `plugins/skill-authoring/skills/migrar-habilidade-legada/SKILL.md`
- Reads the whole page, with its properties, comments, and history, without assuming a structure
- Shows the tabela-de-migracao output model with the destination of each rule, and changes nothing before the choice
- Strikes only what was migrated, records the migration status, and never deletes the page

### revisar-habilidade
- **Stability**: experimental
- **Description**: Review a written skill, flag description and structure issues, and suggest tests from its purpose
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/revisar-habilidade/SKILL.md`
  - Flags a vague description, a missing trigger, and a structural problem. A description is always in the third person and opens with what the skill does. "Usada quando" follows and does not open it. "Use essa habilidade sempre que" is an imperative and does not belong. "NÃO serve para" closes it when there is something the skill must not do
  - Flags a step written as one line, and a step that cites a command instead of leaving it in Scripts disponíveis
  - Flags a step that calls another skill with "por" instead of "siga" or "usando a habilidade"
  - Identifies the risk of triggering too often or too rarely
  - Suggests an obvious task and a paraphrased request that should trigger, and an unrelated topic plus a near miss that should not
  - Suggests each acceptance criterion already written as a Portuguese Gherkin example, and a with-skill against without-skill comparison
  - Does not write the feature file, create the first version, run the test, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Checks the structure of a skill against the skill-md output model
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the first version, running the test and editing the skill, only measuring size, and writing the skill page in Notion

### testar-habilidade
- **Stability**: experimental
- **Description**: Test a skill with a real run and compare it with the previous version and without the skill
- **Properties**:
  - Lives at `plugins/skill-authoring/skills/testar-habilidade/SKILL.md`
  - Asks for the skill, the task, the inputs, and the outputs before judging
  - Records a case in evals/evals.json only after the person ran the prompt, and never invents one
  - Records each acceptance criterion the person sent as a Portuguese Gherkin feature in features/, one feature per functionality the person uses, starting with # language: pt, and counts it as validated only after that run. A step, the text format, and a diff are not a feature
  - Compares the current skill, the previous version when it exists, and a run without the skill, only when the person asks while `Executar testes` is `sob pedido`, the default, or on every test when it is `sempre`
  - Compares the run without the skill and with the skill on back-and-forth, failed calls, and tokens, from the run record
  - Starts every run clean, in a child task or a separate session
  - Edits the validated skill in the same conversation through evoluir-habilidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person
