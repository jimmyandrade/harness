#!/usr/bin/env python3
"""Assemble a vertical video preview from a JSON list of cuts.

Usage: render_video_preview.py SPEC.json OUTPUT.mp4 [--cover COVER.jpg] [--check FOLDER]

SPEC holds "source" (default video of every cut), "frame", "zones", "style" and "cuts". Each cut has
"start" and "duration" in seconds and may have its own "source", a "text" with "textY" (centre of
the text, from the top) and "images", each with "path", "x" and "y" (centre), "height" and
"rotation" (degrees, clockwise). "text" is the lettering of the video; a cut may also have "caption",
the closed caption of what is said, with "captionY", drawn in "captionStyle". "text" may also be a list of blocks, each with its
own "text" and "textY", such as one above and one below a face. A cut may have "face", the band [top, bottom]
the face takes in it: a text or caption over it is warned, and when the face takes "textCentre" the text may
leave that band. The lines of "text" break only at "\\n": the script never
wraps, it shrinks the font until the widest line fits "maxWidth". "cover" has the fields of a cut, without "duration", and is
required by --cover. Relative paths start at the folder of SPEC. Prints the result as JSON.

"frame" holds "width" and "height" of the video, even numbers of pixels, and "fps". "style" holds
"font" (empty for the bold system font), "size", "fill", "stroke", "strokeWidth" (percentage of
the size), "frameColor", "frameWidth" and, optionally, "maxWidth". The script has no default for
any of them. "captionStyle" holds "font", "size", "fill", "stroke", "strokeWidth", "box" (colour of
the translucent box behind the caption) and, optionally, "maxWidth"; it is required only when a cut
or the cover has a "caption".

"zones" holds the zones of the network, in pixels from the top and the left, all required: "top", "bottom",
"left" and "right" bound the area the app interface does not cover; "textCentre" is the band the
centre of the text stays in and "textY" its default; "imageBoxes" lists the bands, from top to
bottom, that hold images; "eyesY" is the eye line; "minFontShare" is the share of the font size
under which a shrunk line is too small. "maxWidth" of the style defaults to right minus left.
Text and caption are centred between "left" and "right", not on the frame.

Text and images that leave the zones are listed in "warnings". --check writes one frame of
each cut, and of the cover, with the margins shaded and the eye line and text band drawn.
"""

import argparse
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

FRAME_KEYS = ("width", "height", "fps")
STYLE_NUMBERS = ("size", "strokeWidth", "frameWidth")
STYLE_KEYS = (*STYLE_NUMBERS, "font", "fill", "stroke", "frameColor")
CAPTION_NUMBERS = ("size", "strokeWidth")
CAPTION_KEYS = (*CAPTION_NUMBERS, "font", "fill", "stroke", "box")
ZONE_NUMBERS = ("top", "bottom", "left", "right", "textY", "eyesY", "minFontShare")
ZONE_KEYS = (*ZONE_NUMBERS, "textCentre", "imageBoxes")
class SpecError(Exception):
    pass


def number(item, key, where, default=None, minimum=None):
    value = item.get(key, default)
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise SpecError(f'{where}: "{key}" must be a number')
    if minimum is not None and value < minimum:
        raise SpecError(f'{where}: "{key}" must be at least {minimum}')
    return value


def existing(base, value, where):
    if not value:
        raise SpecError(f"{where}: no file given")
    path = (base / os.path.expanduser(value)).resolve()
    if not path.is_file():
        raise SpecError(f"{where}: file not found: {path}")
    return path


def is_band(value):
    return (isinstance(value, list) and len(value) == 2
            and all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in value)
            and value[0] < value[1])


def group(spec, name, keys, kind, optional=()):
    """The object "name" of the spec, with every one of the keys and no other but the optional."""
    values = spec.get(name)
    if not isinstance(values, dict):
        raise SpecError(f'"{name}" is missing')
    unknown = set(values) - set(keys) - set(optional)
    if unknown:
        raise SpecError(f"unknown {kind} keys: {', '.join(sorted(unknown))}")
    absent = [key for key in keys if key not in values]
    if absent:
        raise SpecError(f'"{name}" is missing: {", ".join(absent)}')
    return values


def load_frame(spec):
    frame = group(spec, "frame", FRAME_KEYS, "frame")
    for key in ("width", "height"):
        value = frame[key]
        if not isinstance(value, int) or value < 2 or value % 2:
            raise SpecError(f'frame: "{key}" must be an even number of pixels')
    number(frame, "fps", "frame", minimum=1)
    return frame


def load_style(spec, zones):
    style = group(spec, "style", STYLE_KEYS, "style", optional=("maxWidth",))
    style = {"maxWidth": zones["right"] - zones["left"], **style}
    for key in (*STYLE_NUMBERS, "maxWidth"):
        number(style, key, "style", minimum=0)
    return style


def load_caption_style(spec, zones):
    style = group(spec, "captionStyle", CAPTION_KEYS, "caption style", optional=("maxWidth",))
    style = {"maxWidth": zones["right"] - zones["left"], **style}
    for key in (*CAPTION_NUMBERS, "maxWidth"):
        number(style, key, "captionStyle", minimum=0)
    return style


def load_zones(spec):
    zones = group(spec, "zones", ZONE_KEYS, "zone")
    for key in ZONE_NUMBERS:
        number(zones, key, "zones", minimum=0)
    if not is_band(zones["textCentre"]):
        raise SpecError('zones: "textCentre" must be two increasing numbers')
    boxes = zones["imageBoxes"]
    if not (isinstance(boxes, list) and boxes and all(is_band(box) for box in boxes)):
        raise SpecError('zones: "imageBoxes" must list pairs of increasing numbers')
    return zones


def load_lettering(item, default, where):
    """The lettering blocks of a cut: "text" as one string, or a list with a height for each."""
    text = item.get("text", "")
    if not isinstance(text, list):
        return [{"text": text, "textY": default}] if text else []
    blocks = []
    for index, block in enumerate(text, 1):
        at = f"{where}, text {index}"
        if not isinstance(block, dict) or not isinstance(block.get("text"), str) or not block["text"]:
            raise SpecError(f'{at}: "text" is missing')
        blocks.append({"text": block["text"], "textY": number(block, "textY", at, default=default)})
    return blocks


def load_face(item, where):
    face = item.get("face")
    if face is not None and not is_band(face):
        raise SpecError(f'{where}: "face" must be two increasing numbers')
    return face


def text_blocks(shot):
    """Kind, words and height of every text the cut draws: lettering first, then the caption."""
    found = [("text", block["text"], block["textY"]) for block in shot["lettering"]]
    if shot.get("caption"):
        found.append(("caption", shot["caption"], shot["captionY"]))
    return found


def load_shot(item, spec, base, where, fps=None):
    shot = {
        "source": existing(base, item.get("source") or spec.get("source"), f'{where} "source"'),
        "start": number(item, "start", where, default=0, minimum=0),
        "lettering": load_lettering(
            item, number(item, "textY", where, default=spec["zones"]["textY"]), where
        ),
        "face": load_face(item, where),
        "caption": item.get("caption", ""),
        "captionY": number(item, "captionY", where, default=spec["zones"]["textY"]),
        "images": [],
    }
    if fps:
        shot["duration"] = number(item, "duration", where, minimum=1 / fps)
    for index, image in enumerate(item.get("images", []), 1):
        at = f"{where}, image {index}"
        shot["images"].append(
            {
                "path": existing(base, image.get("path"), at),
                "x": number(image, "x", at),
                "y": number(image, "y", at),
                "height": number(image, "height", at, minimum=2),
                "rotation": number(image, "rotation", at, default=0),
            }
        )
    return shot


def load_spec(spec, base):
    frame, zones = load_frame(spec), load_zones(spec)
    style = load_style(spec, zones)
    if not spec.get("cuts"):
        raise SpecError('"cuts" is empty')
    cuts = [load_shot(c, spec, base, f"cut {i}", frame["fps"]) for i, c in enumerate(spec["cuts"], 1)]
    cover = spec.get("cover")
    if cover is not None:
        cover = load_shot(cover, spec, base, "cover")
    if any(shot and shot["caption"] for shot in (*cuts, cover)):
        style["caption"] = load_caption_style(spec, zones)
    return style, cuts, cover, zones, frame


def image_chain(image, info, style):
    """Filters that turn one image input into its overlay, cropped to what is visible."""
    filters = ["format=rgba"]
    if info["crop"]:
        filters.append(f"crop={info['crop']}")
    filters.append(f"scale=-1:{round(image['height'])}")
    frame = round(style["frameWidth"])
    if not info["transparent"] and frame > 0:
        color = "0x" + style["frameColor"].lstrip("#")
        filters.append(f"pad=iw+{2 * frame}:ih+{2 * frame}:{frame}:{frame}:color={color}")
    if image["rotation"]:
        angle = f"{math.radians(image['rotation']):.6f}"
        filters.append(f"rotate={angle}:c=none:ow=rotw({angle}):oh=roth({angle})")
    return ",".join(filters)


def placed_size(image, info, style):
    """Width and height the image takes on screen, with its frame and rotation."""
    width, height = info["size"]
    high = image["height"]
    wide = high * width / height
    if not info["transparent"]:
        wide += 2 * style["frameWidth"]
        high += 2 * style["frameWidth"]
    angle = math.radians(image["rotation"])
    sine, cosine = abs(math.sin(angle)), abs(math.cos(angle))
    return wide * cosine + high * sine, wide * sine + high * cosine


def zone_warnings(shot, infos, style, where, zones):
    left_edge, right_edge = zones["left"], zones["right"]
    found = []
    low, high = zones["textCentre"]
    face = shot.get("face")
    face_takes_middle = bool(face) and face[0] < high and face[1] > low
    for kind, _, y in text_blocks(shot):
        if not face_takes_middle and not low <= y <= high:
            found.append(f'{where}: "{kind}Y" {y} is outside {low} to {high}')
    if shot["lettering"] and style["maxWidth"] > right_edge - left_edge:
        found.append(f'"maxWidth" {style["maxWidth"]} is wider than {right_edge - left_edge}')
    for index, (image, info) in enumerate(zip(shot["images"], infos), 1):
        wide, high = placed_size(image, info, style)
        left, top = image["x"] - wide / 2, image["y"] - high / 2
        right, bottom = left + wide, top + high
        boxed = any(top >= a - 1 and bottom <= b + 1 for a, b in zones["imageBoxes"])
        if left < left_edge - 1 or right > right_edge + 1 or not boxed:
            boxes = " or ".join(f"y {a} to {b}" for a, b in zones["imageBoxes"])
            found.append(
                f"{where}, image {index}: covers x {left:.0f} to {right:.0f} and y {top:.0f} to "
                f"{bottom:.0f}, keep it inside x {left_edge} to {right_edge} and {boxes}"
            )
    return found


def too_small(size, style, share):
    return size < style["size"] * share


def check_frame(video, at, target, zones, frame):
    """One frame with the margins shaded red, the text band in green and the eye line in yellow."""
    shade = "color=red@0.35:t=fill"
    width, height = frame["width"], frame["height"]
    top, bottom, left, right = (zones[k] for k in ("top", "bottom", "left", "right"))
    boxes = [
        f"drawbox=0:0:{width}:{top}:{shade}",
        f"drawbox=0:{bottom}:{width}:{height - bottom}:{shade}",
        f"drawbox=0:{top}:{left}:{bottom - top}:{shade}",
        f"drawbox={right}:{top}:{width - right}:{bottom - top}:{shade}",
        *(f"drawbox={left}:{y}:{right - left}:4:color=green:t=fill" for y in zones["textCentre"]),
        f"drawbox={left}:{zones['eyesY']}:{right - left}:4:color=yellow:t=fill",
    ]
    # Seeking a still image, such as the cover, would skip its only frame.
    seek = ["-ss", f"{at:.3f}"] if at else []
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *seek, "-i", str(video),
         "-vf", ",".join(boxes), "-frames:v", "1", "-q:v", "3", "-update", "1", str(target)])


def filter_graph(shot, infos, style, layers, frame):
    """Inputs are the video, then each image, then each text layer: lettering and caption."""
    size = f'{frame["width"]}:{frame["height"]}'
    parts = [
        f"[0:v]scale={size}:force_original_aspect_ratio=increase,"
        f"crop={size},setsar=1,fps={frame['fps']}[base]"
    ]
    last = "base"
    for index, (image, info) in enumerate(zip(shot["images"], infos), 1):
        parts.append(f"[{index}:v]{image_chain(image, info, style)}[img{index}]")
        parts.append(f"[{last}][img{index}]overlay={image['x']}-w/2:{image['y']}-h/2[over{index}]")
        last = f"over{index}"
    for layer in range(int(layers)):
        label = f"texted{layer or ''}"
        parts.append(f"[{last}][{len(shot['images']) + 1 + layer}:v]overlay=0:0[{label}]")
        last = label
    parts.append(f"[{last}]format=yuv420p[out]")
    return ";".join(parts)


def run(command):
    done = subprocess.run(command, capture_output=True, text=True)
    if done.returncode:
        raise SpecError(f"{Path(command[0]).name} failed:\n{done.stderr[-2000:]}")
    return done


def inspect_image(path):
    """Say whether the image has transparent pixels and, if so, where the visible ones are."""
    log = run(
        ["ffmpeg", "-hide_banner", "-i", str(path), "-frames:v", "1", "-vf",
         "format=rgba,alphaextract,signalstats,metadata=print,bbox=min_val=1", "-f", "null", "-"]
    ).stderr
    lowest = re.search(r"signalstats\.YMIN=(\d+)", log)
    transparent = bool(lowest) and int(lowest.group(1)) < 255
    box = re.search(r"crop=(\d+:\d+:\d+:\d+)", log)
    if not box:
        raise SpecError(f"image has no visible pixel: {path}")
    width, height = (int(v) for v in box.group(1).split(":")[:2])
    return {
        "transparent": transparent,
        "crop": box.group(1) if transparent else None,
        "size": (width, height),
    }


def has_audio(path):
    return bool(
        run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries",
             "stream=index", "-of", "csv=p=0", str(path)]).stdout.strip()
    )


def draw_text(shot, style, frame, drawer, target, warnings, kind="text", zones=None):
    """Centre the text between the side margins, which differ, or on the frame without zones."""
    centre = (zones["left"] + zones["right"]) / 2 if zones else frame["width"] / 2
    box = [style["box"]] if style.get("box") else []
    done = run(
        [str(drawer), str(target), str(shot[f"{kind}Y"]), shot[kind], style["font"],
         str(style["size"]), style["fill"], style["stroke"], str(style["strokeWidth"]),
         str(style["maxWidth"]), str(frame["width"]), str(frame["height"]),
         str(centre), *box]
    )
    note = done.stderr.strip()
    if note and note not in warnings:
        warnings.append(note)
    size, height = (int(v) for v in done.stdout.split())
    return {"size": size, "height": height}


def render(shot, style, zones, frame, drawer, work, name, output, warnings, where, texts, still=False):
    command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    if sys.platform == "darwin":
        command += ["-hwaccel", "videotoolbox"]
    command += ["-ss", str(shot["start"])]
    if not still:
        command += ["-t", str(shot["duration"])]
    command += ["-i", str(shot["source"])]
    infos = [inspect_image(image["path"]) for image in shot["images"]]
    warnings.extend(w for w in zone_warnings(shot, infos, style, where, zones) if w not in warnings)
    for image in shot["images"]:
        command += ["-i", str(image["path"])]
    blocks = []
    for index, (kind, words, y) in enumerate(text_blocks(shot)):
        look = style if kind == "text" else style["caption"]
        layer = work / f"{name}-{kind}{index}.png"
        block = {kind: words, f"{kind}Y": y}
        drawn = draw_text(block, look, frame, drawer, layer, warnings, kind, zones)
        texts.append({"where": where, "kind": kind, **drawn})
        if too_small(drawn["size"], look, zones["minFontShare"]):
            warnings.append(
                f"{where}: the {kind} font shrank to {drawn['size']}, break the longest line in two"
            )
        top, bottom = y - drawn["height"] / 2, y + drawn["height"] / 2
        if top < zones["top"] or bottom > zones["bottom"]:
            warnings.append(f"{where}: the {kind} is too tall and reaches a margin")
        face = shot["face"]
        if face and top < face[1] and face[0] < bottom:
            warnings.append(f"{where}: the {kind} at {y} covers the face, move it above or below")
        for other, start, end in blocks:
            if top < end and start < bottom:
                warnings.append(f"{where}: {other} and {kind} overlap, move one or split the cut")
        blocks.append((kind, top, bottom))
        command += ["-i", str(layer)]
    silent = not still and not has_audio(shot["source"])
    if silent:
        # Every part needs the same streams, or the parts cannot be joined without re-encoding.
        audio_input = len(shot["images"]) + len(blocks) + 1
        command += ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
    command += ["-filter_complex", filter_graph(shot, infos, style, len(blocks), frame),
                "-map", "[out]"]
    if still:
        command += ["-frames:v", "1", "-q:v", "2", "-update", "1"]
    else:
        command += ["-map", f"{audio_input}:a" if silent else "0:a:0",
                    "-c:v", "libx264", "-crf", "20", "-c:a", "aac", "-ar", "48000", "-ac", "2",
                    "-t", str(shot["duration"])]
    run(command + [str(output)])


def build_drawer(work):
    if not shutil.which("swiftc"):
        raise SpecError("swiftc not found: drawing text needs macOS with the Swift compiler")
    drawer = work / "draw_text"
    run(["swiftc", "-O", str(Path(__file__).with_name("draw_text.swift")), "-o", str(drawer)])
    return drawer


def assemble(spec_path, output, cover_path=None, check_folder=None):
    spec_path = Path(spec_path).resolve()
    style, cuts, cover, zones, frame = load_spec(
        json.loads(spec_path.read_text(encoding="utf-8")), spec_path.parent
    )
    if cover_path and cover is None:
        raise SpecError('--cover needs "cover" in the spec')
    shots = cuts + ([cover] if cover_path else [])
    inputs = {s["source"] for s in shots} | {i["path"] for s in shots for i in s["images"]}
    targets = [Path(p).resolve() for p in (output, cover_path) if p]
    if check_folder:
        names = [f"cut{i:03d}.jpg" for i in range(1, len(cuts) + 1)] + ["cover.jpg"]
        targets_to_check = targets + [Path(check_folder).resolve() / n for n in names]
    else:
        targets_to_check = targets
    if inputs & set(targets_to_check):
        raise SpecError("an output path is also an input of the spec")
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            raise SpecError(f"{tool} not found in PATH")

    warnings, texts = [], []
    with tempfile.TemporaryDirectory(prefix="video-preview-") as folder:
        work = Path(folder)
        drawer = build_drawer(work) if any(text_blocks(s) for s in shots) else None
        parts = []
        for index, cut in enumerate(cuts, 1):
            part = work / f"part{index:03d}.mp4"
            render(cut, style, zones, frame, drawer, work, part.stem, part, warnings, f"cut {index}", texts)
            parts.append(part)
        listing = work / "parts.txt"
        listing.write_text("".join(f"file '{p.name}'\n" for p in parts), encoding="utf-8")
        run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
             "-i", str(listing), "-c", "copy", "-movflags", "+faststart", str(targets[0])])
        if cover_path:
            render(cover, style, zones, frame, drawer, work, "cover", targets[1], warnings, "cover", texts, still=True)
        checks = []
        if check_folder:
            folder = Path(check_folder).resolve()
            folder.mkdir(parents=True, exist_ok=True)
            for index, (cut, part) in enumerate(zip(cuts, parts), 1):
                checks.append(folder / f"cut{index:03d}.jpg")
                check_frame(part, cut["duration"] / 2, checks[-1], zones, frame)
            if cover_path:
                checks.append(folder / "cover.jpg")
                check_frame(targets[1], 0, checks[-1], zones, frame)
    return {
        "video": str(targets[0]),
        "cover": str(targets[1]) if cover_path else None,
        "cuts": len(cuts),
        "seconds": round(sum(c["duration"] for c in cuts), 3),
        "texts": texts,
        "checks": [str(p) for p in checks],
        "warnings": warnings,
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("spec")
    parser.add_argument("output")
    parser.add_argument("--cover")
    parser.add_argument("--check", help="folder for the frames with the zones drawn over them")
    args = parser.parse_args(argv)
    try:
        result = assemble(args.spec, args.output, args.cover, args.check)
    except (SpecError, OSError, json.JSONDecodeError) as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    print(json.dumps(result, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
