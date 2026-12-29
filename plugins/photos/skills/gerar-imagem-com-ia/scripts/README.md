# google-flow

Installs `gFlow` in a Google Flow project page, so a skill that generates images sends its references and downloads the result at full size without writing new code on each run, as ADR 0034 asks.

- `prepareUpload()`: a click on a file input no longer opens the native picker; the input gets the id `claude-file-input`, and the browser tool that uploads files gives it the references.
- `largestImage()`: the widest loaded image above the thumbnail size, the full result on the edit page.
- `waitForNewImage(previousSrc, {timeout, interval})`: waits for a new full image after a prompt.
- `download(name, receiver, {minSide, checkAlpha})`: reads the full image with the session and posts it to `receive-files`. `typeMatches` is false when the name does not match the real type, as a PNG named `.jpg`. `meetsMinSide` is false when the longest side is shorter than `minSide` (pass 2000 for a 2K result: a 3:4 image is 1728 × 2304 at 2K). With `checkAlpha`, `transparent` says whether the PNG has real transparency or only a white background.
- `checkReferences(files)`: throws above `MAX_REFERENCES` (14, the number the Help Center gives for a prompt), before the upload.
- `findByText(text)` and `clickByText(text)`: the first visible button, menu item or option with that text or aria-label (exact, case-insensitive, or a regular expression). The labels are the screen's and come from the caller, so a renamed menu does not need a code change.
- `selectModel(model, shownNames)`: opens the prompt box's model menu through the button that shows one of `shownNames` and clicks `model`; does nothing when the button already shows it.
- `applyEdits()`: clicks "Apply 1 change" or "Apply N changes" in the image editor. Selecting the object (a click or a dragged box) and choosing the action ("Remove background", "Extract", "Recolor", "Remove") stay with the browser tool and `clickByText`.
- `chooseDownloadSize(size)`: clicks the size, such as "2K", in the Download menu. A size the image already has is not listed.
- `stage({width, height, left, top, background})` and `restoreStage()`: show only the editor's image, at the size asked, over a flat colour in place of the page's checkerboard, and put the page back. With one capture over white and one over black, `alpha_from_pair.py` of `gerar-imagem-com-ia` rebuilds the transparent PNG without a download. The answer brings the `tile` and the `crop` that script takes. An image larger than the window is captured in tiles, by changing `left` and `top`.

Validated on 2026-12-11 on a Flow project page whose account language was Brazilian Portuguese, in view-only steps, then one real generation and one real edit in a new test project (nothing was downloaded):

- The screen follows the account's language ("Imagem", "Vídeo", "Selecionar", "Extrair", "Cor", "Remover", "Concluir"), so pass the labels the screen shows, never the English ones from the Help Center.
- Buttons carry an icon ligature name and the model names an emoji, so `findByText` ignores both and also reads `aria-label`.
- Model: the prompt box has a settings chip ("<model> <ratio> x1"); it opens a panel with a model menu button, whose items (`role="menuitem"`) list the models the plan offers. `selectModel` switched Nano Banana 3 → 2.1 → 3 there.
- Download: the image page's download button (aria-label "Baixar mídia") opens items like "1K Tamanho original (1K)", "2K Aprimorada" and a disabled "4K Aprimorada" on a plan without 4K. `chooseDownloadSize("2K")` finds the 2K item and skips a disabled one. The click itself was not run, because it downloads a file.
- Editor: the selection tool ("Selecionar") highlights objects by name; selecting one shows buttons "Editar", "Extrair", "Cor" and "Remover" and the box "Descreva as mudanças para: <object>". A real edit was run in a new test project: "Remover" on a bag queued a chip "Remover <object>" and the button "Implementar 1 mudança" (the Portuguese apply label: `applyEdits(/^implementar \d+ mudanças?$/i)`). A click on that button from a script did nothing, and a real pointer click applied it, so click it with the browser tool. The edit took about 40 s, removed only the bag and kept the transparent background.
- A generation with "transparent background PNG" in the prompt came back with real transparency (the preview webp has non-opaque pixels).
- Download (run with the person's yes, on the test image): the menu's "1K Tamanho original (1K)" saved `<title>_<id>.png`, 864 × 1152, RGBA; "2K Aprimorada" showed the toast "Aumentando a resolução da imagem, o download vai começar automaticamente" (about 20 s) and saved `<title>_<id>_2K.png`, 1728 × 2304, RGBA. In both, about 53% of the pixels were transparent (minimum alpha 0), so the transparency survives the edit and the upscale. The saved files are PNGs even though the image on the page is a webp preview.
- Known gap: the edit page's `<img>` elements are 384×512 previews, so `largestImage()` (images wider than 520 px) finds nothing there and `download()` cannot read the full file from the page. Use the Download menu with a real pointer click, then read the file from the downloads folder.
- Not found: a separate "Remover fundo" button (the Help Center names it; "Extrair" was not run); the 2K choice for a new generation (the settings panel showed only the aspect ratio, the model, a reasoning level and the credit cost, plus a "See every detail in 2K" banner).

On 2026-12-27, on the same kind of page:

- The editor's stage (`flow-image-stage-editor`) draws the image on a canvas that is redrawn, in about 2.5 s, at the size the stage gets, and the checkerboard is the `conic-gradient` background of a `div` around it. A stage of 1837 × 2418 gave an image of 1669 × 2225. The steps ran as code written on the spot. `stage()` and `restoreStage()` are that code, tested only against a fake page so far.
- "Extrair" ran: the transparency was real, the object was redrawn, and the first run asked for a confirmation.
