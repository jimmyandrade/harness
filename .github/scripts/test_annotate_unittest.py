"""Tests for .github/scripts/annotate-unittest.py."""

from __future__ import annotations

import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "annotate-unittest.py"

CASE = """import unittest


class CaseTest(unittest.TestCase):
    def test_sums(self):
        {body}


unittest.main()
"""


class AnnotateUnittestTest(unittest.TestCase):
    def run_case(self, body: str, actions: str = "true") -> subprocess.CompletedProcess[str]:
        """Run one test file of a throwaway folder through the script."""
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "src").mkdir()
            (root / "src" / "broken.py").write_text("one\ntwo\n")
            (root / "test_case.py").write_text(CASE.format(body=body))
            return subprocess.run(
                [sys.executable, str(SCRIPT), "test_case.py"],
                cwd=root, capture_output=True, text=True, env={**os.environ, "GITHUB_ACTIONS": actions},
            )

    def test_a_failure_is_annotated_on_the_line_of_its_assertion(self):
        self.assertIn("::error file=test_case.py,line=6,title=", self.run_case("self.assertEqual(1, 2)").stdout)

    def test_an_error_is_annotated(self):
        self.assertIn("::error file=test_case.py,line=6,title=", self.run_case("raise KeyError('x')").stdout)

    def test_a_failing_subtest_is_annotated(self):
        body = "with self.subTest(case=1):\n            self.fail('no')"
        self.assertIn("::error file=test_case.py,line=7,title=", self.run_case(body).stdout)

    def test_a_file_and_line_that_the_failure_names_are_annotated_too(self):
        self.assertIn("::error file=src/broken.py,line=2,title=", self.run_case("self.fail('src/broken.py:2')").stdout)

    def test_a_failure_keeps_the_exit_status(self):
        self.assertEqual(self.run_case("self.fail('no')").returncode, 1)

    def test_outside_github_actions_nothing_is_annotated(self):
        self.assertNotIn("::error", self.run_case("self.fail('no')", actions="").stdout)


if __name__ == "__main__":
    unittest.main()
