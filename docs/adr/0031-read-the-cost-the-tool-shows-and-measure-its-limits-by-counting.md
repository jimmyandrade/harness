---
locale: en
---

# Read the cost the tool shows and measure its limits by counting

## Status

Accepted. It builds on ADR 0030 and on the cost ceiling per photo of `escolher-ferramentas-de-imagem`.

## Context

`escolher-ferramentas-de-imagem` sums the cost per image of the combinations that will generate and warns when the sum passes the ceiling. The cost lives in the bank, written once. Some tools show their real cost on screen before each generation, in credits, and that value can differ from the bank or be missing. Other tools sit inside a plan with a daily or monthly limit that the plan page does not state for the edition the business pays for.

Reading the plan pages did not settle the limit: the tables did not say which column belongs to which edition, and the numbers change often.

## Decision

When the tool shows its cost before generating, the agent reads that value before each generation, by the lightest means the project instructions allow, and sums it. If it differs from the bank, the agent says so and updates the cost per image of the combination, which is an input and not calculated by the bank. Without a means to read the screen, it uses the value of the bank and says it did not check.

A limit that nobody knows is found by counting. Each generation is a photo or a rejected generation with a date, so the agent counts them per day or per billing cycle. When the tool says the limit is reached, the agent records a dated comment on the combination with the message and the count since the last reset.

## Consequences

- The cost of a combination can change in the bank, and the change is visible in the history of the row.
- A tool with no known cost keeps the cost empty, and the sum of the ceiling does not count it until the cost is known.
- The count only sees what goes through the bank. A generation discarded before being recorded is invisible, so the measured limit can be higher than the real one.
- No script is needed: reading the number and counting are the work of the session.
