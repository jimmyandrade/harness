"""Run one unittest file and, on GitHub Actions, annotate each failure on the pull request.

Usage: annotate-unittest.py <test file>
"""

from __future__ import annotations

import os
import re
import runpy
import sys
import traceback
import unittest
from pathlib import Path

NAMED_FILE = re.compile(r"(?<![\w./-])((?:[\w.-]+/)+[\w.-]+\.\w+)(?::(\d+))?")


def escape(text: str) -> str:
    return text.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")


def annotate(file: str, line: int, title: str, message: str) -> None:
    where, name = (escape(value).replace(":", "%3A").replace(",", "%2C") for value in (file, title))
    print(f"::error file={where},line={line},title={name}::{escape(message)}", flush=True)


def report(path: Path, test: unittest.TestCase, error) -> None:
    """Annotate the line of the test file that failed, and each file the message names."""
    frames = traceback.extract_tb(error[2])
    line = next((frame.lineno for frame in reversed(frames) if Path(frame.filename).resolve() == path), 1)
    message = "".join(traceback.format_exception_only(error[0], error[1])).strip()
    annotate(os.path.relpath(path), line, test.id(), message)
    named: dict[str, int] = {}
    for file, at in NAMED_FILE.findall(message):
        if os.path.isfile(file):
            named.setdefault(file, int(at or 1))
    for file, at in named.items():
        annotate(file, at, test.id(), message)


def main(test_file: str) -> None:
    path = Path(test_file).resolve()

    class AnnotatingResult(unittest.TextTestResult):
        def addFailure(self, test, err):
            super().addFailure(test, err)
            report(path, test, err)

        def addError(self, test, err):
            super().addError(test, err)
            report(path, test, err)

        def addSubTest(self, test, subtest, err):
            super().addSubTest(test, subtest, err)
            if err is not None:
                report(path, subtest, err)

    if os.environ.get("GITHUB_ACTIONS") == "true":
        unittest.TextTestRunner.resultclass = AnnotatingResult
    # The test file runs as if it had been called directly.
    sys.argv = [test_file]
    sys.path[0] = str(path.parent)
    runpy.run_path(str(path), run_name="__main__")


if __name__ == "__main__":
    main(sys.argv[1])
