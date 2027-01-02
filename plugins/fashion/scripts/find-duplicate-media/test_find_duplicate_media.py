"""Tests for find_duplicate_media.py, with a fake `sips` that copies a prepared 16 x 16 bitmap."""

from __future__ import annotations

import json
import os
import stat
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from find_duplicate_media import SIDE, distance, fingerprint_of, parse_bitmap, rotations, stale_ids  # noqa: E402

SCRIPT = HERE / "find_duplicate_media.py"
FAKE_SIPS = """#!/bin/sh
for last; do :; done
cp "$7" "$last"
"""


def bitmap(grid: list[list[int]]) -> bytes:
    """A 24-bit bottom-up bitmap of a square grid of grey levels."""
    side = len(grid)
    row_size = (side * 3 + 3) // 4 * 4
    rows = b"".join(bytes(v for level in row for v in (level, level, level)).ljust(row_size, b"\0") for row in reversed(grid))
    header = b"BM" + struct.pack("<IHHI", 54 + len(rows), 0, 0, 54)
    info = struct.pack("<IiiHHIIiiII", 40, side, side, 1, 24, 0, len(rows), 0, 0, 0, 0)
    return header + info + rows


def gradient(flip: bool = False, noise: int = 0) -> list[list[int]]:
    grid = [[(x * 16 + y) % 256 for x in range(SIDE)] for y in range(SIDE)]
    for index in range(noise):
        grid[index][index] = 255 - grid[index][index]
    return [row[::-1] for row in grid] if flip else grid


def scattered() -> list[list[int]]:
    """Another image, far from the gradient in every rotation."""
    return [[(x * x * 7 + y * y * 13 + x * y * 5) % 256 for x in range(SIDE)] for y in range(SIDE)]


class FingerprintTest(unittest.TestCase):
    def test_the_bitmap_is_read_top_row_first(self) -> None:
        grid = gradient()
        self.assertEqual(parse_bitmap(bitmap(grid)), grid)

    def test_the_same_image_has_distance_zero(self) -> None:
        self.assertEqual(distance(fingerprint_of(gradient()), fingerprint_of(gradient())), 0)

    def test_a_small_change_stays_near_and_another_image_stays_far(self) -> None:
        base = fingerprint_of(gradient())
        self.assertLessEqual(distance(base, fingerprint_of(gradient(noise=2))), 4)
        self.assertGreater(distance(base, fingerprint_of(gradient(flip=True))), 60)

    def test_a_turned_copy_matches_in_one_of_the_four_rotations(self) -> None:
        grid = gradient()
        turned = [list(row) for row in zip(*grid[::-1])]
        base = fingerprint_of(grid)
        self.assertEqual(min(distance(base, other) for other in rotations(turned)), 0)

    def test_the_fingerprint_is_256_bits_in_hexadecimal(self) -> None:
        self.assertEqual(len(fingerprint_of(gradient())), SIDE * SIDE // 4)


class CacheTest(unittest.TestCase):
    def test_only_the_new_and_the_edited_records_are_stale(self) -> None:
        cache = {"a": {"edited": "1", "name": "a.jpg", "fingerprint": "0"}, "b": {"edited": "1", "name": "b.jpg", "fingerprint": "0"}, "d": {"edited": "1", "name": "d.jpg", "fingerprint": "0"}}
        listing = [{"id": "a", "edited": "1"}, {"id": "b", "edited": "2"}, {"id": "c", "edited": "1"}]
        self.assertEqual(stale_ids(cache, listing), {"stale": ["b", "c"], "gone": ["d"]})


class CommandLineTest(unittest.TestCase):
    def setUp(self) -> None:
        self.directory = Path(tempfile.mkdtemp())
        fake = self.directory / "bin" / "sips"
        fake.parent.mkdir()
        fake.write_text(FAKE_SIPS)
        fake.chmod(fake.stat().st_mode | stat.S_IEXEC)
        self.environment = {**os.environ, "PATH": f"{fake.parent}{os.pathsep}{os.environ['PATH']}"}
        self.cache = self.directory / "cache.json"

    def write(self, name: str, grid: list[list[int]]) -> Path:
        path = self.directory / name
        path.write_bytes(bitmap(grid))
        return path

    def run_script(self, *arguments: str) -> subprocess.CompletedProcess[str]:
        return subprocess.run([sys.executable, str(SCRIPT), *arguments], capture_output=True, text=True, env=self.environment)

    def test_add_then_match_finds_the_record_and_the_copy_in_the_batch(self) -> None:
        stored = self.write("stored.bmp", gradient())
        added = self.run_script("add", str(self.cache), "page-1", "2026-01-01T00:00:00Z", "IMG_0001.heic", str(stored))
        self.assertEqual(added.returncode, 0, added.stderr)
        copy = self.write("copy.bmp", gradient(noise=1))
        again = self.write("again.bmp", gradient(noise=1))
        other = self.write("other.bmp", scattered())
        matched = self.run_script("match", str(self.cache), str(copy), str(again), str(other))
        self.assertEqual(matched.returncode, 0, matched.stderr)
        by_file = {Path(item["file"]).name: item for item in json.loads(matched.stdout)}
        self.assertEqual(by_file["copy.bmp"]["records"][0]["id"], "page-1")
        self.assertEqual(by_file["copy.bmp"]["records"][0]["name"], "IMG_0001.heic")
        self.assertEqual([Path(item["file"]).name for item in by_file["copy.bmp"]["batch"]], ["again.bmp"])
        self.assertEqual(by_file["other.bmp"]["records"], [])
        self.assertEqual(by_file["other.bmp"]["batch"], [])

    def test_fingerprint_prints_what_put_stores_without_the_file(self) -> None:
        stored = self.write("stored.bmp", gradient())
        printed = self.run_script("fingerprint", str(stored))
        self.assertEqual(printed.returncode, 0, printed.stderr)
        value = json.loads(printed.stdout)[str(stored)]
        self.assertEqual(len(value), SIDE * SIDE // 4)
        put = self.run_script("put", str(self.cache), "page-1", "1", "IMG_0001.heic", value)
        self.assertEqual(put.returncode, 0, put.stderr)
        matched = json.loads(self.run_script("match", str(self.cache), str(self.write("copy.bmp", gradient(noise=1)))).stdout)
        self.assertEqual(matched[0]["records"][0]["id"], "page-1")
        self.assertEqual(matched[0]["fingerprint"], json.loads(self.run_script("fingerprint", matched[0]["file"]).stdout)[matched[0]["file"]])

    def test_put_refuses_a_value_that_is_not_a_fingerprint(self) -> None:
        self.assertEqual(self.run_script("put", str(self.cache), "page-1", "1", "IMG_0001.heic", "xyz").returncode, 2)

    def test_stale_reads_the_listing_and_tells_what_to_download(self) -> None:
        stored = self.write("stored.bmp", gradient())
        self.run_script("add", str(self.cache), "page-1", "1", "IMG_0001.heic", str(stored))
        listing = self.directory / "listing.json"
        listing.write_text(json.dumps([{"id": "page-1", "edited": "1"}, {"id": "page-2", "edited": "1"}]))
        done = self.run_script("stale", str(self.cache), str(listing))
        self.assertEqual(json.loads(done.stdout), {"stale": ["page-2"], "gone": []})

    def test_a_missing_cache_is_empty_and_a_wrong_call_shows_the_usage(self) -> None:
        listing = self.directory / "listing.json"
        listing.write_text(json.dumps([{"id": "page-1", "edited": "1"}]))
        self.assertEqual(json.loads(self.run_script("stale", str(self.cache), str(listing)).stdout)["stale"], ["page-1"])
        wrong = self.run_script("nothing")
        self.assertEqual(wrong.returncode, 2)
        self.assertIn("usage", wrong.stderr)


if __name__ == "__main__":
    unittest.main()
