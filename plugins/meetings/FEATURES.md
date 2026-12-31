---
locale: en
---

# meetings

Skills of the `meetings` plugin, for meetings: finding the recording, keeping the record, taking the tasks out, publishing the minutes, and recording decisions. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### definir-registro-de-reuniao
- **Stability**: experimental
- **Description**: Register or fix the record of a meeting from a pasted transcript, wherever the project keeps its records
- **Properties**:
  - Lives at `plugins/meetings/skills/definir-registro-de-reuniao/SKILL.md`
  - Reads from the project instructions where the records live: local files, a Notion database, Confluence pages, or documents in Google Drive, and asks once when the type or the address is empty
  - Keeps an index file for local files, and treats the Notion database, the Confluence page tree, or the Google Drive folder as the index
  - Keeps an index document in Google Drive only for meeting documents outside the folder, such as those another account created, and lists them by link
  - Names a local file with an ASCII slug and titles a Notion page, a Confluence page, or a Google Drive document with natural text, each by its own pattern from the project instructions
  - Uses a document that already holds the transcript, such as the notes a meeting tool generates, as the record, without copying its text
  - Looks the meeting up in the index before creating it, and fixes the existing record instead of creating another
  - Finds the title, date, start time, and participants through procurar-agenda before asking, and asks once when no single event fits
  - Registers a missing participant through definir-pessoa, and keeps the right spelling and the wrong forms speech recognition produced through definir-grafia
  - Checks a Notion database for a duplicate through identificar-duplicata, and leaves two records of the same meeting to mesclar-registro
  - Starts every record with a level 1 heading and a block with date, participants, and source
  - Keeps the raw transcript unchanged after the summary, and applies spelling corrections only to the summary
  - Records as a decision only what was said as a decision, and marks illegible passages as uncertain
  - Does not assign an action to a person from the pronoun or the position of a line when the transcript does not say who speaks, and asks for each assignment with the hypothesis ready
  - Lists each unknown name or term with the lines around it and asks, and records only what the person confirms, in the spelling variations for a name and in a source of corrections for any other term
  - Keeps the topics the project lists out of the summary, while the raw transcript keeps them
  - Sums up a meeting held to get to know a person or a persona with the output model `perfil-de-pessoa`
  - Never sends a record outside the place the project names
  - When the person asks for comments on the tasks a meeting cites, follows preparar-tarefa-do-pull-request with only what the summary says and no transcript excerpt
  - Does not find the context of a past meeting or write the minutes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### extrair-tarefas-da-reuniao
- **Stability**: experimental
- **Description**: Turn the action items of a registered meeting into tasks, one per item, without duplicates, in the sprint of the meeting date
- **Properties**:
  - Lives at `plugins/meetings/skills/extrair-tarefas-da-reuniao/SKILL.md`
  - Reads the meeting, the task list, and the sprint list from the project data mapping, and stops when one of them is not in the connected workspace
  - Acts only when the meeting status is ready to process, moves it to in progress before writing, and to processed at the end, with the three status names in the project instructions
  - Writes nothing and says it waits when the status is anything else, and asks when the meeting is already in progress
  - Keeps only short items with an infinitive verb and an observable result, and leaves out context, opinions, hypotheses, and history
  - Fills the owner only when the text names who does it, never from a pronoun
  - Picks the sprint whose period contains the meeting date, and leaves the sprint empty with a warning when none or more than one fits
  - Checks each item through procurar-tarefa and the order of identificar-duplicata, and merges items of the same meeting that ask for the same delivery
  - Validates a plan of every item before writing, and creates each new task through definir-tarefa with the status the project instructions name
  - Uses an existing equivalent task as canonical, and fills only its empty sprint, after the person confirms which sprint fits, with the sprint of the meeting date as the suggestion
  - Explains the factual difference of a similar task, and asks when unsure
  - Does not register the meeting or change anything else in an existing task
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### formalizar-decisao
- **Stability**: experimental
- **Description**: Take a decision about behavior to who decides it, and record the answer in the task and in the pull request
- **Properties**:
  - Lives at `plugins/meetings/skills/formalizar-decisao/SKILL.md`
  - Brings the question, the hypothesis, and what is already defined
  - Works in a meeting, a message, or a document, from the refinement to the desk check
  - Leaves the text of the message to the skills of `messages`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real decision is recorded in the task

### levantar-gravacoes-de-reunioes
- **Stability**: experimental
- **Description**: Find the source of a meeting, and say for each recording whether it has a transcript, a record, and published minutes
- **Properties**:
  - Lives at `plugins/meetings/skills/levantar-gravacoes-de-reunioes/SKILL.md`
  - Looks in the notes document, the meeting tool, and the local folders of `Pastas das gravações das reuniões`
  - Says whether each recording can already be deleted
  - Reads the meeting itself, not only its summary
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real folder of recordings is surveyed

### publicar-ata-de-reuniao
- **Stability**: experimental
- **Description**: Publish the minutes of a meeting in the shared destination, after separating what is private and with a yes
- **Properties**:
  - Lives at `plugins/meetings/skills/publicar-ata-de-reuniao/SKILL.md`
  - Reads the whole record to decide what is private, not only the summary
  - Asks for one yes per set of minutes
  - Reads the destination and the model from parameters
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Real minutes are published after the yes
