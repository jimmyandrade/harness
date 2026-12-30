#!/usr/bin/env python3
"""The script finds the core in the repository and in the plugin cache."""

from __future__ import annotations

import importlib.util
import shutil
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "recognize.py"
PARAMETERS = Path(".agents/scripts/project-parameters/project-parameters.py")


def load(path: Path):
    spec = importlib.util.spec_from_file_location("recognize", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class CoreRoot(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name).resolve()

    def core(self, path: str) -> Path:
        core = self.root / path
        (core / PARAMETERS).parent.mkdir(parents=True)
        (core / PARAMETERS).write_text("")
        return core

    def script(self, path: str) -> Path:
        scripts = self.root / path / "skills" / "reconhecer-imagem" / "scripts"
        scripts.mkdir(parents=True)
        return Path(shutil.copy(SCRIPT, scripts))

    def test_this_repository(self) -> None:
        self.assertTrue((load(SCRIPT).core_root() / PARAMETERS).is_file())

    def test_core_above_the_plugin(self) -> None:
        core = self.core("harness")
        self.assertEqual(load(self.script("harness/plugins/data")).core_root(), core)

    def test_newest_core_beside_the_plugin_in_the_cache(self) -> None:
        self.core("cache/core/2.9.0")
        newest = self.core("cache/core/2.10.0")
        self.assertEqual(load(self.script("cache/data/2.10.0")).core_root(), newest)

    def test_no_core(self) -> None:
        with self.assertRaises(SystemExit):
            load(self.script("cache/data/2.0.0")).core_root()


if __name__ == "__main__":
    unittest.main()
