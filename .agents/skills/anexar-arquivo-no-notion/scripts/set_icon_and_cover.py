#!/usr/bin/env python3
"""Set one image as the icon and the cover of one or more Notion pages.

Usage: set_icon_and_cover.py [--replace] <image file or public https address> <page-id>...

A local file is uploaded once and serves every page. An emoji, a standard Notion
icon and a standard Notion cover give way to the image. An image that is already
there stays, and is listed in `kept`, unless --replace is given.
"""
import json
import pathlib
import sys
import urllib.parse

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from attach_files import ntn, upload

SIDES = ("icon", "cover")
# Notion signs the address of an uploaded file, and it stops working after an hour.
SIGNED = ("X-Amz-Signature", "X-Amz-Expires", "Signature")


def image_of(source, run=ntn):
    if source.startswith("https://"):
        query = urllib.parse.parse_qs(urllib.parse.urlsplit(source).query)
        if any(key in query for key in SIGNED):
            raise ValueError("this address expires: send the file instead")
        return {"type": "external", "external": {"url": source}}
    path = pathlib.Path(source)
    if not path.is_file():
        raise ValueError(f"not a file nor an https address: {source}")
    return {"type": "file_upload", "file_upload": {"id": upload(path, run)}}


def has_own_image(value):
    """True when the icon or the cover is an image someone chose, not an emoji or a Notion default."""
    kind = (value or {}).get("type")
    if kind == "external":
        address = urllib.parse.urlsplit(value["external"]["url"])
        notion = address.hostname in ("www.notion.so", "notion.so", "app.notion.com")
        return not (notion and address.path.startswith(("/icons/", "/images/page-cover/")))
    return kind in ("file", "file_upload", "custom_emoji")


def read(page, run=ntn):
    data = json.loads(run(["api", f"v1/pages/{page}"]))
    return {side: data.get(side) for side in SIDES}


def hosted_path(value):
    """The path of a file Notion hosts; its signature changes at every read."""
    return urllib.parse.urlsplit((value or {}).get("file", {}).get("url", "")).path


def took(before, after, image):
    if image["type"] == "external":
        return (after or {}).get("external", {}).get("url") == image["external"]["url"]
    # Notion returns an attached upload as a file it hosts, without the upload id.
    return bool(hosted_path(after)) and hosted_path(after) != hosted_path(before)


def set_images(source, pages, replace=False, run=ntn):
    result = {"set": [], "kept": [], "failed": []}
    image = None
    for page in pages:
        try:
            before = read(page, run)
            wanted = [side for side in SIDES if replace or not has_own_image(before[side])]
            result["kept"] += [{"page": page, "side": side} for side in SIDES if side not in wanted]
            if not wanted:
                continue
            image = image or image_of(source, run)
            run(["api", "-X", "PATCH", f"v1/pages/{page}", "-d",
                 json.dumps({side: image for side in wanted})])
            after = read(page, run)
            for side in wanted:
                if took(before[side], after[side], image):
                    result["set"].append({"page": page, "side": side})
                else:
                    result["failed"].append({"page": page, "side": side, "error": "not there after the update"})
        except RuntimeError as error:
            result["failed"].append({"page": page, "error": str(error)})
    return result


def main(argv):
    replace = "--replace" in argv
    args = [arg for arg in argv if arg != "--replace"]
    if len(args) < 2:
        print(__doc__, file=sys.stderr)
        return 2
    try:
        result = set_images(args[0], args[1:], replace)
    except ValueError as error:
        print(error, file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False))
    return 1 if result["failed"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
