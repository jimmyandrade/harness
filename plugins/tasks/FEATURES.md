---
locale: en
---

# tasks

Skills of the `tasks` plugin, for tasks: recording, looking up, reviewing, and completing them, routines, OKRs and their metrics, user stories, and priorities. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### auditar-tarefas
- **Stability**: experimental
- **Description**: Review tasks on a schedule, page-added, or property-updated trigger with the criteria of definir-tarefa
- **Properties**:
  - Lives at `plugins/tasks/skills/auditar-tarefas/SKILL.md`
  - Reads the list and its property names from the data mapping of the project, and stops when the list is not in the connected workspace
  - On a recurring schedule trigger, scans the list and signals problems without writing
  - On a page-added or property-updated trigger, reviews that page only and writes the correction the rule already decides
  - Comments when the correction is not safe and mentions the accountable person of the RACI matrix, or the owners when the list has no such role
  - With `Considerar pessoas consultadas` set to `sim`, also mentions the consulted people and asks their view; the default is `não`, and a role the list lacks is reported, not created
  - Does not review the list on a comment, removed-page, Slack, calendar, or mail trigger
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A schedule trigger signals a deadline in a title without writing
  - [ ] A property-updated trigger fixes that page only

### concluir-tarefa
- **Stability**: experimental
- **Description**: Complete a task after recording in it the proof of each item of the definition of done
- **Properties**:
  - Lives at `plugins/tasks/skills/concluir-tarefa/SKILL.md`
  - Reads the proof before asking the person for it
  - Leaves the sweep of the list to `auditar-tarefas`
  - Does not complete a task with an item that has no proof
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real task is completed with its proof

### definir-historia-de-usuario
- **Stability**: experimental
- **Description**: Write, review, or refine the user story of a demand that changes a person's experience at any touchpoint, with acceptance criteria and every interface text in the brand voice
- **Properties**:
  - Lives at `plugins/tasks/skills/definir-historia-de-usuario/SKILL.md`, with the output template at `plugins/tasks/assets/templates/historia-de-usuario.md`
  - Writes the story, assumptions, scope as a to-do list, out of scope, acceptance criteria in "Dado que", technical notes, interface texts and non-technical notes
  - Writes every interface text through `redigir-com-tom-de-voz`, including the texts of a "coming soon" feature
  - Puts the story in the task page body, keeps `Propriedade de contexto da tarefa` for context, definition of done, impact, risk and pending items, and puts bug evidence in `Propriedades de evidência da tarefa`
  - Turns each acceptance criterion into a numbered requirement of the feature `spec.md` when the delivery ships
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/historia-de-usuario.feature` pass in a real case

### definir-medicao-de-metrica
- **Stability**: experimental
- **Description**: Record the values of a metric in the measurement history, one record per reference period, and review or create the metric without duplicating the concept
- **Properties**:
  - Lives at `plugins/tasks/skills/definir-medicao-de-metrica/SKILL.md`
  - Reads `Propriedades de desambiguação` from the project instructions, and the lists and property names from the project's data mapping
  - Looks for the same metric by name, singular and plural, spelling, abbreviation and synonyms, and compares the disambiguation properties before creating one; stores the new name as a synonym when the list has room for it
  - Records each value with the quantity, the reference period, the record date, the metric and the measured entity, and updates the record of the same metric, entity, area and period instead of adding another
  - Never writes metric numbers on the page of the measured entity
  - Fills the geographic area only when the data breaks the value down explicitly, one record per area, and never infers it from a profile name or context
  - Leaves the current value of a linked key result to the measurement history, as definir-okr requires
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/` pass in a real measurement

### definir-okr
- **Stability**: experimental
- **Description**: Create, review and update the objectives and key results of an area in a cycle, and connect them to the Sprint
- **Properties**:
  - Lives at `plugins/tasks/skills/definir-okr/SKILL.md`
  - Reads `Nome da área`, `Máximo de objetivos por área`, `Máximo de key results por objetivo`, `Verbos do key result` and `Fontes da estratégia` from the project instructions
  - Starts the objectives from the area page and the vision of the area in the cycle, and checks each objective against the strategy sources
  - Keeps objectives qualitative and few, each with an owning area and a champion
  - Writes each key result as verb, description, target value and target date, with an absolute target whenever there is one and the percentage as a derived reading
  - Records the direction of every key result and links a reduction key result to the measurement record of its base, never a typed number, so a value at or below the target counts as reached; reads the current value from the measurement history of the metric, and sends a missing base measurement to definir-medicao-de-metrica
  - Checks the progress a list shows against a tested local script for the four directions, and treats the formulas in the skill as the reference when the data source already computes progress and reached by formula
  - Moves a task-like key result to definir-tarefa, avoids a target of 1 or 100%, and renames an untitled key result before anything else
  - Links each key result to actions with a stated mechanism, and refuses an action without one
  - Gates closing the OKRs on what the area must deliver and how it measures it, with a checklist
  - Starts the Sprint from the key results in force and updates them with the evidence of the Sprint review
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/` pass in a real cycle
  - [ ] Three cases validated with the person

### definir-rotina
- **Stability**: experimental
- **Description**: Create, review, and audit a scheduled or event-triggered routine so it runs only when someone uses the result
- **Properties**:
  - Skill at `plugins/tasks/skills/definir-rotina/`
  - Before creating, lists the existing routines and adjusts one that reads the same source instead of creating another
  - Before creating a routine, and before asking a long conversation or another bot for a result, looks for the same result already made by a routine or another person, and points to it
  - When different bots read the same source, one collector bot per source collects, organizes, and hands each item to the bot specialized in that kind of communication
  - Measures the temperature of the data, how often the source really changes, from the dates of its last updates, and never runs more often than that
  - Prefers a trigger, RSS included, over periodic polling when the source offers one. Without a trigger, a result that does not need to be fresh runs only on business days, and reports run on `Cadência de relatório`, weekly by default
  - Cleanup, status updates, and heavy processing that alert no one run in `Janela de manutenção`, outside business hours
  - A routine of a campaign or a project carries its end date, and `Ao fim do período`, `pausar` by default, pauses it when the period ends
  - A routine that alerts a person or sends a message runs only within `Horário comercial`
  - Does not assume a scheduled run can or cannot pause itself. `Pausar a própria rotina`, `tentar e perguntar` by default, tries the pause once and, when the tool refuses, reports in one line that the person pauses the routine by name; `perguntar` only reports
  - A standalone audit looks for savings: triggers, fewer runs, merged routines, and pausing instead of deleting. Each proposal says how much it saves, and it applies only after the person confirms
  - Does not create a routine only to watch usage, since each check also consumes
  - Watches a page with no webhook or feed through a page-change monitor that diffs it against its last saved version, fires on a change, and reads only what changed; without a monitor, says one would spare the rereading
- **Test Criteria**:
  - [ ] A daily collection that does not need fresh data runs only on business days
  - [ ] Three routines reading the same inbox are proposed as one
  - [ ] A source that changes once a day gets a daily routine, even when asked to poll every minute
  - [ ] A request for a report that a routine already published points to it
  - [ ] A run whose scheduling tool refuses the self-pause reports in one line and does not retry

### definir-tarefa
- **Stability**: experimental
- **Description**: Register, review, edit, or judge a merge of tasks with one set of criteria
- **Properties**:
  - Lives at `plugins/tasks/skills/definir-tarefa/SKILL.md`
  - Reads the property names and the status options of the task list from the data mapping of the project
  - Rewrites the title so it says what will be accomplished and keeps the deadline out
  - Does not accept a title that only says to go somewhere, such as going to print shops
  - Records a target date in the deadline, not in the title or in the notes, and states that date with the weekday in the reply
  - Writes the definition of done as a short checklist of verifiable evidence
  - Leaves the physical contact point to the skill that `Habilidade do ponto de contato` names, when there is one, and keeps a reference link and a note in their properties, not in the page body
  - Alerts the owner when the deadline has passed and the task is not complete
  - Puts a blocking note in the notes, not in the title
  - Starts the title with an infinitive verb
  - Checks the title, the deadline, the owner, and the definition of done against specific, measurable, achievable, relevant, and time-bound
  - Reports a verdict and what is missing for each task, and closes with the actions to take
  - Suggests merging tasks the person named when they are the same work, and does not keep a vague title or copy a creation date
  - Opens the task the person named, and opens the links the person passed without searching the list for other tasks
  - When the person states the benefit, writes it into the notes in that reply, in the present, and keeps the note already there
  - When a spelling is uncertain, follows definir-grafia and writes the correct form
  - Writes the request date as the day the request arose in this conversation, leaves it empty when that day is only in a chat the agent cannot read, and does not copy the start or the deadline into that field
  - Sends a schedule, page-added, or property-updated trigger to auditar-tarefas
  - With `Considerar pessoas informadas` set to `sim`, comments what changed and mentions the informed people after applying a correction. Both role parameters default to `não`
  - When creating a task with a missing point, asks in the same question who is accountable and the roles whose parameter is `sim`, and leaves an unnamed role empty
  - For a swap, such as a card or a supplier, writes one definition-of-done item for the new one in place and one for what happens to the old one, and asks that when it was not said
  - Takes the request day as the start when the deadline is that same day, without asking
  - Does not change the title, status, deadline, definition of done, or owner until the person asks to apply that correction
  - Does not only check existence, mark a task complete, or turn a rule without a deliverable into a task
  - Does the work the AI can do now, such as searching, reading, checking or recording, and delivers the result instead of creating or offering a task, keeping the task for a human action or for what the person chose to leave for later
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses checking existence, reviewing tasks on a trigger, scanning the list, marking a task complete, and turning a rule without a deliverable into a task
  - [ ] A new task with `Considerar pessoas informadas` set to `sim` asks who is informed before creating it
  - [ ] A card swap without what happens to the old card asks that before creating the task

### priorizar-itens
- **Stability**: experimental
- **Description**: Sort items into must, should, could, and will not have now (MoSCoW), and order them by impact
- **Properties**:
  - Lives at `plugins/tasks/skills/priorizar-itens/SKILL.md`
  - Orders findings, requested changes, the scope of a card, or work that does not fit
  - Leaves the final action to the person
  - Used by the review skills of `engineering` and by `analisar-atendimento`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real list of findings is ordered

### procurar-tarefa
- **Stability**: experimental
- **Description**: Check whether a task about a subject already exists before opening another
- **Properties**:
  - Lives at `plugins/tasks/skills/procurar-tarefa/SKILL.md`
  - Searches a fragment of the subject in the task list the person supplies, with a direct query and a semantic search
  - When the person does not name a list, reads the task list and its property names from the data mapping of the project, in the connected workspace
  - When the task is absent, says so for that list, mentions a close note, and asks before a workspace-wide search
  - When the subject is a ticket or a registration, follows procurar-inscricao and does not say whether the withdrawal happened
  - Says which fragment it used and does not mention a task that only shares a word
  - Does not create, edit, or complete the task, and does not search notes, meetings, or pages outside that list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating, editing, or completing the task, and searching outside the task list
