#!/usr/bin/env python3
"""Rebuild an image with real transparency from captures of it over white and over black.

An editor that shows a transparent image over a checkerboard of the page lets the page's background be
changed. Captured once over white and once over black, each pixel tells its own alpha: an opaque pixel is
equal in both, an empty one goes from 255 to 0, and a soft edge falls in between, with the colour of the piece.

An image larger than the window is captured in tiles. Each tile is its position in the image, `x,y`, and the
two captures of that same area. Tiles may overlap: the last one wins. `--crop` is the box of the image inside the
area that the tiles cover, `left,top,right,bottom`, since the page around it is opaque in both captures.
The captures are PNG files of 8 bits per channel: a JPEG blurs the edges, so it is refused.

It prints JSON with the size, `transparent`, the share of empty pixels, `uncovered`, the share that no tile
covers and that also comes out empty, and `box`, the box of what is visible. A box that touches the border of
an isolated piece means that the page still shows in the capture. Standard library only.
"""

from __future__ import annotations

import argparse
import json
import struct
import sys
import zlib
from pathlib import Path

FLOOR = 8  # an alpha up to this, of 255, is noise of the capture
CEILING = 251  # and one from this is opaque
SIGNATURE = b"\x89PNG\r\n\x1a\n"


class Unreadable(Exception):
    """The file is not a PNG this script reads."""


def unfilter(data: bytes, stride: int, height: int, step: int) -> bytearray:
    """The rows of a PNG without the filter that each one starts with."""
    out = bytearray()
    above = bytearray(stride)
    for y in range(height):
        start = y * (stride + 1)
        kind, row = data[start], bytearray(data[start + 1 : start + 1 + stride])
        if kind == 1:
            for i in range(step, stride):
                row[i] = (row[i] + row[i - step]) & 255
        elif kind == 2:
            row = bytearray((a + b) & 255 for a, b in zip(row, above))
        elif kind == 3:
            for i in range(stride):
                row[i] = (row[i] + ((row[i - step] if i >= step else 0) + above[i]) // 2) & 255
        elif kind == 4:
            for i in range(stride):
                left, corner = (row[i - step], above[i - step]) if i >= step else (0, 0)
                up = above[i]
                near_left, near_up, near_corner = abs(up - corner), abs(left - corner), abs(left + up - 2 * corner)
                if near_left <= near_up and near_left <= near_corner:
                    guess = left
                else:
                    guess = up if near_up <= near_corner else corner
                row[i] = (row[i] + guess) & 255
        elif kind:
            raise Unreadable("unknown filter")
        out += row
        above = row
    return out


def read_png(path: Path) -> tuple[list[bytes], int, int]:
    """The red, green and blue planes of a PNG, and its size."""
    data = path.read_bytes()
    if not data.startswith(SIGNATURE):
        raise Unreadable("not a PNG")
    position, header, body = len(SIGNATURE), b"", b""
    while position + 8 <= len(data):
        length, kind = struct.unpack(">I4s", data[position : position + 8])
        chunk = data[position + 8 : position + 8 + length]
        if kind == b"IHDR":
            header = chunk
        elif kind == b"IDAT":
            body += chunk
        position += length + 12
    if len(header) != 13:
        raise Unreadable("no header")
    width, height, depth, colour, _, _, interlaced = struct.unpack(">IIBBBBB", header)
    step = {2: 3, 6: 4}.get(colour)
    if depth != 8 or step is None or interlaced:
        raise Unreadable("only RGB and RGBA of 8 bits, not interlaced")
    try:
        rows = zlib.decompress(body)
    except zlib.error as error:
        raise Unreadable("damaged") from error
    if len(rows) != (width * step + 1) * height:
        raise Unreadable("incomplete")
    pixels = unfilter(rows, width * step, height, step)
    return [bytes(pixels[channel::step]) for channel in range(3)], width, height


def write_png(path: Path, rgba: bytes, width: int, height: int) -> None:
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    lines = b"".join(b"\x00" + rgba[y * width * 4 : (y + 1) * width * 4] for y in range(height))
    header = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    path.write_bytes(
        SIGNATURE + chunk(b"IHDR", header) + chunk(b"sRGB", b"\x00")
        + chunk(b"IDAT", zlib.compress(lines, 6)) + chunk(b"IEND", b"")
    )


def alpha_from_pair(white: list[bytes], black: list[bytes]) -> bytes:
    """The RGBA pixels of an image, from its three planes over white and over black."""
    if [len(plane) for plane in white] != [len(plane) for plane in black]:
        raise ValueError("the captures have different sizes")
    out = bytearray(4 * len(white[0]))
    for index, (wr, wg, wb, kr, kg, kb) in enumerate(zip(*white, *black)):
        alpha = 255 - (wr + wg + wb - kr - kg - kb) / 3
        if alpha <= FLOOR:
            continue
        if alpha >= CEILING:
            pixel = (kr, kg, kb, 255)
        else:
            pixel = (*(min(255, round(channel * 255 / alpha)) for channel in (kr, kg, kb)), round(alpha))
        out[4 * index : 4 * index + 4] = bytes(pixel)
    return bytes(out)


def join(
    tiles: list[tuple[int, int, bytes, int, int]], box: tuple[int, int, int, int] | None = None
) -> tuple[bytes, int, int, float]:
    """The box of the image that the tiles form, its size and the share of it that no tile covers.

    A tile is its left, top, RGBA pixels, width and height. Without a box, it is the smallest from 0,0 that
    holds every tile.
    """
    left, top, right, bottom = box or (
        0, 0, max(x + wide for x, _, _, wide, _ in tiles), max(y + tall for _, y, _, _, tall in tiles)
    )
    width, height = right - left, bottom - top
    if width <= 0 or height <= 0:
        raise ValueError("the crop is empty")
    out, covered = bytearray(4 * width * height), bytearray(width * height)
    for x, y, pixels, wide, tall in tiles:
        first, last = max(x, left), min(x + wide, right)
        if first >= last:
            continue
        for row in range(max(y, top), min(y + tall, bottom)):
            source, target = (row - y) * wide + first - x, (row - top) * width + first - left
            size = last - first
            out[4 * target : 4 * (target + size)] = pixels[4 * source : 4 * (source + size)]
            covered[target : target + size] = b"\x01" * size
    return bytes(out), width, height, covered.count(0) / len(covered)


def visible_box(rgba: bytes, width: int, height: int) -> list[int] | None:
    """Left, top, right and bottom of the pixels that are not empty."""
    rows = [rgba[4 * y * width + 3 : 4 * (y + 1) * width : 4] for y in range(height)]
    used = [y for y, row in enumerate(rows) if any(row)]
    if not used:
        return None
    lefts = [width - len(rows[y].lstrip(b"\x00")) for y in used]
    rights = [len(rows[y].rstrip(b"\x00")) for y in used]
    return [min(lefts), used[0], max(rights), used[-1] + 1]


def numbers(text: str, count: int) -> tuple[int, ...]:
    """`count` whole numbers from 0, separated by commas."""
    parts = text.split(",")
    if len(parts) != count or not all(part.strip().isdigit() for part in parts):
        raise ValueError(f"{text}: expected {count} whole numbers separated by commas")
    return tuple(int(part) for part in parts)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("tiles", nargs="+", metavar="x,y over-white.png over-black.png")
    parser.add_argument("--out", type=Path, required=True, help="the new PNG; never a capture")
    parser.add_argument("--crop", help="left,top,right,bottom of the image inside the tiles")
    args = parser.parse_args()
    try:
        if len(args.tiles) % 3:
            raise ValueError("each tile is a position and two captures: x,y over-white.png over-black.png")
        if args.out.resolve() in {Path(name).resolve() for name in args.tiles}:
            raise ValueError("the output cannot be a capture")
        crop = numbers(args.crop, 4) if args.crop else None
        tiles = []
        for place, over_white, over_black in zip(*[iter(args.tiles)] * 3):
            left, top = numbers(place, 2)
            white, width, height = read_png(Path(over_white))
            black, *size = read_png(Path(over_black))
            if [width, height] != size:
                raise ValueError(f"{place}: the captures have different sizes")
            tiles.append((left, top, alpha_from_pair(white, black), width, height))
        rgba, width, height, uncovered = join(tiles, crop)
    except (ValueError, OSError, Unreadable) as error:
        print(error, file=sys.stderr)
        return 2
    write_png(args.out, rgba, width, height)
    report = {
        "output": str(args.out), "width": width, "height": height, "uncovered": round(uncovered, 3),
        "transparent": round(rgba[3::4].count(0) / (width * height), 3), "box": visible_box(rgba, width, height),
    }
    print(json.dumps(report))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
