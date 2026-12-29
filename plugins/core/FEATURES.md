---
locale: en
---

# core

The rules of every answer and the checks that every project shares. The plugin is described in the `FEATURES.md` of the repository, because its manifest and its output style are at the root.

It has no skill of its own. A skill that serves every project, and no area, goes into `skills/`, in this folder, with its entry here. The manifests at the root then list `./plugins/core/skills/`. The output models that the skills of more than one plugin use are in `assets/templates/`, as ADR 0041 decides.
