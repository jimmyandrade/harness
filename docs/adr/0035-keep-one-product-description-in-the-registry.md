---
locale: en
---

# Keep one product description in the registry

## Status

Accepted. To review when a sales channel cannot take the registry's description, even adapted.

## Context

A product is published in several sales channels, such as an online store, a payment catalog and marketplaces. Each channel has its own description field. Some take rich text, such as bold, italics and lists, and others take plain text only. Some have a shorter character limit than others.

A separate description for each publication would let each channel get a text written for it. It would also mean that every change to the product, such as a new detail or a fixed word, has to be copied by hand into every publication, and a copy that is missed tells a buyer something that is no longer true.

The other fields of a product page do not raise this question. The product name, the search title and the search description belong to the product and stay in the product record.

## Decision

The product description lives in one place: the product record. There is no description field in the publication record.

Each channel gets that description adapted when it is published. The skill that publishes reads, on the channel's page in the list of sales channels, whether the channel's description takes rich text. With rich text, the description keeps its formatting, and product and collection names go in bold. With plain text, the description goes without markup, and a list goes with hyphens. A channel with a shorter limit gets the description cut, and the cut is shown to the person before it is saved.

## Consequences

- A change to the description is made once, in the record, and the next publication in each channel carries it.
- The channel record keeps what the channel takes, so the adaptation is read and not guessed.
- A channel whose limit or format makes the adapted description lose what matters has no place to keep its own text. That case reopens this decision.
