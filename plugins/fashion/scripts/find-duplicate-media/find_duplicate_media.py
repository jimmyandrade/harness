#!/usr/bin/env python3
"""Find the photos that a list of records already holds, on this computer, without sending an image anywhere.

Each image becomes a fingerprint of 256 bits: `sips` shrinks it to 16 x 16, and each bit says whether
a point is lighter than the median. Two files of the same image, such as an original and its reduced
copy, differ in a few bits; two photos differ in many. A local cache keeps the fingerprint of each
record with the time it was last edited, so the next run downloads only what changed.

`stale <cache.json> <listing.json>` reads a listing `[{"id", "edited"}]` and prints the ids to download
again and the ids that are gone. `add <cache.json> <id> <edited> <name> <file>` stores one record from
its file, and `put <cache.json> <id> <edited> <name> <fingerprint>` stores it from a fingerprint the
record already keeps, with no download. `fingerprint <file>...` prints the fingerprint of each file, to
save in the record. `match <cache.json> <file>...` prints, for each file, its fingerprint and the
records and the other files of the batch within the distance, nearest first. The script knows no data
source and no property name.
"""

from __future__ import annotations

import json
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

USAGE = (
    "usage: find_duplicate_media.py stale <cache.json> <listing.json>"
    " | add <cache.json> <id> <edited> <name> <file>"
    " | put <cache.json> <id> <edited> <name> <fingerprint>"
    " | fingerprint <file>..."
    " | match <cache.json> [--max-distance N] <file>..."
)
SIDE = 16
# A reduced copy measured 2 bits away from its original, and frames of one burst, 6 to 10.
MAX_DISTANCE = 12

Grid = list[list[int]]


def parse_bitmap(data: bytes) -> Grid:
    """The grey level of each point of an uncompressed bitmap, top row first."""
    offset = struct.unpack("<I", data[10:14])[0]
    width, height = struct.unpack("<ii", data[18:26])
    size = struct.unpack("<H", data[28:30])[0] // 8
    row_size = (width * size + 3) // 4 * 4
    rows = []
    for y in range(abs(height)):
        row = data[offset + y * row_size : offset + (y + 1) * row_size]
        rows.append([sum(row[x * size : x * size + 3]) // 3 for x in range(width)])
    return rows[::-1] if height > 0 else rows


def fingerprint_of(grid: Grid) -> str:
    levels = [level for row in grid for level in row]
    median = sorted(levels)[len(levels) // 2]
    bits = "".join("1" if level > median else "0" for level in levels)
    return f"{int(bits, 2):0{len(levels) // 4}x}"


def rotations(grid: Grid) -> list[str]:
    """The fingerprint of the grid in each of the four quarter turns: a phone photo may be stored lying down."""
    found = []
    for _ in range(4):
        found.append(fingerprint_of(grid))
        grid = [list(row) for row in zip(*grid[::-1])]
    return found


def distance(first: str, second: str) -> int:
    return bin(int(first, 16) ^ int(second, 16)).count("1")


def grid_of(path: Path) -> Grid:
    """Shrinks the image with `sips`, which reads HEIC, JPEG and PNG on macOS."""
    with tempfile.TemporaryDirectory() as directory:
        out = Path(directory) / "small.bmp"
        command = ["sips", "-s", "format", "bmp", "-z", str(SIDE), str(SIDE), str(path), "--out", str(out)]
        done = subprocess.run(command, stdin=subprocess.DEVNULL, capture_output=True)
        if not out.is_file():
            raise RuntimeError(f"sips could not read {path}: {done.stderr.decode(errors='replace').strip()}")
        return parse_bitmap(out.read_bytes())


def read_cache(path: Path) -> dict[str, dict[str, str]]:
    return json.loads(path.read_text()) if path.is_file() else {}


def stale_ids(cache: dict[str, dict[str, str]], listing: list[dict[str, str]]) -> dict[str, list[str]]:
    """The records to download again, new or edited since the cache, and the cached ones no longer listed."""
    listed = {item["id"] for item in listing}
    stale = [item["id"] for item in listing if cache.get(item["id"], {}).get("edited") != item["edited"]]
    return {"stale": stale, "gone": [key for key in cache if key not in listed]}


def match(cache: dict[str, dict[str, str]], files: list[Path], limit: int) -> list[dict[str, object]]:
    turned = {path: rotations(grid_of(path)) for path in files}
    found = []
    for path, prints in turned.items():
        records = []
        for key, entry in cache.items():
            near = min(distance(entry["fingerprint"], one) for one in prints)
            if near <= limit:
                records.append({"id": key, "name": entry["name"], "distance": near})
        batch = []
        for other, other_prints in turned.items():
            near = min(distance(other_prints[0], one) for one in prints)
            if other != path and near <= limit:
                batch.append({"file": str(other), "distance": near})
        by_distance = lambda item: item["distance"]  # noqa: E731
        found.append({"file": str(path), "fingerprint": prints[0], "records": sorted(records, key=by_distance), "batch": sorted(batch, key=by_distance)})
    return found


def store(path: Path, key: str, edited: str, name: str, fingerprint: str) -> None:
    cache = read_cache(path)
    cache[key] = {"edited": edited, "name": name, "fingerprint": fingerprint}
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(cache, ensure_ascii=False, indent=1))


def main(argv: list[str]) -> int:
    arguments = argv[1:]
    if len(arguments) >= 2 and arguments[0] == "fingerprint":
        print(json.dumps({name: fingerprint_of(grid_of(Path(name))) for name in arguments[1:]}, ensure_ascii=False, indent=1))
        return 0
    if len(arguments) == 6 and arguments[0] == "put":
        value = arguments[5].lower()
        if len(value) != SIDE * SIDE // 4 or any(digit not in "0123456789abcdef" for digit in value):
            print(f"not a fingerprint: {arguments[5]}", file=sys.stderr)
            return 2
        store(Path(arguments[1]), arguments[2], arguments[3], arguments[4], value)
        return 0
    if len(arguments) == 3 and arguments[0] == "stale":
        listing = json.loads(Path(arguments[2]).read_text())
        print(json.dumps(stale_ids(read_cache(Path(arguments[1])), listing)))
        return 0
    if len(arguments) == 6 and arguments[0] == "add":
        store(Path(arguments[1]), arguments[2], arguments[3], arguments[4], fingerprint_of(grid_of(Path(arguments[5]))))
        return 0
    if len(arguments) >= 3 and arguments[0] == "match":
        limit = MAX_DISTANCE
        files = arguments[2:]
        if files[0] == "--max-distance" and len(files) >= 3:
            limit, files = int(files[1]), files[2:]
        print(json.dumps(match(read_cache(Path(arguments[1])), [Path(name) for name in files], limit), ensure_ascii=False, indent=1))
        return 0
    print(USAGE, file=sys.stderr)
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
