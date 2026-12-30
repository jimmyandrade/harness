#!/usr/bin/env python3
"""Put the call to swipe on a carousel slide, as an image or as a looping video without sound.

Usage: add_swipe_hint.py SLIDE OUTPUT --word WORD.png --arrow ARROW.png [--next NEXT] [options]

OUTPUT ends in .png for the arrow version or in .mp4 for the video version, which needs --next, the
finished image of the slide that comes after. WORD and ARROW are transparent PNG files at their final
size, drawn with the font and the arrow of the design system of the brand: the script draws no letter.
Both sit side by side near the right edge, with a soft shadow under them.

In the video the photo never moves. In each 3-second cycle the arrow nudges twice and the left edge of
NEXT comes in over the right edge of SLIDE, up to --sheet percent of the width, and goes back. The first
and the last frames show no edge, so the video loops. Prints the result as JSON. Needs ffmpeg and ffprobe.
"""

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

CYCLE = 3
FPS = 30
SHADOW = 30
# Time in the cycle, in seconds: the edge starts to come in, takes this long, stays, and goes back.
START, MOVE, STAY = 0.95, 0.5, 0.55
NUDGE_TIME = 0.45


class HintError(Exception):
    pass


def reveal(sheet):
    """The ffmpeg expression with how much of the next slide shows, in pixels, at the time t."""
    t = f"(mod(t,{CYCLE})-{START})"
    back = f"(({t}-{MOVE + STAY})/{MOVE})"
    return (f"if(lt({t},0),0,if(lt({t},{MOVE}),{sheet}*(1-pow(1-{t}/{MOVE},3)),"
            f"if(lt({t},{MOVE + STAY}),{sheet},"
            f"if(lt({t},{2 * MOVE + STAY}),{sheet}*(1-{back}*{back}*(3-2*{back})),0))))")


def nudge(reach):
    """The expression with how far the arrow is from its place, in pixels, at the time t."""
    pushes = [f"between(mod(t,{CYCLE}),{at},{at + NUDGE_TIME})*pow(sin(PI*(mod(t,{CYCLE})-{at})/{NUDGE_TIME}),2)"
              for at in (START, START + MOVE)]
    return f"{reach}*({'+'.join(pushes)})"


def filters(size, word, arrow, centre, margin, gap, sheet):
    """The ffmpeg graph. A sheet of 0 leaves everything still, for the image."""
    width, height = size
    arrow_x = width - margin - arrow[0]
    word_x = arrow_x - gap - word[0]
    if word_x < 0:
        raise HintError("the word and the arrow do not fit in the slide")
    reach = round(width * 0.01)
    if sheet and margin - reach < sheet:
        raise HintError(f"the edge of the next slide ({sheet} px) covers the arrow: raise --margin above it")
    move = f"+{nudge(reach)}" if sheet else ""
    graph = [
        f"color=black@0:s={width}x{height}:r={FPS},format=rgba[empty]",
        f"[empty][1:v]overlay=x={word_x}:y={centre - word[1] // 2}:format=auto[named]",
        f"[named][2:v]overlay=x='{arrow_x}{move}':y={centre - arrow[1] // 2}:format=auto,split[hint][copy]",
        "[copy]colorchannelmixer=rr=0:gg=0:bb=0:aa=0.7,gblur=sigma=8[shade]",
        "[0:v]format=rgba[slide]",
        "[slide][shade]overlay=format=auto[shaded]",
        "[shaded][hint]overlay=format=auto[base]",
    ]
    if not sheet:
        return ";".join([*graph, "[base]format=rgb24[out]"])
    shown = reveal(sheet)
    return ";".join([
        *graph,
        f"color=black:s={SHADOW}x{height}:r={FPS},format=rgba,geq=r=0:g=0:b=0:a='150*pow(X/{SHADOW - 1},2)'[side]",
        f"color=white@0.6:s=2x{height}:r={FPS},format=rgba[light]",
        f"[base][side]overlay=x='{width}-{shown}-{SHADOW}':enable='gt({shown},0)':format=auto[dark]",
        f"[dark][3:v]overlay=x='{width}-{shown}':format=auto[page]",
        f"[page][light]overlay=x='{width}-{shown}':format=auto,"
        "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[out]",
    ])


def image_size(path):
    if not path.is_file():
        raise HintError(f"file not found: {path}")
    done = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
         "-of", "csv=p=0:s=x", str(path)], capture_output=True, text=True)
    try:
        width, height = done.stdout.strip().split("x")[:2]
        return int(width), int(height)
    except ValueError:
        raise HintError(f"not an image: {path}") from None


def build(args):
    video = args.output.suffix.lower() == ".mp4"
    if args.output.suffix.lower() not in (".png", ".mp4"):
        raise HintError("the output ends in .png or .mp4")
    if args.output.resolve() in [path.resolve() for path in (args.slide, args.next) if path]:
        raise HintError("the output would replace a source image")
    if video and not args.next:
        raise HintError("the video needs --next")
    size, word, arrow = (image_size(path) for path in (args.slide, args.word, args.arrow))
    if video and image_size(args.next) != size:
        raise HintError("the two slides have different sizes")
    if video and (size[0] % 2 or size[1] % 2):
        raise HintError("the video needs an even width and height")
    sheet = round(size[0] * args.sheet / 100) if video else 0
    centre = round(size[1] * args.y / 100)
    margin = args.margin if args.margin is not None else round(size[0] * 0.06)
    graph = filters(size, word, arrow, centre, margin, args.gap, sheet)
    sources = [args.slide, args.word, args.arrow, *([args.next] if video else [])]
    command = ["ffmpeg", "-y", "-loglevel", "error"]
    for source in sources:
        command += ["-loop", "1", "-framerate", str(FPS), "-i", str(source)]
    command += ["-filter_complex", graph, "-map", "[out]"]
    if video:
        command += ["-t", str(args.seconds), "-c:v", "libx264", "-crf", "14", "-colorspace", "bt709",
                    "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart"]
    else:
        command += ["-frames:v", "1"]
    done = subprocess.run([*command, str(args.output)], capture_output=True, text=True)
    if done.returncode:
        raise HintError(done.stderr.strip() or "ffmpeg failed")
    return {"output": str(args.output), "width": size[0], "height": size[1],
            "seconds": args.seconds if video else 0, "sheet": sheet, "bytes": args.output.stat().st_size}


def seconds(value):
    number = int(value)
    if number <= 0 or number % CYCLE:
        raise argparse.ArgumentTypeError(f"use a multiple of {CYCLE}, so the video loops")
    return number


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slide", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--word", type=Path, required=True)
    parser.add_argument("--arrow", type=Path, required=True)
    parser.add_argument("--next", type=Path)
    parser.add_argument("--y", type=float, default=38, help="centre of the call, in %% of the height")
    parser.add_argument("--margin", type=int, help="pixels to the right edge; 6%% of the width by default")
    parser.add_argument("--gap", type=int, default=10, help="pixels between the word and the arrow")
    parser.add_argument("--sheet", type=float, default=5, help="how much of the next slide shows, in %% of the width")
    parser.add_argument("--seconds", type=seconds, default=6)
    args = parser.parse_args(argv)
    try:
        if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
            raise HintError("ffmpeg and ffprobe are needed")
        print(json.dumps(build(args), ensure_ascii=False))
    except HintError as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
