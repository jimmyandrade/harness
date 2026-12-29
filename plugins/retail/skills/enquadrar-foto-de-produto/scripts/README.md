# frame-product-photo

Puts a product photo that already exists on the fixed format of a sales channel, with the garment whole and centred. It generates no image and spends no AI token: it reframes the approved photo on the computer.

```sh
python3 plugins/retail/skills/enquadrar-foto-de-produto/scripts/frame_product_photo.py jacket.png --out jacket-1x1.png
# {"source": "jacket.png", "output": "jacket-1x1.png", "method": "alpha", ...}
```

- `--ratio` is `W:H`, default `1:1`. A link preview is `1200:630`, with `--side 1200 --smallest 1200`.
- `--margin` is the share of each side left empty, default `0.05`.
- `--side` is the longest side, default `2048`. The garment is never enlarged, so a small photo gives a smaller canvas, not below `--smallest`.
- `--background` is `transparent`, `white` or `RRGGBB`. Without it, a transparent photo stays transparent and a plain background keeps its colour. A JPEG has no transparency and gets white.
- `method` tells how the garment was found: `alpha`, `background` (plain colour) or `whole` (a scene, so the whole photo goes on the canvas and nothing is cut; look at it before using it).
- Several photos go with `--out-dir`, one PNG each. The original is never overwritten.
- Exit code: 0 on success, 2 on a bad or unreadable photo, 3 outside macOS or when the file cannot be written.
- It compiles `frame_product_photo.swift` once per version of the source, in the temporary folder.
- Test: `python3 plugins/retail/skills/enquadrar-foto-de-produto/scripts/test_frame_product_photo.py`. The drawing tests run only on macOS with `swiftc`.
