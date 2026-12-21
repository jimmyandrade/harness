"""Tests for visit.py."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from visit import (  # noqa: E402
    find_phases,
    format_phases,
    key_frames,
    label_frame,
    merge_cameras,
    phases_from_labels,
    zone_of,
)


def person(second: int, **extra: object) -> dict:
    """A frame with one person close to the camera, as the reader prints it."""
    frame = {"second": second, "people": [{"x": 0.5, "height": 0.95}], "hands": "chest", "scene": []}
    frame.update(extra)
    return frame


def empty(second: int) -> dict:
    return {"second": second, "people": [], "scene": []}


def spans(phases: list[dict]) -> list[tuple]:
    return [(p["label"], p["start"], p["end"]) for p in phases]


ZONES = {
    "grid": 10,
    "zones": [
        {"name": "rack-1", "polygon": [[5, 3], [10, 3], [10, 10], [5, 10]]},
        {"name": "mirror", "polygon": [[2, 3], [4, 3], [4, 8], [2, 8]]},
    ],
}


def at(foot: list[float], **extra: object) -> dict:
    return person(1, people=[{"x": foot[0], "height": 0.7, "foot": foot}], **extra)


class LabelFrameTest(unittest.TestCase):
    def test_nobody_in_the_frame_is_empty(self) -> None:
        self.assertEqual(label_frame(empty(1)), "empty")

    def test_hands_above_the_shoulders_are_reaching(self) -> None:
        self.assertEqual(label_frame(person(1, hands="above_shoulder")), "reaching")

    def test_a_small_person_is_far(self) -> None:
        self.assertEqual(label_frame(person(1, people=[{"x": 0.3, "height": 0.65}])), "far")

    def test_a_close_person_with_low_hands_is_present(self) -> None:
        self.assertEqual(label_frame(person(1)), "present")

    def test_a_raised_pose_without_a_box_is_still_a_person(self) -> None:
        self.assertEqual(label_frame({**empty(1), "hands": "above_shoulder"}), "reaching")

    def test_a_low_pose_without_a_box_is_the_mannequin(self) -> None:
        self.assertEqual(label_frame({**empty(1), "hands": "chest"}), "empty")


class FindPhasesTest(unittest.TestCase):
    def test_consecutive_frames_make_one_phase(self) -> None:
        frames = [empty(1), empty(2), person(3), person(4), person(5, hands="above_shoulder"), person(6, hands="above_shoulder")]
        self.assertEqual(spans(find_phases(frames)), [("empty", 1, 2), ("present", 3, 4), ("reaching", 5, 6)])

    def test_a_one_second_miss_keeps_the_phase(self) -> None:
        frames = [person(1), person(2), empty(3), person(4), person(5)]
        self.assertEqual(spans(find_phases(frames)), [("present", 1, 5)])

    def test_no_frames_make_no_phases(self) -> None:
        self.assertEqual(find_phases([]), [])


class FormatPhasesTest(unittest.TestCase):
    def test_one_line_per_phase(self) -> None:
        self.assertEqual(format_phases([{"label": "reaching", "start": 8, "end": 13}]), "8-13s reaching")


class KeyFramesTest(unittest.TestCase):
    def test_the_middle_second_of_each_phase(self) -> None:
        phases = [{"label": "empty", "start": 1, "end": 2}, {"label": "present", "start": 3, "end": 9}]
        self.assertEqual(key_frames(phases), [1, 6])

    def test_at_most_the_limit(self) -> None:
        many = [{"label": "far" if i % 2 else "present", "start": i, "end": i} for i in range(20)]
        self.assertEqual(len(key_frames(many, 12)), 12)


class ZoneOfTest(unittest.TestCase):
    def test_feet_inside_a_zone_name_it(self) -> None:
        self.assertEqual(zone_of([0.7, 0.9], ZONES), "rack-1")

    def test_feet_outside_every_zone_are_outside(self) -> None:
        self.assertEqual(zone_of([0.1, 0.1], ZONES), "outside")


class LabelFrameWithZonesTest(unittest.TestCase):
    def test_the_zone_wins_over_the_height(self) -> None:
        self.assertEqual(label_frame(at([0.3, 0.6]), ZONES), "mirror")

    def test_raised_hands_add_reaching_to_the_zone(self) -> None:
        self.assertEqual(label_frame(at([0.7, 0.9], hands="above_shoulder"), ZONES), "rack-1 reaching")

    def test_nobody_is_empty(self) -> None:
        self.assertEqual(label_frame(empty(1), ZONES), "empty")


class PhasesFromLabelsTest(unittest.TestCase):
    def test_a_bare_reaching_takes_the_zone_of_its_neighbour(self) -> None:
        labels = [
            {"second": 6, "label": "rack-1"},
            {"second": 7, "label": "reaching"},
            {"second": 8, "label": "rack-1 reaching"},
        ]
        self.assertEqual([p["label"] for p in phases_from_labels(labels)], ["rack-1", "rack-1 reaching"])


class MergeCamerasTest(unittest.TestCase):
    front = {"offset": 0, "labels": {1: "empty", 2: "empty", 3: "rack-1"}}
    back = {"offset": 1, "labels": {1: "mirror", 2: "rack-2 reaching"}}

    def test_cameras_line_up_by_the_second_each_started(self) -> None:
        self.assertEqual(merge_cameras([self.front, self.back])[2], "mirror")

    def test_the_first_camera_wins_where_both_see_the_person(self) -> None:
        self.assertEqual(merge_cameras([self.front, self.back])[3], "rack-1")

    def test_a_second_no_camera_sees_stays_empty(self) -> None:
        self.assertEqual(merge_cameras([self.front, self.back])[1], "empty")


if __name__ == "__main__":
    unittest.main()
