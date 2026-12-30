"""Tests for plugin-manifests.py."""

from __future__ import annotations

import contextlib
import importlib.util
import io
import json
import os
import re
import shutil
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("plugin_manifests", HERE / "plugin-manifests.py")
manifests = importlib.util.module_from_spec(spec)
sys.modules["plugin_manifests"] = manifests
spec.loader.exec_module(manifests)

CORE_ROOT = manifests.load_parameters().core_root()
PLUGIN = {"name": "example", "description": "Skills of this business.", "skills": "./.agents/skills/"}


def copy_business_example(root: Path) -> Path:
    """The business example as the business-repository runbook leaves it after the copy."""
    shutil.copytree(CORE_ROOT / "examples" / "business-harness", root, dirs_exist_ok=True)
    (root / ".claude-plugin" / "plugin.example.json").rename(root / manifests.CLAUDE_PLUGIN)
    return root


def write(root: Path, relative: Path, data: object) -> None:
    path = root / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data), encoding="utf-8")


class PluginManifestsTest(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_a_project_without_manifests_passes(self) -> None:
        self.assertEqual(manifests.check(self.root), [])

    def test_matching_manifests_pass(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, PLUGIN)
        write(self.root, manifests.CURSOR_PLUGIN, {**PLUGIN, "displayName": "Example"})
        self.assertEqual(manifests.check(self.root), [])

    def test_a_plugin_without_a_skills_folder_needs_no_skills_field(self) -> None:
        plugin = {key: value for key, value in PLUGIN.items() if key != "skills"}
        write(self.root, manifests.CLAUDE_PLUGIN, plugin)
        write(self.root, manifests.CURSOR_PLUGIN, plugin)
        self.assertEqual(manifests.check(self.root), [])

    def test_a_skills_folder_that_the_manifest_leaves_out_fails(self) -> None:
        plugin = {key: value for key, value in PLUGIN.items() if key != "skills"}
        (self.root / ".agents" / "skills").mkdir(parents=True)
        write(self.root, manifests.CLAUDE_PLUGIN, plugin)
        write(self.root, manifests.CURSOR_PLUGIN, plugin)
        self.assertEqual(manifests.check(self.root), [f"{manifests.CLAUDE_PLUGIN}: `skills` is required"])

    def test_a_different_shared_field_fails(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, PLUGIN)
        write(self.root, manifests.CURSOR_PLUGIN, {**PLUGIN, "skills": "./skills/"})
        errors = manifests.check(self.root)
        self.assertEqual(len(errors), 1)
        self.assertIn("`skills`", errors[0])

    def test_a_field_only_one_manifest_sets_fails(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, {**PLUGIN, "version": "1.0.0"})
        write(self.root, manifests.CURSOR_PLUGIN, PLUGIN)
        self.assertIn("`version`", manifests.check(self.root)[0])

    def test_a_cursor_manifest_without_a_claude_manifest_fails(self) -> None:
        write(self.root, manifests.CURSOR_PLUGIN, PLUGIN)
        self.assertIn("missing", manifests.check(self.root)[0])

    def test_a_github_plugin_source_fails(self) -> None:
        write(
            self.root,
            manifests.CLAUDE_MARKETPLACE,
            {"plugins": [{"name": "core", "source": {"source": "github", "repo": "jimmyandrade/harness", "ref": "v1.0.0"}}]},
        )
        errors = manifests.check(self.root)
        self.assertEqual(len(errors), 1)
        self.assertIn("plugin core", errors[0])

    def test_path_and_url_plugin_sources_pass(self) -> None:
        url = {"source": "url", "url": "https://github.com/jimmyandrade/harness.git", "ref": "v1.0.0"}
        write(self.root, manifests.CLAUDE_MARKETPLACE, {"plugins": [{"name": "example", "source": "."}, {"name": "core", "source": url}]})
        self.assertEqual(manifests.check(self.root), [])

    def test_renovate_reads_every_harness_pin_of_the_business_marketplace(self) -> None:
        manager = json.loads((CORE_ROOT / "default.json").read_text(encoding="utf-8"))["customManagers"][0]
        patterns = [re.compile(text.replace("(?<", "(?P<")) for text in manager["matchStrings"]]
        text = (CORE_ROOT / "examples" / "business-harness" / manifests.CLAUDE_MARKETPLACE).read_text(encoding="utf-8")
        found = [match.groupdict() for pattern in patterns for match in pattern.finditer(text)]
        pinned = [plugin["name"] for plugin in json.loads(text)["plugins"] if plugin["source"] != "."]
        self.assertEqual(pinned, ["core", "skill-authoring"])
        self.assertEqual(found, [{"depName": "jimmyandrade/harness", "currentValue": "vX.Y.Z"}] * len(pinned))

    def test_a_nested_plugin_manifest_fails(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, PLUGIN)
        write(self.root, Path("examples") / "business" / manifests.CLAUDE_PLUGIN, PLUGIN)
        errors = manifests.check(self.root)
        self.assertEqual(errors, [f"{Path('examples') / 'business' / manifests.CLAUDE_PLUGIN}: {manifests.NESTED_PLUGIN}"])

    def test_a_plugin_manifest_in_node_modules_passes(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, PLUGIN)
        write(self.root, Path("node_modules") / "harness" / manifests.CLAUDE_PLUGIN, PLUGIN)
        self.assertEqual(manifests.check(self.root), [])

    def test_a_plugin_manifest_in_a_claude_worktree_passes(self) -> None:
        write(self.root, manifests.CLAUDE_PLUGIN, PLUGIN)
        write(self.root, manifests.WORKTREES / "some-branch" / manifests.CLAUDE_PLUGIN, PLUGIN)
        self.assertEqual(manifests.check(self.root), [])

    def test_a_nested_plugin_manifest_elsewhere_in_claude_or_worktrees_fails(self) -> None:
        for directory in (Path(".claude") / "plugins" / "example", Path("worktrees") / "example"):
            with self.subTest(directory=directory):
                write(self.root, directory / manifests.CLAUDE_PLUGIN, PLUGIN)
                self.assertIn(f"{directory / manifests.CLAUDE_PLUGIN}: {manifests.NESTED_PLUGIN}", manifests.check(self.root))

    def test_this_repository_and_the_business_example_pass(self) -> None:
        self.assertEqual(manifests.check(CORE_ROOT), [])
        self.assertEqual(manifests.check(copy_business_example(self.root)), [])


    def test_an_error_points_at_the_line_of_its_field(self) -> None:
        (self.root / manifests.CURSOR_PLUGIN).parent.mkdir(parents=True)
        (self.root / manifests.CURSOR_PLUGIN).write_text('{\n  "name": "example",\n  "skills": "./skills/"\n}\n', encoding="utf-8")
        error = f"{manifests.CURSOR_PLUGIN}: `skills` is \"./skills/\", but {manifests.CLAUDE_PLUGIN} has \"./.agents/skills/\""
        self.assertEqual(manifests.error_line(self.root, error), (manifests.CURSOR_PLUGIN.as_posix(), 3))

    def test_a_marketplace_error_points_at_its_plugin(self) -> None:
        (self.root / manifests.CLAUDE_MARKETPLACE).parent.mkdir(parents=True)
        (self.root / manifests.CLAUDE_MARKETPLACE).write_text(
            '{\n  "plugins": [\n    { "name": "core", "source": { "source": "github", "repo": "a/b" } }\n  ]\n}\n', encoding="utf-8"
        )
        error = manifests.check(self.root)[0]
        self.assertEqual(manifests.error_line(self.root, error), (manifests.CLAUDE_MARKETPLACE.as_posix(), 3))

    def test_github_actions_gets_an_inline_annotation(self) -> None:
        out = io.StringIO()
        with mock.patch.dict(os.environ, {"GITHUB_ACTIONS": "true"}), contextlib.redirect_stdout(out):
            manifests.annotate(self.root, f"{manifests.CLAUDE_PLUGIN}: `name` is required")
        self.assertEqual(
            out.getvalue().strip(),
            f"::error file={manifests.CLAUDE_PLUGIN.as_posix()},line=1,title=Plugin manifests::{manifests.CLAUDE_PLUGIN}: `name` is required",
        )

if __name__ == "__main__":
    unittest.main()
