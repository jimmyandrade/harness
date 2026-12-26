#!/usr/bin/env python3
"""Build a texture autostereogram from a repeating strip and a depth map.

Prints a JSON report on stdout. Exit codes: 0 done, 2 bad input.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


class InputError(Exception):
    """The inputs cannot produce a stereogram."""


def load_depth(path: Path, blur: float, invert: bool) -> np.ndarray:
    """Read the depth map as floats in [0, 1], white nearest."""
    image = Image.open(path)
    if image.mode in ("RGBA", "LA", "PA") or "transparency" in image.info:
        # Transparent pixels carry arbitrary RGB, so flatten on black to read them as far.
        rgba = image.convert("RGBA")
        base = Image.new("RGBA", rgba.size, (0, 0, 0, 255))
        image = Image.alpha_composite(base, rgba)
    gray = image.convert("L")
    if blur > 0:
        gray = gray.filter(ImageFilter.GaussianBlur(blur))
    depth = np.asarray(gray, dtype=np.float64) / 255.0
    return 1.0 - depth if invert else depth


def load_strip(path: Path, height: int, strip_width: int | None) -> np.ndarray:
    """Scale the strip to the map height keeping its aspect, then fit the width."""
    strip = Image.open(path).convert("RGB")
    scaled = max(1, round(strip.width * height / strip.height))
    strip = strip.resize((scaled, height), Image.LANCZOS)
    pixels = np.asarray(strip, dtype=np.uint8)
    if strip_width is None or strip_width == scaled:
        return pixels
    if strip_width < scaled:
        return pixels[:, :strip_width]
    return np.tile(pixels, (1, -(-strip_width // scaled), 1))[:, :strip_width]


def shifts(depth: np.ndarray, period: int, max_shift: float) -> np.ndarray:
    """Per-pixel shortening of the repeat period, in whole pixels."""
    return np.rint(depth * int(period * max_shift)).astype(np.int64)


def build(strip: np.ndarray, depth: np.ndarray, max_shift: float) -> np.ndarray:
    """Fill the image left to right: each pixel copies one period back, minus its shift.

    A block as long as the shortest period only reads pixels written by earlier
    blocks, so each block is filled for all rows at once.
    """
    height, width = depth.shape
    period = strip.shape[1]
    shift = shifts(depth, period, max_shift)
    block = period - int(shift.max())
    out = np.zeros((height, width, 3), dtype=np.uint8)
    out[:, :period] = strip
    for start in range(period, width, block):
        xs = np.arange(start, min(start + block, width))
        source = xs[None, :] - period + shift[:, xs]
        out[:, xs] = np.take_along_axis(out, source[:, :, None], axis=1)
    return out


def check(strip: np.ndarray, depth: np.ndarray, max_shift: float) -> list[str]:
    """Raise on inputs that cannot work, return warnings for the ones that work badly."""
    period = strip.shape[1]
    if depth.shape[1] <= period:
        raise InputError(f"the depth map is {depth.shape[1]} px wide and must be wider than the strip ({period} px)")
    if not 0 < max_shift < 1:
        raise InputError("--max-shift must be between 0 and 1")
    if int(period * max_shift) < 1:
        raise InputError(f"a {period} px strip with --max-shift {max_shift} gives no whole-pixel depth; widen the strip")
    warnings = []
    ignored = int((depth[:, :period] > 0.02).sum())
    if ignored:
        warnings.append(f"{ignored} px of depth fall in the first {period} px, which are copied from the strip and carry no depth")
    if float(strip.std(axis=0).mean()) < 8:
        warnings.append("the strip is nearly flat vertically; the eyes will not lock on it")
    return warnings


def run(args: argparse.Namespace) -> dict:
    depth = load_depth(args.depth, args.blur, args.invert)
    strip = load_strip(args.strip, depth.shape[0], args.strip_width)
    warnings = check(strip, depth, args.max_shift)
    result = build(strip, depth, args.max_shift)
    Image.fromarray(result).save(args.out)
    return {
        "out": str(args.out),
        "width": int(result.shape[1]),
        "height": int(result.shape[0]),
        "strip_width": int(strip.shape[1]),
        "max_shift_px": int(strip.shape[1] * args.max_shift),
        "blur": args.blur,
        "inverted": args.invert,
        "warnings": warnings,
    }


def parse(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strip", type=Path, required=True, help="repeating texture strip")
    parser.add_argument("--depth", type=Path, required=True, help="depth map, white nearest")
    parser.add_argument("--out", type=Path, required=True, help="output PNG")
    parser.add_argument("--strip-width", type=int, help="strip width in px after scaling to the map height")
    parser.add_argument("--max-shift", type=float, default=0.25, help="deepest shift as a fraction of the strip width")
    parser.add_argument("--blur", type=float, default=2.0, help="gaussian blur radius on the depth map, in px")
    parser.add_argument("--invert", action="store_true", help="flip depth so black is nearest, for a dark shape on a light map or cross-eyed viewing")
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse(argv)
    try:
        report = run(args)
    except (InputError, OSError) as error:
        print(json.dumps({"error": str(error)}))
        return 2
    print(json.dumps(report))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
