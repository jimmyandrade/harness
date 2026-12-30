"""Tests for frame_product_photo.py."""

from __future__ import annotations

import json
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

from frame_product_photo import layout, parse_ratio  # noqa: E402

SCRIPT = HERE / "frame_product_photo.py"


def png(path: Path, width: int, height: int, box: tuple[int, int, int, int]) -> None:
    """Write a transparent PNG with one opaque rectangle, so the test needs no image library."""
    left, top, box_width, box_height = box
    rows = b""
    for y in range(height):
        rows += b"\x00"
        for x in range(width):
            inside = left <= x < left + box_width and top <= y < top + box_height
            rows += b"\x80\x20\x20\xff" if inside else b"\x00\x00\x00\x00"
    chunk = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b""))


class LayoutTest(unittest.TestCase):
    def test_tall_garment_fits_whole_inside_the_margin(self) -> None:
        plan = layout((900, 1800), (1, 1), side=2000, margin=0.05, smallest=1000)
        self.assertEqual((plan["canvas_width"], plan["canvas_height"]), (2000, 2000))
        self.assertEqual((plan["y"], plan["height"]), (100, 1800))
        self.assertEqual((plan["x"], plan["width"]), (550, 900))

    def test_garment_is_never_enlarged(self) -> None:
        plan = layout((600, 900), (1, 1), side=2048, margin=0.05, smallest=512)
        self.assertEqual((plan["width"], plan["height"]), (600, 900))
        self.assertEqual(plan["canvas_width"], 1000)

    def test_link_preview_keeps_the_whole_garment(self) -> None:
        plan = layout((900, 1800), parse_ratio("1200:630"), side=1200, margin=0.05, smallest=1200)
        self.assertEqual((plan["canvas_width"], plan["canvas_height"]), (1200, 630))
        self.assertLessEqual(plan["height"], 630)

    def test_bad_ratio_is_refused(self) -> None:
        for text in ("1", "0:1", "a:b"):
            with self.assertRaises(ValueError):
                parse_ratio(text)


@unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "needs macOS and swiftc")
class FrameTest(unittest.TestCase):
    def run_script(self, *args: str) -> subprocess.CompletedProcess:
        return subprocess.run([sys.executable, str(SCRIPT), *args], capture_output=True, text=True)

    def test_transparent_photo_is_reframed_from_the_garment_box(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            source, out = Path(folder) / "a.png", Path(folder) / "out.png"
            png(source, 200, 300, (50, 10, 100, 280))
            done = self.run_script(str(source), "--out", str(out), "--smallest", "100")
            self.assertEqual(done.returncode, 0, done.stderr)
            report = json.loads(done.stdout)
            self.assertEqual(report["method"], "alpha")
            self.assertEqual(report["garment"], {"x": 50, "y": 10, "width": 100, "height": 280})
            width, height = struct.unpack(">II", out.read_bytes()[16:24])
            self.assertEqual(width, height)

    def test_original_is_never_overwritten(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            source = Path(folder) / "a.png"
            png(source, 20, 20, (5, 5, 10, 10))
            self.assertEqual(self.run_script(str(source), "--out", str(source)).returncode, 2)


if __name__ == "__main__":
    unittest.main()
