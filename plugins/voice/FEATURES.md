---
locale: en
---

# voice

Skills of the `voice` plugin, for the tone of voice of a brand or a person: the vocabulary, the tone profile, and the text written in that tone. How they relate is in `README.md`, in this folder.

## Features

### classificar-estado-do-termo
- **Stability**: experimental
- **Description**: Decide the level, the context, and the tags of a voice-vocabulary term before it is registered
- **Properties**:
  - Lives at `plugins/voice/skills/classificar-estado-do-termo/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Rates a term on five levels: forbidden, strongly_discouraged, discouraged, allowed_with_care, and allowed
  - Reads the brand sources named in the project instructions before answering or writing. An ambiguous channel, audience, line, commercial intent, or situation waits for a question
  - Keeps a term that only fits one context on a middle level, with when. allowed and forbidden stay general rules
  - Adds tags to a context term of one speaker, event, or channel, reusing a tag already in the glossary, and keeps when as the rule in words
  - Treats an emoji and a combination as a term, and sends a cliche to forbidden with a scene to use instead of a synonym
  - Leaves the field check to validar-plano-de-vocabulario and the write to gravar-termos-no-vocabulario, and does not invent a term
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the term, checking the fields, writing brand text, and rating a term without the brand sources

### consultar-vocabulario
- **Stability**: experimental
- **Description**: Read the voice vocabulary by word and by whole expression, before writing or checking a text of the brand
- **Properties**:
  - Lives at `plugins/voice/skills/consultar-vocabulario/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Reads with the tags of who speaks, of the event, and of the channel
  - Does not register or correct a term, write the text, or decide the level of a term
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-vocabulario
- **Stability**: experimental
- **Description**: Register and update one or more voice-vocabulary terms
- **Properties**:
  - Lives at `plugins/voice/skills/definir-vocabulario/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Builds the plan for one language and hands each stage to classificar-estado-do-termo, validar-plano-de-vocabulario, and gravar-termos-no-vocabulario
  - Takes the language from the whole communication, not from the file at hand: an English e-mail goes to en, and an English word inside Portuguese text goes to pt-BR
  - Uses insert when the person is registering and does not name a mode, update when an existing term changes, and upsert when the batch does both
  - Keeps the sentence where each term appeared and shows it as the example before the yes
  - Sends a question about a missing term or its variations to procurar-variacao-de-termo
  - Leaves writing brand text to redigir-com-tom-de-voz, and does not invent a term
  - Stores a labeled before-and-after pair as two terms in one batch: the before phrase is forbidden and points at the after phrase, which is allowed
  - Shows every field it wrote itself, such as the description, the substitution, and the alternatives, exactly as it will be stored, in a code block, before it asks for the person's yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing or approving brand text, classifying a phrase, and inventing a term

### gravar-termos-no-vocabulario
- **Stability**: experimental
- **Description**: Search, test, and write voice-vocabulary terms
- **Properties**:
  - Lives at `plugins/voice/skills/gravar-termos-no-vocabulario/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Finds which terms of a plan are already stored in one call, with `lookup-terms` or the MCP tool `lookup_terms`, reading an expression of more than one word as a whole
  - Corrects a stored term by sending only the fields that change, reading the row before and after, and clearing a field only when the person asks
  - Searches the spelling before it writes, keeps a plural, a gender, and an accent as their own rows, and suggests the other forms without writing them
  - Asks for related terms before a new forbidden term is written, bringing a suggestion taken from the vocabulary with the row it came from, writing it only with the person's yes, and never inventing one
  - Runs `audit` after a forbidden term is written and proposes, from the vocabulary, a replacement for each example or alternative that now holds the term, checked with `classify-text` and written only with the person's yes
  - Tests a large or imported batch with a dry run before it writes, and fixes every problem the refusal lists in one pass
  - Reads and writes with `node node_modules/harness/vocabulary/dist/cli.js lookup`, `exists`, and `terms` when there is a terminal, and with the MCP tools `lookup_term`, `exists_in_text`, and `write_terms` when there is not
  - Imports a batch from another tool with `terms --file`
  - Deletes a row, or drops the tags of one, only after the person says which row goes: it reads the row first, tests with a dry run, keeps the row the delete returns, and clears a link first when another row still names the spelling, with `delete` or the MCP tool `delete_terms`
  - Checks the engine version with `version` or the MCP tool `get_version` of the local server against the version the project pins, and updates an outdated plugin or dependency before it reads or writes. It does not compare the version of a remote server
  - Stops without a terminal and without the MCP server
  - Creates the missing language file in the repository open in the session when `Glossário no repositório atual` is `sim`, and only in `Pasta do glossário` when it is `não`. That folder is the glossary, not the harness
  - Sends a question about a missing term or its variations to procurar-variacao-de-termo
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses rating the term, checking the fields, asking which variations exist, writing brand text, and inventing a term

### perfilar-tom-de-voz
- **Stability**: experimental
- **Description**: Profile how a person or a channel writes from a real sample and register the patterns in the glossary
- **Properties**:
  - Lives at `plugins/voice/skills/perfilar-tom-de-voz/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Profiles only on an explicit request, or when another skill has the tone study turned on in its parameters
  - Reads the sample from the source named in the project instructions and leaves out the messages of the requester and of bots
  - Extracts only patterns that repeat, and writes a short summary of the tone where the project instructions say
  - Can also read our side of the conversation, kept apart, and register every word of the sample instead of only the recurring ones, by two parameters that are off by default because of the cost
  - Never changes a term that is already registered because an old message used it
  - Registers the concrete patterns with `definir-vocabulario` under the tag of the person or channel, preferring small reusable terms to whole phrases
  - Records where the sample came from, and shows the requester what it derived
  - Uses a sentence from a private conversation only as an example in a private glossary, with placeholders, and never quotes it in another context
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing text, registering a loose term, and profiling without a request

### procurar-variacao-de-termo
- **Stability**: experimental
- **Description**: Say whether a term or its gender, number, or spelling variations are in the glossary
- **Properties**:
  - Lives at `plugins/voice/skills/procurar-variacao-de-termo/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Reads every form in one call with `node node_modules/harness/vocabulary/dist/cli.js lookup-terms`, or the MCP tool `lookup_terms` without a terminal, and stops without both
  - Says which forms are registered, with their state, and which are not
  - Suggests registering the missing forms and asks the state of each one, without writing
  - Sends the registration to definir-vocabulario
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering or updating a term, writing brand text, and inventing a form

### redigir-com-tom-de-voz
- **Stability**: experimental
- **Description**: Write, suggest, review, and rewrite brand text in the project's voice
- **Properties**:
  - Lives at `plugins/voice/skills/redigir-com-tom-de-voz/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Writes in the voice of the project that is open and reads that project's glossary, with `node node_modules/harness/vocabulary/dist/cli.js lookup` and `exists` when there is a terminal and the CLI is installed, and with the MCP tools when there is no terminal or the CLI is not available
  - Without a terminal and without the MCP server, reads the glossary only from a source the project instructions name, or stops
  - Reads the glossary with the tags of the speaker, the event, and the channel of the text, so a term of another context stays out
  - Writes the stored spelling of a case-sensitive term when a read reports case_matches false
  - Consults the vocabulary and this skill's voice rules before creating, writing, editing, reviewing, or replying, and waits when the context, the channel, the audience, the brand sources, the glossary, or the creative intent is missing
  - Uses each term as its level says: forbidden never, strongly_discouraged only on request or under the exception in when, discouraged only with the scene in when, allowed_with_care as when says
  - Keeps out a forbidden term, a generic phrase, AI-sounding text, and language the glossary marks as misaligned
  - Treats an emoji as a glossary term. Without a row, the copy waits
  - Replaces a cliché with the image, scene, action, effect, or situation in its description, and leaves rejected phrases out
  - Sends term registration to definir-vocabulario
  - Writes an external event title when the person asks, keeps the canonical name they already gave, and does not write the calendar event or lock the spelling
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses answering the person chatting with the AI, locking spelling, changing a content format, and assuming a customer, a piece, an opportunity, or commercial history

### validar-plano-de-vocabulario
- **Stability**: experimental
- **Description**: Check the fields of a voice-vocabulary plan before it is written
- **Properties**:
  - Lives at `plugins/voice/skills/validar-plano-de-vocabulario/SKILL.md`, in the `voice` plugin. The `core` also loads it until 2.0
  - Keeps categories English words in every language, translated by the Categorias parameter, and keeps the term and the notes in that language
  - Keeps the explanation of the word in description and the reason to use it in reason, without copying one into the other
  - Reports an expected field the person did not give as incomplete, and passes the Validação dos campos parameter as validation
  - Records who decided with an individual e-mail, never a shared role account, and keeps the history of a term in notes
  - Writes a placeholder, such as [link da tarefa], in place of a real link in the term and its examples, and keeps the address in source
  - Gives a term taken from a conversation the real sentence as its example, with a placeholder for names and personal data, and an adapted sentence when the glossary is not in a private repository
  - Refuses to write when the validation fails, and does not invent a field
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the term, rating it, writing it, and inventing a field
