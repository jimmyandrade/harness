#!/usr/bin/env python3
"""Write one page that shows each image beside its current alt text and the suggested one.

The page stands alone: every image is embedded, so it opens anywhere and links to nothing.
The items come from a JSON list. Each item has image, title, current, suggestion and problem.
An item may also have status, the review status of the image as its record gives it.
"""

from __future__ import annotations

import base64
import html
import json
import mimetypes
import sys
from pathlib import Path

USAGE = "usage: comparison_sheet.py <items.json> <page.html>"
FIELDS = ("image", "title", "current", "suggestion", "problem")
NO_SUGGESTION = "Sem sugestão: falta uma decisão ou um dado."
NO_STATUS = "Sem status no registro"

STYLE = """
body { font: 16px/1.5 system-ui, sans-serif; margin: 24px; color: #1a1a1a; background: #fff; }
h1 { font-size: 20px; }
article { display: grid; grid-template-columns: 260px 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid #bbb; }
img { width: 260px; height: auto; background: #ddd; }
h2 { font-size: 17px; margin: 0 0 8px; overflow-wrap: anywhere; }
h3 { font-size: 13px; margin: 14px 0 2px; text-transform: uppercase; letter-spacing: .04em; color: #444; }
p { margin: 0; }
.number { display: inline-block; min-width: 2em; padding: 0 6px; margin-right: 8px; color: #fff; background: #1a1a1a; text-align: center; }
.status { margin: 0 0 6px; }
.current { border-left: 4px solid #a33; padding-left: 10px; }
.suggestion { border-left: 4px solid #2a6; padding-left: 10px; }
@media (max-width: 640px) { article { grid-template-columns: 1fr; } img { width: 100%; } }
"""


def embedded(image: Path) -> str:
    """Return the image as a data address, so the page needs no other file."""
    if not image.is_file():
        raise ValueError(f"image not found: {image.name}")
    kind = mimetypes.guess_type(image.name)[0] or "application/octet-stream"
    return f"data:{kind};base64,{base64.b64encode(image.read_bytes()).decode('ascii')}"


def block(number: int, item: dict[str, str]) -> str:
    missing = [field for field in FIELDS if field not in item]
    if missing:
        raise ValueError(f"item {number} lacks: {', '.join(missing)}")
    suggestion = item["suggestion"].strip()
    status = item.get("status", "").strip()
    alt = html.escape(suggestion or item["current"], quote=True)
    return (
        "<article>"
        f'<img src="{embedded(Path(item["image"]))}" alt="{alt}">'
        "<div>"
        f'<h2><span class="number">{number:02d}</span>{html.escape(item["title"])}</h2>'
        f'<p class="status">Status da imagem: <strong>{html.escape(status or NO_STATUS)}</strong></p>'
        f"<h3>O que precisa de ajuste</h3><p>{html.escape(item['problem'])}</p>"
        f'<h3>Texto de hoje</h3><p class="current">{html.escape(item["current"], quote=True)}</p>'
        f'<h3>Sugestão</h3><p class="suggestion">{html.escape(suggestion or NO_SUGGESTION, quote=True)}</p>'
        "</div></article>"
    )


def build_page(items: list[dict[str, str]], heading: str = "Textos alternativos: hoje e sugestão") -> str:
    """Return the whole page for the items, numbered in the order given."""
    blocks = "".join(block(number, item) for number, item in enumerate(items, 1))
    title = html.escape(heading)
    return (
        '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        f"<title>{title}</title><style>{STYLE}</style></head>"
        f"<body><h1>{title}</h1>{blocks}</body></html>"
    )


def main(arguments: list[str]) -> int:
    if len(arguments) != 2:
        print(USAGE, file=sys.stderr)
        return 2
    try:
        items = json.loads(Path(arguments[0]).read_text(encoding="utf-8"))
        page = build_page(items)
    except (OSError, ValueError) as problem:
        print(problem, file=sys.stderr)
        return 1
    Path(arguments[1]).write_text(page, encoding="utf-8")
    print(f"{len(items)} items")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
