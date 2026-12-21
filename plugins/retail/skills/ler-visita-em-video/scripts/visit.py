"""Read a stand visit from one or more videos, on the device.

Extracts one frame per second with ffmpeg, reads each with Apple Vision through
read_frames.swift, labels each second by the zone the person stands in (or by the
person's height, without zones), joins the cameras on one clock, and builds one
contact sheet with the middle frame of each phase.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from datetime import datetime
from pathlib import Path

# Below this share of the frame height, the person is in the back of the stand, as at the mirror.
FAR_HEIGHT = 0.8

# Most frames shown in the contact sheet, the only image the agent looks at.
DEFAULT_MAX_KEY_FRAMES = 12


def zone_of(point: list[float], zones: dict) -> str:
    """Name the zone that holds a point given from the top left as shares of the frame."""
    px, py = point[0] * zones["grid"], point[1] * zones["grid"]
    for zone in zones["zones"]:
        poly = zone["polygon"]
        inside = False
        j = len(poly) - 1
        for i, (xi, yi) in enumerate(poly):
            xj, yj = poly[j]
            if (yi > py) != (yj > py) and px < (xj - xi) * (py - yi) / (yj - yi) + xi:
                inside = not inside
            j = i
        if inside:
            return zone["name"]
    return "outside"


def label_frame(frame: dict, zones: dict | None = None) -> str:
    """Label one second: the zone where the closest person stands, plus `reaching` when the
    hands are raised; without zones, empty, reaching, far or present by the person's height."""
    hands = frame.get("hands")
    people = frame.get("people", [])
    if zones:
        closest = max(people, key=lambda p: p["height"], default=None)
        if not closest or "foot" not in closest:
            return "reaching" if hands == "above_shoulder" else "empty"
        zone = zone_of(closest["foot"], zones)
        return f"{zone} reaching" if hands == "above_shoulder" else zone
    if hands == "above_shoulder":
        return "reaching"
    # A pose with the hands low and no person box is often the mannequin.
    if not people:
        return "empty"
    return "far" if max(p["height"] for p in people) < FAR_HEIGHT else "present"


def _merge(runs: list[dict]) -> list[dict]:
    out: list[dict] = []
    for run in runs:
        if out and out[-1]["label"] == run["label"]:
            out[-1]["end"] = run["end"]
        else:
            out.append(dict(run))
    return out


def phases_from_labels(labels: list[dict]) -> list[dict]:
    """Group one label per second into phases. A one-second run between two runs of the same
    label is a detector miss and joins them."""
    zoned = []
    for i, entry in enumerate(labels):
        # A pose seen without a person box has no zone: it takes the zone of a neighbour that reaches too.
        if entry["label"] == "reaching":
            near = [labels[k] for k in (i + 1, i - 1) if 0 <= k < len(labels) and labels[k]["label"].endswith(" reaching")]
            if near:
                entry = {**entry, "label": near[0]["label"]}
        zoned.append(entry)
    runs = _merge([{"label": e["label"], "start": e["second"], "end": e["second"]} for e in zoned])
    smoothed = []
    for i, run in enumerate(runs):
        before = runs[i - 1] if i > 0 else None
        after = runs[i + 1] if i + 1 < len(runs) else None
        if run["start"] == run["end"] and before and after and before["label"] == after["label"]:
            run = {**run, "label": before["label"]}
        smoothed.append(run)
    return _merge(smoothed)


def find_phases(frames: list[dict], zones: dict | None = None) -> list[dict]:
    return phases_from_labels([{"second": f["second"], "label": label_frame(f, zones)} for f in frames])


def merge_cameras(cameras: list[dict]) -> dict[int, str]:
    """Join the labels of several cameras on one clock. Each camera starts `offset` seconds after
    the first; where more than one sees the person the first in the list wins."""
    merged: dict[int, str] = {}
    for camera in cameras:
        for local, label in camera["labels"].items():
            second = int(local) + camera["offset"]
            if merged.get(second, "empty") == "empty":
                merged[second] = label
    return merged


def format_phases(phases: list[dict]) -> str:
    """One line per phase, as `8-13s reaching`, the compact form the agent reads."""
    return "\n".join(f"{p['start']}-{p['end']}s {p['label']}" for p in phases)


def key_frames(phases: list[dict], limit: int = DEFAULT_MAX_KEY_FRAMES) -> list[int]:
    """The middle second of each phase, at most `limit`, spread over the video."""
    middles = [(p["start"] + p["end"]) // 2 for p in phases]
    if len(middles) <= limit:
        return middles
    return [middles[round(i * (len(middles) - 1) / (limit - 1))] for i in range(limit)]


def _run(*args: str) -> str:
    return subprocess.run(args, check=True, capture_output=True, text=True, stdin=subprocess.DEVNULL).stdout


def _started_at(video: str) -> float:
    tags = json.loads(_run("ffprobe", "-v", "error", "-show_entries", "format_tags", "-of", "json", video)).get("format", {}).get("tags", {})
    value = tags.get("com.apple.quicktime.creationdate") or tags.get("creation_time")
    return datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp() if value else 0.0


def _frame(second: int) -> str:
    return f"{second:03d}.jpg"


def _sheet(pictures: list[Path], target: Path) -> int:
    cols = min(4, len(pictures))
    if len(pictures) == 1:
        graph = "[0]scale=320:-2"
    else:
        scale = ";".join(f"[{i}]scale=320:-2[v{i}]" for i in range(len(pictures)))
        cells = []
        for i in range(len(pictures)):
            x = "+".join(f"w{j}" for j in range(i % cols)) or "0"
            y = "+".join(f"h{j * cols}" for j in range(i // cols)) or "0"
            cells.append(f"{x}_{y}")
        inputs = "".join(f"[v{i}]" for i in range(len(pictures)))
        graph = f"{scale};{inputs}xstack=inputs={len(pictures)}:layout={'|'.join(cells)}:fill=black"
    _run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", *[a for p in pictures for a in ("-i", str(p))], "-filter_complex", graph, str(target))
    return cols


def _parse(argv: list[str]) -> tuple[list[dict], Path, bool]:
    cameras: list[dict] = []
    out, calibrate, i = "", False, 0
    while i < len(argv):
        arg = argv[i]
        if arg == "--out":
            i += 1
            out = argv[i]
        elif arg == "--zones" and cameras:
            i += 1
            cameras[-1]["zones"] = argv[i]
        elif arg == "--calibrate":
            calibrate = True
        else:
            cameras.append({"video": arg})
        i += 1
    if not cameras or not out:
        sys.exit("usage: visit.py <video> [--zones <file>] [<video> [--zones <file>]] --out <folder> [--calibrate]")
    return cameras, Path(out), calibrate


def main(argv: list[str]) -> None:
    cameras, out, calibrate = _parse(argv)
    out.mkdir(parents=True, exist_ok=True)
    reader = out / "read_frames"
    if not reader.exists():
        _run("swiftc", "-O", str(Path(__file__).resolve().parent / "read_frames.swift"), "-o", str(reader))

    starts = [_started_at(c["video"]) for c in cameras]
    read = []
    for index, camera in enumerate(cameras, 1):
        folder = out / f"camera-{index}" / "frames"
        folder.mkdir(parents=True, exist_ok=True)
        _run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", camera["video"], "-vf", "fps=1,scale=960:-2", "-q:v", "4", str(folder / "%03d.jpg"))
        frames = [json.loads(line) for line in _run(str(reader), str(folder)).splitlines() if line]
        zones = json.loads(Path(camera["zones"]).read_text()) if camera.get("zones") else None
        read.append({"folder": folder, "frames": frames, "zones": zones, "offset": round(starts[index - 1] - min(starts))})

    if calibrate:
        for index, camera in enumerate(read, 1):
            still = next((f for f in camera["frames"] if not f.get("people")), camera["frames"][0])
            target = out / f"camera-{index}" / "calibration.jpg"
            _run("ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(camera["folder"] / _frame(still["second"])), "-vf", "drawgrid=w=iw/10:h=ih/10:t=2:c=yellow@0.9", str(target))
            print(f"camera {index}: {target} (second {still['second']}, 10 by 10 grid from the top left)")
        return

    for camera in read:
        camera["labels"] = {f["second"]: label_frame(f, camera["zones"]) for f in camera["frames"]}
    merged = merge_cameras(read)
    phases = phases_from_labels([{"second": s, "label": merged[s]} for s in sorted(merged)])
    keys = key_frames(phases)

    pictures = []
    for second in keys:
        camera = next((c for c in read if c["labels"].get(second - c["offset"], "empty") != "empty"), read[0])
        path = camera["folder"] / _frame(max(1, second - camera["offset"]))
        if path.exists():
            pictures.append(path)
    sheet = out / "sheet.jpg"
    cols = _sheet(pictures, sheet)

    report = {
        "phases": phases,
        "sheet": {"path": str(sheet), "seconds": keys, "columns": cols},
        "cameras": [{"folder": str(c["folder"]), "offset": c["offset"], "perFrame": c["frames"]} for c in read],
    }
    (out / "phases.json").write_text(json.dumps(report, indent=2))
    print(f"{format_phases(phases)}\nsheet {sheet}: seconds {' '.join(map(str, keys))}, {cols} per row")


if __name__ == "__main__":
    main(sys.argv[1:])
