---
locale: en
---

# Run browser steps from saved in-page scripts

## Status

Accepted.

## Context

Some services have no command line, public API or connector, so the agent works in the person's browser. There it often writes JavaScript on the spot and runs it in the page: it calls the endpoints the site itself uses, with the person's session, or reads and fills the page. Each run writes 1,500 to 2,000 tokens of new code, and output tokens cost more than the tokens the agent reads. Each run also rediscovers the same details, such as the body a list endpoint accepts or how it pages, and repeats the same mistakes. In one run, an update that sent only the new photo erased a product's stock quantity, a mistake no earlier run had recorded.

A script in Python, Bash or curl would run outside the browser. It would need the session cookie copied out of it, and the skills forbid that, because a session can reach the person's money and data. TypeScript runs in the browser only after a build step, which adds a tool and a generated file to maintain.

## Decision

A browser step that can run as code in the page, by calling the site's own endpoints or by reading and filling the page, runs from a saved script, not from code written on the spot. The order of tools does not change: command line, API and connector come first, and the browser is the last choice. This decision only changes how the agent works in the browser.

The script is plain JavaScript, in a `.js` file, with `// @ts-check` at the top and its types in JSDoc comments. Nothing is compiled or generated. An editor or `tsc --noEmit` can check the types, but the file in the repository is the one that runs.

The script installs one global object in the page, such as `mpCatalog`, with one function per operation. The agent sends the file once per page and then makes short calls. Each function returns JSON, and an update reads the record again and reports what changed. The session stays in the browser: the script calls the site from inside the page, and it never reads or sends the cookie.

Every run feeds the script back. A failure becomes a case the script handles. A success that needed retries or extra steps becomes the direct path. When the site changes a name, an endpoint or a control, the script keeps the old path as a fallback and adds the new one, so it keeps working on both versions. The change goes to the repository, with a test, as `evoluir-habilidade` asks, and never stays in the session.

Tests run in Node, with `node --test`, against a fake `fetch` or page. The first test of a script reproduces the case that made it necessary.

## Consequences

- After the first call in a page, each browser operation costs a short call instead of a new script, and the mistakes the script has already absorbed do not come back.
- The file goes into the page once per page, so a short task that makes a single call saves little. A later step can let the page load the file itself.
- A script that the site breaks fails in a known place, and the fix is one change to the repository instead of one discovery per run.
- `definir-arquivos-da-habilidade` describes the form of a browser script, and `evoluir-habilidade` asks for one whenever a browser step is written on the spot.
- The test command of the repository also runs the JavaScript tests of the skills.
