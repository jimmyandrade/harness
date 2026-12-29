---
locale: en
---

# finance

Skills of the `finance` plugin, for the money of a business: entries, accounts, obligations, reconciliation, cash flow, statements, closing, cards, fixed assets, tax codes, and purchases. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### atualizar-cadastro-fiscal
- **Stability**: experimental
- **Description**: Change the data of a tax registration on a government portal, and then update the source of truth
- **Properties**:
  - Lives at `plugins/finance/skills/atualizar-cadastro-fiscal/SKILL.md`
  - Changes only the fields that the holder confirmed, one by one
  - Leaves the declarations of the portal for the person to accept
  - Has the steps of the MEI portal, including its daily limit of changes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real registration is changed and the source of truth matches it

### completar-despesa-de-compra
- **Stability**: experimental
- **Description**: Complete an expense that came from an online or card purchase with the payee, the receipt, or who paid
- **Properties**:
  - Lives at `plugins/finance/skills/completar-despesa-de-compra/SKILL.md`, at version 0.1.2
  - Does not record the expense, register the company or the card, or handle a sale
- **Test Criteria**:
  - [x] The skill is present at that path

### conciliar-recebimento
- **Stability**: experimental
- **Description**: Reconcile what the payment provider released with the sales, reading each sale's detail at the source, and keep entries that are not sales, such as a card cash withdrawal, out of the sales
- **Properties**:
  - Lives at `plugins/finance/skills/conciliar-recebimento/SKILL.md`
  - Reads the sales database, the bank accounts database, and the source of the received amount from the project instructions, and calls the database lookup skill for a database
  - Opens the detail of every sale in the period and reads the gross amount, fee, net amount, release date and time, and transaction id
  - Records the net release as the amount received, never the gross, and asks when the detail is missing
  - Matches each release to a sale by transaction id, and has the person confirm when two sales share the gross amount
  - Treats a credit card cash withdrawal as not a sale, and checks who held the card machine account on the date
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Two sales with the same gross amount get their own net release
  - [ ] A missing sale detail stops the skill with a question and the gross is not recorded as received
  - [ ] An entry without a sale that is a card withdrawal is not registered as a sale

### definir-ativo-imobilizado
- **Stability**: experimental
- **Description**: Register, review, and govern a durable fixed asset
- **Properties**:
  - Lives at `plugins/finance/skills/definir-ativo-imobilizado/SKILL.md`
  - Reads the fixed asset list and its property names from the data mapping of the project, when the person does not name another list
  - Keeps durable, identifiable, non-fungible assets in the fixed asset list
  - States whether the item goes to the fixed asset list or the stock list before creating or linking a page
  - Keeps a durable good subject to depreciation, such as a machine, tool, rack, mannequin, display, computer, or structure, in the fixed asset list
  - Sends fabric, trim, thread, buttons, labels, packaging, production inputs, and consumable office material to the stock list through gerenciar-estoque, including when the purchase was an investment
  - Asks before creating or linking when the destination is unclear, including a hybrid item that wears and can be repaired, and when the choice is among fixed assets, stock, parts, production, or financial context alone
  - On create or update, links the matching entry from the expense list through the cost and investment entries when that property exists, and keeps the amount paid, the purchase date, the supplier, and the evidence used
  - Leaves the financial entry that originated the purchase to lancar-despesa-da-empresa, and does not treat the origin as resolved when no reliable entry exists
  - Starts a purchase of a durable good from that entry, and records the amount paid, the purchase date, and the buyer as the responsible person
  - Relates an existing cost category and an existing owner company, and does not treat the closed brand list as the company
  - Sends a supplier, manufacturer, brand company, or owning company to definir-empresa for lookup, registration, or reconciliation
  - Stores the SKU without a hyphen
  - Leaves state, maintenance, repair, loan, partnership, write-off, disposal, sale, loss, exchange, and depreciation of an existing asset to registrar-ciclo-do-ativo
  - Reads "do we have this asset today" as whether that fixed-asset record exists now, leaves that search to identificar-duplicata, and asks when the sentence does not separate the day from the asset
  - Searches similar assets in the data source through identificar-duplicata before creating or updating one, using the name, category, kind, brand, model, SKU, open and closed dimensions, supplier, purchase date, price, photo, product link, and financial entry when they exist
  - Shows what matches and what differs on a compatible asset, asks before merging, updating, linking, or creating, and does not create a duplicate from a slightly different title or description
  - Reads a receipt, invoice, item photo, product link, or context when it brings useful data, fills the matching structured property, keeps the financial receipt on the expense entry, and uses the page body for context, a decision, a pending item, or a note without a property
  - Leaves that search to identificar-duplicata and merging the same asset to mesclar-registro
  - Reads the size and the color written in an item description and stores each one in its own property
  - Stores a size without an axis as the number alone and asks whether it is the width or the height
  - Keeps a trait without a property, such as the color, in the asset notes, names the missing property, and proposes it; creates it only when the person agrees or asks, then moves the value there and updates the data mapping
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses stock, recording the payment, the asset life cycle, what is on today, an existence-only check, merging the same asset, creating the company, and creating the cost category

### definir-cartao
- **Stability**: experimental
- **Description**: Record, review, and update a credit or debit card, and link an expense to the card that paid it
- **Properties**:
  - Lives at `plugins/finance/skills/definir-cartao/SKILL.md`
  - Titles the page with `Padrão do nome do cartão`
  - Keeps only the last four digits, and never the full number
  - Keeps a card of a person with that person, even when it pays for the business
  - Records a virtual card number as a card of its own, linked to the physical one
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real card is recorded in the project list

### definir-codigo-fiscal
- **Stability**: experimental
- **Description**: Register, review, and validate the NCM tax code of a good and link it to the variants
- **Properties**:
  - Lives at `plugins/finance/skills/definir-codigo-fiscal/SKILL.md`
  - Leaves the duplicate check to identificar-duplicata and keeps one record per code number
  - Saves as the source a stable official link that opens the code, checked before saving, and fills the source when it is empty or broken
  - Keeps in the code record only the characteristics that lead to the classification (kind of good, use, predominant material and, for clothing, construction), never the products that use it
  - Records every confirmation, decision, or status change as a dated comment on the code page
  - Reads the predominant material from the composition list and never copies the composition to the code
  - For clothing, asks for the construction (knit or woven) together with the fiber, because the construction decides the chapter first
  - Moves a code to the AI-validated status after checking the official source, the composition, and the characteristics, and to the person-validated status, the stronger one, only with a person's yes
  - Asks all the classification traits at once when a variant is registered or launched: kind of good, how it is used, closing side, construction, and each material with its percentage
  - Publishes the code to the online store in the country harmonized code of the variant, keeping the code list as the source
  - Breaks a tie between two fitting headings with the project's tie-break criteria, applied in order, such as the lowest tax burden for the company's tax regime or the less gender-oriented heading, and leaves the choice to the person when none decides
  - For the lowest tax burden, reads the rate from the code list, or from the official source when it is missing, and records it on the code page with the source. The tax burden only breaks a tie that the chapter notes and the General Rules of Interpretation leave open
  - Links the code to the variant, not to the unit, and links it to the product only as a temporary step while the variant has no field
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses issuing the invoice, registering the material, and setting the price

### definir-conta-bancaria
- **Stability**: experimental
- **Description**: Register, review, or update a bank or payment account, personal or business, and record what happened to it
- **Properties**:
  - Lives at `plugins/finance/skills/definir-conta-bancaria/SKILL.md`
  - Leaves the existence-only check to identificar-duplicata, expenses to lancar-despesa-da-empresa, a received sale to the skill the project names, a missing company to definir-empresa, and a missing person to definir-pessoa
  - Treats a page whose title starts with a template title from the project instructions as a template and creates a new page instead of filling it
  - Links a business account to the holding company and a personal account to the holding person, and keeps both accounts of the same person apart
  - Fills branch, account, check digit, and holder only from the source
  - Keeps the account history in dated comments, never in the page body, and mentions other pages by ID
  - Reads the main Pix key from the account record and includes it, even a random one, when it gives payment details to someone who will pay; asks only when the project makes the key mandatory and the field is empty, then saves it in that field, and suggests the field when the list lacks it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the sale or the expense, registering the company or the holder, and an existence-only check

### definir-lancamento-financeiro
- **Stability**: experimental
- **Description**: Interpret a simple sale, expense or financial money movement and route what is not that entry. Handles revenues, sales, expenses and payments. Do not confuse with musical or product launches.
- **Properties**:
  - Lives at `plugins/finance/skills/definir-lancamento-financeiro/SKILL.md`
  - Reads `Moeda`, `Moedas estrangeiras`, `Habilidade de venda`, and `Habilidade de projeção de caixa` from the project instructions
  - Records an expense in a foreign currency with the original amount, the exchange rate, and the amount in `Moeda`, and asks when the rate is missing
  - Asks before recording when company or personal, sale or expense, or the payment form is missing
  - Keeps a personal entry out of the company source and sends a company expense to lancar-despesa-da-empresa
  - Sends a sale to the skill that `Habilidade de venda` names, when there is one, and does not store it in the expense list
  - Classifies a company expense with the configured classes and does not create a missing category
  - Adds the entry to what the source already has and does not rebuild or delete prior entries
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the DRE, the cash-flow statement, the price, the monthly plan, the durable good, and the fair cash projection
- **Aliases**: definir-lancamento

### definir-obrigacao-financeira
- **Stability**: experimental
- **Description**: Register or review a contract or debt that generates charges, such as a plan, a consortium, a card, or a loan
- **Properties**:
  - Lives at `plugins/finance/skills/definir-obrigacao-financeira/SKILL.md`
  - Keeps the obligation apart from each bill or payment, which goes to lancar-despesa-pessoal or lancar-despesa-da-empresa
  - Sets the context from the original purpose and the status from evidence, with a review date or a review condition for a postponed debt
  - Treats a collection agency, a negotiation offer, or a "CPF notified" subject as unconfirmed, and points to the creditor's official channel
  - Always states the due date with the amount, or says the amount is missing and where to find it
  - Moves a due date that falls on a weekend or holiday to the next business day when the contract says so, checking holidays through procurar-data-significativa and the legal source
  - Sends due-date reminders to the calendar of the obligation's context
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### definir-orcamento-de-fornecedor
- **Stability**: experimental
- **Description**: Read a quote or proposal a supplier sends, check price, deadline, and validity against the conversation, and record it where the project says
- **Properties**:
  - Lives at `plugins/finance/skills/definir-orcamento-de-fornecedor/SKILL.md`, at version 0.3.2
  - Does not research purchase prices, decide whether to close, or answer the supplier
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-pagamento-da-inscricao
- **Stability**: experimental
- **Description**: Handle the deadline, amount, deposit, or Pix key to pay a registration or a spot at a fair or event, and the organizer's post after the payment
- **Properties**:
  - Lives at `plugins/finance/skills/definir-pagamento-da-inscricao/SKILL.md`, at version 0.5.3
  - Does not record the status of the registration
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-planejamento-financeiro
- **Stability**: experimental
- **Description**: Build or revise one month of financial planning
- **Properties**:
  - Lives at `plugins/finance/skills/definir-planejamento-financeiro/SKILL.md`
  - Reads `Moeda` and `Habilidade de projeção de caixa` from the project instructions
  - Plans sales, expenses, a profit goal, cash, and practical actions for the month
  - Asks for a forecast or a goal the person did not state, and does not invent them
  - Leaves recording to definir-lancamento-financeiro, the statements of what already happened to revisar-financas, and the cash projection to the skill that `Habilidade de projeção de caixa` names, when there is one
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording a sale or expense, building the income statement, moving stock, and projecting fair cash

### definir-prestacao-de-contas
- **Stability**: experimental
- **Description**: Account for a transfer received, matching the account statement with the recorded expenses and declaring what stayed outside the transfer
- **Properties**:
  - Lives at `plugins/finance/skills/definir-prestacao-de-contas/SKILL.md`, at version 0.1.5
  - Does not record the expenses themselves
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-requisito-de-compra
- **Stability**: experimental
- **Description**: Close and record the specification of what will be bought, by interviewing the person before any company is researched
- **Properties**:
  - Lives at `plugins/finance/skills/definir-requisito-de-compra/SKILL.md`
  - Uses the `briefing-de-especificacao-de-compra` output model, which lives in this plugin
  - Looks for an existing requirement first, and completes it instead of creating another
  - Keeps an item and the service done on it as two requirements
  - Leaves open what the person does not know, with the question that is missing
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A requirement that already exists is completed, not duplicated

### enviar-comprovante-de-pagamento
- **Stability**: experimental
- **Description**: Choose the channel for a payment receipt, find the address the organization already sent, and send the file after the person's yes
- **Properties**:
  - Lives at `plugins/finance/skills/enviar-comprovante-de-pagamento/SKILL.md`, at version 0.1.1
  - Does not record the payment, enter the expense, or write the rest of the message
- **Test Criteria**:
  - [x] The skill is present at that path

### fazer-fechamento
- **Stability**: experimental
- **Description**: Close the finances of one touchpoint, such as an event, a show or a pop-up, or of an interval, in Notion or in a spreadsheet
- **Properties**:
  - Lives at `plugins/finance/skills/fazer-fechamento/SKILL.md`
  - Reads `Onde fica o fechamento`, `Nome do ponto de contato`, `Apelidos de intervalo`, `Início da semana`, `Regras de divisão`, `Fontes` and `Moeda` from the project instructions
  - Asks what to close when the request names neither a touchpoint nor an interval, and asks whether the closing lives in Notion or the spreadsheet when `Onde fica o fechamento` is empty
  - Edits the existing spreadsheet and never creates a new file, and stops when the connector cannot edit it
  - Gives the same totals, payments and charges in Notion and in the spreadsheet
  - Shows the plan before writing, writes only the fields the mapping allows, and keeps the payment status, date and receipt
  - Does not estimate a missing figure or a missing split rule, and says what is missing and from whom
  - Compares the counted cash with the recorded sales of a touchpoint with a till
  - Checks the status of the touchpoint against its date and pending items before accepting a closed cash, and links the expenses that cite the event but have no touchpoint
  - Looks for unrecorded food consumption on the dates, names a payment source that no connection reaches and offers the browser or an extract, and offers to ask the partner when there is no split rule
  - Leaves an unrecorded cost to lancar-despesa-da-empresa, a missing Pix to definir-conta-bancaria, an overdue settlement to definir-obrigacao-financeira, and the result of the interval to revisar-financas
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/fazer-fechamento.feature` pass in Notion and in the spreadsheet

### gerenciar-pedidos-de-delivery
- **Stability**: experimental
- **Description**: Manage the food orders placed in a delivery app, during a trip or in any period: read the history, decide whose each order is, check it against the recorded food expenses and point out what is missing
- **Properties**:
  - Lives at `plugins/finance/skills/gerenciar-pedidos-de-delivery/SKILL.md`
  - Takes the order history from what the person brought, never inventing an order, and asks for the detail of an order before recording it
  - Decides whether an order belongs to the trip or period by its delivery address, not by its date alone, and leaves out the orders delivered elsewhere, such as the city of origin
  - Searches the expenses of the trip or period and the ones recorded without the link, compares by order number, amount paid, date and place, and completes the link on the existing expense instead of creating another
  - Treats a second card of the same place near a recorded order as a possible redelivery, asking before pointing it out as missing
  - Hands each missing order to lancar-despesa-da-empresa, with the trip when there is one, and a personal one to lancar-despesa-pessoal
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] An order delivered in the city of origin on the day of departure stays out of the list
  - [ ] An expense recorded without the trip is linked, not duplicated
  - [ ] Three cases validated with the person

### identificar-pagamento
- **Stability**: experimental
- **Description**: Identify who received an expense already paid and from which account the money left, and link both to the same expense
- **Properties**:
  - Lives at `plugins/finance/skills/identificar-pagamento/SKILL.md`
  - Resolves the recipient company by the name and the tax number on the evidence, and never takes the payment institution or a deduced legal name for it
  - Uses identificar-duplicata before creating, and definir-empresa only with proven data
  - Compares each identifier on the receipt with the registered recipient and shows both values side by side before going on when one differs, even by a letter
  - Links the source account only when the receipt identifies it unambiguously or the person confirmed it for this payment
  - Crosses the type and visible digits of the account holder's document with the registered documents, respecting the mask
  - Keeps the link empty and reports the gap while the account is unknown, without blocking the entry
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the signup for a fair or event, registering the company or the account, and choosing the category

### lancar-despesa-da-empresa
- **Stability**: experimental
- **Description**: Record a payment and trace the financial entry that originated a durable asset
- **Properties**:
  - Lives at `plugins/finance/skills/lancar-despesa-da-empresa/SKILL.md`
  - Reads the expense list and its property names from the data mapping of the project, when the person does not name another list
  - Checks each mapped property name against the source schema, uses the equivalent property the schema shows when a mapped name is missing, such as a renamed title, reports the divergence so the mapping gets fixed, and asks before writing when no safe equivalent exists
  - Records a payment in a currency of `Moedas estrangeiras` with the original amount, the exchange rate, its date and source, and the amount in `Moeda`, and asks when the rate is missing
  - Searches by recipient variations, document, amount, date, and payment method before creating an expense, without asking permission to search
  - Reuses an existing entry and preserves its evidence instead of recording the same purchase twice
  - Records an absent expense in the same execution when its business purpose is confirmed or inferable from context, and asks when that purpose is uncertain
  - Keeps original evidence in the mapped attachment property and reports missing optional fields without inventing them
  - Searches the cost category by product and purpose before leaving it empty, links the one that fits, proposes the most specific when several fit, and suggests creating a category with a name and group when none fits, creating it only after the person agrees
  - Leaves the recipient company and the source account to identificar-pagamento, which links both to the same expense without blocking the entry while the account is unknown
  - Uses a vehicle plate only to find the existing vehicle, links the expense to it through the mapped relation, checking the vehicle side too, keeps the trip relation apart, keeps the plate out of the expense title, description, and notes, and reports the limitation instead of writing the plate as free text when no relation is mapped
  - Verifies the saved entry before reporting that it was recorded
  - Traces the financial entry that originated the purchase or acquisition of a durable asset
  - Leaves the asset page, the split between fixed assets and stock, and a controllable-item purchase to definir-ativo-imobilizado
  - Sends a sale or a mixed sale-and-expense sentence to definir-lancamento-financeiro
  - Does not invent the amount or the date
  - Reads image evidence through reconhecer-imagem and checks names from both the evidence and the accompanying command through definir-grafia before writing
  - Reuses completed recognition and spelling checks, preserving the original operation without recursive handoffs
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the opportunity, the signup update, the task, the agenda, and registering the asset
  - [ ] A confirmed or inferable business expense is recorded after an existence search; an existing expense is reused
  - [ ] A mixed purchase from image evidence excludes the personal item and identifies the person with the confirmed canonical name

### lancar-despesa-pessoal
- **Stability**: experimental
- **Description**: Find or record a personal expense, such as a purchase, a bill, an installment, or a payment slip
- **Properties**:
  - Lives at `plugins/finance/skills/lancar-despesa-pessoal/SKILL.md`
  - Never records a personal expense in the company list, even for a partner
  - Links a bill to the obligation that generated it, with the installment as number/total
  - Leaves the payment date empty until there is a receipt, and keeps original and paid amounts apart
  - Records who paid when someone other than the debtor pays
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### ler-pagamentos-da-plataforma
- **Stability**: experimental
- **Description**: Read the payments and receipts of a platform, such as Airbnb, in the account the person is signed in to, and return date, amount, method, reference, period, and installments per payment
- **Properties**:
  - Lives at `plugins/finance/skills/ler-pagamentos-da-plataforma/SKILL.md`, at version 0.2.3
  - Does not pay, or read the conversation with the host
- **Test Criteria**:
  - [x] The skill is present at that path

### pedir-cotacao-ao-fornecedor
- **Stability**: experimental
- **Description**: Prepare and send the first quote request to each company, and read and answer what it sends back
- **Properties**:
  - Lives at `plugins/finance/skills/pedir-cotacao-ao-fornecedor/SKILL.md`
  - Takes the tax number and the email of the buyer from the page of `Empresa de quem compra`
  - Asks each company for its minimum order, and does not use the minimum of one for another
  - Leaves to the person the price, the payment, and any personal or tax data
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A quote request goes out with the specification and the buyer data, without asking the person for what the records have

### pesquisar-compra
- **Stability**: experimental
- **Description**: Research what to buy, check what the business already has, and recommend options with price, source, and date, without buying
- **Properties**:
  - Skill at `plugins/finance/skills/pesquisar-compra/`
  - Reads the expense, stock, and fixed asset lists before searching the web, and shows an item or a balance that already serves instead of recommending a purchase
  - Also reads the purchase requirement and production cost lists when the project has them, and uses today's cost to show when the purchase pays for itself
  - Takes the seller from the payment record of a past purchase and searches the seller's own store when the marketplace blocks reading
  - Writes the requirements first and marks each one with its source, and marks as not confirmed what nobody confirmed
  - Prefers the maker over the shop over a buying guide, and treats a guide or an affiliate page as a hint, not as proof of compatibility
  - Gives each price with the shop and the date of the lookup, and says when the price came only from a search result or the page is sold out
  - Does not work around a shop that blocks automated reading: it uses what the search showed and asks for the description or a question to the seller
  - Never buys, adds to a cart, or fills in payment details
  - Writes nothing: after the person says they bought, it hands the record to `lancar-despesa-da-empresa`, `gerenciar-estoque`, or `definir-ativo-imobilizado`
- **Test Criteria**:
  - [ ] An item with a balance in stock is shown before any web search
  - [ ] A model that only a guide recommends is marked as not confirmed, with the question for the maker or the seller
  - [ ] A price comes with the shop and the date
  - [ ] A blocked shop page is not retried by another route
  - [ ] The skill ends at the links and does not place an order
  - [ ] A supply in the expenses but missing from stock is reported with a suggestion of `gerenciar-estoque`, without writing

### projetar-caixa
- **Stability**: experimental
- **Description**: Project the cash of the next fairs and other opportunities, from each participation's reserve to the period total compared with the recommended safe cash
- **Properties**:
  - Lives at `plugins/finance/skills/projetar-caixa/SKILL.md`
  - Reads the opportunity, location, and contact point sources and every figure (recommended safe cash, contingency, minimum cost for a smaller point, default horizon) from the project instructions, and asks once when one is empty
  - Uses the registration fee of the specific fair, falls back to the location floor as a provisional fee and says so, and never assumes zero
  - Computes the projected safe cash as the larger of the costs already booked and the safe fee plus the complementary cost, times one plus the contingency, and takes the larger of that and the group floor as the reserve
  - Keeps revenue goals, production, travel, lodging, and the revenue share out of the reserve, and lets the contingency absorb food, travel, parking, and structure
  - Uses the date the person cites and says when the registration is on another date
  - Says whether the period cash is above, equal to, or below the recommended safe cash, and lists the historical references apart from the projected period and the current parameters
  - Only reads: it never changes the structure of the databases it consults
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An empty database makes the skill call the database lookup skill, and an empty figure makes it ask once and not choose
  - [x] An unknown fee is never zero and a missing floor is asked for
  - [x] The reserve is the larger of the projected safe cash and the group floor
  - [x] The response compares the period cash with the recommended safe cash

### realizar-compra
- **Stability**: experimental
- **Description**: Take an order the person asked for to the final screen, and finish it only with a yes to the item, the total, and the payment
- **Properties**:
  - Lives at `plugins/finance/skills/realizar-compra/SKILL.md`
  - Leaves insurance, warranty, address, and payment method to the person
  - Never types a card number, a security code, or a password
  - Records the expense through `lancar-despesa-da-empresa` once the site confirms the payment
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] No order is paid without a yes to the item, the total, and the payment method

### registrar-aporte-ou-retirada
- **Stability**: experimental
- **Description**: Record the money a person tied to the company puts into it or takes out of it, such as a contribution, a loan, a repayment, or a withdrawal, after the opinion of the accounting agent
- **Properties**:
  - Lives at `plugins/finance/skills/registrar-aporte-ou-retirada/SKILL.md`
  - Reads the movements list from the data source the person gives or from the project instructions, and stops when it is not in the connected workspace
  - Checks that the destination account belongs to the company by the tax number of the Pix key on the receipt
  - Calls the accounting agent with the facts and shows its opinion before saving, and keeps the nature as to be confirmed until the person decides
  - Looks the movement up by transaction ID before creating it, and creates one page per movement
  - Records a repayment in cash as a movement in the opposite direction linked to the loan, and reads the balance to repay from the list instead of rebuilding it from the conversation
  - Sends a repayment in products to the sale skill, and never turns the person's money into an expense
  - Does not create the list or a property, and records the data as a dated comment on the account page when the list has no place for it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses sales, expenses, durable assets, and debts with charges

### registrar-ciclo-do-ativo
- **Stability**: experimental
- **Description**: Record what happens to a durable asset after it exists
- **Properties**:
  - Lives at `plugins/finance/skills/registrar-ciclo-do-ativo/SKILL.md`
  - Reads the fixed asset list and its property names from the data mapping of the project, when the person does not name another list
  - Records state, maintenance, repair, loan, partnership, write-off, disposal, sale, loss, exchange, and depreciation on the existing asset
  - Uses the partnerships and loans property for a loan or partnership, and the purchase date plus the price paid for depreciation
  - Writes Observações patrimoniais when no structured property exists, and suggests a property without creating it before a yes
  - Does not delete the page, invent a depreciation method, create a status property, or create the asset page
  - Leaves a payment that has financial evidence to lancar-despesa-da-empresa, and does not create an expense without that evidence
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the asset, choosing stock, recording the payment, and creating the company

### revisar-financas
- **Stability**: experimental
- **Description**: Read cash, profit, the income statement, cash flow, diagnosis, audit, or selling price
- **Properties**:
  - Lives at `plugins/finance/skills/revisar-financas/SKILL.md`
  - Reads `Moeda` and `Habilidade de projeção de caixa` from the project instructions, and leaves the cash projection to the skill it names, when there is one
  - Reads what is already recorded and does not create an entry
  - Presents financial figures in `Moeda`, tables first, then a short summary, alerts, and practical guidance
  - Uses the income-statement and cash-flow templates, with months across the columns, or one column for any other interval or touchpoint
  - Reads any interval or an alias from `Apelidos de intervalo`, such as the week or the month, and asks for the interval when the request names neither an interval nor a touchpoint
  - Narrows the result to one touchpoint, named by `Nome do ponto de contato`, from the entries the source links to it
  - Writes an audit in three parts only when the data is enough, and asks for the desired margin before suggesting a price
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording a sale or expense, moving stock, planning the month, and projecting fair cash
