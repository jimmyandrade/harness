---
locale: en
---

# data

Skills of the `data` plugin, for data: duplicates, merging records, facts at the source, data sources, attachments, and the text of images, audio, and video. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### anexar-arquivo
- **Stability**: experimental
- **Description**: Attach a local file to a destination, such as a web page, a form, or a portal, after checking what the file shows
- **Properties**:
  - Lives at `plugins/data/skills/anexar-arquivo/SKILL.md`
  - Has the script `serve_local_files.py`, which serves a folder to the origin of the page
  - Leaves Notion to `anexar-arquivo-no-notion` and WhatsApp Web to `anexar-arquivo-no-whatsapp`
  - Checks that the attachment is in the destination
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real file is attached to a web form

### anexar-arquivo-no-notion
- **Stability**: experimental
- **Description**: Attach a local file to a Notion page without deleting what is there, and set a photo as icon and cover
- **Properties**:
  - Lives at `plugins/data/skills/anexar-arquivo-no-notion/SKILL.md`
  - Has the scripts `attach_files.py`, `attach_to_body.py`, and `set_icon_and_cover.py`
  - Asks before it puts files in the page body, when the database seems to have no files property, and compares each one with what Notion gives back
  - Reads the page afterwards to check that the old and the new attachments are there
  - Used by the skills that record expenses, clothes, products, and opportunities
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real receipt is attached to a page that already has one

### definir-fonte-de-dados
- **Stability**: experimental
- **Description**: Describe a business data source with a JSON Schema and a separate Notion mapping, mark legacy fields, and create a new database in the right place
- **Properties**:
  - Lives at `plugins/data/skills/definir-fonte-de-dados/SKILL.md`, with the rules that left the project instructions, as ADR 0029 decides
  - Keeps logical names in the schema and the business names in the mapping, as ADR 0001 decides, in the business harness and never in the core
  - Has a core skill stop before writing when a required concept is missing from the mapping, and list a missing optional one at the end without writing it in the page body
  - Marks a legacy field with `deprecated`, a `legacy_` key, `x-replaced-by`, and `x-migration`, writes no new data to it, and deletes it only with the person's yes
  - Gives a new property a name that says which value it holds, such as the date that the answer was sent and not only the date, with one meaning per property
  - Creates a new Notion database straight in the teamspace, or private for the person to move when the tool only creates it inside a page
  - Sends the link of the created database, also in the request to move it and in every answer that cites it
  - Delivers a new or fixed database formula whole, naming repeated values with `lets`, and says when it was not run
  - Shows the weekday next to each date that a formula displays, in the language of the project
  - Keeps the text that a formula writes, separators included, within the vocabulary of the project
  - Puts the place that a formula title shows in parentheses, with the venue name, the city, and the state
- **Test Criteria**:
  - [x] The skill is present at that path

### identificar-duplicata
- **Stability**: experimental
- **Description**: Check for an equivalent record before creating one, and point at the existing record
- **Properties**:
  - Lives at `plugins/data/skills/identificar-duplicata/SKILL.md`
  - Registers a person with a partial name, without a surname, only with an identifier that tells them apart, and otherwise records them as a cited contact in a dated comment
  - When the data mapping of the project describes the list, reads the property names from it
  - Runs when the person searches or tries to register a new record, including when another skill asks for the check
  - Searches the name as written, plus alternative names and different spellings: acronyms, nicknames, former names, and the name with and without an edition or year
  - When one equivalent exists, points at that page as the existing canonical record
  - Includes alias, name variation, and spelling fields the source already stores, and treats do-not-confuse-with as a different record
  - Opens each possible match and compares official site, locality, dates, organizer, and social profiles when the page has them
  - When two records of the same item already exist, the reply is a diff of what each page brings, including a field filled on one side and empty on the other, and it does not name a canonical record
  - When similar names are confirmed as different entities, keeps each entity on its own canonical record and writes Não confundir com immediately when the list already has that property or an equivalent
  - Follows a fixed order for a new item or a conflict: search the main name and the variations, compare the official link when it applies plus dates, place, and profiles, hand a duplicate to mesclar-registro, link a lookalike in Não confundir com, update Variações de nome in the standard format, and record a permanent difference in the disambiguation text with a time-bound fact in a dated comment
  - Asks before saving when the pages to link are uncertain, and when a minimum disambiguation property is missing warns, proposes creating it, and does not treat the disambiguation as ready
  - On every comparison of similar records, says whether Não confundir com exists, relates confirmed different records before finishing when that relation exists, and after authorization creates the relation and only then records the link
  - Keeps a name variation for forms of the same canonical record, puts a permanent difference in the disambiguation text, links distinct records in Não confundir com, and puts a time-bound fact in a dated comment
  - Compares two records whenever they raise doubt and, once confirmed distinct, links each one to the other, keeping the links already there, with dated comments on both pages for the difference and for the property change
  - Escapes the dollar sign in those comments, as in `R\$ 30,00`, rereads each one, and fixes a truncated text, a value, or a mention that did not survive
  - Creates the relation without asking when the skill of the entity orders it, as a self-relation of the list
  - Keeps that permanent context out of name variations and out of spelling
  - Leaves a social profile link to definir-perfil-social, and leaves the canonical choice of duplicates to mesclar-registro
  - When one social profile exists, still searches the list of people for another record of the same person, reports the diff, and does not treat Não confundir com as the separator of that duplicate
  - Does not ask the person to name the skill
  - Does not create, merge, delete, lock spelling, or pick among similar records
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses consolidating names, deleting, creating the record, locking spelling, and choosing among similar records

### levantar-fatos-na-fonte
- **Stability**: experimental
- **Description**: Gather at the source the facts of a case or a process before stating them
- **Properties**:
  - Lives at `plugins/data/skills/levantar-fatos-na-fonte/SKILL.md`
  - Opens the tool, the code, and the conversation of the team
  - Separates what is confirmed from what depends on a person
  - Used by who investigates a problem or writes an article
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real case is written with each fact and its source

### mesclar-registro
- **Stability**: experimental
- **Description**: Consolidate records already identified as the same item into one canonical record
- **Properties**:
  - Lives at `plugins/data/skills/mesclar-registro/SKILL.md`
  - Runs after the records are already the same item, and leaves the existence check to identificar-duplicata
  - Routes skill handoffs from the first step in a flowchart
  - Treats two person records of the same person as the same item even when only one social profile exists, and does not use Não confundir com to separate that duplicate
  - Refuses similar names that are not the same entity, and leaves each entity on its own canonical record
  - Leaves the disambiguation relation to identificar-duplicata, and a social profile link to definir-perfil-social, and does not leave that correction only in the chat
  - Picks one canonical record, preferring a correct official link and then the record with more filled data
  - Keeps the canonical name in the title and records a previous name, nickname, wrong spelling, or ambiguous form in the variation property the database already has, without deleting existing items
  - Uses the variation property the data mapping of the project names for the list, or the variation field the list already has
  - Warns and proposes the variation property when it is missing, and adds the previous name when a recent rename left that field empty
  - Is triggered by a plain rename of an existing record, with no merge, and adds the previous name to the variation property before the rename counts as done
  - Records every rename in the same pass as a dated comment on the page, with the previous name, the new name, and who asked, next to the previous name in the variations, without asking first and without counting the rename as done before the title, the variation, and the comment are written
  - Records a name the person used by mistake for another record as a variation of the right record, with a note of the confusion, and tells the confusion in the dated comment without creating a record for it
  - Before copying, the reply is a diff of what the canonical page brings and what each duplicate brings, marking what only one page has and what conflicts
  - Copies onto the canonical record any property or relation that only a duplicate has and that does not conflict
  - Deletes the duplicate only when the person ordered it, after every property and relation merges safely; a conflict returns a diff and waits for which value is canonical
  - In the lists `Listas que excluem a duplicata reconciliada` names, empty by default, deletes a reconciled duplicate instead of archiving it, after the useful data and relations are on the canonical record, and asks before deleting when that could lose information or the duplicate is uncertain
  - Sends a consolidated supplier company to definir-empresa for the responsible person, and does not leave that person only in a note or only in the owners relation
  - Records a retired value on the property the list already has for that, or in the page body
  - Does not check existence alone, create the record, lock spelling, register the disambiguation relation, or delete without an order
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses avoiding a duplicate, registering the disambiguation relation, creating the record, locking spelling, and deleting without an order

### procurar-fonte-de-dados
- **Stability**: experimental
- **Description**: Find in the connected workspace the database, list, or field that the project does not define, and look in the trash and the archive for an object that the first search does not find
- **Properties**:
  - Lives at `plugins/data/skills/procurar-fonte-de-dados/SKILL.md`
  - Named `procurar-antes-de-perguntar` before 2.0, and keeps that name as an alias. Its rules about asking the person went to the `responder-a-pessoa` output style, as ADR 0059 decides
  - Proposes a second search in the trash and the archive before saying an object does not exist, and restores nothing without the person
  - Finds the database, list, or field another skill needs when neither the project parameter nor the data mapping defines it, searching only databases and comparing their properties, as `procurar-banco-de-dados` did before it merged here; the old name stays as an alias
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A filled database parameter is used without a search
  - [x] A similar database name without the properties is discarded
  - [x] Two candidate databases make the skill ask and not choose
  - [x] With no active database, the trash and the archived ones are searched, or the person is asked if the tool cannot reach them
  - [x] No candidate database makes the skill ask or suggest creation and not create without a yes

### reconhecer-imagem
- **Stability**: experimental
- **Description**: Read what an image says and pass that text to another skill
- **Properties**:
  - Lives at `plugins/data/skills/reconhecer-imagem/SKILL.md`
  - Script `scripts/recognize.py` ships with the core, finds the project from `HARNESS_ROOT` or the working directory, and reads `Idiomas do reconhecimento` from its project instructions
  - On a machine with the repository and swiftc, runs recognize.py and reuses the compiled cache
  - In a session without a terminal, without that script, reads the image and does not run tesseract
  - When the script is present, does not read the image file itself
  - Reads the recognition languages from its `Idiomas do reconhecimento` parameter
  - Drops the phone and ad chrome, and does not treat a stray syllable as a name
  - Passes text to the next skill without another recognition pass; preserves originals as evidence for a financial entry
  - When the text has an edition name and a date, and the person did not name the next skill, passes that text to procurar-oportunidade without asking, then to criar-oportunidade when the edition is not found
  - Routes a note, receipt, bill, or transaction to lancar-despesa-da-empresa before treating a completed order as an event signup
  - When the reading is a completed or confirmed event order, passes it to definir-inscricao after the edition lookup, and does not write the registration itself
  - When the reading is a person or a social profile, passes it to definir-grafia and does not stop at the text
  - When the next skill is not in the conversation's skill list, delivers the text and asks whether to call that skill by name, without saying it is unavailable
  - Stops at the text only when the routing flow has no recipient and the person did not name the next skill
  - Does not register the opportunity itself, organize a fair, or create a task
  - Keeps the written or dictated command that accompanies the image as the operation's intent, separate from the reading, and hands both to the next skill
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering an entity, creating a task, and reading text that is already written
  - [ ] A receipt and the matching transaction reach the expense workflow without a written request to record them
  - [ ] A receipt with a dictated expense command reaches lancar-despesa-da-empresa with the requested operation intact

### transcrever-audio-e-video
- **Stability**: experimental
- **Description**: Transcribe a local audio or video file with the local Whisper, detecting whether it is installed and proposing the install only after the person says yes
- **Properties**:
  - Lives at `plugins/data/skills/transcrever-audio-e-video/SKILL.md`
  - Reads the model folder, the model file, the spoken language, the prompt terms, and the output folder from the project instructions
  - Detects whisper-cli, ffmpeg, and the model file, and asks before installing or downloading anything, saying what it downloads and that it is free and local
  - Never sends the file to an external service unless the person asks, and then says the file leaves the machine
  - Extracts the audio to 16 kHz mono wav in the output folder without touching the original, and runs whisper-cli with `-ml 0`, the language, the prompt terms, and txt and srt outputs
  - Reads the text before reporting, says that it does not identify who speaks and that proper names may be wrong, and keeps unclear passages out of a meeting record until the person listens
  - Hands the text to definir-registro-de-reuniao when it becomes a meeting record
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person
