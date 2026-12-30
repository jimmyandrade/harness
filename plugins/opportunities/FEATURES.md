---
locale: en
---

# opportunities

Skills of the `opportunities` plugin, for opportunities: fairs, public calls, events, applications, tickets, classes and courses, and the physical contact points that come from them. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### acompanhar-edital
- **Stability**: experimental
- **Description**: Track open calls on the web: the selection result of an open call the person applied to, and the next open call of the same opportunity
- **Properties**:
  - Lives at `plugins/opportunities/skills/acompanhar-edital/SKILL.md`
  - Is called by the person or by another skill, such as procurar-inscricao, and searches the web for the applicant's name in quotes, in each variation from definir-grafia
  - Finds the opportunity, attachment, and stage data sources in any connected data source by parameters or by searching, proposes or records a found name, and asks once whether to point to, create, or skip a missing data source or property, never creating one itself
  - Reuses what the conversation already read, including through procurar-oportunidade, and maps again only after a data source or property changed with the person's confirmation
  - Requires the opportunity to exist, through procurar-oportunidade or criar-oportunidade, before following it
  - Takes domains from the opportunity first (edition and group links, attachments, and the opportunity map page), completes them with the maintainer, the platform used to apply, the official gazette, and the confirmation email, and weighs the monitored-domain parameter as priority, fallback, or exclusive
  - Decides on a new domain through a decision tree, then by asking or by deciding and explaining, and adds the rule to the tree
  - Reads each document found and reports the standing, including honorable mention, and any deadline to act, leading with a deadline of one or two days or one already past
  - Writes one attachment per link and one stage per date, split by day, period, or module for an execution, tells simultaneous stages apart by time and place, keeps an extended date visible as replaced next to the new canonical one, and moves only the stage that changed
  - Searches the next open call and hands it to criar-oportunidade, in the same opportunity group when the business groups editions
  - Hands the recurring search to definir-rotina with a window predicted from past editions of the group, or by a heuristic with a parameter, tighter than a short response deadline, and records the actual result date as history
  - Where the environment supports it, watches the results page by diff, and reads only what changed, also when a diff arrives as input
  - Never changes the opportunity page itself; a mapped inscription list changes through definir-inscricao
  - The name follows `docs/adr/0022-name-the-open-call-skill-after-the-edital.md`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### acompanhar-itens-do-ponto-de-contato
- **Stability**: experimental
- **Description**: Follow what the business takes to a contact point, from preparation to return
- **Properties**:
  - Lives at `plugins/opportunities/skills/acompanhar-itens-do-ponto-de-contato/SKILL.md`, at version 0.2.0
  - Creates one line per unit and checks it on the way out, at setup, at teardown, and on return
  - Reports right away each item forgotten, left behind, or not returned

### analisar-regulamento-da-oportunidade
- **Stability**: experimental
- **Description**: Read the manual, rules, public call, and contract of an opportunity
- **Properties**:
  - Lives at `plugins/opportunities/skills/analisar-regulamento-da-oportunidade/SKILL.md`, at version 0.6.0
  - Delivers three lists, in order: what the business must do, what the text does not say, and what the sources contradict
  - Warns about the setup window as soon as it reads it

### consultar-responsavel-pela-oportunidade
- **Stability**: experimental
- **Description**: Ask who is in charge of an opportunity what the rules do not say and the logistics need
- **Properties**:
  - Lives at `plugins/opportunities/skills/consultar-responsavel-pela-oportunidade/SKILL.md`, at version 0.5.0
  - Asks only what the records of the organization do not answer yet
  - Records the answer in the opportunity, the contact point, and the notes of the group

### criar-oportunidade
- **Stability**: experimental
- **Description**: Register an opportunity that does not exist yet
- **Properties**:
  - Lives at `plugins/opportunities/skills/criar-oportunidade/SKILL.md`
  - Stops when procurar-oportunidade finds the same edition
  - Reads the opportunity list and its property names from the data mapping of the project, stops before creating when the title, the date, or the required group is missing from it, and lists at the end each value that has no property, with a suggestion to add it
  - Writes the title as edition name, date with the weekday, city, then group, and writes the interval on the edition date
  - Rejects a date before `Data mínima da edição`, which defaults to `Data de fundação do negócio`; both are YYYY-MM-DD in the project instructions, and both empty means no limit
  - With `Considerar grupos de oportunidades` at `sim`, links the edition to one existing group and leaves creating or correcting that group to definir-grupo-de-oportunidades; with `não`, registers the edition without a group
  - Puts edition-specific facts, such as place, hours, price, form, and vacancies, on the edition
  - Relates a profile on the edition only when that account belongs to that edition
  - Does not create an opportunity page for selection, registration, an edital, or a call
  - Does not write the poster in the page body
  - Checks that the edition year is covered by a cycle, creating the next cycle without duplicating and asking when the year is uncertain, and never promotes a past event to the future
  - Titles the offer without saying it belongs to the business, keeping one canonical opportunity for several candidates
  - Hands the visitor ticket, the exhibitor fee, the links, the venue, the e-mail label and the participation-by-day rule to preencher-propriedades-da-oportunidade, writing its values in the same save as the edition
  - Always fills the schedule of the edition through definir-cronograma in the same registration, whether or not the business takes part, and shows the steps saved and the milestones the source does not date
  - Hands the published programme to definir-cronograma and the review of an edition that already exists to revisar-oportunidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses reviewing the edition, the group, the schedule, checking whether the opportunity exists, organizing the participation, registering someone, creating a task, and reading an image

### criar-ponto-de-contato
- **Stability**: experimental
- **Description**: Create the page of a physical contact point from an existing opportunity, and fix the number, cycle, visual order, status, start, or occupied space of a point that already exists
- **Properties**:
  - Lives at `plugins/opportunities/skills/criar-ponto-de-contato/SKILL.md`
  - Searches both lists for the name, uses an existing point instead of creating a second one, asks when several match, and sends a missing opportunity to criar-oportunidade
  - Links one opportunity and the relations the data mapping requires, and leaves a missing group to definir-grupo-de-oportunidades
  - Numbers the title by the highest number found in the point names plus one, not by the visual order alone, and writes the same number in the visual order
  - Fills the cycle with the period that contains the start date, because a point without a cycle disappears from the quarterly view
  - Starts the status at "Não iniciada" unless the person says another, and does not move it for a confirmed participation, a reservation, or a pre-production mention
  - Writes the start only from a date the person said or the opportunity confirms, treats a provisional reservation as no date, saves the date and time when the opening time is known, saves a single date when there is no time, and says when the start stayed empty
  - Fills a missing cycle and an empty visual order without asking, renumbers a repeated number without asking, and asks which status applies when the date has passed and the status is from an earlier phase
  - Links without asking the already-launched expenses that cite the event but have no touchpoint, and says which ones
  - Links the touchpoint to the page of each occupied space, such as the stall, in the space list of the venue company, registers a missing space through definir-local-fisico, links both spaces when the place changed during the edition, and states the limitation instead of creating structure when the data mapping has no such list
  - Records on the touchpoint of the edition, in a dated comment, what the organization agreed, such as space, price, payment deadline, and a rule like no clothing rack, in the same round it is read, so nobody has to reopen the chat
  - Reads the WhatsApp chat up to its first message before calling the history incomplete, asks for an export only of what WhatsApp Web does not show, and says which editions have no source
  - Writes the event date in replies with the weekday, formatted from the YAML mapping under Parâmetros de configuração
  - Leaves the planning, the calendar event, and the trip to organizar-ponto-de-contato and definir-viagem
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the opportunity, planning what is left to organize, writing the calendar event, organizing a trip, and creating a task

### definir-grupo-de-oportunidades
- **Stability**: experimental
- **Description**: Create, review, or correct the canonical group of an opportunity
- **Properties**:
  - Lives at `plugins/opportunities/skills/definir-grupo-de-oportunidades/SKILL.md`
  - Reads `Considerar grupos de oportunidades` from the project instructions, and with `não` says the business does not use groups and stops
  - Reads the group list, the opportunity list, and their property names from the data mapping of the project, and stops before creating when the group title or the edition group is missing from it
  - Keeps the group title free of year, edition number, and date
  - Searches title, canonical name, aliases, organizer, venue, profile, and event family before creating a group, and asks when the match is uncertain
  - Puts recurring workshops of one organizer under one group, and leaves a program with its own audience in its own group
  - Relates an official social profile on the group
  - Turns a dateless page in the opportunity list into a group, and archives that page only after the stable facts are copied
  - Links the dated editions that have no group, for a business that starts considering groups
  - After linking an edition, checks for a duplicate group, relinks to the canonical one, merges useful data, and asks before archiving the duplicate
  - Keeps a notes block on the group intact, and lists at the end each value that has no property to go to
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the edition, checking whether the edition exists, organizing the participation, registering someone, creating a task, and reading an image

### definir-inscricao
- **Stability**: experimental
- **Description**: Define a registration, including one that is not in the list yet
- **Properties**:
  - Lives at `plugins/opportunities/skills/definir-inscricao/SKILL.md`
  - Reads the registration list, its property names, and its status options from the data mapping of the project, stops before creating when the edition, the status, who made it, or the person or company is missing from it, and lists at the end each value that has no property
  - Updates one registration, and creates the row when the person sends a registration that is not there and the message or photo already names who made it and for which person or company
  - When a message or a completed-order photo confirms that participation, or the person states that the registration was made or confirmed, sets the status to the confirmed option
  - Celebrates after the status is saved, and does not stop at the celebration
  - When more than one registration matches and no page was named, names each and asks which to change before celebrating that confirmation
  - Leaves the other registrations of the event unchanged
  - On an existing row, changes only the named property, attaches the confirmation photo to the receipts in that same write, and does not fill the confirmation date unless the person states it
  - When the person states the day they sent the registration, writes that day and does not ask for the hour
  - Spells names through definir-grafia
  - Keeps a contested refusal on the registration as in contestation, proposes creating the option when missing, leaves the opportunity as not selected until the organization decides, and records the outcome in a dated comment
  - Sets lost when the registration could not be completed and not selected when it was sent and not chosen, waitlist included
  - Separates the deadline to confirm interest from the deadline to pay across every source, never invents a date, and does not call a participation safe without one unless it is confirmed and paid
  - Turns a pasted form into an in-progress registration whose body holds the form, never the opportunity body
  - Keeps a positive conversation as in progress until an operational confirmation, and points to the negotiation in the notes
  - Stores the order number and the registration code in separate properties, looks up the participant before creating, and attaches closing evidence to the opportunity
  - Does not put the photo in the page body, and does not decide whether a task exists
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses only celebrating without saving, only looking up who registered, and deciding whether a task exists

### definir-recurso-de-aprendizado
- **Stability**: experimental
- **Description**: Keep a class in the list of learning resources and on Google Calendar, linked to the opportunity
- **Properties**:
  - Lives at `plugins/opportunities/skills/definir-recurso-de-aprendizado/SKILL.md`
  - Stores the class as a page in the list of learning resources, linked to the opportunity, for the transcription and the notes
  - Keeps that page in sync with the event on Google Calendar
  - Searches the calendar by title variations before saying the resource is not registered
  - Creates or updates the page from the event's date, times, title, location, meeting link, and description
  - Links the page to the canonical opportunity or group when the relation is clear
  - A class may be online or in person, and the difference waits for what the person teaches
  - Leaves the day or week lookup to procurar-agenda, and the calendar event to definir-agenda
  - Writes the weekday beside each class date in replies and descriptions, after checking it against the event date, time, and time zone, and keeps Data e hora as a valid start and end
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the day or week lookup, creating or changing the Google Calendar event, registering the opportunity, organizing the contact point, and creating the task

### garantir-ingresso
- **Stability**: experimental
- **Description**: Get the ticket of an event on the ticket platform, free or paid, through the integration or the browser
- **Properties**:
  - Lives at `plugins/opportunities/skills/garantir-ingresso/SKILL.md`
  - Looks for the event in the calendar and for an earlier registration first
  - Leaves the sale of tickets to `abrir-vendas-na-tiqueteira`
  - Leaves the record of the registration to `definir-inscricao`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real ticket is taken

### inscrever-na-oportunidade
- **Stability**: experimental
- **Description**: Fill in the registration or the form that the organization of an opportunity asks for
- **Properties**:
  - Lives at `plugins/opportunities/skills/inscrever-na-oportunidade/SKILL.md`, at version 0.8.0
  - Takes the data of the business from the registry, and leaves identity data for the person to type
  - Before every sign-up, reads the assets in use in the brand's exhibition setup and the exhibition policy, and creates the policy when there is none
  - Asks the organization only for permission to bring the brand's own furniture, and checks by itself whether it fits the space
  - Shows everything filled in and sends only after a yes

### organizar-ponto-de-contato
- **Stability**: experimental
- **Description**: Plan and organize a physical contact point of the business, including a pop-up store
- **Properties**:
  - Lives at `plugins/opportunities/skills/organizar-ponto-de-contato/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Previous name: organizar-feira
  - Treats a fair as a physical contact point when it is the business's real participation
  - Leaves a meeting or a review with an organization to definir-agenda, and does not create a contact point on the agenda from an approved opportunity until the participation days are confirmed
  - Keeps on the agenda only the participation days the person confirmed or wanted, and removes or cancels a wrong-day event when the person corrects it
  - Prefers one event per confirmed day of the same opportunity, marks the title with the day position, and uses an all-day event or a range only for a continuous trip or a long occupation
  - Writes a contact-point event on the calendar of `Agendas` whose purpose is contact points, or the default calendar, ignores a calendar whose use is `ignorada` even when history still names it, records the contact point scope and the canonical page in the description, migrates an event from another editable calendar and cancels the old one, and when the old calendar cannot be edited creates the equivalent event and says the duplicate must be removed manually
  - Treats Pontos de contato as the canonical order and number, does not split an event only because the calendar title number differs, updates that title after the other identifiers match, and asks before renaming when the match stays ambiguous
  - Reads the editable calendar and the removed calendar from the YAML mapping under Parâmetros de configuração
  - Leaves creating the page of the point and fixing its number, cycle, visual order, status, or start to criar-ponto-de-contato
  - Leaves organizing a trip to definir-viagem
  - Leaves the closing, the settlement with the partner and the cash closing to fazer-fechamento
  - Treats contact points as one list and opportunities as another
  - When a reminder names that point, asks which contact point and which opportunity, and does not leave those relations empty
  - Does not invent the page or create a second one with the same name
  - Does not copy the reminder's day onto the contact point or the opportunity dates
  - Does not write the task title, the deadline, or the definition of done
  - When the person asks what is left to organize, lists open linked tasks and gaps already on the pages, orders them by the event date, states that date with the weekday, and does not create tasks in that reply
  - Does not ask the person to name the skill
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the opportunity, checking whether the opportunity already exists, organizing a trip, writing the task title, the deadline, and the definition of done, checking whether the task exists, and registering someone

### preencher-propriedades-da-oportunidade
- **Stability**: experimental
- **Description**: Fill the properties of an opportunity edition from what the source says
- **Properties**:
  - Lives at `plugins/opportunities/skills/preencher-propriedades-da-oportunidade/SKILL.md`
  - Reads the property names from the data mapping of the project, and writes in the same save as the edition when criar-oportunidade calls it
  - Does not treat free entry for a restricted audience as the visitor ticket or the exhibitor fee
  - Fills both numeric fee fields when the fee varies by 1 or 2 days, uses the text field only for variable or conditional fees, and never writes the fee in the body
  - Replaces a generic link with the specific ticketing page, and leaves the registration link empty without a URL
  - Hands the venue and its locality to definir-local-fisico instead of creating them
  - Writes the full name of the edition e-mail label, under the group label, from the registration on
  - Writes the participation-by-day rule only from a source of this edition, cites it in a dated comment, counts a form that only offers every day as requiring every day, and leaves the rule not informed without a source
  - Never copies the rule from another edition, and gives it to the group only when the organization says it holds for every edition
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the edition, reviewing the body, creating the group, and registering the brand

### procurar-inscricao
- **Stability**: experimental
- **Description**: Answer who registered, whether the registration is confirmed, or whether a ticket was withdrawn
- **Properties**:
  - Lives at `plugins/opportunities/skills/procurar-inscricao/SKILL.md`
  - Reads the registration list, its property names, and its status options from the data mapping of the project, and searches it in the title and in the notes
  - Names each person in the note and does not answer yes for the whole event
  - When several registrations match one event, says the answer depends on which withdrawal is meant, with status, date, and page link for each
  - Treats a pre-registration as neither approval nor withdrawal, follows procurar-email when an email is needed, suggests acompanhar-edital, and points to the other contact channels with the organizer
  - Treats the participant and the person who recorded the row as different people
  - Searches every form of a name through definir-grafia, and uses the correct spelling only in the reply
  - When the person states that the registration was made or confirmed, follows definir-inscricao so the celebration comes with the saved status
  - Shows the code, the order number, the amount, and the receipt when the record has them, unless a parameter hides them
  - Does not decide whether a task exists, and does not create, edit, or complete the registration
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses deciding whether a task exists, and creating, editing, or completing the registration

### procurar-oportunidade
- **Stability**: experimental
- **Description**: Check whether an opportunity already exists before another skill creates it
- **Properties**:
  - Lives at `plugins/opportunities/skills/procurar-oportunidade/SKILL.md`
  - Reads the opportunity list and its property names from the data mapping of the project
  - Searches a fragment of the edition name in the title and in the name variations, with a direct query and a semantic search
  - Treats the same name on another date as another edition
  - When one edition matches, shows the title, the date, and the link, and a confirmed order continues to definir-inscricao in that same reply
  - When several might match, lists them and does not pick
  - When none match, says it does not exist, links the list, repeats the name, the date with the weekday, and the place, and does not create it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the opportunity, organizing the participation, creating a task, and reading an image

### projetar-layout-de-feira
- **Stability**: experimental
- **Description**: Design numbered layout options for a fair the business organizes or quotes, dividing the floor plan into stalls of equal area and visibility
- **Properties**:
  - Lives at `plugins/opportunities/skills/projetar-layout-de-feira/SKILL.md`
  - Asks for the technical floor plans and confirms in one question what the plan does not show, such as pillars, balcony, toilets, spans, aisles, entrance, and the area variation threshold
  - Reads the fair from the contact points, then the opportunities, then the request, and the number of stalls from the opportunity, asking when it is missing or zero
  - Takes the number of racks, tables, and chairs per exhibitor from the project parameters, and reads which rack and table are the standard from the exhibition policy and the fixed assets
  - Returns options A, B, C with strategy, stalls, balcony, aisle flow, facing, islands, feeling, visibility, and entrance reading, and offers the images
  - Checks every option with validar-layout-de-feira before delivering
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses checking a ready map, choosing a stall as an exhibitor, and hanging pieces on the rack

### prospectar-feira
- **Stability**: experimental
- **Description**: Read an invitation to a fair or an offer of a stall, research the fair on the web, judge whether it fits the brand, and list the fairs of a city and period
- **Properties**:
  - Lives at `plugins/opportunities/skills/prospectar-feira/SKILL.md`
  - Researches the fair by its name, dates, city, and organization only, and never searches the name, phone, or email of the contact
  - Treats two dates for the same fair as two editions first, and asks the person only when neither explanation holds
  - Compares the contact's description of the brand with the positioning in the project instructions, and puts the correction before the other action points
  - Ends an offer with the action points, each with the skill that fulfills it, and records nothing before the person agrees to take part
  - Registers an offer of a known group to monitor, and leaves the decision until the current edition is over
  - Asks how the organization treats the segment of the brand only when the project says which segment fairs confuse with it
  - Answers a question about a city and period from the database and from the web, with dates, place, entrance, exhibitors, application, and source
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### prospectar-oportunidades
- **Stability**: experimental
- **Description**: Prospect new opportunities, such as fairs, open calls, and events, in the right place: the active trip's destination, the highest-priority location, or the headquarters
- **Properties**:
  - Lives at `plugins/opportunities/skills/prospectar-oportunidades/SKILL.md`
  - Is called by the person or by a routine from definir-rotina, and reads the business model canvas and the playbook of fitting opportunities from the project instructions
  - When the canvas or the playbook is missing from the parameters, searches the connected workspace and suggests what it found; with nothing found, proposes creating the page through an interview and saves it only on the person's yes; a routine run without both pages does not prospect
  - Picks the target location from a trip inside the active-trip window, then the highest-priority location, then the headquarters, and does not search a vetoed location
  - Orders opportunity groups by search priority, smallest number first, and treats an empty priority as none, never as high
  - Stops at the parameters that cap candidates and web searches per run, and says what is left for the next run
  - Requires a dated source with the year, and skips a weak source, a bare social profile, and a link from another city or event
  - Hands the existence check to procurar-oportunidade and the registration to criar-oportunidade, and leaves the human decision to the person
  - For a multi-day opportunity on a trip, registers only the days in common with the trip, without the fair days, through sincronizar-cronograma
  - Asks whether the person accepts, then offers criar-ideia-de-conteudo, definir-tarefa, and definir-inscricao
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### revisar-inscricoes
- **Stability**: experimental
- **Description**: Review the registrations in opportunities, move each one forward on the Kanban when there is proof, and flag what is missing
- **Properties**:
  - Lives at `plugins/opportunities/skills/revisar-inscricoes/SKILL.md`
  - Reads the registration list, its property names, and the status options from the data mapping of the project, and stops when the list is not in the connected workspace
  - Scans the list from the most behind status to the most advanced one, or reviews only the registration the person points to
  - Checks the related edition, who registered, the participants, the send date and time, the receipts, and the confirmation date that each status requires, and whether the row follows the registration model
  - Moves a registration forward one Kanban column at a time, only with proof such as a receipt, an email, a conversation, or the contact point of the edition, and writes the status through definir-inscricao
  - Never invents a date, time, person, or receipt, and comments what is missing and mentions who registered, without repeating a request already commented
  - Leaves a registration with an error or in dispute for the person to decide
  - Moves a registration to not selected when the organization's result shows no spot, and only after a confirmed refusal when it was in dispute
  - Delivers the report in the output model relatorio-de-inscricoes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering, creating a new registration, and answering who registered

### revisar-oportunidade
- **Stability**: experimental
- **Description**: Review the content, body, and notes of an edition that already exists, keeping the notes block and the callout and moving each fact to the right property
- **Properties**:
  - Lives at `plugins/opportunities/skills/revisar-oportunidade/SKILL.md`
  - Requires the edition to exist, through procurar-oportunidade or criar-oportunidade
  - Keeps an existing notes block, meeting, transcript, or summary on the edition intact, and may copy a supported fact into a property
  - Leaves a property empty and records the pending item in the curation notes when the block does not support the value
  - Preserves a guidance callout on the page and warns before finishing when it is missing and the person asks to organize the body
  - Turns body content actions into ideas and dated tasks, and asks when the date is not safe
  - Writes the strategic reading of fit as a permanent synthesis in the curation notes, without a checklist
  - Writes an incident as a dated comment on the edition, one comment per fact
  - Completes the schedule of the edition through definir-cronograma when it is empty or misses a dated milestone, and keeps the source in the comment and the date in the step
  - Writes dates in the reply with `Formato da data com dia da semana`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the edition, the group, or the programme, signing up, and creating a task

### validar-layout-de-feira
- **Stability**: experimental
- **Description**: Check a fair layout, designed by the business or received as the organizer's map, against the floor plan, the organizer's rules, and the stalls already used
- **Properties**:
  - Lives at `plugins/opportunities/skills/validar-layout-de-feira/SKILL.md`
  - Checks an organizer layout against five criteria: equal visibility, nobody behind a pillar, equal area within the threshold, balcony in line with the parapet, and a presentation-ready answer
  - As an exhibitor, gathers the stalls of past editions of the same opportunity group, the organizer's rules from the negotiation, and the measures of what the business takes
  - Returns a table per stall with measure, fit, pillar, rule, past use, and verdict, treats a forbidden rack as a veto, and keeps a rule still to be confirmed as pending
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses designing the layout, booking or paying the stall, and recording the negotiation
