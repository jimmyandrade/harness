---
locale: en
---

# Record every rejected generation in its own list

## Status

Superseded by ADR 0032. It builds on the ranking of `escolher-ferramentas-de-imagem`, which orders model-in-stack combinations by approval rate.

## Context

The approval rate of a combination is its approved photos divided by the photos that were evaluated, approved or rejected. The rejected generations are the denominator: without them every combination looks perfect.

`tratar-foto-de-moda` generates the photo in several combinations and the person picks one. The skill said two things that do not fit together. One rule marked each version that was not picked as rejected in the photos list, which the bank of combinations counts. Another said that a generation that was not picked is not a photo of the list and lives only in a comment. The photos list is also the place of the approved photo that goes on to the product, so a row for a rejected generation there confuses what the list is.

Keeping the image of every rejected generation takes space for a file that is almost never used again. What teaches something is the prompt that was asked and the reason it was rejected, which can be crossed with the feedback of the person to see what goes wrong.

## Decision

Every rejected generation is one row of a list of its own, separate from the photos list. The row has the combination that generated it, the prompt, the reason, the date and a link to the history of the tool where the image still exists. It does not keep the image.

The bank of combinations counts the rows of this list as evaluated, next to the approved and rejected photos that already count. A rejected generation never becomes a photo of the photos list. The approved photo stays there, linked to its combination, and the versions that were not picked go to the new list.

The list is a parameter of the project, read by `tratar-foto-de-moda`. The core skill names the concept, and the business sets the list.

## Consequences

- `tratar-foto-de-moda` writes a row for each version that was not picked or that the person refuses, with the prompt and the reason. It stops marking those versions as photos.
- The calculation of the evaluated count in the bank of combinations adds the rows of the new list. Until it does, the rows only keep the history.
- The photos that were marked as rejected before this decision are migrated to the new list by the project, and the person decides what happens to their images.
- The workspace gets one more list. It stays small because it holds text, and it is the only place where the history of failures lives.
- A tool that deletes its history early leaves a dead link. The row keeps the prompt and the reason, which are what teaches.
