---
locale: en
---

# places

Skills of the `places` plugin, for places: countries, states, and cities, and the venue where something happens, with its address and its spaces. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### definir-local-fisico
- **Stability**: experimental
- **Description**: Confirm the physical place of an event or contact point: space name, full address, venue company, and locality
- **Properties**:
  - Lives at `plugins/places/skills/definir-local-fisico/SKILL.md`
  - Reads the company list, the locality list, and their property names from the data mapping of the project
  - Asks when the space name or the full address is missing, and never deduces the address
  - Searches the venue company by name and spellings, asks before registering a missing one through definir-empresa, and only then links it
  - Validates the locality of the place against the locality of the company, and records and confirms a conflict before writing
  - Sends a city that is missing from the locality list to definir-localidade-geografica, and never uses the state as an approximation
  - Keeps a room, stage, auditorium, or stall as a page in the space list linked to the venue company, never as a select option, registers every space the source lists without repeating existing ones, and states the limitation and asks where to keep it when the mapping has no such list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the company itself, the city, state, or country, the trip, the calendar, and the opportunity

### definir-localidade-geografica
- **Stability**: experimental
- **Description**: Register, review, or fix a country, state, or city in the locations list
- **Properties**:
  - Lives at `plugins/places/skills/definir-localidade-geografica/SKILL.md`
  - Reads the list and its property names from the data mapping of the project, and stops before writing when the name, the type, or the parent is missing from it
  - Checks for a duplicate through identificar-duplicata before creating, and updates or relates the existing page instead
  - Keeps each page under the level right above it through the parent, country, state, city by default, and fixes an empty or wrong parent before finishing
  - Reads the hierarchy levels from the `Níveis da hierarquia` parameter or detects them in the workspace, so a business may add a planet, a continent, or a region, and limits a level to some countries through `Níveis só em certos países`
  - When the list is not in the data mapping, searches the connected workspace for it, confirms when several match, and asks whether to create it or where it is when none does, instead of stopping
  - Requires ISO 3166-1 on a country and ISO 3166-2 on a state, and leaves the city code optional
  - Names a state and a city by the project parameters `Padrão do nome do estado` and `Padrão do nome da cidade`
  - When a mentioned city is missing, asks its opportunity priority and creates it with that priority and the state as parent, and never uses the state as an approximation
  - Records the source and the pending doubt in the notes when the source is partial
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses only checking existence, spelling, merging, the physical venue or company, and deleting
