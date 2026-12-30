#!/usr/bin/env python3
"""Fail when a versioned Markdown document keeps a list of files and folders as a tree.

The project is HARNESS_ROOT, or the working directory when it is unset.
The list of files changes with every change and ages in the text, so no document keeps it:
an agent lists the files from the command line for the current state.
A tree is a line with a branch drawn as `├──` or `└──`.
Exits 1 on a finding, and reports each one at its line, as a GitHub annotation in GitHub Actions.
"""

from __future__ import annotations

import os
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

BRANCH = re.compile(r"[├└]──")
MESSAGE = "keep no list of files and folders in a document; list them from the command line"


@dataclass(frozen=True)
class Finding:
    file: Path
    line: int
    message: str


def documents(root: Path) -> list[Path]:
    """The Markdown files that git tracks, relative to the root."""
    out = subprocess.run(
        ["git", "-C", str(root), "ls-files", "-z", "--", "*.md"],
        check=True, capture_output=True, text=True,
    ).stdout
    return sorted(Path(name) for name in out.split("\0") if name)


def check(root: Path) -> list[Finding]:
    findings: list[Finding] = []
    for relative in documents(root):
        path = root / relative
        if not path.is_file():
            continue
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            if BRANCH.search(line):
                findings.append(Finding(relative, number, MESSAGE))
                break
    return findings


def workflow_escape(value: str, *, prop: bool) -> str:
    value = value.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
    return value.replace(":", "%3A").replace(",", "%2C") if prop else value


def report(finding: Finding) -> None:
    print(f"{finding.file.as_posix()}:{finding.line}: {finding.message}", file=sys.stderr)
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return
    file = workflow_escape(finding.file.as_posix(), prop=True)
    print(f"::error file={file},line={finding.line},title=File tree::{workflow_escape(finding.message, prop=False)}")


def main() -> int:
    root = Path(os.environ.get("HARNESS_ROOT") or Path.cwd()).resolve()
    findings = check(root)
    for finding in findings:
        report(finding)
    return 1 if findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
