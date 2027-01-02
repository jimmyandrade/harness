---
locale: en
---

# fashion

Skills of the `fashion` plugin, for the fashion area, such as fabrics, prints, trims, care labels, patterns, the production of each unit, and the photos of the clothes. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### cadastrar-colecao
- **Stability**: experimental
- **Description**: Record, update, and review a collection or a drop, with its concept, summary, and change history
- **Properties**:
  - Lives at `plugins/fashion/skills/cadastrar-colecao/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Tells a collection, one concept with a start and an end, from a drop
  - Fills the `resumo-de-colecao` template and keeps the narrative ahead of the garments
  - Comments on every affected page when the collection architecture changes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real collection is recorded in the project database

### cadastrar-look
- **Stability**: experimental
- **Description**: Record, update, review, and read a look and the garments that make it up
- **Properties**:
  - Lives at `plugins/fashion/skills/cadastrar-look/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Treats visual similarity as a hypothesis and links only confirmed garments
  - Requires the number of garments in `Mínimo de peças no look`, 2 by default
  - Searches by name, name variants, and garments before creating
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real look is recorded in the project database

### criar-croqui
- **Stability**: experimental
- **Description**: Draw the base figure, a garment sketch, and the editorial sketch of a look
- **Properties**:
  - Lives at `plugins/fashion/skills/criar-croqui/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Delivers one image file per pose, never a pose sheet, and no signature
  - Keeps the base figure in the shape of the `croqui-base` output template
  - Uses the default persona and the pose set from the project parameters
  - Generates a realistic persona image only for internal use, with `Imagem de persona gerada por IA`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A base figure drawn for a real persona is approved by the person

### cadastrar-croqui
- **Stability**: experimental
- **Description**: Record a sketch with its images, data, and links to product, persona, and base sketch
- **Properties**:
  - Lives at `plugins/fashion/skills/cadastrar-croqui/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Adds a new pose to the same record, without overwriting attachments
  - Keeps images and data in properties, and takes the collection from the product
  - Reads database and property names from the project
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real sketch is recorded in the project database

### criar-estampa
- **Stability**: experimental
- **Description**: Create a print from a photo or an existing base, from the cut-out element to the distributed motif and the seamless repeat
- **Properties**:
  - Lives at `plugins/fashion/skills/criar-estampa/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Starts from a photo or an existing base, and redoes only the step that is missing
  - Corrects color first, then cuts out and treats the element, and records the background decision
  - Delivers the distributed motif as its own step, with edges that already meet and a card that shows the repeat with and without the outline of each tile, and adjusts the repeat only on request
  - Spreads motifs with a seeded script that places each one at the emptiest point, draws it in the nine neighbor positions, and picks the seed with the most even space
  - Repeats in a straight, half-drop, or brick layout, and closes a continuous drawing by swapping its four quarters
  - Merges two or more layers in one tile, from a small and faded back to a large and opaque front, each with its own layout, scale, and opacity, taken from a design system token or a number
  - Mixes any number of motifs in equal parts, keeps equal ones apart, and lets each one stay in a single layer or go to all of them
  - Uses the single canonical file of each motif at any height, for the whole print or for one layer, with no resized copy to keep
  - Draws an edited list of placements as it is, so that one motif can move without a new draw of the whole print
  - Checks the repeat from afar, so that no unplanned fan or row reaches the person
  - Keeps a clean base of the motif and of the repeat, and derives blocks and variations from copies
  - Keeps the placements and the motifs of each version, since a seed gives another print after the script changes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] What leaves one edge of the tile enters on the opposite one, in the three layouts
  - [x] Layers with different layouts share one tile, and only the faded layer loses opacity
  - [x] The output of a print draws the same print again, and an edited placement still closes at the edges
  - [x] A motif file drawn at a given height matches a resized copy of it, and the output draws the same print again
  - [ ] A print made from a real photo is approved by the person

### definir-aviamento
- **Stability**: experimental
- **Description**: Catalog a trim, link it to the products that use it, and propose or look up the expense of buying it
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-aviamento/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.8
  - Treats the trims database as the source of truth, and links a product to the trim through the `Usado em` relation, never as loose text in the product page
  - Looks the trim up first, including its name variations, links an existing one, creates a missing one with the minimum before linking it, and asks for confirmation when two records match
  - Keeps the short description free of any measure, and moves a measure it finds there into the millimeter properties
  - Writes only the width, height, and depth in millimeters as whole numbers, and never edits the centimeter and `Medidas` formulas
  - Fills the company that designed the trim and the producing company as separate properties, accepts the same company in both, and fills only the one it confirmed
  - Writes the name variations as a bulleted list with each term in quotes, separated by semicolons, ending with a period
  - Looks up or proposes the expense of buying the trim through the company expense skill, and sends the stock balance of a consumable trim to the stock skill
  - Keeps the cost trace in the product cost database when the trim weighs on the cost, without replacing the trims relation
  - Calls the duplicate, company, person, spelling, color, and stock skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An existing trim is linked and not created again
  - [x] A missing trim is created with the minimum before the link is made
  - [x] A measure in the short description moves to the millimeter properties
  - [x] The formula properties are never written
  - [x] The design company and the producing company are filled as separate roles
  - [x] The name variations follow the quoted bullet list format
  - [x] The expense is looked up or proposed through the company expense skill, never created alone

### definir-cuidados-de-conservacao
- **Stability**: experimental
- **Description**: Define, correct, and review the care instructions on the label of a textile product variant by NBR NM ISO 3758, with the washing, bleaching, drying, ironing, and professional care symbols
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-cuidados-de-conservacao/SKILL.md`, in the `fashion` plugin, at version 0.3.0
  - Answers a customer question about keeping the piece in short bullets in the brand voice, only from the sheet, the recorded comment, or the standard
  - Records a care informed by a person with a comment that has the date, the time, and who said it, asking when the author is unknown
  - Fills a process that no part defines with the default of the canonical care list, and asks when the category has none or more than one
  - Keeps the canonical list by the process of each symbol, with a level per category from 0, without repeats or gaps
  - Reads `Onde gravar os cuidados`: with `variante`, the default, it records the care on the variant, one property per process; with `tecido e aplicação`, it records the care from the sheet on each fabric and appliqué, computes the variant's care from its parts, says which process came from the project default, and never creates a care property on the variant
  - Treats the care as belonging to the variant, not the fabric, and reads the care of every fabric and appliqué of the variant from the supplier sheet, with the source link, never from memory
  - Asks the supplier for a missing care through the fabric skill and records no care for that variant until the sheet arrives
  - Builds one care for the product as a whole, keeping in each process the gentlest limit among the parts, and says which part limited each process
  - Writes the five processes in the order the technical regulation requires, and applies its rules: professional cleaning when washing is not allowed, natural drying when tumble drying is not, and "produto descartável" when nothing is allowed
  - Uses the symbols of the edition in `Edição da NBR NM ISO 3758`, 2026 by default, and adds the matching text to each symbol missing from `Edição citada pelo regulamento técnico`, 2013 by default
  - Sends a doubt about a symbol or a regulation rule to the agent in `Agente de norma ou lei`
  - Reviews in batch through a plan validated against the sheets, writes only after the person's yes, and hands over the variants whose care changed so their labels can be recreated, without printing any; with `tecido e aplicação`, the plan also lists the fabrics and appliqués to record and sets apart the variants that only gain the sheet as source
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] Two fabrics with different care give one care, with the part that limited each process
  - [x] Washing not allowed brings professional cleaning, and tumble drying not allowed brings natural drying
  - [x] A fabric without care on its sheet makes the skill ask the supplier and record no invented care
  - [x] A symbol that exists only in the newer edition gets its matching text
  - [x] The answer names the edition used and the source of each care
  - [x] The batch review shows a plan, writes after the yes, and lists the variants that changed
  - [x] Without `Onde gravar os cuidados`, the care is recorded on the variant as before
  - [x] With `tecido e aplicação`, the care is recorded on the fabric and appliqué, and no care property is created on the variant
  - [x] With `tecido e aplicação`, the batch plan sets apart the variants that only gain the sheet as source, and only the changed ones go to the label list

### definir-item-de-guarda-roupa
- **Stability**: experimental
- **Description**: Record, update, and read the items of a person's wardrobe, from the brand or from another one
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-item-de-guarda-roupa/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Keeps an item apart from a product: no price, production, label, or sales channel
  - Links the brand as a relation to the brand database and the brand's own item to its unit, which proves it is from the archive
  - Reuses the project databases for the type, the color, and the photo
  - Takes the brand, the material, and the shape from the person or a record, never from one image
  - Splits the description a wardrobe app suggests into one value per property, after it checks each part against a real photo or video
  - Links the item to one row per part and color, such as a white collar, so each trim keeps its own color
  - Does not create the database: it lists the fields and waits for the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real item is recorded in the project database

### definir-molde
- **Stability**: experimental
- **Description**: Guide, review, and record the pattern of a garment by the project's pattern-making method, in a quarter pattern, and ask for the measure that is missing
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-molde/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0, with the alias `molde`
  - Reads the project's method from the page in `Método de modelagem` and keeps no method in the skill; with that parameter empty, it says the project has no method recorded and does not fill one in from memory
  - Works in a quarter pattern unless told otherwise, and says how it read each measure
  - Treats a garment from a meeting, class, or recording as a case study, and never reuses its measures for a new garment
  - Separates the fixed anatomical references from the pattern-making decisions, asks for each missing variable, and sets the likely inferences apart from what is still unconfirmed
  - Confirms the top and bottom of a hybrid garment, the link between them, the back, and the neckline before giving a final measure
  - Asks which garment family a transcription meant when the request mixes distant families
  - Cites a measurement norm with its status, the date it was checked, and its link
  - Records a new version of a pattern as a new record linked to the old one, and proposes what it learns from a recording for the method page, writing only after the yes
  - Records the exact measure and leaves the rounding of the store's size chart to gerar-tabela-de-medidas
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A measure without a fraction is read as a quarter, and the answer says so
  - [x] A width from another garment is asked again, not reused
  - [x] A body tied only at the front gets its parts, back, and neckline confirmed before any final measure
  - [x] A body described like a bolero gets its family confirmed
  - [x] A norm is cited with its status, date, and link
  - [x] Without a method page, the skill says so and does not invent one

### cadastrar-foto-de-moda
- **Stability**: experimental
- **Description**: Record and classify each fashion photo, with type, angle, scene, links, file name, alternative text, status, and history
- **Properties**:
  - Lives at `plugins/fashion/skills/cadastrar-foto-de-moda/SKILL.md`, at version 0.11.1
  - Reads a photo and drafts its alternative text on the Mac with its own scripts
  - Makes the approved main photo of a product the icon and cover of its page, its variants, and its units, through `anexar-arquivo-no-notion`
  - Does not treat, recreate, or publish the photo
- **Test Criteria**:
  - [x] The skill is present at that path

### cadastrar-midia-bruta
- **Stability**: experimental
- **Description**: Register each photo as it was captured, the raw media, with the original file, the original name, the source, the type, the angle, and the alternative text
- **Properties**:
  - Lives at `plugins/fashion/skills/cadastrar-midia-bruta/SKILL.md`, and starts at version 0.1.0
  - Asks for the album or the original file when the image came through the conversation, which is a reduced copy
  - Puts the original in the same record that held a reduced copy, with no second record
  - Reads the authorship from the person, not from the owner of the device
  - Does not check the album, record the fashion photo, treat, or publish the image
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real album is registered with the original files

### gerar-foto-de-moda
- **Stability**: experimental
- **Description**: Create a new image of a garment or look from real photos, keeping the product and the model
- **Properties**:
  - Lives at `plugins/fashion/skills/gerar-foto-de-moda/SKILL.md`, and starts at version 0.1.0
  - Generates through gerar-imagem-com-ia and reviews with the `revisao-de-foto-de-moda` template
  - Tells a thread bartack from a metal rivet at every reinforcement point, and asks when the photo does not show it
  - Smooths the creases that come from how the piece was photographed, and keeps the wash, the wear, and the texture of the piece
  - Shows two versions or more on one comparison sheet, next to the real photo, with enlarged details and the difference in words
  - Uses only real faces and bodies unless `Pessoa modelo gerada por IA` is `sim`
- **Test Criteria**:
  - [x] The skill is present at that path

### tratar-foto-de-moda
- **Stability**: experimental
- **Description**: Improve a fashion photo that already exists, without creating another image
- **Properties**:
  - Lives at `plugins/fashion/skills/tratar-foto-de-moda/SKILL.md`, at version 0.16.0
  - Cuts the garment with its own script and takes the background out through recortar-fundo-de-imagem
  - Sends a photo that does not exist yet to gerar-foto-de-moda
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-tecido
- **Stability**: experimental
- **Description**: Register, correct, and complete a fabric from the supplier technical sheet or label, with one page per color, the composition in percentages, and the sheet attached
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-tecido/SKILL.md`
  - Looks for the sheet in the quote, the invoice, the product pages, the fabric photos, the conversations, and the email before asking the supplier, and asks only for what is missing
  - Treats each color of a fabric on the sheet as a page: one page per color, asking the color the sheet does not give
  - Writes the composition as one row per fiber, named with the percentage and the fiber abbreviation, and reuses a row that exists
  - Fills an empty composition, leaves an equal one, corrects a different one when the fabric is the sheet article, and keeps one from another purchase with a comment and a task
  - Links the print to the fabric page, asks which print when the sheet does not say, and never writes the print on the product or the variant
  - Charges the person for what a new fabric lacks: the composition, the technical data the sheet does not give, and a photo, from which it registers the print of a printed fabric; a fabric created before the project cutoff date is not charged
  - Updates the sheet section of a page instead of adding another, and puts the PDF in the sheet file field when the project defines it
  - Calls the database lookup skill when the fabric database, the composition database, the print database, or the photo field is empty in the project instructions, and asks the abbreviation of a missing fiber
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The sheet sources are searched before the supplier is asked
  - [x] An empty database parameter makes the skill ask and not choose
  - [x] A composition from another purchase is kept, commented, and tracked by a task
  - [x] The sheet section is updated and never duplicated
  - [x] A new fabric without sheet or photo is charged and left pending, and one before the cutoff date is not

### definir-estampa
- **Stability**: experimental
- **Description**: Register, correct, and link a print to the fabric that has it, with its photo
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-estampa/SKILL.md`
  - Links the print to the fabric, never to the product or the variant, and registers a missing fabric with the fabric skill first
  - Reads the print database again and looks for a duplicate by name and motif before creating, and reuses a print that exists
  - Keeps the motif as a record that serves many prints when the project has a motif database, and as a field of the print when it does not, with no relation to an appliqué of the same motif
  - Keeps a single canonical file for each motif, and records the height a layer used in the recipe instead of a resized copy
  - Records the recipe in properties, with one row for each motif in each layer of a print, counts the uses in the placements file, and explains what the seed is
  - Shows the exact list of missing properties and databases, and creates them only after the person agrees
  - Charges the person for the photo and the information of a new print, leaves it pending without the photo, and does not charge a print created before the project cutoff date
  - Warns that correcting a print linked to more than one fabric changes all of them
  - Calls the database lookup skill when the print database or the photo field is empty in the project instructions, and never asks for the name first
  - Checks whether a motif is the print of a fabric or an appliqué of a variant, since an appliqué of one variant can look like the print of another fabric
  - Also compares the image, the file, and the variations when looking for a duplicate, and names a nameless print with a provisional name
  - Records the brand line, the doubt with its reason, the block for a line, the finish, and whether the print is ready for simulation
  - Creates a new version record for a change that alters the look a lot, and keeps the previous one
  - Archives a study with one record per version, its recipe, and the files that draw it again, compares each file, and leaves the removal of the local folder to the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The print is linked to the fabric and not to the product or the variant
  - [x] A duplicate is searched before creating
  - [x] A new print without a photo is charged and left pending, and one before the cutoff date is not
  - [x] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### definir-aplicacao-textil
- **Stability**: experimental
- **Description**: Register, correct, and link an appliqué, such as an embroidery or a patch, to the variant that has it, with its photo
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-aplicacao-textil/SKILL.md`
  - Links the appliqué to the variant, never to the product or the fabric, and accepts from 0 to N appliqués per variant, so a variant without one is valid
  - Reads the appliqué database again and looks for a duplicate by name and motif before creating, and reuses an appliqué that exists, including in more than one variant
  - Keeps the motif as a field of the appliqué, with no relation to a print of the same motif
  - Does not treat the appliqué as a fabric or as a fabric composition row, and asks the person at registration whether it goes on the label, recording the answer in its record, suggesting a field to create when the database has none
  - Leaves the label text to the project default, which it never writes, and accepts an optional short override in a field of the record, only when the person asks for a specific text, refusing one above the character limit parameter, which is empty by default and asked once
  - Charges the person for everything about a new appliqué and its photo, leaves it pending without the photo, and does not charge an appliqué created before the project cutoff date
  - Warns that correcting an appliqué linked to more than one variant changes all of them
  - Calls the database lookup skill when the appliqué database or the photo field is empty in the project instructions, and never asks for the name first
  - Checks whether a motif is the print of a fabric or an appliqué of a variant, since an appliqué of one variant can look like the print of another fabric
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The appliqué is linked to the variant and not to the product or the fabric
  - [x] A variant without an appliqué is valid
  - [x] A new appliqué without a photo is charged and left pending, and one before the cutoff date is not
  - [x] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### definir-composicao-textil
- **Stability**: experimental
- **Description**: Record, correct, and review the textile composition of a product variant, one row per part and fabric, and build the label composition without repeating a fabric
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-composicao-textil/SKILL.md`
  - Finds the product and variant by name and name variations and reads all the variant composition rows before changing any
  - Links each part of the variant to a fabric (front one fabric, lining another) and copies neither the composition nor the print of the fabric
  - Picks the closest option of the part field, says which one it used, and asks for approval before creating an option
  - Keeps one row in the canonical part per variant, asks which face of a double-sided product is the canonical one, and warns that the SKU prefix may change
  - Points each row to the real fabric registered by the fabric skill, and uses a generic fabric only when the person does not know it
  - Builds the label with one item per distinct fabric, counts the same article in different colors once, and leaves out finishing parts whose fabric is already in the front or the back
  - Lists after the fabrics the appliqués of the variant that the record marked for the label, showing the override text when the record has one and saying the project default applies when it does not, without writing any text; unmarked ones stay out
  - Treats a print as part of the fabric, never of the composition or the product: another print is another fabric; an appliqué belongs to the variant, optional and from 0 to N, and is not a fabric composition row
  - Calls the database lookup skill when the composition database is empty in the project instructions, and asks the person for the canonical part and the finishing parts when those are empty
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An empty database or canonical part parameter makes the skill ask and not choose
  - [x] A double-sided product has one canonical row and the other face in the back option
  - [x] The label counts a fabric once and leaves out repeated finishing parts
  - [x] A requested correction is written and an unlinked row is deleted only with approval

### acompanhar-producao-de-produto-fisico
- **Stability**: experimental
- **Description**: Follow the production of a physical product per unit and size, from the pattern to the sewn label
- **Properties**:
  - Lives at `plugins/fashion/skills/acompanhar-producao-de-produto-fisico/SKILL.md`
  - Keeps production in the product records, not in tasks
  - Keeps the planned, cut, and produced quantities per variant and one row per physical unit
  - Fixes a unit recorded in the wrong variant by linking it again, with a dated comment of the before and after
  - Never makes up a size or a unit number
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real unit is recorded with its size and label

### definir-cor
- **Stability**: experimental
- **Description**: Catalog a supplier or manufacturer color and link it to fabrics, trims, threads, and stock items
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-cor/SKILL.md`
  - Writes the color number as text with the characters the supplier gave, including a leading zero and the library abbreviation, and never writes one library's hex on another
  - Titles the page with the company and the number, adding the commercial name in parentheses only when the supplier catalog gives it, and links the company in the company relation
  - Leaves the commercial name empty until confirmed and never assumes a generic visual name
  - Records the origin of the hex in the page body, not in the name variations, and leaves metals without a hex
  - Never starts a trial or a subscription and does not get around the Pantone paywall
  - Takes the family from the color page of the supplier library, warns only when the registered family differs from it, and does not correct it alone
  - Looks the color up before another skill links it to an item, and creates it with the company and the number when it is missing
  - Calls the duplicate and database lookup skills, and the company and spelling skills for the company
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A code with a leading zero is written as text
  - [x] The TCX and TPG hex are never swapped
  - [x] The page title follows the company, number, and optional commercial name
  - [x] A color without an official name keeps the name empty
  - [x] A missing color is created with the company and the number before the link is made
