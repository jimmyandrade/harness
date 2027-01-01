---
locale: en
---

# Run every check on every change

## Status

Accepted. Supersedes ADR 0014.

## Context

ADR 0014 skipped the costly steps of the `test` job on documentation, and the Node.js steps on the text of skills, on the premise that the Node.js tests never read that text. The premise stopped being true: `scripts/plugin-manifests/area-plugins.test.ts` reads every `SKILL.md` and every `FEATURES.md` of a plugin. A pull request that only changed a `SKILL.md` passed the check without `npm test`, merged, and broke `main` (pull request 2468). The release pull request was the first to fail.

The other skip no longer fired: none of the last 200 commits of `main` changed only files under `docs/` and Markdown at the root.

## Decision

Every step of the `test` job runs on every pull request and on every push to `main`. `.github/scripts/change-scope.sh` is removed. The workflow has no path filter, because a skipped workflow never reports the required `test` check, as ADR 0014 records.

`.github/scripts/test_ci_workflow.py` fails when a check gets a condition or the workflow gets a path filter.

## Consequences

A pull request that only changes the text of skills also sets up Node.js, installs the dependencies, typechecks, and runs `npm test`, which takes longer than before.

A test may read any file of the repository without a change to the workflow.

Bringing a skip back needs a way to know which files the tests read that does not depend on a hand-written list.
