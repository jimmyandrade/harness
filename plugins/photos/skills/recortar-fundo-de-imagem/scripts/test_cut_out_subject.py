"""Tests for cut_out_subject.swift, on synthetic images. They need macOS with swiftc."""

from __future__ import annotations

import platform
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from cut_out_background import write_png

SCRIPT = Path(__file__).resolve().parent / "cut_out_subject.swift"


@unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "needs macOS with swiftc")
class CutOutSubject(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.folder = Path(tempfile.mkdtemp())
        cls.program = cls.folder / "cut_out_subject"
        subprocess.run(["swiftc", "-O", "-o", str(cls.program), str(SCRIPT)], check=True)

    @classmethod
    def tearDownClass(cls) -> None:
        shutil.rmtree(cls.folder)

    def run_program(self, *arguments: object) -> subprocess.CompletedProcess:
        return subprocess.run([str(self.program), *map(str, arguments)], capture_output=True, text=True)

    def test_it_says_how_to_call_it(self) -> None:
        result = self.run_program()
        self.assertEqual(result.returncode, 2)
        self.assertIn("usage", result.stderr)

    def test_it_never_writes_over_the_original(self) -> None:
        source = self.folder / "plain.png"
        write_png(source, bytes((255, 255, 255, 255)) * 64 * 64, 64, 64)
        before = source.read_bytes()
        self.assertEqual(self.run_program(source, source).returncode, 2)
        self.assertEqual(source.read_bytes(), before)

    def test_it_writes_nothing_when_there_is_no_subject(self) -> None:
        source = self.folder / "empty.png"
        write_png(source, bytes((255, 255, 255, 255)) * 64 * 64, 64, 64)
        output = self.folder / "cut.png"
        self.assertEqual(self.run_program(source, output).returncode, 3)
        self.assertFalse(output.exists())


if __name__ == "__main__":
    unittest.main()
