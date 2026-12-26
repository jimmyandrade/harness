"""Tests for cut_out_background.py, on synthetic images."""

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

from cut_out_background import NothingLeft, UnevenBackground, cut_out, over, write_png  # noqa: E402

SCRIPT = HERE / "cut_out_background.py"

SIDE = 40
WHITE = (255, 255, 255)
RED = (200, 30, 30)
PINK = (230, 150, 150)  # fabric mixed with the white behind it
BEIGE = (225, 205, 180)
NEAR_WHITE = (240, 240, 238)
SHADOW = (190, 190, 190)
SHEET = (120, 110, 100)


def canvas(*boxes: tuple, color: tuple = WHITE) -> bytes:
    """An RGB image of SIDE x SIDE with each box (left, top, right, bottom, colour) painted in order."""
    pixels = [color] * (SIDE * SIDE)
    for left, top, right, bottom, fill in boxes:
        for y in range(top, bottom):
            pixels[y * SIDE + left : y * SIDE + right] = [fill] * (right - left)
    return bytes(channel for pixel in pixels for channel in pixel)


def at(rgba: bytes, x: int, y: int) -> tuple:
    start = (y * SIDE + x) * 4
    return tuple(rgba[start : start + 4])


def visible_colours(rgba: bytes) -> set:
    return {tuple(rgba[i : i + 3]) for i in range(0, len(rgba), 4) if rgba[i + 3]}


class CutOutTest(unittest.TestCase):
    def test_the_white_around_the_piece_becomes_transparent(self) -> None:
        rgba, stats = cut_out(canvas((10, 10, 30, 30, RED)), SIDE, SIDE)
        self.assertEqual(at(rgba, 0, 0), (0, 0, 0, 0))
        self.assertEqual(at(rgba, 20, 20), (*RED, 255))
        self.assertGreater(stats["kept_share"], 0.1)
        self.assertLess(stats["kept_share"], 0.3)

    def test_the_edge_is_soft_and_never_takes_the_mixed_or_white_colour(self) -> None:
        rgba, _ = cut_out(canvas((8, 8, 32, 32, PINK), (10, 10, 30, 30, RED)), SIDE, SIDE)
        self.assertEqual(visible_colours(rgba), {RED})
        self.assertTrue(any(0 < alpha < 255 for alpha in rgba[3::4]))

    def test_a_light_detail_surrounded_by_the_piece_stays(self) -> None:
        rgba, _ = cut_out(canvas((8, 8, 32, 32, RED), (16, 16, 24, 24, WHITE)), SIDE, SIDE)
        self.assertEqual(at(rgba, 20, 20), (*WHITE, 255))

    def test_a_grey_shadow_next_to_the_piece_goes_with_the_background(self) -> None:
        image = canvas((10, 30, 30, 36, SHADOW), (10, 10, 30, 30, RED))
        rgba, _ = cut_out(image, SIDE, SIDE)
        self.assertEqual(at(rgba, 20, 34)[3], 0)
        kept, _ = cut_out(image, SIDE, SIDE, min_light=200)
        self.assertEqual(at(kept, 20, 32), (*SHADOW, 255))

    def test_a_piece_cut_by_the_frame_is_not_shaved_at_the_frame(self) -> None:
        rgba, _ = cut_out(canvas((10, 20, 30, SIDE, RED)), SIDE, SIDE)
        self.assertEqual(at(rgba, 20, SIDE - 1), (*RED, 255))


class LimitsTest(unittest.TestCase):
    def test_a_beige_piece_stays_with_the_default_limits(self) -> None:
        rgba, _ = cut_out(canvas((10, 10, 30, 30, BEIGE)), SIDE, SIDE)
        self.assertEqual(at(rgba, 20, 20), (*BEIGE, 255))

    def test_the_limits_for_a_saturated_piece_eat_a_beige_one(self) -> None:
        with self.assertRaises(NothingLeft):
            cut_out(canvas((10, 10, 30, 30, BEIGE)), SIDE, SIDE, min_light=88, max_spread=105)

    def test_a_near_white_piece_is_eaten(self) -> None:
        with self.assertRaises(NothingLeft):
            cut_out(canvas((10, 10, 30, 30, NEAR_WHITE)), SIDE, SIDE)

    def test_the_shave_is_a_parameter(self) -> None:
        image = canvas((10, 10, 30, 30, RED))
        whole, _ = cut_out(image, SIDE, SIDE, shave=0)
        shaved, _ = cut_out(image, SIDE, SIDE, shave=4)
        self.assertEqual(at(whole, 11, 20)[3], 255)
        self.assertEqual(at(shaved, 11, 20)[3], 0)


def teeth() -> bytes:
    """A red square whose right edge has teeth 2 pixels deep and 2 pixels tall."""
    return canvas((10, 10, 30, 30, RED), *((30, y, 32, y + 2, RED) for y in range(10, 30, 4)))


class SmoothTest(unittest.TestCase):
    def right_edge(self, rgba: bytes) -> set:
        """Where the solid pixels end, on each row away from the corners."""
        return {max(x for x in range(SIDE) if at(rgba, x, y)[3] >= 128) for y in range(16, 24)}

    def test_a_jagged_edge_becomes_straight(self) -> None:
        jagged, _ = cut_out(teeth(), SIDE, SIDE, smooth=0)
        smooth, _ = cut_out(teeth(), SIDE, SIDE)
        self.assertGreater(len(self.right_edge(jagged)), 1)
        self.assertEqual(len(self.right_edge(smooth)), 1)

    def test_a_filled_notch_never_shows_the_background_colour(self) -> None:
        rgba, _ = cut_out(teeth(), SIDE, SIDE, shave=0)
        self.assertEqual(visible_colours(rgba), {RED})


class BackgroundTest(unittest.TestCase):
    def test_a_background_that_is_not_light_stops(self) -> None:
        with self.assertRaises(UnevenBackground):
            cut_out(canvas((10, 10, 30, 30, RED), color=SHEET), SIDE, SIDE)

    def test_the_share_of_the_border_is_a_parameter(self) -> None:
        image = canvas((0, 0, SIDE, 6, SHEET), (10, 10, 30, 30, RED))
        with self.assertRaises(UnevenBackground):
            cut_out(image, SIDE, SIDE)
        rgba, _ = cut_out(image, SIDE, SIDE, min_border=0.5)
        self.assertEqual(at(rgba, 0, SIDE - 1)[3], 0)


class PngTest(unittest.TestCase):
    def test_it_writes_a_png_with_alpha(self) -> None:
        path = Path(tempfile.mkdtemp()) / "out.png"
        rgba = bytes((1, 2, 3, 4, 5, 6, 7, 8))
        write_png(path, rgba, 2, 1)
        data = path.read_bytes()
        self.assertEqual(data[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">IIBB", data[16:26]), (2, 1, 8, 6))
        start = data.index(b"IDAT")
        length = struct.unpack(">I", data[start - 4 : start])[0]
        self.assertEqual(zlib.decompress(data[start + 4 : start + 4 + length]), b"\x00" + rgba)


class PreviewTest(unittest.TestCase):
    def test_a_dark_piece_is_checked_over_a_colour_that_shows_it(self) -> None:
        black, clear, half = (0, 0, 0, 255), (255, 255, 255, 0), (0, 0, 0, 128)
        shown = over(bytes(black + clear + half), (255, 0, 255))
        self.assertEqual(tuple(shown[0:4]), (0, 0, 0, 255))
        self.assertEqual(tuple(shown[4:8]), (255, 0, 255, 255))
        self.assertEqual(tuple(shown[8:12]), (127, 0, 127, 255))

    def test_the_preview_is_dark_grey_by_default(self) -> None:
        self.assertEqual(tuple(over(bytes((255, 255, 255, 0)))), (32, 32, 32, 255))


class CommandLineTest(unittest.TestCase):
    def run_script(self, *arguments: str) -> subprocess.CompletedProcess:
        return subprocess.run([sys.executable, "-I", str(SCRIPT), *arguments], capture_output=True, text=True)

    def test_the_smoothing_has_a_limit(self) -> None:
        photo = Path(tempfile.mkdtemp()) / "piece.png"
        photo.write_bytes(b"not read")
        done = self.run_script(str(photo), "--out", str(photo.with_name("cut.png")), "--smooth", "8")
        self.assertEqual(done.returncode, 2)
        self.assertIn("--smooth", done.stderr)

    def test_it_never_writes_over_the_original(self) -> None:
        photo = Path(tempfile.mkdtemp()) / "piece.png"
        photo.write_bytes(b"not read")
        done = self.run_script(str(photo), "--out", str(photo))
        self.assertEqual(done.returncode, 2)
        self.assertIn("original", done.stderr)
        self.assertEqual(photo.read_bytes(), b"not read")

    def test_the_preview_colour_is_three_channels(self) -> None:
        photo = Path(tempfile.mkdtemp()) / "piece.png"
        photo.write_bytes(b"not read")
        for colour in ("magenta", "255,0", "255,0,256"):
            done = self.run_script(str(photo), "--out", str(photo.with_name("cut.png")), "--preview-colour", colour)
            self.assertEqual(done.returncode, 2, colour)
            self.assertIn("--preview-colour", done.stderr)

    def test_the_output_is_a_png(self) -> None:
        photo = Path(tempfile.mkdtemp()) / "piece.png"
        photo.write_bytes(b"not read")
        done = self.run_script(str(photo), "--out", str(photo.with_suffix(".jpg")))
        self.assertEqual(done.returncode, 2)
        self.assertIn("PNG", done.stderr)

    @unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "decoding needs macOS and swiftc")
    def test_it_cuts_out_a_photo_and_writes_the_dark_preview(self) -> None:
        folder = Path(tempfile.mkdtemp())
        photo, out, preview = folder / "piece.png", folder / "cut.png", folder / "dark.png"
        rgb = canvas((10, 10, 30, 30, RED))
        write_png(photo, b"".join(rgb[i : i + 3] + b"\xff" for i in range(0, len(rgb), 3)), SIDE, SIDE)
        done = self.run_script(str(photo), "--out", str(out), "--preview", str(preview))
        self.assertEqual(done.returncode, 0, done.stderr)
        report = json.loads(done.stdout)
        self.assertEqual((report["width"], report["height"]), (SIDE, SIDE))
        self.assertTrue(out.is_file() and preview.is_file())


if __name__ == "__main__":
    unittest.main()
