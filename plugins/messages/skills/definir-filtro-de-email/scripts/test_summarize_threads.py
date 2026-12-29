"""Tests for summarize_threads.py."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from summarize_threads import load, render, summarize  # noqa: E402


def thread(key: str, sender: str, subject: str, date: str = "2026-01-02T10:00:00Z") -> dict:
    return {"id": key, "messages": [{"sender": sender, "subject": subject, "date": date}]}


class SummarizeTest(unittest.TestCase):
    def test_counts_the_threads_and_not_the_estimate(self) -> None:
        pages = [
            {"resultCountEstimate": "201", "nextPageToken": "2", "threads": [thread("a", "News@example.com", "One")]},
            {"resultCountEstimate": "201", "threads": [thread("a", "news@example.com", "One"), thread("b", "bank@example.com", "Two")]},
        ]
        summary = summarize(pages)
        self.assertEqual((summary["threads"], summary["complete"]), (2, True))
        self.assertEqual(set(summary["senders"]), {"news@example.com", "bank@example.com"})

    def test_says_when_a_page_is_missing(self) -> None:
        summary = summarize([{"nextPageToken": "2", "threads": [thread("a", "news@example.com", "One")]}])
        self.assertIn("another page", render(summary, 0))

    def test_an_empty_answer_has_no_threads(self) -> None:
        self.assertEqual(render(summarize([{}]), 0), "threads: 0")

    def test_counts_threads_that_came_with_ids_only(self) -> None:
        self.assertEqual(summarize([{"threads": [{"id": "a"}, {"id": "b"}]}])["threads"], 2)

    def test_the_limit_says_how_many_subjects_it_hid(self) -> None:
        summary = summarize([{"threads": [thread(str(n), "news@example.com", f"S{n}") for n in range(3)]}])
        self.assertIn("... 2 more", render(summary, 1))

    def test_ignores_text_around_the_answer(self) -> None:
        self.assertEqual(load('saved output\n{"threads": []}\nend'), {"threads": []})

    def test_runs_from_the_command_line(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            page = Path(folder, "page.txt")
            page.write_text(json.dumps({"threads": [thread("a", "news@example.com", "One")]}), encoding="utf-8")
            script = [sys.executable, str(HERE / "summarize_threads.py")]
            good = subprocess.run([*script, str(page)], capture_output=True, text=True, check=False)
            page.write_text("nothing", encoding="utf-8")
            bad = subprocess.run([*script, str(page)], capture_output=True, text=True, check=False)
        self.assertEqual((good.returncode, good.stdout), (0, "threads: 1\nnews@example.com: 1\n  2026-01-02 One\n"))
        self.assertEqual(bad.returncode, 1)


if __name__ == "__main__":
    unittest.main()
