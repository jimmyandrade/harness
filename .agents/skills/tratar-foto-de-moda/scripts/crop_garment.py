#!/usr/bin/env python3
"""Crop the area of one garment from a photo that shows it on a person, a mannequin or in a look.

Apple Vision finds the body joints. A lower garment goes from above the hips to below the knees
(`--length short`) or to the ankles (`--length long`); an upper garment goes from above the neck to below
the hips. Without the joints it falls back to the person box, and without a person to the salient area.
The crop is a new JPEG, upright, and the original is only read. It prints JSON with the box and the method.
It runs on macOS with swiftc. A crop from a look can carry a detail of another garment over this one, such
as the label of an open shirt: the agent still asks which garment each such detail belongs to.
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
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "crop_garment.swift"
CROP_UNAVAILABLE = "garment crop unavailable"
MIN_CONFIDENCE = 0.3
TALL_FIGURE = 1.6


class GarmentNotFound(Exception):
    """Neither a body, a person nor a salient area was found."""


def clamp(left: float, top: float, right: float, bottom: float, size: dict) -> dict:
    left, top = max(0, int(left)), max(0, int(top))
    right, bottom = min(size["width"], int(right)), min(size["height"], int(bottom))
    return {"x": left, "y": top, "width": right - left, "height": bottom - top}


def joints_of(body: dict, names: list[str]) -> list[tuple[float, float]]:
    return [(body[n]["x"], body[n]["y"]) for n in names if body.get(n, {}).get("confidence", 0) >= MIN_CONFIDENCE]


def from_pose(body: dict, part: str, length: str, size: dict) -> dict | None:
    hips = joints_of(body, ["left_hip", "right_hip"])
    if part == "lower":
        ends = joints_of(body, ["left_ankle", "right_ankle"] if length == "long" else ["left_knee", "right_knee"])
        knees = joints_of(body, ["left_knee", "right_knee"])
        if len(hips) < 2 or not ends or not knees:
            return None
        hip_y = min(y for _, y in hips)
        # The distance, not the height: a seated thigh lies almost flat.
        thigh = max(((hx - kx) ** 2 + (hy - ky) ** 2) ** 0.5 for hx, hy in hips for kx, ky in knees)
        top = hip_y - 0.45 * thigh
        bottom = max(y for _, y in ends) + (0.15 if length == "long" else 0.4) * thigh
        xs = [x for x, _ in hips + knees + ends]
        pad = 0.9 * abs(hips[0][0] - hips[1][0])
    else:
        neck = joints_of(body, ["neck"])
        shoulders = joints_of(body, ["left_shoulder", "right_shoulder"])
        if not neck or len(shoulders) < 2 or not hips:
            return None
        torso = max(y for _, y in hips) - neck[0][1]
        top = neck[0][1] - 0.2 * torso
        bottom = max(y for _, y in hips) + 0.3 * torso
        xs = [x for x, _ in shoulders + hips]
        pad = 0.6 * abs(shoulders[0][0] - shoulders[1][0])
    return clamp(min(xs) - pad, top, max(xs) + pad, bottom, size)


def from_person(human: dict, part: str, length: str, size: dict, figure: bool = False) -> dict:
    # A mannequin usually ends at the hem of the lower garment, so its lower share reaches the bottom.
    lower_end = 1.0 if figure else (0.97 if length == "long" else 0.75)
    share = {"upper": (0.12, 0.55), "lower": (0.45, lower_end)}[part]
    top = human["y"] + share[0] * human["height"]
    bottom = human["y"] + share[1] * human["height"]
    return clamp(human["x"], top, human["x"] + human["width"], bottom, size)


def cut_by_frame(area: dict, size: dict, share: float = 0.02) -> bool:
    """Whether the area touches the top or the bottom of the photo, as a person in a close-up does."""
    return area["y"] <= share * size["height"] or area["y"] + area["height"] >= (1 - share) * size["height"]


def with_margin(area: dict, size: dict, share: float = 0.05) -> dict:
    dx, dy = share * area["width"], share * area["height"]
    return clamp(area["x"] - dx, area["y"] - dy, area["x"] + area["width"] + dx, area["y"] + area["height"] + dy, size)


def garment_box(reading: dict, part: str, length: str) -> dict:
    """Return the crop box of the garment and the method that found it."""
    size = reading["size"]
    for body in reading.get("bodies", []):
        box = from_pose(body, part, length, size)
        if box and box["width"] > 0 and box["height"] > 0:
            return {**box, "method": "pose"}
    if reading.get("humans"):
        person = max(reading["humans"], key=lambda h: h["width"] * h["height"])
        if cut_by_frame(person, size):
            # A close-up: the shares of a whole body do not apply, so the agent reviews the whole person.
            return {**with_margin(person, size), "method": "human"}
        return {**from_person(person, part, length, size), "method": "human"}
    if salient := reading.get("salient"):
        if salient["height"] >= TALL_FIGURE * salient["width"]:
            # A whole figure, such as a mannequin: cut it like a person.
            return {**from_person(salient, part, length, size, figure=True), "method": "salient"}
        return {**with_margin(salient, size), "method": "salient"}
    raise GarmentNotFound


def binary() -> Path:
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()[:16]
    program = Path(tempfile.gettempdir()) / "crop-garment" / digest / "crop"
    if program.is_file():
        return program
    program.parent.mkdir(parents=True, exist_ok=True)
    compiled = subprocess.run(
        ["swiftc", "-O", "-parse-as-library", "-o", str(program), str(SOURCE)], capture_output=True, text=True
    )
    if compiled.returncode != 0 or not program.is_file():
        print(CROP_UNAVAILABLE, file=sys.stderr)
        raise SystemExit(3)
    return program


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image", type=Path)
    parser.add_argument("--part", choices=["lower", "upper"], required=True)
    parser.add_argument("--length", choices=["short", "long"], default="short", help="for a lower garment")
    parser.add_argument("--out", type=Path, required=True, help="the new JPEG; never the original")
    args = parser.parse_args()
    if args.out.resolve() == args.image.resolve():
        print("the crop is a new file: --out cannot be the original", file=sys.stderr)
        return 2
    if not args.image.is_file():
        print("unreadable image", file=sys.stderr)
        return 2
    if platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(CROP_UNAVAILABLE, file=sys.stderr)
        return 3
    program = str(binary())
    read = subprocess.run([program, "read", str(args.image)], capture_output=True, text=True, stdin=subprocess.DEVNULL)
    if read.returncode != 0:
        print("unreadable image", file=sys.stderr)
        return 2
    try:
        box = garment_box(json.loads(read.stdout), args.part, args.length)
    except GarmentNotFound:
        print("garment not found: no body, person or salient area", file=sys.stderr)
        return 4
    crop = subprocess.run(
        [program, "crop", str(args.image), str(args.out), *(str(box[k]) for k in ("x", "y", "width", "height"))],
        capture_output=True, text=True, stdin=subprocess.DEVNULL,
    )
    if crop.returncode != 0:
        print(CROP_UNAVAILABLE, file=sys.stderr)
        return 3
    print(json.dumps({"source": str(args.image), "output": str(args.out), "part": args.part, **box}, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
