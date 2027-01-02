# contact-sheet

Puts several photos side by side in one JPEG, each with a large identifier above it and its file name under it, so the person compares crops or versions in one image and says which photo the feedback is about. Long names wrap instead of overlapping.

```sh
python3 plugins/photos/scripts/contact-sheet/contact_sheet.py sheet.jpg photo-a.jpg photo-b.jpg --columns 6 --side 1600
# sheet.jpg
```

When the person has to choose between versions, put the original first and the face close-ups below, in the same order:

```sh
python3 plugins/photos/scripts/contact-sheet/contact_sheet.py sheet.jpg v1.jpg v2.jpg --original original.jpg --faces face-original.jpg face-1.jpg face-2.jpg
```

- Every photo gets a number, and the `--original` photo gets "Original". No option turns it off.
- `--ids F1 F2 C1` gives your own identifiers, one for each photo, when the sheet mixes products. Empty or repeated ones stop the script.
- `--start 7` continues the numbers of another sheet, so no number repeats.
- `--per-sheet 12` splits a long list into `sheet-1.jpg`, `sheet-2.jpg` and so on, and the numbers go on from one to the next.
- `--faces` takes one close-up for the original, if any, and one for each version.
- Output: the path of the JPEG. The longest side is `--side`, so the sheet is ready to send.
- A path that is not a file stops the script, with the path in the message. A file that does not open as an image leaves an empty cell with its name.
- Exit code: 0 on success, 2 without photos, with a path that is not a file, or with wrong identifiers or close-ups, 3 outside macOS or when the sheet cannot be drawn.
- It compiles `contact_sheet.swift` once per version of the source, in the temporary folder.
- Test: `python3 plugins/photos/scripts/contact-sheet/test_contact_sheet.py`. The drawing test runs only on macOS with `swiftc`.
