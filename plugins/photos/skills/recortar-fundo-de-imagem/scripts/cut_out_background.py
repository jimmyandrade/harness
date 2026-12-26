#!/usr/bin/env python3
"""Cut a product out of a white or near-white background into a transparent PNG, without a light halo.

A pixel is background when it is light (lowest channel above `--min-light`), close to neutral (channel
spread under `--max-spread`) and connected to the border, so a light detail enclosed by the piece stays.
The outline is first made smooth: a pixel is inside when most of its window of radius `--smooth` is, which
drops teeth and fills notches narrower than the window. Then `--shave` pixels of the outline, where the piece
is mixed with the background, are removed, the alpha is smoothed in a 3x3 window and the edge takes the
colour of the piece, never of the background. A part thinner than `--smooth` pixels, such as a loose thread,
is lost.

A white, grey, beige, pastel or silver piece that reaches the background is eaten: raise `--min-light` or
lower `--max-spread`, and check `kept_share`. It is not for a photo with an uneven background. The halo does
not show over white, so check the edge at 100% over a dark background, such as the `--preview` file. A dark
piece does not show over dark grey: give `--preview-colour` a strong colour, such as 255,0,255.
It prints JSON. It only reads the original. Decoding the image runs on macOS with swiftc.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import shutil
import struct
import subprocess
import sys
import tempfile
import zlib
from pathlib import Path

SOURCE = Path(__file__).resolve().parent / "decode_image.swift"
CUT_OUT_UNAVAILABLE = "background cut out unavailable"
MIN_LIGHT = 170
MAX_SPREAD = 30
SHAVE = 2
SMOOTH = 5
MAX_SMOOTH = 7  # a window of 15x15 is the largest whose count still fits in one byte
MIN_BORDER = 0.75
DARK = 32


class UnevenBackground(Exception):
    """Too little of the border is light and close to neutral."""


class NothingLeft(Exception):
    """The limits took the whole image as background."""


def background_of(light: bytearray, width: int, height: int) -> bytearray:
    """The light pixels connected to the border, as 1s. It clears them from `light`."""
    found = bytearray(width * height)
    stack = [*range(width), *range((height - 1) * width, height * width)]
    stack += [*range(0, height * width, width), *range(width - 1, height * width, width)]
    while stack:
        index = stack.pop()
        if not light[index]:
            continue
        start = index - index % width
        left = light.rfind(0, start, index) + 1 or start
        right = light.find(0, index, start + width)
        right = start + width if right < 0 else right
        found[left:right] = b"\x01" * (right - left)
        light[left:right] = bytes(right - left)
        for other in (left - width, left + width):
            if 0 <= other < width * height:
                end = other + right - left
                seed = light.find(1, other, end)
                while seed >= 0:
                    stack.append(seed)
                    gap = light.find(0, seed, end)
                    seed = light.find(1, gap, end) if gap >= 0 else -1
    return found


def cut_out(
    rgb: bytes,
    width: int,
    height: int,
    min_light: int = MIN_LIGHT,
    max_spread: int = MAX_SPREAD,
    shave: int = SHAVE,
    min_border: float = MIN_BORDER,
    smooth: int = SMOOTH,
) -> tuple[bytes, dict]:
    """Return the RGBA image without its background, and the shares of the border and of the piece."""
    red, green, blue = rgb[0::3], rgb[1::3], rgb[2::3]
    light = bytearray(min(p) > min_light and max(p) - min(p) < max_spread for p in zip(red, green, blue))
    border = light[:width] + light[-width:] + light[0::width] + light[width - 1 :: width]
    border_share = sum(border) / len(border)
    if border_share < min_border:
        raise UnevenBackground(border_share)
    piece = background_of(light, width, height).translate(bytes([1, 0]) + bytes(254))

    # The mask grows by a copy of its own edge, so a piece cut by the frame is not shaved at the frame.
    pad = shave + smooth + 1
    wide, tall = width + 2 * pad, height + 2 * pad
    rows = [bytes(piece[y * width : (y + 1) * width]) for y in range(height)]
    rows = [row[:1] * pad + row + row[-1:] * pad for row in rows]
    padded = b"".join([rows[0]] * pad + rows + [rows[-1]] * pad)

    # One byte per pixel inside a single integer: a shift of 8 bits is a neighbour.
    size = wide * tall
    original = mask = int.from_bytes(padded, "big")
    if smooth:
        rows_sum = sum(mask << 8 * step if step > 0 else mask >> -8 * step for step in range(-smooth, smooth + 1))
        steps = range(-smooth * wide, smooth * wide + 1, wide)
        window = sum(rows_sum << 8 * step if step > 0 else rows_sum >> -8 * step for step in steps)
        window &= (1 << 8 * size) - 1
        half = (2 * smooth + 1) ** 2 // 2
        majority = window.to_bytes(size, "big").translate(bytes(n > half for n in range(256)))
        mask = int.from_bytes(majority, "big")
    for _ in range(shave):
        mask &= (mask << 8) & (mask >> 8) & (mask << 8 * wide) & (mask >> 8 * wide)
    shaved = mask.to_bytes(size, "big")
    row_sum = mask + (mask << 8) + (mask >> 8)
    count = (row_sum + (row_sum << 8 * wide) + (row_sum >> 8 * wide)) & ((1 << 8 * size) - 1)
    counts = count.to_bytes(size, "big")

    def inside(plane: bytes) -> bytes:
        return b"".join(plane[(y + pad) * wide + pad : (y + pad) * wide + pad + width] for y in range(height))

    kept = inside(shaved)
    # The pixels whose own colour is the piece's: inside the outline and not filled in by the smoothing.
    own = bytearray(inside((mask & original).to_bytes(size, "big")))
    if 1 not in kept:
        raise NothingLeft
    counts = inside(counts)
    alpha = counts.translate(bytes(min(n, 9) * 255 // 9 for n in range(256)))
    visible = int.from_bytes(alpha.translate(bytes([0]) + b"\xff" * 255), "big")
    rgba = bytearray(4 * width * height)
    for channel, plane in enumerate((red, green, blue)):
        rgba[channel::4] = (int.from_bytes(plane, "big") & visible).to_bytes(width * height, "big")
    rgba[3::4] = alpha

    # Every other visible pixel takes the colour of the nearest one of the piece, a ring at a time.
    around = (-1, 1, -width, width, -width - 1, -width + 1, width - 1, width + 1)
    pending = [index for index, total in enumerate(counts) if total and not own[index]]
    while pending:
        found = []
        for index in pending:
            x = index % width
            for step in around:
                other = index + step
                if 0 <= other < width * height and abs(other % width - x) <= 1 and own[other]:
                    found.append((index, other))
                    break
        if not found:
            break
        for index, other in found:
            rgba[4 * index : 4 * index + 3] = rgba[4 * other : 4 * other + 3]
            own[index] = 1
        pending = [index for index in pending if not own[index]]
    return bytes(rgba), {"border_share": round(border_share, 3), "kept_share": round(sum(kept) / len(kept), 3)}


def over(rgba: bytes, colour: tuple = (DARK, DARK, DARK)) -> bytes:
    """The image over a flat colour: dark grey shows a light halo, and a strong colour shows a dark piece."""
    out = bytearray(rgba)
    for start in range(0, len(out), 4):
        alpha = out[start + 3]
        for channel in range(3):
            out[start + channel] = (out[start + channel] * alpha + colour[channel] * (255 - alpha)) // 255
        out[start + 3] = 255
    return bytes(out)


def colour_of(text: str) -> tuple | None:
    """Three channels from 0 to 255, written as `r,g,b`."""
    parts = text.split(",")
    if len(parts) != 3 or not all(part.strip().isdigit() and int(part) <= 255 for part in parts):
        return None
    return tuple(int(part) for part in parts)


def write_png(path: Path, rgba: bytes, width: int, height: int) -> None:
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    lines = b"".join(b"\x00" + rgba[y * width * 4 : (y + 1) * width * 4] for y in range(height))
    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"sRGB", b"\x00")
        + chunk(b"IDAT", zlib.compress(lines, 6)) + chunk(b"IEND", b"")
    )


def binary() -> Path:
    digest = hashlib.sha256(SOURCE.read_bytes()).hexdigest()[:16]
    program = Path(tempfile.gettempdir()) / "decode-image" / digest / "decode"
    if program.is_file():
        return program
    program.parent.mkdir(parents=True, exist_ok=True)
    compiled = subprocess.run(
        ["swiftc", "-O", "-parse-as-library", "-o", str(program), str(SOURCE)], capture_output=True, text=True
    )
    if compiled.returncode != 0 or not program.is_file():
        print(CUT_OUT_UNAVAILABLE, file=sys.stderr)
        raise SystemExit(3)
    return program


def read_rgb(image: Path) -> tuple[bytes, int, int]:
    """The upright sRGB pixels of the image, over white where it is already transparent."""
    program = str(binary())
    with tempfile.TemporaryDirectory() as folder:
        raw = Path(folder) / "pixels"
        done = subprocess.run([program, str(image), str(raw)], capture_output=True, text=True, stdin=subprocess.DEVNULL)
        if done.returncode != 0:
            print("unreadable image", file=sys.stderr)
            raise SystemExit(2)
        width, height = (int(n) for n in done.stdout.split())
        pixels = raw.read_bytes()
    rgb = bytearray(3 * width * height)
    for channel in range(3):
        rgb[channel::3] = pixels[channel::4]
    return bytes(rgb), width, height


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("image", type=Path)
    parser.add_argument("--out", type=Path, required=True, help="the new PNG; never the original")
    parser.add_argument("--min-light", type=int, default=MIN_LIGHT, help="background is lighter than this")
    parser.add_argument("--max-spread", type=int, default=MAX_SPREAD, help="background spreads its channels less")
    parser.add_argument("--shave", type=int, default=SHAVE, help="pixels removed from the outline")
    parser.add_argument("--smooth", type=int, default=SMOOTH, help="radius that smooths the outline, 0 to 7")
    parser.add_argument("--min-border", type=float, default=MIN_BORDER, help="share of the border that is background")
    parser.add_argument("--preview", type=Path, help="also write the result over a flat colour, to check the edge")
    parser.add_argument(
        "--preview-colour", default=f"{DARK},{DARK},{DARK}", help="r,g,b behind the preview; a dark piece needs a strong one"
    )
    args = parser.parse_args()
    preview_colour = colour_of(args.preview_colour)
    if preview_colour is None:
        print("--preview-colour is r,g,b, each from 0 to 255", file=sys.stderr)
        return 2
    outputs = [path for path in (args.out, args.preview) if path]
    if any(path.resolve() == args.image.resolve() for path in outputs):
        print("the cut out is a new file: an output cannot be the original", file=sys.stderr)
        return 2
    if any(path.suffix.lower() != ".png" for path in outputs):
        print("the outputs are PNG files", file=sys.stderr)
        return 2
    if args.shave < 0:
        print("--shave cannot be negative", file=sys.stderr)
        return 2
    if not 0 <= args.smooth <= MAX_SMOOTH:
        print(f"--smooth is from 0 to {MAX_SMOOTH}", file=sys.stderr)
        return 2
    if not args.image.is_file():
        print("unreadable image", file=sys.stderr)
        return 2
    if platform.system() != "Darwin" or shutil.which("swiftc") is None:
        print(CUT_OUT_UNAVAILABLE, file=sys.stderr)
        return 3
    rgb, width, height = read_rgb(args.image)
    try:
        rgba, shares = cut_out(
            rgb, width, height, args.min_light, args.max_spread, args.shave, args.min_border, args.smooth
        )
    except UnevenBackground as error:
        print(f"uneven background: only {error.args[0]:.0%} of the border is light", file=sys.stderr)
        return 4
    except NothingLeft:
        print("nothing left: the limits took the whole image as background", file=sys.stderr)
        return 4
    write_png(args.out, rgba, width, height)
    if args.preview:
        write_png(args.preview, over(rgba, preview_colour), width, height)
    report = {"source": str(args.image), "output": str(args.out), "width": width, "height": height, **shares}
    print(json.dumps(report, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
