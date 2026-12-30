#!/usr/bin/env python3
"""Extracts the frames where the screen changes in a video and reads them on the Mac.

ffmpeg keeps a frame at each scene change and at least one every `--max-gap` seconds.
Vision reads the text of each frame, lines that repeat on most frames (the browser and call window) are
dropped, frames whose remaining text repeats the previous kept frame are dropped,
and the Foundation Models on-device model describes each kept frame. Nothing leaves the machine.
Writes `frames/` with the images and `frames.md` with time, image, description and text.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent


def compile_reader(out: Path) -> Path:
    binary = out / "frame_reader"
    source = HERE / "frame_reader.swift"
    if binary.exists() and binary.stat().st_mtime >= source.stat().st_mtime:
        return binary
    subprocess.run(["swiftc", "-O", "-parse-as-library", str(source), "-o", str(binary)], check=True)
    return binary


def extract(video: Path, frames: Path, scene: float, max_gap: int, width: int) -> list[tuple[Path, float]]:
    if frames.exists():
        shutil.rmtree(frames)
    frames.mkdir(parents=True)
    select = f"gt(scene,{scene})+isnan(prev_selected_t)+gte(t-prev_selected_t,{max_gap})"
    cmd = [
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "info", "-i", str(video),
        "-vf", f"select='{select}',scale={width}:-2,showinfo", "-fps_mode", "vfr", "-q:v", "3",
        str(frames / "frame_%04d.jpg"),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(result.stderr[-2000:])
    times = [float(t) for t in re.findall(r"pts_time:([0-9.]+)", result.stderr)]
    files = sorted(frames.glob("frame_*.jpg"))
    return list(zip(files, times))


ICON = re.compile(r"^(?:[^\w\[(]+|\w{1,2}\s+)+")
CLOCK = re.compile(r"^\d{1,2}[:h]\d{2}$")


def normalize(line: str) -> str:
    """Drops the icons and bullets OCR reads in front of a line, so the same tab reads the same on every frame."""
    return ICON.sub("", line).strip().lower()


def find_chrome(texts: list[list[str]], share: float) -> set[str]:
    """Normalized lines present on at least `share` of the frames: tabs, bookmarks and participant tiles."""
    if len(texts) < 4:
        return set()
    counts = Counter(norm for lines in texts for norm in {normalize(line) for line in lines})
    return {norm for norm, n in counts.items() if norm and n / len(texts) >= share}


def content(lines: list[str], chrome: set[str]) -> list[str]:
    return [line for line in lines if normalize(line) not in chrome and len(normalize(line)) > 2]


def words(lines: list[str]) -> set[str]:
    return {w for w in " ".join(lines).lower().split() if not CLOCK.match(w)}


def similar(a: set[str], b: set[str]) -> float:
    if not a and not b:
        return 1.0
    return len(a & b) / max(1, len(a | b))


def clock(seconds: float) -> str:
    seconds = int(seconds)
    return f"{seconds // 60:02d}:{seconds % 60:02d}"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video")
    parser.add_argument("--out", required=True, help="output folder")
    parser.add_argument("--locales", default="pt-BR,en-US", help="Vision locales, comma separated")
    parser.add_argument("--scene", type=float, default=0.08, help="ffmpeg scene change threshold")
    parser.add_argument("--max-gap", type=int, default=60, help="seconds between frames when nothing changes")
    parser.add_argument("--same", type=float, default=0.8, help="word overlap above which a frame repeats the previous one")
    parser.add_argument("--chrome", type=float, default=0.5, help="share of frames above which a line is window chrome and is dropped")
    parser.add_argument("--width", type=int, default=1600)
    parser.add_argument("--no-describe", action="store_true", help="skip the Foundation Models description")
    args = parser.parse_args()

    out = Path(args.out).expanduser().resolve()
    out.mkdir(parents=True, exist_ok=True)
    reader = compile_reader(out)
    extracted = extract(Path(args.video).expanduser(), out / "frames", args.scene, args.max_gap, args.width)

    ocr = subprocess.run([str(reader), "ocr", args.locales, *[str(f) for f, _ in extracted]],
                         capture_output=True, text=True, check=True)
    texts = {row["file"]: row["text"] for row in map(json.loads, ocr.stdout.splitlines())}

    chrome = find_chrome(list(texts.values()), args.chrome)

    kept, previous = [], None
    for path, time in extracted:
        lines = content(texts.get(str(path), []), chrome)
        seen = words(lines)
        if previous is not None and similar(seen, previous) >= args.same:
            path.unlink()
            continue
        previous = seen
        kept.append({"time": clock(time), "file": path.name, "text": "\n".join(lines)})

    descriptions = {}
    if not args.no_describe and kept:
        feed = "\n".join(json.dumps({"time": k["time"], "text": k["text"]}, ensure_ascii=False) for k in kept)
        described = subprocess.run([str(reader), "describe", args.locales.split(",")[0]],
                                   input=feed, capture_output=True, text=True)
        if described.returncode == 0:
            descriptions = {row["time"]: row["description"] for row in map(json.loads, described.stdout.splitlines())}
        else:
            print(described.stderr.strip(), file=sys.stderr)

    report = [f"# Quadros de {Path(args.video).name}", ""]
    for k in kept:
        report += [f"## {k['time']}", "", f"![{k['time']}](frames/{k['file']})", ""]
        if k["time"] in descriptions:
            report += [descriptions[k["time"]], ""]
        report += ["```text", k["text"][:1500], "```", ""]
    (out / "frames.md").write_text("\n".join(report), encoding="utf-8")
    print(f"{len(extracted)} quadros extraídos, {len(kept)} mantidos, {len(descriptions)} descritos: {out / 'frames.md'}")


if __name__ == "__main__":
    main()
