"""Tests for crop_garment.py."""

from __future__ import annotations

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from crop_garment import GarmentNotFound, garment_box  # noqa: E402

SCRIPT = HERE / "crop_garment.py"

# A person standing in a 1000 x 2000 photo, in pixels, origin at the top left.
STANDING = {
    "neck": (500, 400), "left_shoulder": (420, 420), "right_shoulder": (580, 420),
    "left_hip": (450, 900), "right_hip": (550, 900), "root": (500, 900),
    "left_knee": (450, 1300), "right_knee": (550, 1300),
    "left_ankle": (450, 1700), "right_ankle": (550, 1700),
}
SIZE = {"width": 1000, "height": 2000}


def reading(joints: dict | None = STANDING, human: dict | None = None, salient: dict | None = None) -> dict:
    bodies = [{name: {"x": x, "y": y, "confidence": 0.9} for name, (x, y) in joints.items()}] if joints else []
    return {"size": SIZE, "bodies": bodies, "humans": [human] if human else [], "salient": salient}


class LowerGarmentTest(unittest.TestCase):
    def test_shorts_go_from_above_the_hips_to_below_the_knees(self) -> None:
        box = garment_box(reading(), "lower", "short")
        self.assertEqual(box["method"], "pose")
        self.assertLess(box["y"], 900)
        self.assertGreater(box["y"] + box["height"], 1300)
        self.assertLess(box["y"] + box["height"], 1700)

    def test_trousers_reach_the_ankles(self) -> None:
        box = garment_box(reading(), "lower", "long")
        self.assertGreater(box["y"] + box["height"], 1700)

    def test_the_box_is_wider_than_the_hip_joints(self) -> None:
        box = garment_box(reading(), "lower", "short")
        self.assertLess(box["x"], 450)
        self.assertGreater(box["x"] + box["width"], 550)


class UpperGarmentTest(unittest.TestCase):
    def test_a_top_goes_from_above_the_neck_to_below_the_hips(self) -> None:
        box = garment_box(reading(), "upper", "short")
        self.assertLess(box["y"], 400)
        self.assertGreater(box["y"] + box["height"], 900)
        self.assertLess(box["y"] + box["height"], 1300)


class SeatedTest(unittest.TestCase):
    def test_a_seated_person_still_gets_the_whole_thigh(self) -> None:
        seated = {**STANDING, "left_knee": (150, 950), "right_knee": (250, 950), "left_ankle": (150, 1300), "right_ankle": (250, 1300)}
        box = garment_box(reading(seated), "lower", "short")
        self.assertGreater(box["height"], 300)


class PartialPersonTest(unittest.TestCase):
    def test_a_person_cut_by_the_frame_is_kept_whole(self) -> None:
        close_up = {"x": 100, "y": 0, "width": 800, "height": 2000}
        box = garment_box(reading(None, human=close_up), "lower", "short")
        self.assertEqual(box["method"], "human")
        self.assertEqual((box["y"], box["height"]), (0, 2000))


class MannequinTest(unittest.TestCase):
    def test_a_tall_salient_figure_is_cut_to_the_part(self) -> None:
        mannequin = {"x": 300, "y": 100, "width": 400, "height": 1800}
        box = garment_box(reading(None, salient=mannequin), "lower", "short")
        self.assertGreater(box["y"], 800)
        self.assertEqual(box["y"] + box["height"], 1900)


class EdgeTest(unittest.TestCase):
    def test_the_box_stays_inside_the_photo(self) -> None:
        near_edge = {**STANDING, "left_hip": (5, 900), "left_knee": (5, 1300), "left_ankle": (5, 1990)}
        box = garment_box(reading(near_edge), "lower", "long")
        self.assertGreaterEqual(box["x"], 0)
        self.assertLessEqual(box["y"] + box["height"], SIZE["height"])

    def test_a_body_without_the_needed_joints_falls_back_to_the_person(self) -> None:
        human = {"x": 300, "y": 300, "width": 400, "height": 1500}
        box = garment_box(reading({"neck": (500, 400)}, human=human), "lower", "short")
        self.assertEqual(box["method"], "human")
        self.assertGreaterEqual(box["y"], 300)

    def test_a_photo_without_a_person_uses_the_salient_area(self) -> None:
        salient = {"x": 100, "y": 200, "width": 800, "height": 1200}
        box = garment_box(reading(None, salient=salient), "lower", "short")
        self.assertEqual(box["method"], "salient")
        self.assertEqual((box["x"], box["width"]), (60, 880))

    def test_nothing_found_stops(self) -> None:
        with self.assertRaises(GarmentNotFound):
            garment_box(reading(None), "lower", "short")


class CommandLineTest(unittest.TestCase):
    def test_it_never_writes_over_the_original(self) -> None:
        photo = Path(tempfile.mkdtemp()) / "look.jpg"
        photo.write_bytes(b"not read")
        done = subprocess.run(
            [sys.executable, str(SCRIPT), str(photo), "--part", "lower", "--out", str(photo)],
            capture_output=True, text=True,
        )
        self.assertEqual(done.returncode, 2)
        self.assertIn("original", done.stderr)
        self.assertEqual(photo.read_bytes(), b"not read")


if __name__ == "__main__":
    unittest.main()
