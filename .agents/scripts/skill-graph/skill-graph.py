#!/usr/bin/env python3
"""Write .agents/skills/README.md: a Mermaid graph of how skills relate.

The project is HARNESS_ROOT, or the working directory when it is unset. When the
project is not this harness, the core group shows a fixed node for the core plugin and
only the core skills that project skills declare in metadata.related; body
citations only link project skills, and only the project draws arrows, so a core release that adds or
relates core skills leaves the project graph unchanged.
The skills of each plugin, in plugins/<plugin>/skills, form a group named after the
plugin; in a project graph, the cited skills of a core plugin stay in the core group.
The skills in HIDDEN get no node and no arrows.
A skill that lists metadata.related draws solid arrows to those skills. A skill
without that list draws dotted arrows to the skills its body cites: names between
backticks in prose, or names in a Mermaid diagram.
--check exits 1 when the README differs from what this script would write.
"""

from __future__ import annotations

import importlib.util
import os
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

import yaml

README = Path(".agents") / "skills" / "README.md"

# Skills every skill may call at the end. Drawn, they would add an arrow from almost every
# node and push the graph over Mermaid's edge limit, so they get no node and no arrows.
HIDDEN = {"evoluir-habilidade"}


def load_parameters():
    path = Path(__file__).resolve().parents[1] / "project-parameters" / "project-parameters.py"
    spec = importlib.util.spec_from_file_location("project_parameters", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


parameters = load_parameters()


@dataclass
class Skill:
    name: str
    layer: str
    related: list[str] | None
    body: str
    edges: set[str] = field(default_factory=set)
    declared: bool = False
    group: str = ""


def config_value(roots: list[Path], key: str) -> str:
    return str(parameters.setting(roots, key))


def plugin_names(root: Path) -> list[str]:
    """The plugins of a root that hold skills, in plugins/<plugin>/skills, by name."""
    folder = root / "plugins"
    if not folder.is_dir():
        return []
    return sorted(path.name for path in folder.iterdir() if (path / "skills").is_dir())


def read_skills(root: Path, layer: str, plugin_groups: bool = True) -> list[Skill]:
    """The skills of a root: its own, then each plugin's. With plugin_groups, a plugin's skills group under its name."""
    skills = read_folder(root / ".agents" / "skills", layer, layer)
    for plugin in plugin_names(root):
        skills += read_folder(root / "plugins" / plugin / "skills", layer, plugin if plugin_groups else layer)
    return skills


def read_folder(folder: Path, layer: str, group: str) -> list[Skill]:
    skills: list[Skill] = []
    if not folder.is_dir():
        return skills
    for path in sorted(folder.glob("*/SKILL.md")):
        text = path.read_text(encoding="utf-8")
        if not text.startswith("---\n"):
            continue
        end = text.find("\n---", 4)
        front = yaml.safe_load(text[4:end]) or {}
        metadata = front.get("metadata") or {}
        related = metadata.get("related")
        name = str(front.get("name") or path.parent.name)
        if name in HIDDEN:
            continue
        skills.append(
            Skill(
                name=name,
                layer=layer,
                related=[str(item) for item in related] if isinstance(related, list) else None,
                body=text[end + 4 :],
                group=group,
            )
        )
    return skills


def link(skills: list[Skill], cite_layers: set[str] | None = None) -> None:
    names = {skill.name for skill in skills}
    citable = {skill.name for skill in skills if cite_layers is None or skill.layer in cite_layers}
    for skill in skills:
        if skill.related is not None:
            skill.declared = True
            skill.edges = {item for item in skill.related if item in names and item != skill.name}
        else:
            skill.edges = cited_names(skill.body, citable) - {skill.name}


MERMAID_BLOCK = re.compile(r"^```mermaid[^\n]*\n(.*?)^```", re.M | re.S)
BACKTICKED = re.compile(r"`([a-z0-9][a-z0-9-]*)`")


def cited_names(body: str, candidates: set[str]) -> set[str]:
    """Skill names cited in a body: between backticks in prose, or as a name in a Mermaid diagram."""
    found = set(BACKTICKED.findall(MERMAID_BLOCK.sub("", body))) & candidates
    for block in MERMAID_BLOCK.findall(body):
        found.update(
            name
            for name in candidates
            if re.search(r"(?<![a-z0-9-])" + re.escape(name) + r"(?![a-z0-9-])", block)
        )
    return found


def node(name: str) -> str:
    return re.sub(r"[^a-z0-9]", "_", name)


CORE_MARKER = 'core_plugin(["core"])'


def render(
    skills: list[Skill], groups: list[tuple[str, str]], direction: str, note: str = "", marker: bool = False
) -> str:
    lines = [
        "---",
        "locale: en",
        "---",
        "",
        "# Skills",
        "",
        "<!-- Generated by skill-graph from jimmyandrade/harness. Do not edit by hand. -->",
        "",
        "Solid arrows come from `metadata.related`. Dotted arrows are skills cited in the body of a skill that does not declare `metadata.related` yet." + note,
        "",
        "```mermaid",
        f"flowchart {direction}",
    ]
    for layer, title in groups:
        members = [skill for skill in skills if skill.group == layer]
        show_marker = marker and layer == "core"
        if not members and not show_marker:
            continue
        lines.append(f'  subgraph {layer}["{title}"]')
        if show_marker:
            lines.append(f"    {CORE_MARKER}")
        lines.extend(f'    {node(skill.name)}["{skill.name}"]' for skill in members)
        lines.append("  end")
    for skill in skills:
        arrow = "-->" if skill.declared else "-.->"
        lines.extend(f"  {node(skill.name)} {arrow} {node(target)}" for target in sorted(skill.edges))
    lines.append("```")
    return "\n".join(lines) + "\n"


def build(project: Path, core: Path) -> str:
    roots = list(dict.fromkeys([project, core]))
    direction = config_value(roots, "Direção dos fluxogramas")
    if project == core:
        skills = read_skills(core, "core")
        groups = [("core", "Core")] + [(plugin, plugin) for plugin in plugin_names(core)]
    else:
        organization = config_value(roots, "Organização")
        skills = read_skills(project, "project") + read_skills(core, "core", plugin_groups=False)
        groups = [("project", organization)] + [(plugin, plugin) for plugin in plugin_names(project)] + [("core", "Core")]
        link(skills, cite_layers={"project"})
        cited = {target for skill in skills if skill.layer == "project" for target in skill.edges}
        skills = [skill for skill in skills if skill.layer == "project" or skill.name in cited]
        for skill in skills:
            if skill.layer == "core":
                skill.edges = set()
        note = " The Core group shows the core plugin and only the core skills that project skills declare in `metadata.related`; the core repository has the full graph."
        return render(skills, groups, direction, note, marker=True)
    link(skills)
    return render(skills, groups, direction)


def first_difference(current: str, expected: str) -> int:
    """The first line where the README differs from the graph, counted from 1."""
    old, new = current.splitlines(), expected.splitlines()
    for index, (left, right) in enumerate(zip(old, new)):
        if left != right:
            return index + 1
    return min(len(old), len(new)) + 1 if len(old) != len(new) else 1


def annotate(relative: Path, line: int, message: str) -> None:
    """In GitHub Actions, an error annotation, which a pull request shows inline at that line."""
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return
    escape = lambda value: value.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
    file = escape(relative.as_posix()).replace(":", "%3A").replace(",", "%2C")
    print(f"::error file={file},line={line},title=Skill graph::{escape(message)}")


def main(argv: list[str]) -> int:
    project = parameters.project_root(Path(os.environ.get("HARNESS_ROOT") or Path.cwd()).resolve())
    core = parameters.core_root()
    if project != core and not parameters.is_harness(project):
        return 0
    text = build(project, core)
    target = project / README
    if "--check" in argv:
        current = target.read_text(encoding="utf-8") if target.is_file() else ""
        if current != text:
            message = f"{README} is out of date. From the project root, run {core / '.agents/scripts/skill-graph/run-graph.sh'}."
            print(message, file=sys.stderr)
            annotate(README, first_difference(current, text), message)
            return 1
        return 0
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
