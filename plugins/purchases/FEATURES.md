---
locale: en
---

# purchases

Skills of the `purchases` plugin, for buying: the requirement, the search for options, the request for a quote, and the order. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### definir-requisito-de-compra
- **Stability**: experimental
- **Description**: Close and record the specification of a purchase, by interviewing the person, before looking for companies
- **Properties**:
  - Lives at `plugins/purchases/skills/definir-requisito-de-compra/SKILL.md`
  - Fills the output model `briefing-de-especificacao-de-compra`
  - Records one requirement per item, and warns about similar items
  - Asks each thing once, and never completes an answer
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real requirement is recorded before the quote

### pedir-cotacao-ao-fornecedor
- **Stability**: experimental
- **Description**: Prepare and send the first contact for a quote to each company that can sell or make the item, and read what comes back
- **Properties**:
  - Lives at `plugins/purchases/skills/pedir-cotacao-ao-fornecedor/SKILL.md`
  - Sends the closed specification, and tells a preference from a requirement
  - Looks for another channel when a company only has a landline
  - Leaves the received quote to `definir-orcamento-de-fornecedor`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real quote is requested from more than one company

### pesquisar-compra
- **Stability**: experimental
- **Description**: Research what to buy, check what the business already has, and recommend options with price, source, and date, without buying
- **Properties**:
  - Skill at `plugins/purchases/skills/pesquisar-compra/`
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

### realizar-compra
- **Stability**: experimental
- **Description**: Take a purchase to the last screen, decide the extras of the checkout, and finish only with a yes
- **Properties**:
  - Lives at `plugins/purchases/skills/realizar-compra/SKILL.md`
  - Asks for the yes to the item, the total, and the payment
  - Covers a payment link and a shipping bill, and sends the receipt to who charged
  - Never types the card
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real purchase is finished after the yes
