#!/usr/bin/env python3
"""Put several photos side by side in one JPEG, each with its file name, to compare them.

Used to show the person the crops of a product, or the versions of a generated photo, in one image.
A large identifier always goes above each photo, so the person can say which one the feedback is about. The
original goes first, and the face close-ups go in a row below. Long names wrap under their photo instead of overlapping. It runs on macOS with swiftc, and compiles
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
ORIGINAL = "Original"


def grid(count: int, most_columns: int) -> tuple[int, int]:
    """Return (columns, rows): one row when the photos fit, more rows of `most_columns` otherwise."""
    columns = max(1, min(count, most_columns))
    return columns, -(-count // columns)


def identifiers(count: int, given: list[str], start: int) -> list[str]:
    """Return one identifier for each photo: the given ones, or numbers from `start`."""
    names = given or [str(start + index) for index in range(count)]
    if len(names) != count:
        raise ValueError("--ids needs one identifier for each photo")
    if any(not name.strip() for name in names) or len({*names, ORIGINAL}) != count + 1:
        raise ValueError(f"--ids needs identifiers that are not empty, not repeated and not {ORIGINAL}")
    return names


def cells(
    photos: list[str], heads: list[str], original: str | None, faces: list[str]
) -> tuple[list[tuple[str, str]], int | None]:
    """Return the (identifier, photo) cells and, when there is a face row, how many columns it forces."""
    if original is not None:
        heads, photos = [ORIGINAL, *heads], [original, *photos]
    if not faces:
        return list(zip(heads, photos)), None
    if len(faces) != len(photos):
        raise ValueError("--faces needs one close-up for the original, if any, and one for each version")
    return [*zip(heads, photos), *zip(heads, faces)], len(photos)


def sheets(output: Path, count: int, per_sheet: int) -> list[tuple[Path, int, int]]:
    """Return (path, first, end) for each JPEG: the one output, or numbered ones of `per_sheet` photos."""
    if per_sheet <= 0 or count <= per_sheet:
        return [(output, 0, count)]
    starts = range(0, count, per_sheet)
    return [
        (output.with_name(f"{output.stem}-{number}{output.suffix}"), first, min(first + per_sheet, count))
        for number, first in enumerate(starts, start=1)
    ]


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
    parser.add_argument("--ids", nargs="+", default=[], help="one identifier for each photo, in place of the number")
    parser.add_argument("--start", type=int, default=1, help="first number, to continue another sheet")
    parser.add_argument("--per-sheet", type=int, default=0, help="most photos in one JPEG; more photos go to numbered JPEGs")
    # Every sheet has identifiers now. The flag stays accepted for the callers that still pass it.
    parser.add_argument("--number", action="store_true", help=argparse.SUPPRESS)
    parser.add_argument("--original", help="the source photo, drawn first and named Original")
    parser.add_argument("--faces", nargs="+", default=[], help="close-ups, original first, drawn in a row below")
    args = parser.parse_args()
    if not args.photos:
        parser.print_usage(sys.stderr)
        return 2
    # A list that the shell did not split arrives as one path, and a sheet of empty cells looks like a result.
    missing = [str(photo) for photo in [*args.photos, *args.faces, *([args.original] if args.original else [])] if not Path(photo).is_file()]
    if missing:
        parser.error(f"no such photo: {', '.join(missing)}")
    if args.per_sheet and (args.original or args.faces):
        parser.error("--per-sheet does not go with --original or --faces")
    try:
        heads = identifiers(len(args.photos), args.ids, args.start)
        cells([str(photo) for photo in args.photos], heads, args.original, args.faces)
    except ValueError as error:
        parser.error(str(error))
    if platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(SHEET_UNAVAILABLE, file=sys.stderr)
        return 3
    for output, first, end in sheets(args.output, len(args.photos), args.per_sheet):
        sheet, forced = cells([str(photo) for photo in args.photos[first:end]], heads[first:end], args.original, args.faces)
        columns = forced or grid(len(sheet), args.columns)[0]
        done = subprocess.run(
            [str(binary()), str(output), str(columns), str(args.side), *(value for cell in sheet for value in cell)],
            capture_output=True, text=True, stdin=subprocess.DEVNULL,
        )
        if done.returncode != 0:
            print(SHEET_UNAVAILABLE, file=sys.stderr)
            return 3
        print(output)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
