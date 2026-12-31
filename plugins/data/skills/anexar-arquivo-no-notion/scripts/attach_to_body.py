#!/usr/bin/env python3
"""Append local files to the body of a Notion page, and compare each one with what Notion gives back.

Usage: attach_to_body.py <page-id> <file>...

The caption of each block is the file name. A file whose name is already in the body is not sent again.
"""
import hashlib
import json
import pathlib
import sys
import urllib.request

from attach_files import ntn, upload

# A larger image is slow to open in the page, so it goes as a file to download.
PREVIEW_LIMIT = 20 * 1024 * 1024


def download(url):
    with urllib.request.urlopen(url, timeout=300) as response:
        return response.read()


def body_files(page, run=ntn):
    """Map the caption of each file block to its temporary address."""
    found, cursor = {}, None
    while True:
        start = f"&start_cursor={cursor}" if cursor else ""
        answer = json.loads(run(["api", f"v1/blocks/{page}/children?page_size=100{start}"]))
        for block in answer["results"]:
            value = block.get(block["type"], {})
            if isinstance(value, dict) and value.get("type") == "file":
                caption = "".join(text["plain_text"] for text in value.get("caption", []))
                found[caption] = value["file"]["url"]
        cursor = answer.get("next_cursor")
        if not answer.get("has_more"):
            return found


def block_for(path, upload_id, preview_limit):
    is_preview = path.suffix.lower() in {".png", ".jpg", ".jpeg", ".gif", ".webp"} and path.stat().st_size <= preview_limit
    kind = "image" if is_preview else "file"
    return {"type": kind, kind: {"type": "file_upload", "file_upload": {"id": upload_id},
                                 "caption": [{"type": "text", "text": {"content": path.name}}]}}


def digest(content):
    return hashlib.sha256(content).hexdigest()


def attach(page, paths, run=ntn, read=download, preview_limit=PREVIEW_LIMIT):
    present = body_files(page, run)
    new = [path for path in paths if path.name not in present]
    for path in new:
        block = block_for(path, upload(path, run), preview_limit)
        run(["api", "-X", "PATCH", f"v1/blocks/{page}/children", "-d", json.dumps({"children": [block]})])
    after = body_files(page, run)
    different = [path.name for path in paths
                 if path.name in after and digest(read(after[path.name])) != digest(path.read_bytes())]
    return {"added": [path.name for path in new], "different": different,
            "missing": [path.name for path in paths if path.name not in after]}


def main(argv):
    if len(argv) < 2:
        print(__doc__, file=sys.stderr)
        return 2
    page, *files = argv
    paths = [pathlib.Path(name) for name in files]
    absent = [str(path) for path in paths if not path.is_file()]
    if absent:
        print(f"files not found: {', '.join(absent)}", file=sys.stderr)
        return 2
    result = attach(page, paths)
    print(json.dumps(result, ensure_ascii=False))
    return 1 if result["missing"] or result["different"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
