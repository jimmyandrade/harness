---
locale: en
---

# Keep the models of a plugin in the plugin

## Status

Accepted. Refines ADR 0012, ADR 0015, and ADR 0016.

## Context

The area skills moved into `plugins/<plugin>/skills/`, but their output models stayed in `.agents/assets/templates/`, a folder of the core. A project that installs only an area plugin receives a skill that cites a model by name and not the model. The models of every area also sit together in one folder and in one Notion database, with nothing that says which plugin each one belongs to.

A skill cites a model by its name (ADR 0016), and the sync finds the page of a model by that name (ADR 0015). Neither depends on the folder.

## Decision

- A model that only the skills of one plugin use lives in `plugins/<plugin>/assets/templates/<name>.md`. A model that a core skill uses, or that skills of more than one plugin use, lives in `plugins/core/assets/templates/`.
- `.agents/assets/templates/` is deprecated and leaves in 2.0. This repository no longer uses it. Until then, the checker and the sync still read it, so a business harness moves its models when it suits it.
- The citation does not change: `metadata.models` and the sentence in the body name the model, and the body has no path to either folder.
- A model name exists once in a repository. The checker fails on a repeated name, and the sync stops.
- The version rule follows the model across folders: a move alone keeps the version, and a changed file needs a higher one.
- The sync publishes the models of every folder. The page is found by name, so a move updates the page the model already had.
- The model mapping can bind `plugin`, a select property, so people group the models by plugin in Notion. The value is the folder name in `plugins/`, or else the `name` in the `.claude-plugin/plugin.json` of the repository that holds the model, such as the name of a business harness that still uses `.agents/assets/templates/`. Without that file, the property is cleared. Without `plugin` in the mapping, nothing is written, as with every optional property of ADR 0015. In 2.0 the mapping requires it.

## Consequences

- An area plugin carries the models its skills cite.
- A model that starts to be used outside its plugin moves to `plugins/core/assets/templates/`, with the same name and page.
- The `core` folder in `plugins/` holds only models. It is not a plugin of the marketplace: the core plugin is still the root of this repository.
- An instruction in a business harness that sends the agent to `.agents/assets/templates/` of this harness has to name `plugins/<plugin>/assets/templates/` when the business moves the core version.
- A business harness that filters its workflow by path adds `plugins/*/assets/templates/**` when it keeps models in a plugin of its own.
- To group its pages, a business adds the property to its database first and then `plugin` to its mapping. That mapping change republishes every model once.
