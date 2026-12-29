# gmail-threads

Summarizes the saved output of a Gmail thread search, so an agent reads a short list instead of the raw JSON. A page of 50 threads has about 50,000 characters.

```sh
python3 .agents/scripts/gmail-threads/summarize_threads.py page-1.txt page-2.txt --limit 2
# threads: 51
# news@example.com: 50
#   2026-01-02 Market opening
#   2026-01-01 Weekly report
#   ... 48 more
# bank@example.com: 1
#   2026-01-02 Your registration
```

- Input: one or more files, each with one page of the same search. A thread in two pages counts once.
- Output: the count of threads received, then each sender with its count and its subjects. When no file is the last page, the first line says that the real count is higher.
- The `resultCountEstimate` of the search is ignored: it stops near 200.
- Exit code: 0 on success, 1 when a file cannot be read or has no JSON, 2 when no file is given.
- Test: `python3 .agents/scripts/gmail-threads/test_summarize_threads.py`. Standard library only.
