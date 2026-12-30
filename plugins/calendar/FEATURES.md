---
locale: en
---

# calendar

Skills of the `calendar` plugin, for the calendar: events, guests, holds, the use of time, dates in text, and holidays. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### convidar-para-evento
- **Stability**: experimental
- **Description**: Invite a person or a group to a meeting, a show, a fair, or a launch, from the event in the calendar
- **Properties**:
  - Lives at `plugins/calendar/skills/convidar-para-evento/SKILL.md`
  - Reads the event before writing, and sends the invitation through the channels that reach the person
  - Sends only with a yes
  - Leaves the event to `definir-agenda` and the guest record to `definir-convidado`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real person is invited after the yes

### definir-agenda
- **Stability**: experimental
- **Description**: Create, review, alter, reserve, create demand, or sync a Google Calendar event
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-agenda/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Reads the list and property names from the data mapping of the project
  - Creates, reviews, or alters a commitment, opportunity, meeting, delivery, or commercial event on Google Calendar, the operational agenda, copying the name and time from the data source the person indicated
  - Before changing the title, time, date, place, or context of an event tied to an opportunity, a deal, or a contact point, reads the canonical page in the data source and prefers the structured property it already has
  - When the agenda and the data source disagree, uses the most reliable and most recent canonical source, keeps the opportunity's structured date and time as the base, lets an explicit correction prevail, and says what the agenda updated and what it refused
  - Delegates the real event type to definir-tipo-do-evento before creating, reviewing, or altering, and writes only a commercial meeting, an internal commitment, a deadline, or a delivery
  - Searches the agenda by name variations before creating, updates a probable existing event, and asks before creating another when the match is uncertain
  - Before creating or altering, reads the calendars whose use is `aposentada` in `Agendas`, warns when one still has an event, suggests moving it to the default calendar, and moves it there when the person asks to move. It does not write the new event on the retired calendar
  - Checks that Calendar Tools, Google Calendar, or an equivalent agenda tool is connected, active, and ready before concluding it cannot act, starts the connection when the tool is available but not ready, continues the original task once it is ready, and explains a failed connection before offering a manual alternative
  - Leaves the route for an opportunity, a contact point, a course, a call, a recurring edition, a task, travel, and cost or payment to definir-tipo-do-evento
  - Writes, recreates, migrates, or reviews a contact-point event on the editable calendar named by organizar-ponto-de-contato, and does not use the removed dedicated calendar
  - Does not classify opportunity, deal, and contact point on its own; that distinction lives in definir-tipo-do-evento
  - Leaves a reservation, a provisional block, a pending event, or a reminder to definir-reserva
  - Leaves a career reservation made before demand exists to definir-agenda-de-popstar
  - Copies an annual Google Calendar title from the record in the list of significant dates and leaves that record to definir-data-significativa
  - Reads the date-with-weekday format from the YAML mapping under Parâmetros de configuração, the first level-2 heading, outside the frontmatter
  - Writes the weekday beside each date in replies, summaries, tables, and descriptions, after checking it against the event date, time, and time zone, and keeps the structured calendar field valid
  - Leaves the production day, the reduced journey, and Saturday alternation to definir-jornada-de-producao, and records the reduced day and the reason in the event description when that skill says so
  - Leaves a trip itinerary to definir-viagem
  - Leaves a trip, mission, opportunity, or Cronograma item that has a date and no confirmed start and end to sincronizar-cronograma, unless the person states it as the plan for a named day
  - Leaves the guest list to definir-convidado
  - Does not invent a date, a time, or a duration
  - When the person states what happens on a named day, records those blocks without asking permission, as all-day blocks when no hour was stated
  - Asks for the departure hour of a confirmed trip and does not record it without one; for a trip not yet confirmed, offers a reservation at an approximate hour or for the whole day
  - Does not write health guidance, and sends a block that would erase one of the `Compromissos de vida` to definir-agenda-de-popstar
  - Leaves the opportunity, the fair, the course, the call for entries, the recurring edition, and the task with their own skills, and offers to create a missing opportunity without creating it
  - Leaves a question about what is already on a day or a week to procurar-agenda
  - Leaves the popstar agenda, reverse planning, and life protection to definir-agenda-de-popstar
  - Leaves time audit to revisar-uso-do-tempo
  - Leaves the learning-resource page, its transcription, and its notes to definir-recurso-de-aprendizado
  - Checks spelling with definir-grafia before the title, sends an external event title to the skill that `Habilidade de tom de voz` names, when there is one, with the canonical name, and puts the canonical page link, one sentence, and only useful search variants in the description
  - Writes a title that a person or an AI can search, with the most searchable canonical name, and with edition, date, city, and a short context when those help
  - Does not save a title that is only Reservado, Evento, Reunião, or Feira, and a provisional title may start with Reservado para or A confirmar when it also carries the canonical name
  - Asks whether a meeting is in person or remote before creating it, and creates a Google Meet link when it is remote
  - Does not ask the person to name the skill
  - Closes with a short summary, lists each event as created, altered, kept, removed, or provisional, and names the time zone used
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the production day, the day or week lookup, the popstar agenda, reverse planning, life protection, time audit, the body of work, a significant date, a trip itinerary, registering the opportunity, organizing the contact point, and creating a task
  - [x] Before saving, the skill delegates the event type to definir-tipo-do-evento

### definir-agenda-de-popstar
- **Stability**: experimental
- **Description**: Turn a named intention into career structure, plan backward from a milestone, confirm each commitment's sense, and protect life
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-agenda-de-popstar/SKILL.md`
  - Weighs each commitment with `Critério de sentido` from the project instructions
  - Turns a stated dream or objective into a milestone, commitments, responsible people, a duration, and completion evidence, and does not invent the person, the duration, or the evidence
  - Follows the popstar agenda, which turns intention into structure by combining the named segment, business, communication, money, health, affection, and rest so a career can last
  - Uses `Segmento` from the project instructions as the career segment, such as fashion or music, or the segment the person names
  - Turns a dream into a business through dates, commitments, processes, costs, and expected results, and keeps rigor distinct from perfection
  - Includes the `Atividades do segmento` of the project, and only what was named
  - Uses "Não faça uma peça de sucesso, faça história" as the sense criterion, confirms how each commitment supports history, positioning, revenue, learning, health, or important relationships, and does not invent that support
  - Records an investment of the person's own resources only with a hypothesis, a limit, a cost, a payback period, and a review criterion
  - Reschedules a commitment instead of dropping it, and after more than six months asks for a review of the block and a care action without writing health guidance
  - Organizes the next move for the career stage and prioritizes revenue and financial breath for authorial projects
  - Reads the block-review threshold from the YAML mapping under Parâmetros de configuração
  - Plans dependencies backward from the final date the person chose, includes the margin for review and unforeseen events only when the person or the source named it, and does not invent the slack
  - Answers a reverse plan with the milestone date, stages, dependencies, margin, expected cost, and completion criterion, plus a short summary and the time zone, and does not invent the cost or the criterion
  - Closes every reply with a short summary and the time zone when a date or time is present, and leaves each written event's status to definir-agenda
  - Protects the `Compromissos de vida` that the person, the source, or Google Calendar already named, and does not let a career block erase them
  - Does not write health guidance
  - Sends each defined block to definir-agenda and does not write the Google Calendar event
  - Reserves time for cultural activity, relationships, prospecting, communication, event participation, backstage, the activities of the segment, and lifestyle before spontaneous demand exists, only when the action coheres with the business, and does not register that block as an opportunity
  - Leaves the provisional or confirmed nature of that block to definir-reserva, time audit and the body of work to revisar-uso-do-tempo, a question about what is already on a day or a week to procurar-agenda, and managing a trip to definir-viagem
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing, reviewing, or altering the Google Calendar event, auditing time use, the day or week lookup, a significant date, travel, and replacing health guidance

### definir-convidado
- **Stability**: experimental
- **Description**: Check each person's participation and locality before inviting them
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-convidado/SKILL.md`
  - Verifies one by one who will actually attend, using registrations, opportunities, the schedule, trips, responsibility, confirmed descriptions, and localities as evidence
  - Does not invite every partner only because the commitment belongs to the company, sits on a shared calendar, or is a formative opportunity
  - Invites each person only for the commitment that matches their physical presence, confirmed participation, or operational responsibility when they are in different cities or squares in the same period
  - Treats a simultaneous geographic conflict as an agenda split
  - Removes a wrong guest only after authorization and names that correction in the operation summary
  - Asks before sending or removing an invite when individual participation stays ambiguous
  - Leaves the event time to definir-agenda, an untimed schedule item to sincronizar-cronograma, the registration status to definir-inscricao, and time audit to revisar-uso-do-tempo
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event time, syncing an untimed item, updating a registration, and auditing time use

### definir-cronograma
- **Stability**: experimental
- **Description**: Create, update, and check the schedule steps linked to an opportunity or a contact point, including the published programme of a fair read from the official source, without creating an agenda event
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-cronograma/SKILL.md`
  - Requires the opportunity to exist, through procurar-oportunidade or criar-oportunidade
  - Fills the schedule of every opportunity, with or without participation, application, or contact point: one step per milestone the source dates, from the applications to the teardown, and at least the opening of each event day
  - Reports a milestone the source does not date, with the channel to ask, instead of creating a step or estimating the date
  - Searches the schedule by opportunity, step name, and date before creating, and updates an equivalent instead of duplicating it
  - Names the step as the action in two to five words, with no connective, no specification, and no parenthetical guidance, and puts the rest in the context field without repeating date, time, or place
  - Uses one of the step types the list already has and does not create a new one; a milestone without its own type takes the generic activity type, or none
  - Links the step to the opportunity and, when there is a matching contact point, to it too, and does not create a contact point to link it
  - Writes start and end only from what the person or the source stated, and never invents a time or copies the next step's time
  - Writes a comment on the step with the action summary, the source, the channel, the confirmation date and time, and what is still pending, without duplicating a current one
  - Reads the official programme again without asking for a new authorization, loads the full content before calling it complete, and treats a read timeout as a reason to use the fuller read
  - Tests one real session with every intended property before the batch, handles a rejected optional field on one step, and compares the source sessions with the linked steps before saying the programme is complete
  - Does not sign up, choose a session, block the agenda, or create a calendar event
  - Writes step dates in the reply with `Formato da data com dia da semana`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the trip, taking the step to the agenda, the production workday, signing up, and choosing the participation

### definir-data-significativa
- **Stability**: experimental
- **Description**: Register, review, or alter a record in the list of significant dates
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-data-significativa/SKILL.md`
  - Reads the list of significant dates and its property names from the data mapping of the project
  - Registers, reviews, and alters a commemorative date, holiday, milestone, season, or window in that list
  - Before creating a record, searches the main term and useful variations in the event title, filters by the same month or year when that window separates records, and compares the date, the category, and the source on each possible match
  - When an equivalent record is confirmed as the same event and date, points to it as canonical and fills the source or the notes when the material already has them
  - When similar names are confirmed as different editions, years, cities, or contexts, creates the record with a name that includes the year, edition, city, or country that separates them
  - Puts the year at the end of an annual event title, renames a record that lacks the year, and keeps different years as different records
  - Reads the date-with-weekday format, the annual-title pattern, and the calendar sources from the project instructions. Each source in `Fontes de calendário` has its URL and the country code that site uses, and the skill asks the code when a URL needs it and it is empty, the default
  - When a holiday or commemorative date has no source in the material, follows the calendar sources in the list, in order, with that year and the country code of each source, without restricting the source to them, and reads a missing date from the page consulted
  - Writes the weekday beside each date in replies, summaries, tables, and descriptions, after checking it against the event date, time, and time zone, and keeps the structured field valid
  - Leaves a question about when the date falls, or whether it is already listed, to procurar-data-significativa
  - Leaves the day or week lookup and the calendar event to other skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses looking up when the date falls, the day or week lookup, creating or changing the calendar event, reverse planning, managing travel, registering the opportunity, organizing the contact point, and creating the task

### definir-jornada-de-producao
- **Stability**: experimental
- **Description**: Decide whether a day is a production day and how long that block lasts
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-jornada-de-producao/SKILL.md`
  - Reads weekday production duration, reduced production duration, and reduced end time from the YAML mapping under Parâmetros de configuração
  - Uses the weekday production duration inside the agreed window, and the reduced duration ending at the reduced end time on a holiday, Saturday, or Sunday only after an explicit request
  - Leaves Saturdays committed to a fair, a pop-up, or a commercial event free of production, and follows the Saturday alternation interval the person defined
  - Leaves recording the event, including the reduced-day note in the description, to definir-agenda
  - Leaves the contact point to organizar-ponto-de-contato
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event, the day lookup, the popstar agenda, and organizing the contact point

### definir-reserva
- **Stability**: experimental
- **Description**: Keep a reservation, a provisional block, a pending event, or a reminder provisional until participation is explicitly confirmed
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-reserva/SKILL.md`
  - Keeps that provisional nature when there is no explicit confirmation, and does not turn a reservation into confirmed participation only because an opportunity is approved
  - Updates the title and the description when the person confirms participation, and records stock, payment, curation, agenda, travel, or a third-party confirmation as a pending condition
  - Leaves the calendar write to definir-agenda, a career reservation made before demand to definir-agenda-de-popstar, and an untimed schedule item to sincronizar-cronograma
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event time, reserving career time, syncing an untimed item, and auditing time use

### definir-tipo-do-evento
- **Stability**: experimental
- **Description**: Decide the real type of a commitment before the agenda writes it
- **Properties**:
  - Lives at `plugins/calendar/skills/definir-tipo-do-evento/SKILL.md`
  - Classifies the commitment before a create, review, or alter, and asks when the type is unclear
  - Treats an opportunity as the edition, the date, the curation, and the chance to participate, a deal as the conversation or commercial meeting, and a contact point as real participation
  - Does not turn a meeting or a review into a contact point, and does not record an approved opportunity as a contact point until the participation days are confirmed
  - Sends an existing opportunity to procurar-oportunidade, a missing one to an offer of criar-oportunidade, a contact point to organizar-ponto-de-contato, a course to procurar-oportunidade and definir-recurso-de-aprendizado, a call to the opportunity regulation, a recurring edition to definir-grupo-de-oportunidades, a task to definir-tarefa, travel to definir-viagem, and cost or payment to lancar-despesa-da-empresa
  - Leaves the write of a commercial meeting, an internal commitment, a deadline, or a delivery to definir-agenda, and keeps a deadline distinct from a delivery
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the Google Calendar event, reserving career time, auditing time use, and looking up the day

### escrever-data
- **Stability**: experimental
- **Description**: Write a date and a time in any text in the person's time zone, with the weekday computed, a period with a start and an end, and a relative date resolved
- **Properties**:
  - Lives at `plugins/calendar/skills/escrever-data/SKILL.md`, with the date rules that left the project instructions and the `agents-md` model, as ADR 0029 decides
  - Reads the local date and time from the command line before saying "today" or comparing with a deadline, and turns a UTC timestamp into the `Fuso horário` before writing the day
  - Computes every weekday with its own `weekday.py`, never in its head or copied from an earlier message, and fixes a wrong one at once
  - Writes a period in a table with a start and an end column
  - Asks which date counts when "tomorrow" comes between 00h00 and 05h59, before scheduling, sending, or saving
- **Test Criteria**:
  - [x] The skill is present at that path

### procurar-agenda
- **Stability**: experimental
- **Description**: Say what is already on the agenda for a day or a week
- **Properties**:
  - Lives at `plugins/calendar/skills/procurar-agenda/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Reads `Apelidos da agenda`, the names the person calls the calendar by, from the project instructions
  - Reads Google Calendar, the operational agenda, and does not create, review, or change a commitment
  - Checks that the agenda tool is connected, active, and ready before concluding it cannot look up the day, starts the connection when the tool is available but not ready, and continues the original lookup once it is ready
  - Opens when the request calls the calendar by a name in `Apelidos da agenda`, or when the person asks how the day is, what they have today, or what is already on the day or the week, even without the words agenda, calendar, event, commitment, or time
  - Sends a create or change to definir-agenda and popstar or reverse planning to definir-agenda-de-popstar in the same turn
  - Resolves a request that is not the agenda and offers agenda help
  - Checks context before treating the name as a client, a supplier, a brand, or a person, and asks when the doubt is real
  - Does not invent a date, a time, or a duration
  - Leaves the popstar agenda, reverse planning, and life protection to definir-agenda-de-popstar, time audit to revisar-uso-do-tempo, reservation and the calendar event to definir-agenda, a significant date to definir-data-significativa, and managing a trip to definir-viagem
  - Leaves the learning-resource page to definir-recurso-de-aprendizado and keeps a question about whether a class is on the day
  - Writes the weekday beside each date in the reply, after checking it against the event date, time, and time zone, and does not create or change the event
  - Reads retired calendar products from the calendars whose use is `aposentada` in `Agendas`, matches the calendar name rather than the event title, covers that calendar when the person names it, asks for any day, or asks to look again, warns when it still has an event, and suggests moving that event to the default calendar. The move follows definir-agenda
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description opens on a nickname of the calendar from the project, and on a question about how the day is, what the person has today, or what is already on the day or the week
  - [x] The description refuses reverse planning, auditing time use, reserving, creating or changing the agenda, registering a significant date, and managing travel

### procurar-data-significativa
- **Stability**: experimental
- **Description**: Say when a significant date falls, or whether it is already in the list of significant dates
- **Properties**:
  - Lives at `plugins/calendar/skills/procurar-data-significativa/SKILL.md`
  - Reads the list of significant dates and its property names from the data mapping of the project
  - Searches the event title by a direct query and by a semantic search
  - Treats another year of an annual event as another record and does not pick one when the question omits the year
  - Answers with the event, the date, and the link, and writes the weekday beside each date
  - Includes the planning the notes already have, signals when the notes contradict the date, and does not narrate the search or name the skill
  - When no record matches, says so and searches in the same reply, following the calendar sources in the list, in order, with the named year or the current year and the country code of each source, without restricting the search to them, and does not treat the web date as a list record
  - Follows `Fontes de calendário`, where each source has its URL and the country code that site uses, and asks the code when a URL needs it and it is empty, the default
  - Does not create or alter the record
  - Leaves registering, reviewing, and altering the record to definir-data-significativa
  - Leaves the day or week lookup and the calendar event to other skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering, reviewing, or altering the record, the day or week lookup, creating or changing the calendar event, and managing travel

### revisar-uso-do-tempo
- **Stability**: experimental
- **Description**: Audit whether planned time supports the priority objective, and review the body of work
- **Properties**:
  - Lives at `plugins/calendar/skills/revisar-uso-do-tempo/SKILL.md`
  - Audits creation, visibility, revenue, and personal life against the priority objectives the person or the source named, and says whether more than half of the planned time supports them and where to adjust
  - Reads the priority-time share from the YAML mapping under Parâmetros de configuração
  - Sums only durations Google Calendar shows, and does not estimate a share or choose the priority objective
  - Classifies each commitment by the objective and life area the person or the source already named, and reports a missing classification as an absence
  - Identifies absences, excesses, and recurring reschedules that Google Calendar shows, and does not invent the count or reschedule the event
  - Answers with the proportion of aligned commitments, gaps by area, recurring reschedules, and recommended adjustments, and does not estimate that proportion
  - Answers a bulk action as a table with one row per commitment and columns for alignment, gap by area, recurring reschedule, and recommended adjustment, and does not invent a column
  - Does not write the Google Calendar event
  - Checks that the agenda tool is connected, active, and ready before concluding it cannot audit, starts the connection when the tool is available but not ready, and continues the original audit once it is ready
  - Leaves the event to definir-agenda, career structure to definir-agenda-de-popstar, and a question about what is already on a day or a week to procurar-agenda
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating, reviewing, altering, or reserving the event, the popstar agenda, reverse planning, life protection, the day or week lookup, and choosing the priority objective

### sincronizar-cronograma
- **Stability**: experimental
- **Description**: Keep a dated item with no confirmed time off the calendar
- **Properties**:
  - Lives at `plugins/calendar/skills/sincronizar-cronograma/SKILL.md`
  - Reads the schedule list and its property names from the data mapping of the project
  - Does not create an all-day event as a stand-in for a missing time
  - Keeps the item on the schedule list, pending a time, and off the agenda until temporal evidence exists, unless the person confirms the commitment is all-day
  - Updates the real start and the real end from later evidence and keeps the original plan
  - Splits distinct real commitments into separate items
  - Prefers one atomic event for each real schedule item, pointing at that canonical item, and removes a duplicate umbrella only after the safe atomic items exist and no exclusive data would be lost
  - Uses the next milestone as the end only after the person authorizes that rule, records the rule, and otherwise leaves the end pending
  - Converts, updates, or removes an all-day placeholder once a real time exists, then reads the agenda again
  - Leaves an event that already has a start and an end, and a plan the person states for a named day, to definir-agenda
  - Leaves registering, reviewing, or organizing the canonical trip to definir-viagem
  - Leaves the guest list to definir-convidado
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording an event that already has a time, creating an all-day stand-in, deciding the guest, the production day, and the day lookup
