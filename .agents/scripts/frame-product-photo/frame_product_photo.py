#!/usr/bin/env python3
"""Put a product photo that already exists on the fixed format of a sales channel, without cutting it.

It finds the garment (the alpha channel, or a plain background), and draws it whole, centred, with a margin,
on a new canvas of the asked ratio. No image is generated and the original is only read. A photo with a
scene behind it is kept whole on a canvas of the background colour. The garment is never enlarged.
It prints one JSON line per photo. It runs on macOS with swiftc.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "frame_product_photo.swift"
UNAVAILABLE = "photo framing unavailable"
WHITE = "ffffff"


def parse_ratio(text: str) -> tuple[float, float]:
    """Read `W:H`, such as 1:1 or 1200:630."""
    match = re.fullmatch(r"(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)", text)
    if not match or not all(float(part) > 0 for part in match.groups()):
        raise ValueError(f"the ratio is W:H with both above zero, not {text!r}")
    return float(match[1]), float(match[2])


def layout(garment: tuple[int, int], ratio: tuple[float, float], side: int, margin: float, smallest: int) -> dict:
    """Return the canvas size and where the garment goes, whole and centred inside the margin.

    The long side of the canvas is `side`, or less when the garment would have to be enlarged, but not below
    `smallest`.
    """
    width, height = garment
    unit = (ratio[0] / max(ratio), ratio[1] / max(ratio))
    room = 1 - 2 * margin
    natural = max(width / (unit[0] * room), height / (unit[1] * room))
    long_side = min(side, max(smallest, round(natural)))
    canvas = (round(long_side * unit[0]), round(long_side * unit[1]))
    scale = min(1.0, canvas[0] * room / width, canvas[1] * room / height)
    drawn = (round(width * scale), round(height * scale))
    return {
        "canvas_width": canvas[0], "canvas_height": canvas[1],
        "x": (canvas[0] - drawn[0]) // 2, "y": (canvas[1] - drawn[1]) // 2,
        "width": drawn[0], "height": drawn[1],
    }


def binary() -> Path:
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()[:16]
    program = Path(tempfile.gettempdir()) / "frame-product-photo" / digest / "frame"
    if program.is_file():
        return program
    program.parent.mkdir(parents=True, exist_ok=True)
    compiled = subprocess.run(
        ["swiftc", "-O", "-parse-as-library", "-o", str(program), str(SOURCE)], capture_output=True, text=True
    )
    if compiled.returncode != 0 or not program.is_file():
        print(UNAVAILABLE, file=sys.stderr)
        raise SystemExit(3)
    return program


def frame(program: str, photo: Path, out: Path, args: argparse.Namespace) -> int:
    read = subprocess.run([program, "read", str(photo)], capture_output=True, text=True, stdin=subprocess.DEVNULL)
    if read.returncode != 0:
        print(f"unreadable image: {photo}", file=sys.stderr)
        return 2
    reading = json.loads(read.stdout)
    box = reading["box"]
    plan = layout((box["width"], box["height"]), args.ratio, args.side, args.margin, args.smallest)
    background = args.background
    if background is None:
        background = "none" if reading["method"] == "alpha" else reading["background"] or WHITE
    if background == "none" and out.suffix.lower() != ".png":
        background = WHITE
    numbers = [plan["canvas_width"], plan["canvas_height"], box["x"], box["y"], box["width"], box["height"],
               plan["x"], plan["y"], plan["width"], plan["height"]]
    done = subprocess.run(
        [program, "render", str(photo), str(out), *map(str, numbers), background],
        capture_output=True, text=True, stdin=subprocess.DEVNULL,
    )
    if done.returncode != 0:
        print(f"{UNAVAILABLE}: {out}", file=sys.stderr)
        return 3
    print(json.dumps({
        "source": str(photo), "output": str(out), "method": reading["method"], "garment": box,
        "canvas": [plan["canvas_width"], plan["canvas_height"]], "background": background,
    }))
    return 0


def colour(text: str) -> str:
    if text == "transparent":
        return "none"
    if text == "white":
        return WHITE
    if re.fullmatch(r"#?[0-9a-fA-F]{6}", text):
        return text.lstrip("#").lower()
    raise argparse.ArgumentTypeError("use transparent, white or RRGGBB")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("photos", type=Path, nargs="+")
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument("--out", type=Path, help="the new file of one photo, .png or .jpg")
    target.add_argument("--out-dir", type=Path, help="one PNG per photo, with the same name")
    parser.add_argument("--ratio", type=parse_ratio, default=(1.0, 1.0), help="W:H, default 1:1")
    parser.add_argument("--side", type=int, default=2048, help="the longest side, default 2048")
    parser.add_argument("--smallest", type=int, default=1024, help="the canvas does not shrink below this")
    parser.add_argument("--margin", type=float, default=0.05, help="share of each side left empty, default 0.05")
    parser.add_argument("--background", type=colour, help="default: keeps transparency or the plain background")
    args = parser.parse_args()
    if not 0 <= args.margin < 0.5:
        parser.error("--margin goes from 0 to below 0.5")
    if args.out and len(args.photos) > 1:
        parser.error("--out takes one photo; use --out-dir")
    pairs = [(photo, args.out or args.out_dir / f"{photo.stem}.png") for photo in args.photos]
    if any(photo.resolve() == out.resolve() for photo, out in pairs):
        print("the result is a new file: it cannot be the original", file=sys.stderr)
        return 2
    if len({out.resolve() for _, out in pairs}) != len(pairs):
        print("two photos have the same name: frame them in separate folders", file=sys.stderr)
        return 2
    if platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(UNAVAILABLE, file=sys.stderr)
        return 3
    program = str(binary())
    for folder in {out.parent for _, out in pairs}:
        folder.mkdir(parents=True, exist_ok=True)
    return max(frame(program, photo, out, args) for photo, out in pairs)


if __name__ == "__main__":
    raise SystemExit(main())
