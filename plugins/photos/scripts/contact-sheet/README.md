# contact-sheet

Puts several photos side by side in one JPEG, each with its file name under it, so the person compares crops or versions in one image. Long names wrap instead of overlapping.

```sh
python3 plugins/photos/scripts/contact-sheet/contact_sheet.py sheet.jpg photo-a.jpg photo-b.jpg --columns 6 --side 1600
# sheet.jpg
```

When the person has to choose between versions, number them, put the original first and the face close-ups below, in the same order:

```sh
python3 plugins/photos/scripts/contact-sheet/contact_sheet.py sheet.jpg v1.jpg v2.jpg --number --original original.jpg --faces face-original.jpg face-1.jpg face-2.jpg
```

- `--number` draws a large number above each version, and "Original" above the `--original` photo.
- `--faces` takes one close-up for the original, if any, and one for each version.
- Output: the path of the JPEG. The longest side is `--side`, so the sheet is ready to send.
- A photo that does not open leaves an empty cell with its name.
- Exit code: 0 on success, 2 without photos, 3 outside macOS or when the sheet cannot be drawn.
- It compiles `contact_sheet.swift` once per version of the source, in the temporary folder.
- Test: `python3 plugins/photos/scripts/contact-sheet/test_contact_sheet.py`. The drawing test runs only on macOS with `swiftc`.
