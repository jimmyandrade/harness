#!/usr/bin/env python3
"""Append local files to a files property of a Notion page, keeping what is there.

Usage: attach_files.py <page-id> <property> <file>...
"""
import json
import mimetypes
import pathlib
import subprocess
import sys


def ntn(args, stdin=None):
    # `ntn api` hangs when stdin is left open.
    result = subprocess.run(["ntn", *args], stdin=stdin or subprocess.DEVNULL,
                            capture_output=True, text=True, timeout=180)
    if result.returncode:
        raise RuntimeError(f"ntn {' '.join(args[:3])}: {result.stderr.strip() or result.stdout.strip()}")
    return result.stdout


def files_of(page, prop, run=ntn):
    properties = json.loads(run(["api", f"v1/pages/{page}"]))["properties"]
    if properties.get(prop, {}).get("type") != "files":
        raise RuntimeError(f"'{prop}' is not a files property of this page")
    return properties[prop]["files"]


def upload(path, run=ntn):
    kind = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    with path.open("rb") as handle:
        out = run(["files", "create", "--filename", path.name, "--content-type", kind, "--json"], stdin=handle)
    return json.loads(out)["id"]


def attach(page, prop, paths, run=ntn):
    current = files_of(page, prop, run)
    names = {item["name"] for item in current}
    new = [path for path in paths if path.name not in names]
    if new:
        added = [{"type": "file_upload", "name": path.name, "file_upload": {"id": upload(path, run)}}
                 for path in new]
        body = {"properties": {prop: {"files": current + added}}}
        run(["api", "-X", "PATCH", f"v1/pages/{page}", "-d", json.dumps(body)])
    after = {item["name"] for item in files_of(page, prop, run)}
    missing = sorted(path.name for path in paths if path.name not in after)
    return {"added": [path.name for path in new], "missing": missing, "total": len(after)}


def main(argv):
    if len(argv) < 3:
        print(__doc__, file=sys.stderr)
        return 2
    page, prop, *files = argv
    paths = [pathlib.Path(name) for name in files]
    absent = [str(path) for path in paths if not path.is_file()]
    if absent:
        print(f"files not found: {', '.join(absent)}", file=sys.stderr)
        return 2
    result = attach(page, prop, paths)
    print(json.dumps(result, ensure_ascii=False))
    return 1 if result["missing"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
