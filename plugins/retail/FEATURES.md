---
locale: en
---

# retail

Skills of the `retail` plugin, for selling: sales, customers, stock in every channel, prices, store publishing, store policies, and the displays and stand funnel of physical contact points. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### analisar-expografia
- **Stability**: experimental
- **Description**: Compare the displays of a physical contact point by the rate of each stage of the stand funnel and the time of the visit, and suggest the next display to test
- **Properties**:
  - Lives at `plugins/retail/skills/analisar-expografia/SKILL.md`, at version 0.1.0
  - Reads the visits recorded by registrar-funil-da-expografia and compares only displays of the same contact point
  - Points to the stage where each display loses the largest share of people, and splits visits with and without a product presentation
  - Marks a display with fewer visits than `Mínimo de visitas por expografia` as an insufficient sample and leaves it out of the choice
  - Suggests the next display from the one that converted more, changing one thing aimed at its biggest loss, with the hypothesis
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `node --test` covers stage rates, the biggest loss, the presentation split, the insufficient sample, and different contact points
  - [ ] Three cases validated with the person

### associar-venda-a-pessoa
- **Stability**: experimental
- **Description**: Decide who the person of a sale is, checking the name, the payer, and namesakes before linking, label the contact who paid, and decide when an in-person sale to a consumer can stay without a person
- **Properties**:
  - Lives at `plugins/retail/skills/associar-venda-a-pessoa/SKILL.md`, at version 0.4.2
  - Does not record the sale itself
- **Test Criteria**:
  - [x] The skill is present at that path

### auditar-publicacao-do-produto
- **Stability**: experimental
- **Description**: Audit on which sales channels a physical product is published, comparing the project's publication record with what each channel shows, and propose what to record
- **Properties**:
  - Lives at `plugins/retail/skills/auditar-publicacao-do-produto/SKILL.md`
  - Audits one product, or the whole catalog when several may share the same gap, grouping the products by the channels they miss, and hands the bulk fix to publicar-catalogo-nos-canais
  - Does not publish or fix the product
  - Reads `Fonte da verdade das fotos` and reports each channel photo with no counterpart there, or with one not yet approved
  - In a channel that asks for a size chart, checks that the product has one, whether it is the project's image or the one the channel builds, and that it has every size on sale with the measurements of the registry, and reports a missing chart, a channel-built chart nobody asked for, or a size on sale left out of it
  - Compares each measurement of the chart after the project's rounding, and reports a chart without that rounding or without the project's notice
- **Test Criteria**:
  - [x] The skill is present at that path

### conciliar-venda
- **Stability**: experimental
- **Description**: Reconcile the same sale coming from several sources, such as a late online store order, the receipt, and the person's account, field by field
- **Properties**:
  - Lives at `plugins/retail/skills/conciliar-venda/SKILL.md`
  - Reads the sales database from the project instructions, falling back to the entry of lancar-venda
  - Links a late store order to the original sale found by procurar-venda, keeping the real date, payment, amount, and context, and stops with a question when the original sale is missing
  - Keeps the order number, the confirmation id, and the transaction id as three separate fields
  - Shows a per-field diff when sources diverge and has the person confirm the canonical value and source of each field
  - Leaves a page comment, before the change, for each reconciliation decision
  - Answers with the venda-lancada output model
- **Test Criteria**:
  - [ ] The skill is present at that path
  - [ ] A late store order never creates a second sale
  - [ ] Divergent sources produce a per-field diff before any change
  - [ ] A confirmed source for one field does not apply to the others

### definir-cliente-da-loja
- **Stability**: experimental
- **Description**: Find, create, or update the customer of a person in the store, physical or virtual, and link it to the person's record
- **Properties**:
  - Lives at `plugins/retail/skills/definir-cliente-da-loja/SKILL.md`
  - Gives the audience type the project names to a person who showed interest and has not bought, and registers the WhatsApp as a social profile
  - Treats the link of a store customer as a request to register the person, through definir-pessoa, when the list has no page for them
  - Searches the list of people restricted to it, by name and phone, instead of the whole workspace
  - Treats a person who only showed interest and did not buy as a customer, and keeps the interest and the agreed contact in a dated comment
  - Looks for the customer by phone and email before creating, updates the one it finds, and never creates another
  - Saves the customer link in the store field of the person, or in the notes when the field is empty, and keeps the conversation history in the comments of the person's page
  - Does not register the person without the skill that owns it, nor handle sales, orders, products, or marketing consent
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the person in the list, sales, orders, products, and marketing consent

### definir-expografia
- **Stability**: experimental
- **Description**: Register, change, and replicate the display of a physical contact point as a version with a date and time window, a hypothesis, and the reason of each piece on its support
- **Properties**:
  - Lives at `plugins/retail/skills/definir-expografia/SKILL.md`, at version 0.1.1
  - Reads the display list and the pieces list from the project data mapping, and recommends them without creating them when they are missing
  - Creates a new display, derived from the current one, whenever the setup changes, and closes the current window at the start of the new one
  - Links each piece to the unit on display, not to the variant, with support, level, side, order, sizes on display, and the reason the person gave
  - Replicates at the same time by adding the contact point, and at another time by deriving a new display with the pieces copied
  - Validates the plan with `scripts/display.js` before saving: windows to close, overlaps on the same contact point, and pieces without a unit or a reason
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `node --test` covers closing the open window, overlaps, replication to another contact point, and incomplete pieces
  - [ ] Three cases validated with the person

### definir-formato-do-preco
- **Stability**: experimental
- **Description**: Decide whether a sale price is round or broken, its ending, and the rounding of the cash and installment prices
- **Properties**:
  - Lives at `plugins/retail/skills/definir-formato-do-preco/SKILL.md`
  - Keeps the round price as the default and accepts a broken one only with a stated function, such as conversion, entry product, campaign, clearance, or a price barrier
  - Rounds a price that comes from a fee or an installment term up to the nearest round price and shows that the net value is not below the base price
  - Gives the cash price the ending the project sets and says that it is a conversion price
  - Asks before treating a price that the person already set as changed to fit the format
  - Leaves recording the price, its history and its justification to registrar-preco-de-produto-fisico
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A piece that must sustain desire gets a round price, and an entry item may get a broken one with the function said

### definir-politica
- **Stability**: experimental
- **Description**: Create and update the business policies, such as sale, shipping, service, exchange, and return, with source and validity, from a decision or a new external rule
- **Properties**:
  - Lives at `plugins/retail/skills/definir-politica/SKILL.md`, at version 0.3.0
  - Fills who decided and the decision date in the policy properties, and leaves them empty and asks when the source does not say
  - Dates each change comment in the person's time zone
  - Does not change skills or the project instructions
- **Test Criteria**:
  - [x] The skill is present at that path

### enquadrar-foto-de-produto
- **Stability**: experimental
- **Description**: Put the approved photo of a product on the format of each sales channel, with the whole garment and no AI, and fix a cropped link preview
- **Properties**:
  - Lives at `plugins/retail/skills/enquadrar-foto-de-produto/SKILL.md`, and starts at version 0.1.0
  - Runs its own `frame_product_photo.py`, and asks before replacing a photo that is live or publishing a theme
  - `meta_debugger.js` asks the Meta Sharing Debugger to read a product link again and reads the preview, without logging in
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] Five photos of a live store were reframed and replaced

### escrever-texto-de-produto
- **Stability**: experimental
- **Description**: Write the title, description, SEO title and meta description of a physical product in the brand voice, with the archetype mix, storytelling, copywriting, SEO and GEO, adapted to each sales channel
- **Properties**:
  - Lives at `plugins/retail/skills/escrever-texto-de-produto/SKILL.md`
  - Reads the whole product registry and says where each archetype of the mix shows up in the text
  - Opens with the product sold; an included accessory comes after, with the ways to use it at the end; an accessory sold alone opens its own description
  - Keeps the SEO title and meta description on the product, within their limits, and checks every version against the vocabulary
  - Reads whether each channel takes rich text: names of products and collections in bold, foreign words in italics; plain text gets hyphen lists
  - Keeps the commercial name of a material, its article code, its manufacturer, and its supplier out of every text the public reads, and states the composition and the look instead, unless `Nome comercial do material no texto público` is `sim`
  - Follows `extrair-historia` for the story of a person the text tells
  - Hands the writing to the `copywriter` agent when the project has it
  - Does not publish to a channel or set the price
- **Test Criteria**:
  - [x] The skill is present at that path

### gerar-modelo-3d-de-produto
- **Stability**: experimental
- **Description**: Build the 3D model of a physical product from photos, as a GLB for the store, checking each part against them
- **Properties**:
  - Lives at `plugins/retail/skills/gerar-modelo-3d-de-produto/SKILL.md`, in the `retail` plugin
  - Asks for an angled close-up of each part before modeling it, and compares renders with the photos from the same angles
  - Puts fabric relief into the mesh and into a normal map
  - Keeps a textual 3D project description, updated on each correction, with the checkable fields in a separate section
  - Does not take photos or publish the model
- **Test Criteria**:
  - [x] The skill is present at that path

### gerar-tabela-de-medidas
- **Stability**: experimental
- **Description**: Generate the size chart of a product as an image, from the measurements of the registry, with the project's rounding and notice
- **Properties**:
  - Lives at `plugins/retail/skills/gerar-tabela-de-medidas/SKILL.md`, and starts at version 0.1.0
  - Makes the image with the story in `Story da tabela de medidas`, found through its repository, file, and address parameters, never by hand, with the brand and background of their parameters, by default the project brand and the channel page color, and a caption saying whether a measurement is of the finished piece or of the body
  - Puts every size on sale in the chart, and leaves out and names a size with no recorded measurement
  - Accepts a finished measurement taken on the garment, written on the pattern, or set by the pattern maker as a change to the pattern, and says where it comes from
  - Refuses to invent or estimate a garment measurement and lists what is missing
  - Rounds each measurement by `Arredondamento da tabela de medidas` only in the chart, reads the rounded value from `Propriedade da medida arredondada` when the registry has it, and never writes the rounded value over the exact one
  - Puts the text of `Aviso da tabela de medidas` word for word in the footer of every chart, and no notice when it is empty
  - Uses the chart a channel builds from fields only as `Tabela de medidas nativa do canal` says
  - Checks each number of the image against the registry, and notes the exact and the shown measurements and the image file in a dated comment on the product page
  - Puts the product name in the title of the image and in the file name, in lowercase with hyphens, so the chart of one product is not sent to another
  - Puts the brand in the place and with the colors that `Marca da tabela de medidas` says, and checks them in the image
  - Keeps a preposition on the line of the word that follows it when a text of the image breaks in two
  - Does not calculate the pattern or publish the product
- **Test Criteria**:
  - [x] The skill is present at that path

### gerenciar-estoque
- **Stability**: experimental
- **Description**: Update the balance of an exhaustible item and leave payment outside
- **Properties**:
  - Lives at `plugins/retail/skills/gerenciar-estoque/SKILL.md`
  - Reads the stock list and its property names from the data mapping of the project, when the person does not name another list
  - Updates the current balance for an entry or an exit and leaves an unknown balance empty
  - Accepts only metro, unidade, pacote, rolo, and kit as the balance unit
  - Sends the cash effect to definir-lancamento-financeiro and does not record the payment or create a cost category
  - Asks the quantity before suggesting a replenishment
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses a durable good, recording the payment, and creating the cost category

### lancar-venda
- **Stability**: experimental
- **Description**: Register, complete, or correct a sale of one or more products, linking the customer and units that already exist and leaving an audit trail
- **Properties**:
  - Lives at `plugins/retail/skills/lancar-venda/SKILL.md`
  - Reads the sales database, the optional units database, and the invoice rule from the project instructions, and asks once when a value other than a database is empty, and calls the database lookup skill for a database
  - Follows procurar-venda before creating, by order number, order link, and transaction id, or by the real date, the customer, and the units when none of the three exists
  - Sends a late store order or another source of the same sale to conciliar-venda
  - Never creates the person, product, unit, or variant, and never writes the sold pieces or the stock balance
  - Records the discount reason and keeps nominal price, discount, credit, amount paid, and amount received distinct, with fees and transfers never counted as a discount
  - Takes the amount received, the net release, from the received-amount reconciliation skill
  - Flags a shipped sale that needs an invoice from the configured start date, except for the delivery form that does not ship
  - Leaves a page comment, before the change, for each migration, correction, or reversal
  - Answers with the venda-lancada output model, with the link of each sale, unit, variant, and product
- **Test Criteria**:
  - [ ] The skill is present at that path
  - [ ] An existing sale is updated and a second one is never created
  - [ ] A missing customer or unit stops the skill with a question
  - [ ] A late store order goes to conciliar-venda
  - [ ] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### ler-visita-em-video
- **Stability**: experimental
- **Description**: Read, on the Mac, a video of a person in front of the stand with Apple Vision, split the visit into phases, and turn them into funnel events with the fewest tokens
- **Properties**:
  - Lives at `plugins/retail/skills/ler-visita-em-video/SKILL.md`, at version 0.2.1
  - Extracts one frame per second and reads each with Vision: people, where their feet are, hand height against the shoulders, and scene labels
  - With zones marked once per display and camera on a grid over an empty frame, names the zone where the person stands, such as a rack, the mirror, or the fitting room
  - Without zones, splits the visit into empty, present, reaching, and far phases, and joins a one-second detector miss
  - Joins several cameras on one clock by the recording time of each video, the first camera winning where both see the person
  - Does not count a mannequin pose without a person box as a person
  - Opens one contact sheet with the middle frame of each phase instead of every frame
  - Hands the events to registrar-funil-da-expografia and marks what the image does not show as inferred
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `scripts/test_visit.py` covers frame labels, the mannequin, phases, the detector gap, the key frames, the compact output, zones, and two cameras
  - [ ] Three videos validated with the person

### procurar-venda
- **Stability**: experimental
- **Description**: Answer whether a sale was already registered and which sales happened on a day, of a product, or for a person, reading only
- **Properties**:
  - Lives at `plugins/retail/skills/procurar-venda/SKILL.md`
  - Reads the sales database from the project instructions, falling back to the entry of lancar-venda, and calls the database lookup skill when it is empty
  - Searches by date or period, product or variant, customer, touchpoint, order number, order link, transaction id, and amount, with every criterion the person gave
  - Finds the page of the person, product, unit, or touchpoint first and searches the sales linked to it, with every spelling of a name through definir-grafia
  - Compares an amount with the amount paid for the products, the amount with shipping, and the amount received, and says which one matched
  - Shows, for each sale, the page link, the order, the date and time, the amount, the payment status, the customer, the variants, and the linked units, and says which field is empty
  - Shows every similar sale without choosing, and a sale that matches only part of the criteria with what matches and what diverges
  - With no result, names the criteria used and says it found nothing
  - Never creates, completes, or corrects a sale, which stays with lancar-venda
- **Test Criteria**:
  - [ ] The skill is present at that path
  - [ ] The description refuses registering, completing, correcting, or reconciling the sale
  - [ ] A sale is found by each criterion alone
  - [ ] Several similar sales are all shown and none is chosen
  - [ ] No result names the criteria used and creates nothing

### publicar-catalogo-nos-canais
- **Stability**: experimental
- **Description**: Publish in bulk the active products missing from the sales channels of the store, the ones in stock first, and tag what was fixed
- **Properties**:
  - Lives at `plugins/retail/skills/publicar-catalogo-nos-canais/SKILL.md`
  - Starts from the catalog audit of auditar-publicacao-do-produto and notes which channels each product misses before publishing
  - Publishes the active products in stock first, then the ones out of stock, and leaves drafts and archived products out, by name
  - Adds to each fixed product a dated audit tag and a tag with what was missing until the date of the fix, without removing any tag
  - Reads the configuration warning of each channel, because a channel that is not set up accepts the product and delivers nothing
  - Reads the Shopify admin list and builds the bulk addresses with `scripts/catalog_channels.js`, which writes nothing
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `node --test` covers reading the rows, the lots, unread rows, and the bulk addresses
  - [ ] Three cases validated with the person

### publicar-produto-fisico
- **Stability**: experimental
- **Description**: Publish, fix, and take off a physical product in a sales channel, such as the Mercado Pago catalog, with the rules every channel shares and one adapter per channel
- **Properties**:
  - Lives at `plugins/retail/skills/publicar-produto-fisico/SKILL.md`
  - Keeps `publicar-produto-fisico-no-mercado-pago` in `metadata.aliases`, so its parameters and its Notion page still apply
  - Reaches each channel in the order of the execution channels, and turns a call found in the browser into an adapter operation with a test
  - Each adapter in `plugins/retail/scripts/sales-channels/` has the operations of `port.js`, `find`, `read`, `create`, `update`, `uploadPicture`, `setPicture`, `verify`, and `deactivate`, or lists the ones the channel lacks in `unsupported`
  - Checks every SKU with `productPort.isValidSku` before writing it, and never overwrites a different channel SKU in silence
  - Reads the photo limit of the channel in the sales channels database before every upload
  - Changes the photo of a variant in one adapter call, `setPicture`, that reads the item again and says whether the photo is there and the status is the same
  - Finds the variants without a photo with `missingPictures` and `fillPictures` in the Mercado Pago and `pictures` in the Shopify
  - In a channel that keeps the photo per variant, gives the photo to every variant of the product that lacks it, including a paused one, without turning it on again
  - Has a Shopify adapter that builds each GraphQL operation for the connected MCP and reads its answer, from the command line with `plan`, `parse`, and `verify`
  - Leaves what only the Shopify judges, such as the slug and post readiness, to publicar-produto-fisico-na-shopify
  - Leaves what only the BlackZAP judges, such as the campaign and the offer price, to publicar-produto-fisico-na-blackzap
  - Reads every property of the product and its variants and carries every useful fact to the channel, even when the channel does not require it
  - Looks for the commercial name of the material, its article code, its manufacturer, and its supplier in the texts before sending them, and warns when it finds one
  - Takes the registration to the end, so that the person only reviews it: reads the whole list of fields the channel accepts, fills each one the registry, the photos, or the person answers, and lists each one left empty with the reason
  - Generates a new photo with gerar-foto-de-moda in the same run when there is no approved photo or the photo is not faithful to the piece, and keeps it in the draft until the person approves it
  - Writes a proposed description into the draft when none is approved, marked in the registry as pending approval, and never puts it live without a yes
  - Asks for every missing field in one list, at the start or with the delivery, and records the answers in the registry, or in a dated comment on the product page when the registry has no property, recommending the property without creating it
  - Gives every product with a size that goes to a channel the size chart image of gerar-tabela-de-medidas, without waiting to be asked
  - Takes a product, a closed collection, or a partner brand off every channel with `deactivate`, which keeps the item to turn on again, and marks each publication closed in the publications database
  - Finds every product of a brand through the brands of its collection, one brand or more in a collab, to take that brand off every channel
  - Fills the Shopify vendor with `productPort.brandName`: the partner alone for a resale, the house first and the partner joined by " x " for a collab, never the maker
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `plugins/retail/scripts/sales-channels/contract.test.js` runs every adapter against a fake channel with `npm test`
  - [x] The Mercado Pago adapter keeps the SKU and the quantity it read on a photo-only update
  - [x] The Shopify adapter keeps only the exact SKU from a variant search and reads the price as a number
  - [x] Every adapter's `setPicture` reports `ok` only when the item read again has the photo
  - [x] Every adapter's `deactivate` reports `ok` only when the item read again is off
  - [x] `productPort.brandName` names the partner of a resale, the house and the partner of a collab, and nothing for a product with no brand

### publicar-produto-fisico-na-blackzap
- **Stability**: experimental
- **Description**: Publish, update, and take off a physical product in the BlackZAP retailer portal, with the campaign, the single subcategory, and the offer price
- **Properties**:
  - Lives at `plugins/retail/skills/publicar-produto-fisico-na-blackzap/SKILL.md`
  - Follows publicar-produto-fisico for every rule all channels share, and reaches the portal through the BlackZAP adapter of that skill
  - Reads the active campaign code from the sales channel page and turns a product of a past campaign back on with `activate`, never `create`
  - Asks for the offer price when the registry has none
  - Turns the offer off in the configured campaign only, one `deactivate` per campaign
  - Offers recortar-fundo-de-imagem when the product has only a photo with a background
- **Test Criteria**:
  - [x] The skill is present at that path

### publicar-produto-fisico-na-shopify
- **Stability**: experimental
- **Description**: Publish and fix a physical product in the Shopify store, with title, slug and redirect, category attributes, description, sale readiness, post tagging, and the publication to channels the store feeds
- **Properties**:
  - Lives at `plugins/retail/skills/publicar-produto-fisico-na-shopify/SKILL.md`
  - Keeps `publicar-produto-fisico-na-loja-virtual` and `definir-produto-na-loja` in `metadata.aliases`
  - Follows publicar-produto-fisico for every rule all channels share, and reaches the store through the Shopify adapter of that skill
  - Changes a handle with the redirect from the old address and points earlier redirects straight at the new one
  - Publishes to a channel that an app manages, such as TikTok Shop, through the API, looks for the product in the app, and asks the person to publish only when it is not there
  - Fills the category attributes, the product and variant metafields, the country of origin, the shipping package, the description, the SEO, and the photo before saying the product is registered
  - Creates a missing attribute entry when its value is already in the Shopify taxonomy, and asks before creating any other label
  - Compares the shipping packages of the store with the registry, and leaves listing and creating them to the admin settings, because the API does neither
  - Replaces the size chart already in the product photos through the adapter, and asks before adding one to a product that has none
  - Leaves what only TikTok Shop asks for, such as its required fields and the size chart in the app form, to publicar-produto-fisico-no-tiktok-shop
  - Does not register the product, record the price, or sync the stock
- **Test Criteria**:
  - [x] The skill is present at that path

### publicar-produto-fisico-no-tiktok-shop
- **Stability**: experimental
- **Description**: Take a physical product from the Shopify store to TikTok Shop, with the fields the channel requires, the size chart image, and the check after every sync
- **Properties**:
  - Lives at `plugins/retail/skills/publicar-produto-fisico-no-tiktok-shop/SKILL.md`
  - Follows publicar-produto-fisico and publicar-produto-fisico-na-shopify, and never creates the product in TikTok Shop
  - Looks for the official command line and the API of TikTok Shop before asking the person for a manual step, and says in the same answer that a Partner Center developer account makes that step unnecessary
  - Completes the category, brand, and attributes TikTok Shop asks for before the sync, and reads the product state in the app afterwards
  - Sends the size chart image through the command line or the API when the project has the developer account, and otherwise asks the person only to upload it to the size chart field of the app form, one product at a time, with the product name, the file name, and the folder
  - Opens the image in that field before saving and syncing, compares its title and sizes with the product of the form, and does not save when one differs
  - Uses the native Seller Center size chart only on request, and replaces one nobody asked for with the uploaded image
  - Repeats the comparison in the app form and in Seller Center after every sync, says what it saw, and notes it in the product comment
  - Does not register the product in the store, make the size chart image, record the price, or sync the stock
- **Test Criteria**:
  - [x] The skill is present at that path

### registrar-funil-da-expografia
- **Stability**: experimental
- **Description**: Record, during a physical contact point, the path of each person in front of the pieces, from passing by to buying or leaving, per unit and on the current display
- **Properties**:
  - Lives at `plugins/retail/skills/registrar-funil-da-expografia/SKILL.md`, at version 0.2.0
  - Finds the current display through definir-expografia and registers it first when there is none
  - Turns short sentences told during the event into timed events: passing, stopped, touched, in hand, mirror, trying on, back on the rack, bought, and left
  - Keeps one state per unit, so the same person can have one piece in the fitting room and another in hand
  - Records a product presentation as an event that changes no state, with who presented it
  - Validates each visit with `scripts/funnel.js` before saving, and closes the visits of the window with the sales found by procurar-venda
  - Hands a video of the stand to ler-visita-em-video, which returns the events
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] `node --test` covers every allowed transition, refused transitions, leaving with a piece in hand, presentations, outcome, and time
  - [ ] Three cases validated with the person

### registrar-preco-de-produto-fisico
- **Stability**: experimental
- **Description**: Record, change, suggest, or check the price of physical products, with the history of each change
- **Properties**:
  - Lives at `plugins/retail/skills/registrar-preco-de-produto-fisico/SKILL.md`
  - Reads the source of the history before asking for an earlier price or the date of a change
  - Adds a new line for each change, and never edits or deletes an old one
  - Gives a product without history an initial line, without making up a price or a date
  - Lists the channels that repeat the price in `Canais que repetem o preço`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real price change is recorded with its history

### sincronizar-estoque-dos-canais
- **Stability**: experimental
- **Description**: Take the stock counted in the units database to the online store and the Mercado Pago catalog
- **Properties**:
  - Lives at `plugins/retail/skills/sincronizar-estoque-dos-canais/SKILL.md`
  - Counts the units, and never lets the number of a channel decide
  - Finds each variant by its stored SKU, and leaves an invalid or conflicting SKU out with the reason
  - Shows the plan and waits for a yes, and reads each channel again after writing
  - Never deletes a variant that sold out
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real sync leaves both channels with the count of the database
