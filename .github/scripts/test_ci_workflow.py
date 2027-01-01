"""Tests for .github/workflows/ci.yml."""

from __future__ import annotations

import re
import unittest
from pathlib import Path

WORKFLOW = (Path(__file__).resolve().parent.parent / "workflows" / "ci.yml").read_text(encoding="utf-8")

CHECKS = (
    "Check skills",
    "Run script tests",
    "Set up Node.js",
    "Install dependencies",
    "Check types",
    "Run unit tests",
)


class CiWorkflowTest(unittest.TestCase):
    def step(self, name: str) -> str:
        """The lines of one step, from its name to the next step."""
        return WORKFLOW.split(f"- name: {name}\n", 1)[1].split("- name: ", 1)[0]

    def test_every_check_runs_on_every_change(self):
        """Tests read the text of skills and of the documentation, so no change may skip a check (ADR 0072)."""
        for name in CHECKS:
            with self.subTest(step=name):
                self.assertNotRegex(self.step(name), re.compile(r"^ +if:", re.MULTILINE))

    def test_the_required_check_is_not_filtered_by_path(self):
        """A workflow skipped by path never reports the required `test` check (ADR 0014)."""
        self.assertNotRegex(WORKFLOW, re.compile(r"^ +paths(-ignore)?:", re.MULTILINE))


if __name__ == "__main__":
    unittest.main()
