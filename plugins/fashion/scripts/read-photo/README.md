# read-photo

Prints, as JSON, what a photo shows and how it was taken, and writes an upright thumbnail. `cadastrar-foto-de-moda` and `cadastrar-midia-bruta` use it.

```sh
python3 -I plugins/fashion/scripts/read-photo/read_photo.py photo.heic --thumbnail thumb.jpg --side 512
```

- It runs on macOS with `swiftc`, and compiles `read_photo.swift` once per version of the source, in the temporary folder.
- Test: `python3 plugins/fashion/scripts/read-photo/test_read_photo.py`.
