"""Tests for project-parameters.py."""

from __future__ import annotations

import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("project_parameters", HERE / "project-parameters.py")
parameters = importlib.util.module_from_spec(spec)
sys.modules["project_parameters"] = parameters
spec.loader.exec_module(parameters)

SKILLS = {"criar-commit": {"Idioma da mensagem de commit", "Comando de testes"}, "criar-habilidade": {"Tokens do corpo"}}


def block(yaml: str) -> str:
    indented = "".join(f"    {line}" if line.strip() else line for line in yaml.splitlines(keepends=True))
    return f"---\nmetadata:\n  parameters:\n{indented}---\n\n# Instruções\n"


class ValidateTest(unittest.TestCase):
    def errors(self, text: str, required: bool = True) -> list[str]:
        return [message for message, _ in parameters.validate(text, SKILLS, required)]

    def test_should_accept_global_and_skill_entries(self) -> None:
        text = block('"Global":\n  "Comando de testes": "npm test"\n  "Organização": "example"\n"criar-commit":\n  "Idioma da mensagem de commit": "inglês"\n')
        self.assertEqual(self.errors(text), [])

    def test_should_accept_a_flat_block(self) -> None:
        self.assertEqual(self.errors(block('"Comando de testes": "npm test"\n')), [])

    def test_should_require_the_heading_only_when_asked(self) -> None:
        self.assertEqual(len(self.errors("# Instruções\n")), 1)
        self.assertEqual(self.errors("# Instruções\n", required=False), [])

    def test_should_report_yaml_that_does_not_parse_with_its_line(self) -> None:
        found = parameters.validate(block('"Global":\n  "Comando de testes": "npm test\n'), SKILLS, True)
        self.assertEqual(len(found), 1)
        self.assertIn("does not parse", found[0][0])
        self.assertIsNotNone(found[0][1])

    def test_should_reject_a_misspelled_key(self) -> None:
        self.assertEqual(
            self.errors(block('"Global":\n  "Tokens de corpo": 5000\n')),
            ['"Tokens de corpo" is not a parameter of any skill nor a script setting'],
        )

    def test_should_reject_an_entry_that_is_not_a_skill(self) -> None:
        self.assertEqual(self.errors(block('"abrir-pedido":\n  "Comando de testes": "x"\n')), ['"abrir-pedido" is not a skill here, in the core, or in a plugin'])

    def test_should_reject_a_key_of_another_skill_under_a_skill(self) -> None:
        self.assertEqual(
            self.errors(block('"criar-habilidade":\n  "Comando de testes": "x"\n')),
            ['"Comando de testes" is not a parameter of criar-habilidade'],
        )

    def test_should_check_the_type_of_script_settings(self) -> None:
        self.assertEqual(self.errors(block('"Global":\n  "Tokens do corpo": "muitos"\n')), ['"Tokens do corpo" must be a positive integer'])
        self.assertEqual(self.errors(block('"Global":\n  "Licença obrigatória": "talvez"\n')), ['"Licença obrigatória" must be one of: não, sim'])
        self.assertEqual(
            self.errors(block('"Global":\n  "Considerar grupos de oportunidades": "planejado"\n')),
            ['"Considerar grupos de oportunidades" must be one of: não, sim'],
        )
        self.assertEqual(self.errors(block('"Global":\n  "Data de fundação do negócio": "2026-03-15"\n')), [])
        self.assertEqual(self.errors(block('"Global":\n  "Data de fundação do negócio": ""\n')), [])
        for value in ('"2026"', '"15/03/2026"', '"2026-02-30"', "2026-03-15"):
            self.assertEqual(
                self.errors(block(f'"Global":\n  "Data mínima da edição": {value}\n')),
                ['"Data mínima da edição" must be empty or a date written YYYY-MM-DD'],
            )


    def test_should_check_the_link_of_the_models_database(self) -> None:
        for value in ('"https://www.notion.so/00000000000040008000000000000000"', '"collection://00000000-0000-4000-8000-000000000000"'):
            self.assertEqual(self.errors(block(f'"Global":\n  "Banco de modelos no Notion": {value}\n')), [])
        for value in ('"Modelos"', '""', '"https://example.com/x"'):
            self.assertEqual(
                self.errors(block(f'"Global":\n  "Banco de modelos no Notion": {value}\n')),
                ['"Banco de modelos no Notion" must be the link of a Notion database or its collection:// data source'],
            )

    def test_should_accept_the_answer_language_and_reject_an_empty_one(self) -> None:
        self.assertEqual(self.errors(block('"Global":\n  "Idioma das respostas": "inglês"\n')), [])
        self.assertEqual(
            self.errors(block('"Global":\n  "Idioma das respostas": ""\n')),
            ['"Idioma das respostas" must be a non-empty text'],
        )

    def test_should_accept_the_architecture_decision_language_and_reject_an_empty_one(self) -> None:
        self.assertEqual(
            self.errors(block('"Global":\n  "Idioma das decisões de arquitetura": "português do Brasil"\n')),
            [],
        )
        self.assertEqual(
            self.errors(block('"Global":\n  "Idioma das decisões de arquitetura": ""\n')),
            ['"Idioma das decisões de arquitetura" must be a non-empty text'],
        )

    def test_should_reject_flow_style(self) -> None:
        self.assertEqual(
            self.errors(block('"Global": {"Organização": "x"}\n')),
            ["write the frontmatter in block style, not with { } or [ ]"],
        )

    def test_should_check_the_type_of_a_script_setting_under_its_skill(self) -> None:
        self.assertEqual(
            self.errors(block('"criar-habilidade":\n  "Tokens do corpo": "muitos"\n')),
            ['"Tokens do corpo" must be a positive integer'],
        )


    def test_should_read_the_instructions_version_from_metadata(self) -> None:
        text = block('"Global":\n  "Organização": "x"\n').replace("metadata:\n", 'metadata:\n  version: "0.5.0"\n', 1)
        self.assertEqual(parameters.instructions_version(text), (0, 5, 0))
        self.assertIsNone(parameters.instructions_version(text.replace('"0.5.0"', "5")))
        self.assertIsNone(parameters.instructions_version(block('"Global":\n  "Organização": "x"\n')))


    def test_should_reject_what_the_notion_sync_cannot_read(self) -> None:
        text = block('"Global":\n  "Organização": "x"\n').replace(
            "metadata:\n", 'description: >\n  Uma descrição.\nmetadata:\n  version: "0.1.0" # primeira\n', 1
        )
        self.assertEqual(
            self.errors(text),
            ["write each frontmatter value on one line, not with > or |", "remove comments from the frontmatter"],
        )

    def test_should_accept_a_hash_inside_quotes(self) -> None:
        self.assertEqual(self.errors(block('"Global":\n  "Organização": "x # y"\n')), [])


class SettingTest(unittest.TestCase):
    def test_should_read_the_project_first_and_fall_back_to_the_next_root(self) -> None:
        with tempfile.TemporaryDirectory() as first, tempfile.TemporaryDirectory() as second:
            Path(first, parameters.INSTRUCTIONS).write_text(block('"Global":\n  "Tokens do corpo": 1000\n'), encoding="utf-8")
            Path(second, parameters.INSTRUCTIONS).write_text(block('"Global":\n  "Tokens do corpo": 5000\n  "Linhas": 500\n'), encoding="utf-8")
            roots = [Path(first), Path(second)]
            self.assertEqual(parameters.setting(roots, "Tokens do corpo"), 1000)
            self.assertEqual(parameters.setting(roots, "Linhas"), 500)

    def test_should_read_the_entry_of_the_skill_that_shares_the_setting_first(self) -> None:
        with tempfile.TemporaryDirectory() as root:
            Path(root, parameters.INSTRUCTIONS).write_text(
                block('"Global":\n  "Tokens do corpo": 5000\n"criar-habilidade":\n  "Tokens do corpo": 3000\n'), encoding="utf-8"
            )
            self.assertEqual(parameters.setting([Path(root)], "Tokens do corpo"), 3000)

    def test_should_skip_an_invalid_value_and_fall_back(self) -> None:
        with tempfile.TemporaryDirectory() as first, tempfile.TemporaryDirectory() as second:
            Path(first, parameters.INSTRUCTIONS).write_text(block('"Global":\n  "Tokens do corpo": "muitos"\n'), encoding="utf-8")
            Path(second, parameters.INSTRUCTIONS).write_text(block('"Global":\n  "Tokens do corpo": 5000\n'), encoding="utf-8")
            self.assertEqual(parameters.setting([Path(first), Path(second)], "Tokens do corpo"), 5000)

    def test_should_read_a_skill_parameter_from_its_entry_then_global_then_its_default(self) -> None:
        with tempfile.TemporaryDirectory() as root:
            skill = Path(root, "SKILL.md")
            skill.write_text(
                f'{parameters.SKILL_HEADING}\n\n```yaml\n"Idiomas":\n  - "pt-BR"\n"Modo": "a"\n"Outro": "x"\n```\n', encoding="utf-8"
            )
            Path(root, parameters.INSTRUCTIONS).write_text(
                block('"Global":\n  "Modo": "b"\n"ler-imagem":\n  "Idiomas":\n    - "en-US"\n'), encoding="utf-8"
            )
            roots = [Path(root)]
            self.assertEqual(parameters.skill_parameter(roots, "ler-imagem", "Idiomas", skill), ["en-US"])
            self.assertEqual(parameters.skill_parameter(roots, "ler-imagem", "Modo", skill), "b")
            self.assertEqual(parameters.skill_parameter(roots, "ler-imagem", "Outro", skill), "x")
            self.assertIsNone(parameters.skill_parameter(roots, "ler-imagem", "Ausente", skill))

    def test_should_ignore_a_key_under_a_skill_entry(self) -> None:
        self.assertIsNone(parameters.global_value({"criar-commit": {"Organização": "x"}}, "Organização"))

    def test_should_treat_a_linked_skills_folder_as_a_project_that_only_uses_the_core(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "core-skills").mkdir()
            (root / ".agents").mkdir()
            (root / ".agents" / "skills").symlink_to(root / "core-skills")
            self.assertFalse(parameters.is_harness(root))


class IsHarnessTest(unittest.TestCase):
    """Without its own skills, only the instructions of a project are checked, so a harness that keeps them all in plugins must count."""

    def test_a_repository_with_skills_only_in_plugins_is_a_harness(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            skill = Path(tmp) / "plugins" / "retail" / "skills" / "abrir-pedido"
            skill.mkdir(parents=True)
            (skill / "SKILL.md").write_text("---\nname: abrir-pedido\n---\n", encoding="utf-8")
            self.assertTrue(parameters.is_harness(Path(tmp)))

    def test_a_plugins_folder_without_skills_is_not_a_harness(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "plugins" / "example" / "src").mkdir(parents=True)
            self.assertFalse(parameters.is_harness(Path(tmp)))

    def test_a_project_that_links_the_skills_of_plugins_for_cursor_is_not_a_harness(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            links = Path(tmp) / ".cursor" / "skills"
            links.mkdir(parents=True)
            (links / "retail").symlink_to("../../node_modules/harness/plugins/retail/skills")
            self.assertFalse(parameters.is_harness(Path(tmp)))

    def test_this_repository_is_a_harness(self) -> None:
        self.assertTrue(parameters.is_harness(parameters.core_root()))


class SkillFoldersTest(unittest.TestCase):
    def test_should_list_the_agents_folder_first_then_each_plugin_folder_with_skills(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / ".agents" / "skills").mkdir(parents=True)
            (root / "plugins" / "mobilidade" / "skills").mkdir(parents=True)
            (root / "plugins" / "agenda" / "skills").mkdir(parents=True)
            (root / "plugins" / "sem-skills" / "agents").mkdir(parents=True)
            self.assertEqual(
                parameters.skill_folders(root),
                [root / ".agents" / "skills", root / "plugins" / "agenda" / "skills", root / "plugins" / "mobilidade" / "skills"],
            )

    def test_should_list_only_the_plugin_folders_when_the_project_has_no_agents_folder(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "plugins" / "mobilidade" / "skills").mkdir(parents=True)
            self.assertEqual(parameters.skill_folders(root), [root / "plugins" / "mobilidade" / "skills"])

    def test_should_list_nothing_for_a_project_without_skills(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            self.assertEqual(parameters.skill_folders(Path(tmp)), [])


class ConfigFileTest(unittest.TestCase):
    def project(self, instructions: str, files: dict[str, str]) -> Path:
        root = Path(tempfile.mkdtemp())
        (root / "AGENTS.md").write_text(instructions, encoding="utf-8")
        for name, content in files.items():
            path = root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content, encoding="utf-8")
        return root

    def instructions(self, extra: str = "") -> str:
        return block('"Global":\n  "Pasta dos arquivos de configuração": "skills-data"\n' + extra)

    def test_should_read_a_parameter_from_the_settings_file_of_the_skill(self) -> None:
        root = self.project(self.instructions(), {"skills-data/criar-commit/config.yaml": 'parametros:\n  "Comando de testes": "make test"\n'})
        self.assertEqual(parameters.skill_parameter([root], "criar-commit", "Comando de testes"), "make test")

    def test_should_ignore_a_file_without_the_parameters_key(self) -> None:
        root = self.project(self.instructions(), {"skills-data/criar-commit/config.yaml": "github_org: example\n"})
        self.assertEqual(parameters.config_errors(root, SKILLS), [])
        self.assertIsNone(parameters.skill_parameter([root], "criar-commit", "Comando de testes"))

    def test_should_do_nothing_without_the_folder_setting(self) -> None:
        root = self.project(block('"Global":\n  "Organização": "example"\n'), {"skills-data/criar-commit/config.yaml": 'parametros:\n  "Nada": 1\n'})
        self.assertEqual(parameters.config_errors(root, SKILLS), [])

    def test_should_reject_a_key_that_is_not_a_parameter_of_the_skill(self) -> None:
        root = self.project(self.instructions(), {"skills-data/criar-commit/config.yaml": 'parametros:\n  "Tokens de corpo": 1\n'})
        found = [message for message, _ in parameters.config_errors(root, SKILLS)]
        self.assertEqual(found, ['skills-data/criar-commit/config.yaml: "Tokens de corpo" is not a parameter of criar-commit'])

    def test_should_reject_a_settings_file_of_a_skill_that_does_not_exist(self) -> None:
        root = self.project(self.instructions(), {"skills-data/inexistente/config.yaml": 'parametros:\n  "A": 1\n'})
        found = [message for message, _ in parameters.config_errors(root, SKILLS)]
        self.assertEqual(len(found), 1)
        self.assertIn("is not a skill", found[0])

    def test_should_reject_two_sources_for_the_same_skill(self) -> None:
        root = self.project(
            self.instructions('"criar-commit":\n  "Comando de testes": "npm test"\n'),
            {"skills-data/criar-commit/config.yaml": 'parametros:\n  "Comando de testes": "make test"\n'},
        )
        found = [message for message, _ in parameters.config_errors(root, SKILLS)]
        self.assertEqual(len(found), 1)
        self.assertIn("keep one source", found[0])

    def test_should_report_a_file_that_does_not_parse(self) -> None:
        root = self.project(self.instructions(), {"skills-data/criar-commit/config.yaml": "parametros: [\n"})
        found = [message for message, _ in parameters.config_errors(root, SKILLS)]
        self.assertEqual(len(found), 1)
        self.assertIn("does not parse", found[0])

    def test_should_ignore_a_folder_setting_outside_the_project(self) -> None:
        root = self.project(block('"Global":\n  "Pasta dos arquivos de configuração": "../fora"\n'), {})
        self.assertIsNone(parameters.config_folder(root))


class OutputStyleParameterKeysTest(unittest.TestCase):
    def test_should_read_the_parameters_of_an_output_style_by_its_file_name(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "output-styles").mkdir()
            (root / "output-styles" / "responder-a-pessoa.md").write_text(
                "---\nname: responder-a-pessoa\n---\n\n# Responder\n\n## Parâmetros de configuração\n\n```yaml\n\"Idioma das respostas\": \"português do Brasil\"\n```\n",
                encoding="utf-8",
            )
            self.assertEqual(parameters.skill_parameter_keys([root]), {"responder-a-pessoa": {"Idioma das respostas"}})


class PluginSkillParameterKeysTest(unittest.TestCase):
    def test_should_read_the_parameters_of_a_skill_in_a_plugin_of_the_root(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            skill = root / "plugins" / "retail" / "skills" / "lancar-venda"
            skill.mkdir(parents=True)
            (skill / "SKILL.md").write_text(
                "---\nname: lancar-venda\n---\n\n# Lançar venda\n\n## Parâmetros de configuração\n\n```yaml\n\"Banco de vendas\": \"\"\n```\n",
                encoding="utf-8",
            )
            self.assertEqual(parameters.skill_parameter_keys([root]), {"lancar-venda": {"Banco de vendas"}})


if __name__ == "__main__":
    unittest.main()
