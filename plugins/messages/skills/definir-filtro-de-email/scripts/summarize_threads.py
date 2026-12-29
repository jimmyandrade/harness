#!/usr/bin/env python3
"""Summarize the saved output of a Gmail thread search, so the agent does not read the raw JSON.

Give it every saved page of the same search. A thread that appears in more than one page counts once.
It prints the exact count, whether another page is missing, and the subjects of each sender with their dates.
The search answer has an estimated count, which stops near 200; the count here is of the threads received.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def load(text: str) -> dict:
    """Return the search answer in the text, also when the tool saved something before or after it."""
    start = text.find("{")
    if start < 0:
        raise ValueError("no JSON object")
    answer, _ = json.JSONDecoder().raw_decode(text[start:])
    return answer


def summarize(pages: list[dict]) -> dict:
    """Return the count of threads, whether the last page is missing, and the messages by sender."""
    seen: set[str] = set()
    senders: dict[str, dict[tuple[str, str], None]] = {}
    for page in pages:
        for thread in page.get("threads", []):
            if thread["id"] in seen:
                continue
            seen.add(thread["id"])
            for message in thread.get("messages", []):
                sender = message.get("sender", "").lower()
                senders.setdefault(sender, {})[(message.get("date", "")[:10], message.get("subject", ""))] = None
    complete = any("nextPageToken" not in page for page in pages)
    return {"threads": len(seen), "complete": complete, "senders": {name: list(items) for name, items in senders.items()}}


def render(summary: dict, limit: int) -> str:
    """Return the summary as text, with at most `limit` subjects per sender. Zero shows them all."""
    note = "" if summary["complete"] else " (there is another page: the real count is higher)"
    lines = [f"threads: {summary['threads']}{note}"]
    for name, items in sorted(summary["senders"].items(), key=lambda entry: (-len(entry[1]), entry[0])):
        lines.append(f"{name}: {len(items)}")
        shown = items[:limit] if limit else items
        lines += [f"  {date} {subject}" for date, subject in shown]
        if len(shown) < len(items):
            lines.append(f"  ... {len(items) - len(shown)} more")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path, help="saved answers of the thread search, one per page")
    parser.add_argument("--limit", type=int, default=0, help="subjects shown per sender; 0 shows them all")
    args = parser.parse_args()
    pages = []
    for file in args.files:
        try:
            pages.append(load(file.read_text(encoding="utf-8")))
        except (OSError, ValueError) as error:
            print(f"{file}: {error}", file=sys.stderr)
            return 1
    print(render(summarize(pages), args.limit))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
