"""Tests for check-file-tree.py."""

from __future__ import annotations

import importlib.util
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("check_file_tree", HERE / "check-file-tree.py")
tree = importlib.util.module_from_spec(spec)
sys.modules["check_file_tree"] = tree
spec.loader.exec_module(tree)

TREE = """# Architecture

```text
.
├── README.md
└── docs/
```
"""


def repository(files: dict[str, str]) -> Path:
    """A git repository in a temporary folder, with these files committed."""
    root = Path(tempfile.mkdtemp())
    subprocess.run(["git", "init", "-q", str(root)], check=True)
    for name, text in files.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
    subprocess.run(["git", "-C", str(root), "add", "-A"], check=True)
    return root


class CheckFileTreeTest(unittest.TestCase):
    def test_a_document_with_a_file_tree_fails_at_the_first_branch(self):
        root = repository({"ARCHITECTURE.md": TREE})
        findings = tree.check(root)
        self.assertEqual(len(findings), 1)
        self.assertEqual(findings[0].file, Path("ARCHITECTURE.md"))
        self.assertEqual(findings[0].line, 5)
        self.assertIn("command line", findings[0].message)

    def test_a_document_without_a_tree_passes(self):
        root = repository({"README.md": "# Read me\n\nList the files with `git ls-files`.\n"})
        self.assertEqual(tree.check(root), [])

    def test_a_tree_in_a_nested_document_fails_too(self):
        root = repository({"docs/runbooks/setup.md": TREE})
        findings = tree.check(root)
        self.assertEqual([finding.file for finding in findings], [Path("docs/runbooks/setup.md")])

    def test_a_tree_outside_markdown_is_not_checked(self):
        root = repository({"notes.txt": TREE})
        self.assertEqual(tree.check(root), [])

    def test_an_untracked_document_is_not_checked(self):
        root = repository({})
        (root / "draft.md").write_text(TREE, encoding="utf-8")
        self.assertEqual(tree.check(root), [])


if __name__ == "__main__":
    unittest.main()
