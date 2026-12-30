"""Tests for measure.py."""

from __future__ import annotations

import importlib.util
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "measure.py"
PARAMETERS = Path("scripts/project-parameters/project-parameters.py")
ROOT = next(folder for folder in SCRIPT.parents if (folder / PARAMETERS).is_file())
_spec = importlib.util.spec_from_file_location(
    "project_parameters",
    ROOT / PARAMETERS,
)
project_parameters = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(project_parameters)
SKILL = """---
name: abrir-pedido
description: Use essa habilidade sempre que for abrir um pedido.
metadata:
  author: example
  version: "0.1.0"
---

# Abrir pedido
"""


class MeasureTest(unittest.TestCase):
    def measure(self, config: str) -> subprocess.CompletedProcess[str]:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / ".agents" / "skills" / "abrir-pedido").mkdir(parents=True)
            (root / ".git").mkdir()
            (root / project_parameters.INSTRUCTIONS).write_text(
                '---\nmetadata:\n  parameters:\n    "Global":\n' + "".join(f"    {line}" for line in config.splitlines(keepends=True)) + "---\n",
                encoding="utf-8",
            )
            skill = root / ".agents" / "skills" / "abrir-pedido" / "SKILL.md"
            skill.write_text(SKILL, encoding="utf-8")
            return subprocess.run([sys.executable, str(SCRIPT), str(skill)], capture_output=True, text=True)

    def test_limits_missing_from_the_project_come_from_the_harness(self) -> None:
        run = self.measure('  "Organização": "example"\n')
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertIn("body_limit: 5000", run.stdout)

    def test_a_limit_in_the_project_wins(self) -> None:
        run = self.measure('  "Tokens do corpo": 1000\n')
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertIn("body_limit: 1000", run.stdout)
        self.assertIn("line_limit: 500", run.stdout)

    def installed(self, cache: Path, versions: list[str]) -> subprocess.CompletedProcess[str]:
        """Measure from a plugin cache, where each plugin sits in <marketplace>/<plugin>/<version>."""
        scripts = cache / "skill-authoring" / "0a1b2c" / "skills" / "medir-habilidade" / "scripts"
        scripts.mkdir(parents=True)
        shutil.copy(SCRIPT, scripts)
        for version in versions:
            core = cache / "core" / version
            target = core / "scripts" / "project-parameters"
            target.mkdir(parents=True)
            shutil.copy(ROOT / "scripts/project-parameters/project-parameters.py", target)
            text = (ROOT / project_parameters.INSTRUCTIONS).read_text(encoding="utf-8")
            limit = 4000 if version == "2.10.0" else 3000
            (core / project_parameters.INSTRUCTIONS).write_text(text.replace('"Tokens do corpo": 5000', f'"Tokens do corpo": {limit}'), encoding="utf-8")
        skill = cache / "SKILL.md"
        skill.write_text(SKILL, encoding="utf-8")
        return subprocess.run([sys.executable, str(scripts / "measure.py"), str(skill)], capture_output=True, text=True)

    def test_an_installed_plugin_reads_the_newest_core_next_to_it(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            run = self.installed(Path(tmp), ["2.9.0", "2.10.0"])
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertIn("body_limit: 4000", run.stdout)

    def test_without_the_core_it_says_what_is_missing(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            run = self.installed(Path(tmp), [])
            self.assertEqual(run.returncode, 2)
            self.assertIn("core harness not found", run.stderr)


if __name__ == "__main__":
    unittest.main()
