"""Tests for skill-graph.py."""

from __future__ import annotations

import contextlib
import importlib.util
import io
import os
import shutil
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("skill_graph", HERE / "skill-graph.py")
graph = importlib.util.module_from_spec(spec)
sys.modules["skill_graph"] = graph
spec.loader.exec_module(graph)


def write_skill(
    root: Path, name: str, related: list[str] | None = None, body: str = "", plugin: str | None = None
) -> None:
    folder = (root / "plugins" / plugin / "skills" / name) if plugin else (root / ".agents" / "skills" / name)
    folder.mkdir(parents=True, exist_ok=True)
    lines = ["---", f"name: {name}", "description: x", "metadata:", "  author: example", '  version: "0.1.0"']
    if related is not None:
        lines.append("  related:")
        lines.extend(f"    - {item}" for item in related)
    lines += ["---", "", body]
    (folder / "SKILL.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def make_root(path: Path, organization: str) -> Path:
    (path / ".agents").mkdir(parents=True)
    (path / graph.parameters.INSTRUCTIONS).write_text(
        f'---\nmetadata:\n  parameters:\n    "Global":\n      "Organização": "{organization}"\n      "Direção dos fluxogramas": "LR"\n---\n',
        encoding="utf-8",
    )
    return path


class SkillGraphTest(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        base = Path(self.tmp.name)
        self.core = make_root(base / "core", "core")
        self.project = make_root(base / "project", "example")
        write_skill(self.core, "criar-commit", ["criar-pull-request"], "Siga `criar-pull-request`.")
        write_skill(self.core, "criar-pull-request")

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_declared_related_draws_a_solid_arrow(self) -> None:
        text = graph.build(self.core, self.core)
        self.assertIn("criar_commit --> criar_pull_request", text)

    def test_a_skill_without_related_draws_dotted_arrows_from_its_body(self) -> None:
        write_skill(self.project, "abrir-pedido", None, "Depois, `fechar-pedido`.")
        write_skill(self.project, "fechar-pedido")
        text = graph.build(self.project, self.core)
        self.assertIn("abrir_pedido -.-> fechar_pedido", text)

    def test_the_project_and_the_core_are_separate_groups(self) -> None:
        write_skill(self.project, "abrir-pedido", ["criar-commit"], "Depois, criar-commit.")
        text = graph.build(self.project, self.core)
        self.assertIn('subgraph project["example"]', text)
        self.assertIn('subgraph core["Core"]', text)

    def test_the_readme_has_only_the_graph(self) -> None:
        text = graph.build(self.core, self.core)
        self.assertNotIn("| ", text)
        self.assertTrue(text.rstrip().endswith("```"))

    def test_a_longer_name_is_not_a_citation_of_a_shorter_one(self) -> None:
        write_skill(self.project, "abrir-pedido", None, "Veja criar-commit-antigo.")
        text = graph.build(self.project, self.core)
        self.assertNotIn("abrir_pedido -.-> criar_commit", text)

    def test_a_project_graph_shows_only_the_core_skills_it_cites(self) -> None:
        write_skill(self.project, "abrir-pedido", ["criar-commit"], "Depois, criar-commit.")
        text = graph.build(self.project, self.core)
        self.assertIn('criar_commit["criar-commit"]', text)
        self.assertNotIn('criar_pull_request["criar-pull-request"]', text)

    def test_a_project_graph_draws_no_arrows_between_core_skills(self) -> None:
        write_skill(self.project, "abrir-pedido", ["criar-commit", "criar-pull-request"], "Depois, criar-commit e criar-pull-request.")
        text = graph.build(self.project, self.core)
        self.assertNotIn("criar_commit --> criar_pull_request", text)

    def test_a_core_release_that_adds_or_relates_skills_leaves_the_project_graph_unchanged(self) -> None:
        write_skill(self.project, "abrir-pedido", ["criar-commit"], "Depois, criar-commit.")
        before = graph.build(self.project, self.core)
        write_skill(self.core, "revisar-pedido")
        write_skill(self.core, "criar-commit", ["criar-pull-request", "revisar-pedido"], "Siga criar-pull-request.")
        self.assertEqual(graph.build(self.project, self.core), before)

    def test_a_project_graph_keeps_the_core_group_without_citations(self) -> None:
        write_skill(self.project, "abrir-pedido")
        text = graph.build(self.project, self.core)
        self.assertIn('subgraph core["Core"]', text)
        self.assertIn('core_plugin(["core"])', text)
        self.assertNotIn('criar_commit["criar-commit"]', text)

    def test_the_core_graph_has_no_core_plugin_node(self) -> None:
        self.assertNotIn("core_plugin", graph.build(self.core, self.core))

    def test_a_body_citation_of_a_core_skill_added_later_leaves_the_project_graph_unchanged(self) -> None:
        write_skill(self.project, "abrir-pedido", None, "Depois, revisar-pedido.")
        before = graph.build(self.project, self.core)
        write_skill(self.core, "revisar-pedido")
        self.assertEqual(graph.build(self.project, self.core), before)

    def test_a_plain_name_in_prose_draws_no_arrow(self) -> None:
        write_skill(self.project, "abrir-pedido", None, "Depois, fechar-pedido.")
        write_skill(self.project, "fechar-pedido")
        self.assertNotIn("abrir_pedido -.-> fechar_pedido", graph.build(self.project, self.core))

    def test_a_name_in_a_mermaid_diagram_draws_a_dotted_arrow(self) -> None:
        write_skill(self.project, "abrir-pedido", None, "```mermaid\nflowchart LR\n  A --> B[Siga fechar-pedido]\n```\n")
        write_skill(self.project, "fechar-pedido")
        self.assertIn("abrir_pedido -.-> fechar_pedido", graph.build(self.project, self.core))

    def test_evoluir_habilidade_is_drawn_like_any_other_skill(self) -> None:
        write_skill(self.core, "evoluir-habilidade", ["criar-pull-request"])
        write_skill(self.core, "criar-commit", ["criar-pull-request", "evoluir-habilidade"])
        text = graph.build(self.core, self.core)
        self.assertIn("evoluir_habilidade --> criar_pull_request", text)
        self.assertIn("criar_commit --> evoluir_habilidade", text)

    def test_the_core_readme_shows_only_the_skills_of_agents_skills(self) -> None:
        write_skill(self.core, "conciliar-recebimento", ["criar-commit"], plugin="finance")
        write_skill(self.core, "criar-commit", ["criar-pull-request", "conciliar-recebimento"])
        text = graph.build(self.core, self.core)
        self.assertIn('subgraph core["Core"]', text)
        self.assertNotIn("subgraph finance", text)
        self.assertNotIn("conciliar_recebimento", text)
        self.assertIn("criar_commit --> criar_pull_request", text)

    def test_a_plugin_readme_groups_its_skills_and_only_the_outside_skills_they_point_to(self) -> None:
        write_skill(self.core, "conciliar-recebimento", ["criar-commit", "lancar-venda"], plugin="finance")
        write_skill(self.core, "fazer-fechamento", None, "Depois, `conciliar-recebimento`.", plugin="finance")
        write_skill(self.core, "lancar-venda", plugin="retail")
        write_skill(self.core, "definir-produto", plugin="retail")
        text = graph.build_plugin(self.core, "finance", self.core)
        self.assertTrue(text.startswith("---\nlocale: en\n---\n"))
        self.assertIn("Generated by skill-graph", text)
        self.assertIn(
            'subgraph finance["finance"]\n    conciliar_recebimento["conciliar-recebimento"]\n'
            '    fazer_fechamento["fazer-fechamento"]\n  end',
            text,
        )
        self.assertIn('subgraph core["Core"]\n    criar_commit["criar-commit"]\n  end', text)
        self.assertIn('subgraph retail["retail"]\n    lancar_venda["lancar-venda"]\n  end', text)
        self.assertLess(text.index("subgraph finance"), text.index("subgraph core"))
        self.assertIn("conciliar_recebimento --> criar_commit", text)
        self.assertIn("conciliar_recebimento --> lancar_venda", text)
        self.assertIn("fazer_fechamento -.-> conciliar_recebimento", text)
        self.assertNotIn("criar_pull_request", text)
        self.assertNotIn("definir_produto", text)

    def test_a_plugin_readme_shows_evoluir_habilidade_when_a_skill_lists_it(self) -> None:
        write_skill(self.core, "evoluir-habilidade")
        write_skill(self.core, "conciliar-recebimento", ["evoluir-habilidade"], plugin="finance")
        self.assertIn("conciliar_recebimento --> evoluir_habilidade", graph.build_plugin(self.core, "finance", self.core))

    def test_every_plugin_with_skills_gets_its_readme(self) -> None:
        shutil.rmtree(self.core / ".agents" / "skills")
        write_skill(self.core, "conciliar-recebimento", plugin="finance")
        (self.core / "plugins" / "empty" / "skills").mkdir(parents=True)
        paths = [path.as_posix() for path, _ in graph.build_all(self.core, self.core)]
        self.assertEqual(paths, ["plugins/finance/README.md"])

    def test_a_project_with_its_own_skills_folder_also_gets_its_readme(self) -> None:
        write_skill(self.project, "abrir-pedido")
        write_skill(self.project, "conciliar-recebimento", plugin="finance")
        paths = [path.as_posix() for path, _ in graph.build_all(self.project, self.core)]
        self.assertEqual(paths, [".agents/skills/README.md", "plugins/finance/README.md"])

    def test_a_project_plugin_gets_its_readme_and_stays_out_of_the_project_readme(self) -> None:
        write_skill(self.project, "abrir-pedido", ["criar-commit"], "Depois, criar-commit.", plugin="retail")
        self.assertNotIn("abrir_pedido", graph.build(self.project, self.core))
        text = graph.build_plugin(self.project, "retail", self.core)
        self.assertIn('subgraph retail["retail"]\n    abrir_pedido["abrir-pedido"]\n  end', text)
        self.assertIn('subgraph core["Core"]\n    criar_commit["criar-commit"]\n  end', text)
        self.assertIn("abrir_pedido --> criar_commit", text)

    def test_a_project_graph_shows_a_cited_core_plugin_skill_in_the_core_group(self) -> None:
        write_skill(self.core, "conciliar-recebimento", plugin="finance")
        write_skill(self.core, "definir-produto", plugin="retail")
        write_skill(self.project, "abrir-pedido", ["conciliar-recebimento"])
        text = graph.build(self.project, self.core)
        self.assertIn('subgraph core["Core"]\n    core_plugin(["core"])\n    conciliar_recebimento["conciliar-recebimento"]\n  end', text)
        self.assertNotIn("subgraph finance", text)
        self.assertNotIn("definir_produto", text)


class CoreOnlyProjectTest(unittest.TestCase):
    def test_should_skip_the_graph_in_a_project_that_links_its_skills_to_the_core(self) -> None:
        import os
        import subprocess

        with tempfile.TemporaryDirectory() as tmp:
            project = Path(tmp)
            (project / ".git").mkdir()
            (project / ".agents").mkdir()
            (project / ".agents" / "skills").symlink_to(HERE.parents[2] / "plugins" / "engineering" / "skills")
            result = subprocess.run(
                [sys.executable, str(HERE / "skill-graph.py"), "--check"],
                env={**os.environ, "HARNESS_ROOT": str(project)},
                capture_output=True,
                text=True,
            )
            self.assertEqual(result.returncode, 0, result.stderr)


class CheckTest(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.core = make_root(Path(self.tmp.name) / "core", "core")
        write_skill(self.core, "criar-commit")
        write_skill(self.core, "conciliar-recebimento", ["criar-commit"], plugin="finance")

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def run_graph(self, *args: str) -> tuple[int, str]:
        err = io.StringIO()
        with mock.patch.object(graph.parameters, "project_root", return_value=self.core), mock.patch.object(
            graph.parameters, "core_root", return_value=self.core
        ), mock.patch.dict(os.environ, {"GITHUB_ACTIONS": ""}), contextlib.redirect_stderr(err):
            code = graph.main(list(args))
        return code, err.getvalue()

    def test_writing_creates_the_core_and_the_plugin_readmes(self) -> None:
        self.assertEqual(self.run_graph()[0], 0)
        self.assertTrue((self.core / ".agents" / "skills" / "README.md").is_file())
        self.assertIn("conciliar_recebimento", (self.core / "plugins" / "finance" / "README.md").read_text())
        self.assertEqual(self.run_graph("--check")[0], 0)

    def test_check_fails_on_a_stale_plugin_readme(self) -> None:
        self.run_graph()
        (self.core / "plugins" / "finance" / "README.md").write_text("old\n", encoding="utf-8")
        code, err = self.run_graph("--check")
        self.assertEqual(code, 1)
        self.assertIn("plugins/finance/README.md is out of date", err)
        self.assertIn("run-graph.sh", err)


class AnnotationTest(unittest.TestCase):
    def test_the_first_different_line_is_reported(self) -> None:
        self.assertEqual(graph.first_difference("a\nb\nc\n", "a\nx\nc\n"), 2)
        self.assertEqual(graph.first_difference("a\n", "a\nb\n"), 2)
        self.assertEqual(graph.first_difference("", "a\n"), 1)

    def test_github_actions_gets_an_inline_annotation(self) -> None:
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stdout(out):
            graph.annotate(graph.README, 3, "README is out of date")
        self.assertEqual(out.getvalue().strip(), "::error file=.agents/skills/README.md,line=3,title=Skill graph::README is out of date")

    def test_outside_github_actions_there_is_no_annotation(self) -> None:
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": ""}), contextlib.redirect_stdout(out):
            graph.annotate(graph.README, 3, "message")
        self.assertEqual(out.getvalue(), "")

if __name__ == "__main__":
    unittest.main()
