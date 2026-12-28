---
locale: en
---

# travel

Skills of the `travel` plugin, for trips: lodging quotes and stays, trips, vehicles, travel time, and fuel prices. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### acompanhar-veiculo
- **Stability**: experimental
- **Description**: See or organize what a car or motorcycle owes or costs, such as tax, insurance, fines, points, tolls, toll tag, installments, or repairs
- **Properties**:
  - Lives at `plugins/travel/skills/acompanhar-veiculo/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.9.3
  - Records contracts and debts through definir-obrigacao-financeira and each bill or payment through lancar-despesa-pessoal or lancar-despesa-da-empresa, linked to the vehicle
  - Turns a regularization plan into one obligation per line and one expense per due date, and checks that installments add up to each total
  - Tells a received notice from a status checked at the traffic authority of the state of registration
  - Reads from a parameter where each kind of pending item arrives or is checked (email, app, or website), schedules a check for items that never arrive by email, and never takes a missing email as a clean status
  - Sets the context of each cost by purpose, and records who paid when someone else pays
  - Requires the vehicle protection extension by the contract's criterion, a coverage radius in a distance unit or a covered locality, asked a set number of calendar days ahead with a reminder and a trip timeline milestone; a refusal needs a reason, and a lack of cash on a work trip flags the cash projection and the participation for review
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### cotar-hospedagem
- **Stability**: experimental
- **Description**: Quote and compare candidate lodgings for a trip before choosing the dates and booking, reading the travel policy, who travels and the lowest reviews, and record every candidate, refused ones included, with the reason
- **Properties**:
  - Lives at `plugins/travel/skills/cotar-hospedagem/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.3.1
  - Reads the lowest reviews of every candidate before presenting it, including a place the person already stayed in
  - On a trip by car, checks the plate of the vehicle against the driving restriction of the destination, and shows the saving of a restricted day next to its risk
  - Links every lodging it cites to its listing, with the dates and guests filled in, and puts the link of the record next to it, never in its place
  - Records each candidate as an accommodation plus a stay in quotation, and looks up past refusals and addresses through the accommodation
  - Does not answer what the lodging asks after the booking, read the booking or pay
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-hospedagem
- **Stability**: experimental
- **Description**: Define the lodging of a trip after the choice, with its status and what it asks after the booking, such as documents, vehicle and arrival, and answer the host
- **Properties**:
  - Lives at `plugins/travel/skills/definir-hospedagem/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.37.0
  - Keeps the place in an accommodation (listing, address, host, access per layer, rating) and each stay in a lodging linked to it, with dates, status, guests, booking code and refund policy
  - Asks the host about each access layer by name, never offering one layer's method as an alternative to another's
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-viagem
- **Stability**: experimental
- **Description**: Register, update, deduplicate, and organize one canonical trip of the business
- **Properties**:
  - Lives at `plugins/travel/skills/definir-viagem/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.7.6
  - Reads the trip, lodging, locality, and schedule lists and their property names from the data mapping of the project
  - Keeps one canonical trip on the trip list, locates it by origin, destination, and equal or overlapping dates before any create, treats BH and Belo Horizonte as the same origin and RJ, Rio, and Rio de Janeiro as the same destination, updates a safe match, asks when several match or the match is unsafe, asks for a missing route or dates instead of creating, and creates one trip with only confirmed data when none matches. Keeps origin, destination, dates, lodging, and existing investments on that trip. Resolves origin and destination through the locality list, links the page that already matches the name or the abbreviation, and does not create a locality
  - Chooses the travel stage from the closed list. Saída is leaving home, the hotel, or a meeting point. Ida and Volta are the general outbound and return legs when no more specific milestone exists. Check-in confirms the trip or enters the lodging. Embarque is boarding. Decolagem and Pouso are the flight's actual departure and arrival. Transfer is organized ground movement. Atividade is a visit or program. Check-out is leaving the lodging. Airport arrival keeps an empty stage
  - Updates a schedule row that already matches the trip, the name, the stage, and the date when its time is empty or equal, asks when that time differs or several rows match, and creates a separate row for each other operational milestone, linked to the trip and to the opportunity when that opportunity already exists. Puts an informed time on Início planejado, puts Fim planejado only when the source gives an end of that same event, fills each actual time only when that timestamp is known, keeps a future event as Planejado, and records a known date with a pending time as the date plus the pending note in Contexto e observações, without an approximate time
  - Answers who will drive the person, or whether a bus is needed, from the flight number and the takeoff time of the outbound and return legs, and does not substitute boarding or another milestone for that takeoff
  - Leaves an unconfirmed time empty, and does not copy the next milestone's time or use an all-day block in its place
  - Distinguishes a confirmed fact, a pending item, and conflicting sources. Leaves the pending item empty and named, keeps both conflicting sources, and lets a more recent and explicitly official source prevail. Does not invent a city, an airport, a hotel, a time, a transfer, or a responsibility
  - Links each lodging to the trip only when the name or the address is reliable, because a trip can have more than one. An address without a confirmed name becomes the lodging title. The written address, the address complement, the map place, the room, the breakfast, and a covered expense without a ledger entry stay on that lodging. A financial entry follows lancar-despesa-da-empresa and relates to the trip, and an organization-covered amount stays distinct from an expense the participant owes. General weather and packing guidance, such as cold, heat, dry weather, rain, and what kind of clothes to bring, stays named on the trip. It is not a product of the business, and no property is created for it. Cronograma keeps the operational event, its stage, its times, its owners, and the note for that event
  - Puts a flight number, which has no property of its own, in the milestone context, without repeating date, time, or place
  - Does not write the flight, the lodging, or the guidance on an opportunity or a registration
  - Does not create a trip when the person only asks whether one exists or which day it falls on
  - Leaves a dated milestone with no confirmed start and end to sincronizar-cronograma, a confirmed calendar time and a named-day plan to definir-agenda, and a financial proof or an amount to lancar-despesa-da-empresa
  - Does not promote the trip to confirmed without evidence, and does not cancel it without explicit evidence
  - Does not close a trip by the person's own vehicle until acompanhar-veiculo has the protection extension requested or refused
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording an event that already has a time, syncing a date-only milestone, posting the amount, registering the opportunity, and registering someone

### prever-tempo-de-viagem
- **Stability**: experimental
- **Description**: Predict how long a car trip takes from the history of the same route, with the arrival time for a given departure or the departure time for a desired arrival, and the margin for the appointment window
- **Properties**:
  - Lives at `plugins/travel/skills/prever-tempo-de-viagem/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.3.2
  - Does not register the trip, choose the departure for the person or record expenses
- **Test Criteria**:
  - [x] The skill is present at that path

### registrar-preco-de-combustivel
- **Stability**: experimental
- **Description**: Record the fuel price seen or paid at a roadside station, with time, brand, side of the road, map location, and the receipt as an expense when the person fills up
- **Properties**:
  - Lives at `plugins/travel/skills/registrar-preco-de-combustivel/SKILL.md`, in the `travel` plugin, which the `core` also loads until 2.0, at version 0.1.7
  - Reads the fuel price database from the data source the person gives, uses the database lookup skill when it is missing, and stops when it is not in the connected workspace
  - Treats every price the person tells as a station on the trip's side of the road without asking, and keeps a station the person calls out as on the opposite side out, because the person cannot turn to fill up there
  - Creates one row per station notice and never merges two notices because the brand, price, or place candidate match, and links look-alike rows with a do-not-confuse-with relation in both directions
  - Marks a price read in passing without a photo, and records the order of the stations and the side of the road
  - Resolves the station by the name and tax number on the receipt, never by a web search, and keeps the brand apart
  - Computes the price per liter as the amount paid divided by the liters when the pump price is covered, and asks the person to confirm it
  - Treats the phone position as ahead of the station, because the car keeps moving while the person reports the price, and looks for the station behind it using the references the person gives, such as a neighboring business
  - Uses a place candidate for the map location only when the references confirm it, and otherwise keeps the phone position, marked as approximate and as ahead of the station
  - Posts the expense through the company expense skill and links it to the price row, the trip, and the vehicle, and keeps only the last four digits of the card
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses posting only the expense, registering the trip, and recommending where to stop
