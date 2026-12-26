"""Tests for stereogram.py. They skip when numpy or Pillow is missing."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

try:
    import numpy as np
    from PIL import Image

    from stereogram import InputError, build, check, shifts
except ImportError:
    np = None

SCRIPT = HERE / "stereogram.py"


def noise_strip(width: int, height: int) -> "np.ndarray":
    return np.random.default_rng(1).integers(0, 256, (height, width, 3), dtype=np.uint8)


def step_depth(width: int, height: int) -> "np.ndarray":
    """A bright square in the middle, far from the first strip."""
    depth = np.zeros((height, width))
    depth[height // 4 : 3 * height // 4, width // 2 : 3 * width // 4] = 1.0
    return depth


@unittest.skipIf(np is None, "numpy and Pillow are not installed")
class StereogramTest(unittest.TestCase):
    def test_every_pixel_copies_one_period_back_minus_its_shift(self) -> None:
        strip, depth = noise_strip(40, 30), step_depth(200, 30)
        out = build(strip, depth, 0.25)
        shift = shifts(depth, 40, 0.25)
        for y in range(30):
            for x in range(40, 200):
                self.assertTrue((out[y, x] == out[y, x - 40 + shift[y, x]]).all(), (y, x))

    def test_first_period_is_the_strip(self) -> None:
        strip = noise_strip(40, 30)
        out = build(strip, step_depth(200, 30), 0.25)
        self.assertTrue((out[:, :40] == strip).all())

    def test_flat_depth_repeats_the_strip_exactly(self) -> None:
        strip = noise_strip(40, 30)
        out = build(strip, np.zeros((30, 200)), 0.25)
        self.assertTrue((out[:, 40:80] == strip).all())
        self.assertTrue((out[:, 160:200] == strip).all())

    def test_a_map_not_wider_than_the_strip_is_refused(self) -> None:
        with self.assertRaises(InputError):
            check(noise_strip(40, 30), np.zeros((30, 40)), 0.25)

    def test_depth_inside_the_first_strip_is_reported(self) -> None:
        depth = step_depth(200, 30)
        depth[:, :10] = 1.0
        self.assertTrue(check(noise_strip(40, 30), depth, 0.25))

    def test_a_flat_strip_is_reported(self) -> None:
        flat = np.full((30, 40, 3), 128, dtype=np.uint8)
        self.assertTrue(check(flat, step_depth(200, 30), 0.25))

    def test_transparent_depth_map_reads_as_far(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            strip = Image.fromarray(noise_strip(40, 30))
            strip.save(root / "strip.png")
            # White RGB under a transparent pixel must not become depth.
            logo = Image.new("RGBA", (200, 30), (255, 255, 255, 0))
            logo.paste((255, 255, 255, 255), (100, 8, 150, 22))
            logo.save(root / "logo.png")
            done = subprocess.run(
                [sys.executable, str(SCRIPT), "--strip", str(root / "strip.png"), "--depth", str(root / "logo.png"),
                 "--out", str(root / "out.png"), "--blur", "0"],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(done.returncode, 0, done.stdout + done.stderr)
            report = json.loads(done.stdout)
            self.assertEqual((report["width"], report["height"]), (200, 30))
            out = np.asarray(Image.open(root / "out.png"))
            self.assertTrue((out[:, 40:80] == out[:, :40]).all())

    def test_bad_input_exits_2_with_json(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            Image.fromarray(noise_strip(40, 30)).save(root / "strip.png")
            Image.new("L", (30, 30)).save(root / "map.png")
            done = subprocess.run(
                [sys.executable, str(SCRIPT), "--strip", str(root / "strip.png"), "--depth", str(root / "map.png"),
                 "--out", str(root / "out.png")],
                capture_output=True, text=True, check=False,
            )
            self.assertEqual(done.returncode, 2)
            self.assertIn("error", json.loads(done.stdout))


if __name__ == "__main__":
    unittest.main()
