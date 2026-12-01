---
locale: en
---

# Keep rejected generations as photos and clear only the file

## Status

Accepted. It supersedes ADR 0030.

## Context

ADR 0030 put every rejected generation in a list of its own, with the prompt, the reason and a history link, and no image, so the photos list would not hold rejections. Before the skill followed it, the person reconsidered: the rejected photos were already stored with their images, and a second list is one more thing to keep in the workspace. When the project decides which generator is best, the rejected photos can go.

A rejected photo is already a legitimate state of a photo, and the bank of combinations already counts approved and rejected photos as evaluated. A second source of rejections would make the evaluated count a sum of two lists, which the person cannot read back from one place.

## Decision

A generation that is not picked, or that the person refuses, is a photo of the photos list with the status `Reprovada`, linked to the combination that generated it, as `tratar-foto-de-moda` already said in one of its steps. The skill stops saying that such a generation lives only in a comment.

The row of a rejected photo is never deleted while the ranking is in use, because it is the denominator of the approval rate: deleting the page lowers the evaluated count and raises the rate without the tool getting better. To free space, only the image file is cleared, and the row stays. The person decides when, and only when the ranking is no longer used.

## Consequences

- No second list, no second source for the evaluated count, and the bank of combinations keeps its rollups of the photos.
- The photos list holds rejected photos, so views for approved photos filter by status.
- The prompt and the reason of a rejected photo live in the comment of the evaluation and in the fidelity notes, as the skill already writes them. A separate field for them would be a new property of the photos list, which the project decides.
- ADR 0031, on reading the tool cost and finding limits by counting, still holds.
