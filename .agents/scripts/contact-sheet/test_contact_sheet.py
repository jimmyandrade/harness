"""Tests for contact_sheet.py."""

from __future__ import annotations

import platform
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from contact_sheet import grid  # noqa: E402

SCRIPT = HERE / "contact_sheet.py"


def png(path: Path, width: int, height: int) -> None:
    """Write a plain grey PNG, so the test needs no image library."""
    row = b"\x00" + b"\x80\x80\x80" * width
    chunk = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    header = struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(row * height)) + chunk(b"IEND", b""))


class GridTest(unittest.TestCase):
    def test_a_few_photos_fit_in_one_row(self) -> None:
        self.assertEqual(grid(2, 6), (2, 1))

    def test_more_photos_than_columns_add_rows(self) -> None:
        self.assertEqual(grid(13, 6), (6, 3))


class CommandLineTest(unittest.TestCase):
    def test_without_photos_it_stops_with_usage(self) -> None:
        done = subprocess.run([sys.executable, str(SCRIPT), "out.jpg"], capture_output=True, text=True)
        self.assertEqual(done.returncode, 2)

    @unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "needs macOS with swiftc")
    def test_it_writes_one_jpeg_with_every_photo(self) -> None:
        folder = Path(tempfile.mkdtemp())
        photos = []
        for index, size in enumerate([(300, 400), (400, 300), (200, 200)]):
            photo = folder / f"short-cobra-cipo-produto-isolado-frente-flow-{index}.png"
            png(photo, *size)
            photos.append(str(photo))
        out = folder / "sheet.jpg"
        done = subprocess.run([sys.executable, str(SCRIPT), str(out), *photos], capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(out.read_bytes()[:2], b"\xff\xd8")


if __name__ == "__main__":
    unittest.main()
