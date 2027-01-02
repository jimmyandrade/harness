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

from contact_sheet import cells, grid, identifiers, sheets  # noqa: E402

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


def jpeg_size(path: Path) -> tuple[int, int]:
    data, at = path.read_bytes(), 2
    while data[at + 1] not in (0xC0, 0xC1, 0xC2):
        at += 2 + struct.unpack(">H", data[at + 2 : at + 4])[0]
    height, width = struct.unpack(">HH", data[at + 5 : at + 9])
    return width, height


class IdentifiersTest(unittest.TestCase):
    def test_every_photo_gets_a_number_without_being_asked(self) -> None:
        self.assertEqual(identifiers(2, [], 1), ["1", "2"])

    def test_a_second_sheet_continues_the_numbers(self) -> None:
        self.assertEqual(identifiers(2, [], 7), ["7", "8"])

    def test_given_identifiers_replace_the_numbers(self) -> None:
        self.assertEqual(identifiers(2, ["F1", "C1"], 1), ["F1", "C1"])

    def test_each_photo_needs_its_own_identifier(self) -> None:
        for wrong in (["F1"], ["A", "A"], ["A", " "], ["A", "Original"]):
            with self.subTest(wrong), self.assertRaises(ValueError):
                identifiers(2, wrong, 1)


class CellsTest(unittest.TestCase):
    def test_identifies_each_photo(self) -> None:
        self.assertEqual(cells(["a", "b"], ["1", "2"], None, []), ([("1", "a"), ("2", "b")], None))

    def test_names_the_original(self) -> None:
        self.assertEqual(
            cells(["a", "b"], ["1", "2"], "o", []), ([("Original", "o"), ("1", "a"), ("2", "b")], None)
        )

    def test_faces_go_in_a_row_under_their_version(self) -> None:
        self.assertEqual(
            cells(["a"], ["F1"], "o", ["fo", "fa"]),
            ([("Original", "o"), ("F1", "a"), ("Original", "fo"), ("F1", "fa")], 2),
        )

    def test_faces_must_match_the_images(self) -> None:
        with self.assertRaises(ValueError):
            cells(["a", "b"], ["1", "2"], None, ["fa"])


class SheetsTest(unittest.TestCase):
    def test_without_a_limit_every_photo_goes_in_the_one_output(self) -> None:
        self.assertEqual(sheets(Path("out/sheet.jpg"), 5, 0), [(Path("out/sheet.jpg"), 0, 5)])

    def test_a_limit_splits_the_photos_into_numbered_sheets(self) -> None:
        expected = [(Path("out/sheet-1.jpg"), 0, 2), (Path("out/sheet-2.jpg"), 2, 4), (Path("out/sheet-3.jpg"), 4, 5)]
        self.assertEqual(sheets(Path("out/sheet.jpg"), 5, 2), expected)


class CommandLineTest(unittest.TestCase):
    def test_a_photo_that_does_not_exist_stops_before_drawing(self) -> None:
        done = subprocess.run([sys.executable, str(SCRIPT), "out.jpg", "a.jpg b.jpg"], capture_output=True, text=True)
        self.assertEqual(done.returncode, 2)
        self.assertIn("a.jpg b.jpg", done.stderr)

    @unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "needs macOS with swiftc")
    def test_per_sheet_writes_several_jpegs_and_keeps_counting(self) -> None:
        folder = Path(tempfile.mkdtemp())
        photos = []
        for index in range(3):
            photo = folder / f"photo-{index}.png"
            png(photo, 300, 400)
            photos.append(str(photo))
        done = subprocess.run(
            [sys.executable, str(SCRIPT), str(folder / "sheet.jpg"), *photos, "--per-sheet", "2"], capture_output=True, text=True
        )
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(done.stdout.split(), [str(folder / "sheet-1.jpg"), str(folder / "sheet-2.jpg")])
        self.assertEqual((folder / "sheet-2.jpg").read_bytes()[:2], b"\xff\xd8")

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
        self.assertEqual(jpeg_size(out), (1600, 978))

    def test_a_repeated_identifier_stops_before_drawing(self) -> None:
        done = subprocess.run(
            [sys.executable, str(SCRIPT), "out.jpg", "a.jpg", "b.jpg", "--ids", "A", "A"], capture_output=True, text=True
        )
        self.assertEqual(done.returncode, 2)
        self.assertIn("--ids", done.stderr)

    @unittest.skipUnless(platform.system() == "Darwin" and shutil.which("swiftc"), "needs macOS with swiftc")
    def test_faces_add_a_row(self) -> None:
        folder = Path(tempfile.mkdtemp())
        photos = [folder / f"{name}.png" for name in ("original", "one", "face-original", "face-one")]
        for photo in photos:
            png(photo, 300, 400)
        out = folder / "sheet.jpg"
        done = subprocess.run(
            [sys.executable, str(SCRIPT), str(out), str(photos[1]), "--ids", "F1", "--original", str(photos[0]),
             "--faces", str(photos[2]), str(photos[3]), "--side", "2000"],
            capture_output=True, text=True,
        )
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(jpeg_size(out), (1091, 2000))


if __name__ == "__main__":
    unittest.main()
