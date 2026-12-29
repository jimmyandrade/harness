#!/usr/bin/env python3
"""Put several photos side by side in one JPEG, each with its file name, to compare them.

Used to show the person the crops of a product, or the versions of a generated photo, in one image.
When the person has to choose, a large number goes above each version, the original goes first, and the
face close-ups go in a row below. Long names wrap under their photo instead of overlapping. It runs on macOS with swiftc, and compiles
the Swift drawing once per version of the source.
"""

from __future__ import annotations

import argparse
import hashlib
import platform
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "contact_sheet.swift"
SHEET_UNAVAILABLE = "contact sheet unavailable"


def grid(count: int, most_columns: int) -> tuple[int, int]:
    """Return (columns, rows): one row when the photos fit, more rows of `most_columns` otherwise."""
    columns = max(1, min(count, most_columns))
    return columns, -(-count // columns)


def cells(
    photos: list[str], original: str | None, faces: list[str], number: bool
) -> tuple[list[tuple[str, str]], int | None]:
    """Return the (header, photo) cells and, when there is a face row, how many columns it forces."""
    heads = [str(index + 1) if number else "" for index in range(len(photos))]
    if original is not None:
        heads, photos = ["Original" if number else "", *heads], [original, *photos]
    if not faces:
        return list(zip(heads, photos)), None
    if len(faces) != len(photos):
        raise ValueError("--faces needs one close-up for the original, if any, and one for each version")
    return [*zip(heads, photos), *zip(heads, faces)], len(photos)


def binary() -> Path:
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()[:16]
    program = Path(tempfile.gettempdir()) / "contact-sheet" / digest / "sheet"
    if program.is_file():
        return program
    program.parent.mkdir(parents=True, exist_ok=True)
    compiled = subprocess.run(
        ["swiftc", "-O", "-parse-as-library", "-o", str(program), str(SOURCE)], capture_output=True, text=True
    )
    if compiled.returncode != 0 or not program.is_file():
        print(SHEET_UNAVAILABLE, file=sys.stderr)
        raise SystemExit(3)
    return program


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="the JPEG to write")
    parser.add_argument("photos", nargs="*", type=Path)
    parser.add_argument("--columns", type=int, default=6, help="most photos in a row")
    parser.add_argument("--side", type=int, default=1600, help="longest side of the JPEG")
    parser.add_argument("--number", action="store_true", help="a large number above each version")
    parser.add_argument("--original", help="the source photo, drawn first and not numbered")
    parser.add_argument("--faces", nargs="+", default=[], help="close-ups, original first, drawn in a row below")
    args = parser.parse_args()
    if not args.photos:
        parser.print_usage(sys.stderr)
        return 2
    if platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(SHEET_UNAVAILABLE, file=sys.stderr)
        return 3
    try:
        sheet, forced = cells([str(photo) for photo in args.photos], args.original, args.faces, args.number)
    except ValueError as error:
        parser.error(str(error))
    columns = forced or grid(len(sheet), args.columns)[0]
    done = subprocess.run(
        [str(binary()), str(args.output), str(columns), str(args.side), *(value for cell in sheet for value in cell)],
        capture_output=True, text=True, stdin=subprocess.DEVNULL,
    )
    if done.returncode != 0:
        print(SHEET_UNAVAILABLE, file=sys.stderr)
        return 3
    print(args.output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
