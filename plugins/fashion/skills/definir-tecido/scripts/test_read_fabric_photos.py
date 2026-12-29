import unittest

from read_fabric_photos import alike, groups


def photo(name: str, clock: str) -> dict:
    return {"file": name, "taken": f"2026:04:24 {clock}" if clock else ""}


class GroupsTest(unittest.TestCase):
    def names(self, result: list[list[dict]]) -> list[list[str]]:
        return [[p["file"] for p in group] for group in result]

    def test_a_long_pause_starts_the_next_fabric(self) -> None:
        photos = [photo("fabric", "14:00:00"), photo("label", "14:00:06"), photo("next", "14:03:00")]
        self.assertEqual(self.names(groups(photos, 40)), [["fabric", "label"], ["next"]])

    def test_order_comes_from_the_capture_time(self) -> None:
        photos = [photo("label", "14:00:06"), photo("fabric", "14:00:00")]
        self.assertEqual(self.names(groups(photos, 40)), [["fabric", "label"]])

    def test_a_photo_with_no_time_stands_alone(self) -> None:
        photos = [photo("fabric", "14:00:00"), photo("unknown", "")]
        self.assertEqual(self.names(groups(photos, 40)), [["fabric"], ["unknown"]])


class AlikeTest(unittest.TestCase):
    def test_lists_only_near_copies(self) -> None:
        distances = [[0, 0.11, 0.9], [0.11, 0, 0.8], [0.9, 0.8, 0]]
        self.assertEqual(alike(["a", "b", "c"], distances, 0.3), [{"files": ["a", "b"], "distance": 0.11}])


if __name__ == "__main__":
    unittest.main()
