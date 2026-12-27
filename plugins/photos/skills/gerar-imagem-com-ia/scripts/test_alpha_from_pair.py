"""Tests for alpha_from_pair.py, on synthetic images."""

from __future__ import annotations

import json
import struct
import subprocess
import sys
import tempfile
import unittest
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from alpha_from_pair import SIGNATURE, Unreadable, alpha_from_pair, join, read_png, visible_box, write_png  # noqa: E402

SCRIPT = HERE / "alpha_from_pair.py"
EMPTY = (0, 0, 0, 0)


def over(color: tuple, alpha: float, background: int) -> list[bytes]:
    """The three planes of one pixel of that colour and alpha over a grey level."""
    return [bytes([round(channel * alpha + background * (1 - alpha))]) for channel in color]


def png(rows: list[bytes], width: int, colour: int = 2, depth: int = 8) -> bytes:
    """A PNG whose rows already carry their filter byte."""
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    header = struct.pack(">IIBBBBB", width, len(rows), depth, colour, 0, 0, 0)
    return SIGNATURE + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(b"".join(rows))) + chunk(b"IEND", b"")


def flat(color: tuple, width: int, height: int) -> bytes:
    return bytes((*color, 255)) * (width * height)


class AlphaFromPair(unittest.TestCase):
    def pixel(self, color: tuple, alpha: float) -> tuple:
        return tuple(alpha_from_pair(over(color, alpha, 255), over(color, alpha, 0)))

    def test_opaque_colour_is_kept(self):
        self.assertEqual(self.pixel((200, 30, 40), 1), (200, 30, 40, 255))

    def test_opaque_black_and_white_are_not_taken_for_the_background(self):
        self.assertEqual(self.pixel((0, 0, 0), 1), (0, 0, 0, 255))
        self.assertEqual(self.pixel((255, 255, 255), 1), (255, 255, 255, 255))

    def test_empty_pixel_is_transparent(self):
        self.assertEqual(self.pixel((9, 9, 9), 0), EMPTY)

    def test_soft_edge_keeps_its_colour_and_half_the_alpha(self):
        red, _, _, alpha = self.pixel((200, 100, 50), 0.5)
        self.assertAlmostEqual(alpha, 128, delta=1)
        self.assertAlmostEqual(red, 200, delta=2)

    def test_captures_of_different_sizes_are_refused(self):
        with self.assertRaises(ValueError):
            alpha_from_pair([bytes(4)] * 3, [bytes(2)] * 3)


class ReadPng(unittest.TestCase):
    def read(self, data: bytes) -> tuple:
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "capture.png"
            path.write_bytes(data)
            return read_png(path)

    def test_every_filter_gives_back_the_same_pixels(self):
        rows = [
            bytes([0, 10, 20, 30, 40, 50, 60]),
            bytes([1, 10, 20, 30, 30, 30, 30]),
            bytes([2, 0, 0, 0, 0, 0, 0]),
            bytes([3, 5, 10, 15, 15, 15, 15]),
            bytes([4, 0, 0, 0, 0, 0, 0]),
        ]
        planes, width, height = self.read(png(rows, 2))
        self.assertEqual((width, height), (2, 5))
        self.assertEqual([plane.hex() for plane in planes], [(bytes([10, 40]) * 5).hex(), (bytes([20, 50]) * 5).hex(), (bytes([30, 60]) * 5).hex()])

    def test_jpeg_and_a_depth_of_16_bits_are_refused(self):
        for data in (b"\xff\xd8\xff\xe0 jpeg", png([bytes(7)], 1, depth=16)):
            with self.assertRaises(Unreadable):
                self.read(data)

    def test_cut_file_is_refused(self):
        with self.assertRaises(Unreadable):
            self.read(png([bytes(7)], 5))


class Join(unittest.TestCase):
    def test_tiles_take_their_place_and_the_last_one_wins(self):
        rgba, width, height, uncovered = join([(0, 0, flat((1, 1, 1), 2, 1), 2, 1), (1, 0, flat((2, 2, 2), 2, 1), 2, 1)])
        self.assertEqual((width, height, uncovered), (3, 1, 0))
        self.assertEqual(rgba[0::4], bytes([1, 2, 2]))

    def test_crop_cuts_the_page_and_tells_what_no_tile_covers(self):
        rgba, width, height, uncovered = join([(0, 0, flat((7, 7, 7), 4, 4), 4, 4)], (2, 2, 6, 4))
        self.assertEqual((width, height, uncovered), (4, 2, 0.5))
        self.assertEqual(visible_box(rgba, width, height), [0, 0, 2, 2])

    def test_empty_image_has_no_box(self):
        self.assertIsNone(visible_box(bytes(16), 2, 2))


class Command(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.at = Path(self.folder.name)
        # One opaque red pixel followed by an empty one.
        write_png(self.at / "white.png", bytes([200, 0, 0, 255, 255, 255, 255, 255]), 2, 1)
        write_png(self.at / "black.png", bytes([200, 0, 0, 255, 0, 0, 0, 255]), 2, 1)

    def run_script(self, *args: str) -> subprocess.CompletedProcess:
        return subprocess.run([sys.executable, "-I", str(SCRIPT), *args], cwd=self.at, capture_output=True, text=True)

    def test_writes_the_png_and_reports_it(self):
        done = self.run_script("--out", "out.png", "--crop", "0,0,2,1", "0,0", "white.png", "black.png")
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(json.loads(done.stdout), {
            "output": "out.png", "width": 2, "height": 1, "uncovered": 0.0, "transparent": 0.5, "box": [0, 0, 1, 1],
        })

    def test_bad_calls_write_nothing(self):
        for args in (
            ["0,0", "white.png"],
            ["0;0", "white.png", "black.png"],
            ["0,0", "white.png", "missing.png"],
            ["--crop", "2,0,2,1", "0,0", "white.png", "black.png"],
        ):
            self.assertEqual(self.run_script("--out", "out.png", *args).returncode, 2)
        self.assertEqual(self.run_script("--out", "white.png", "0,0", "white.png", "black.png").returncode, 2)
        self.assertFalse((self.at / "out.png").exists())
        self.assertEqual(read_png(self.at / "white.png")[1], 2)


if __name__ == "__main__":
    unittest.main()
