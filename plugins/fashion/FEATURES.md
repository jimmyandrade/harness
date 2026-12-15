---
locale: en
---

# fashion

Skills of the `fashion` plugin, for the fashion area, such as trims and care labels. How they relate is in `README.md`, in this folder.

## Features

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
  - Lives at `plugins/fashion/skills/definir-cuidados-de-conservacao/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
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
