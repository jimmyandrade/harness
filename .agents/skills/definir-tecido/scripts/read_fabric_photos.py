#!/usr/bin/env python3
"""Group fabric photos by the pause between shots and read their labels on the machine, as JSON.

No image leaves the computer. It runs on macOS with swiftc, and compiles the Swift reader once per
version of the source.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "read_fabric_photos.swift"
UNAVAILABLE = "on-device reading unavailable"
SUFFIXES = {".jpg", ".jpeg", ".png", ".heic", ".heif"}


def when(taken: str) -> datetime | None:
    try:
        return datetime.strptime(taken, "%Y:%m:%d %H:%M:%S")
    except ValueError:
        return None


def groups(photos: list[dict], gap: int) -> list[list[dict]]:
    """Split photos, ordered by capture time, where the pause is longer than `gap` seconds.

    A photo with no capture time stands alone: its place in the sequence is unknown.
    """
    timed = sorted((p for p in photos if when(p["taken"])), key=lambda p: (p["taken"], p["file"]))
    result: list[list[dict]] = []
    for photo in timed:
        previous = result[-1][-1] if result else None
        if previous and (when(photo["taken"]) - when(previous["taken"])).total_seconds() <= gap:
            result[-1].append(photo)
        else:
            result.append([photo])
    return result + [[p] for p in photos if not when(p["taken"])]


def alike(files: list[str], distances: list[list[float]], limit: float) -> list[dict]:
    pairs = [
        {"files": [files[i], files[j]], "distance": round(distances[i][j], 3)}
        for i in range(len(files))
        for j in range(i + 1, len(files))
        if 0 <= distances[i][j] <= limit
    ]
    return sorted(pairs, key=lambda pair: pair["distance"])


def binary() -> Path:
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()[:16]
    program = Path(tempfile.gettempdir()) / "read-fabric-photos" / digest / "read"
    if program.is_file():
        return program
    program.parent.mkdir(parents=True, exist_ok=True)
    compiled = subprocess.run(["swiftc", "-O", "-o", str(program), str(SOURCE)], capture_output=True, text=True)
    if compiled.returncode != 0 or not program.is_file():
        print(UNAVAILABLE, file=sys.stderr)
        raise SystemExit(3)
    return program


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("photos", nargs="+", type=Path, help="photos or folders of photos")
    parser.add_argument("--gap", type=int, default=40, help="seconds of pause that start a new group")
    parser.add_argument("--alike", type=float, default=0.3, help="largest distance listed as a near copy")
    args = parser.parse_args()
    files: list[str] = []
    for path in args.photos:
        found = sorted(path.iterdir()) if path.is_dir() else [path]
        files += [str(f) for f in found if f.suffix.lower() in SUFFIXES]
    if not files or platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(UNAVAILABLE, file=sys.stderr)
        return 3
    done = subprocess.run([str(binary()), *files], capture_output=True)
    if done.returncode != 0:
        print(UNAVAILABLE, file=sys.stderr)
        return 3
    data = json.loads(done.stdout)
    print(json.dumps(
        {"groups": groups(data["photos"], args.gap), "alike": alike(files, data["distances"], args.alike)},
        ensure_ascii=False,
    ))
    return 0


if __name__ == "__main__":
    sys.exit(main())
