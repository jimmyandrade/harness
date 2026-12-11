# google-flow

Installs `gFlow` in a Google Flow project page, so a skill that generates images sends its references and downloads the result at full size without writing new code on each run, as ADR 0034 asks.

- `prepareUpload()`: a click on a file input no longer opens the native picker; the input gets the id `claude-file-input`, and the browser tool that uploads files gives it the references.
- `largestImage()`: the widest loaded image above the thumbnail size, the full result on the edit page.
- `waitForNewImage(previousSrc, {timeout, interval})`: waits for a new full image after a prompt.
- `download(name, receiver, {minWidth, checkAlpha})`: reads the full image with the session and posts it to `receive-files`. `typeMatches` is false when the name does not match the real type, as a PNG named `.jpg`. `meetsMinWidth` is false when the file is narrower than `minWidth` (pass 2000 for a native 2K result). With `checkAlpha`, `transparent` says whether the PNG has real transparency or only a white background.
- `checkReferences(files)`: throws above `MAX_REFERENCES` (14, the number the Help Center gives for a prompt), before the upload.
- `findByText(text)` and `clickByText(text)`: the first visible button, menu item or option with that text or aria-label (exact, case-insensitive, or a regular expression). The labels are the screen's and come from the caller, so a renamed menu does not need a code change.
- `selectModel(model, shownNames)`: opens the prompt box's model menu through the button that shows one of `shownNames` and clicks `model`; does nothing when the button already shows it.
- `applyEdits()`: clicks "Apply 1 change" or "Apply N changes" in the image editor. Selecting the object (a click or a dragged box) and choosing the action ("Remove background", "Extract", "Recolor", "Remove") stay with the browser tool and `clickByText`.
- `chooseDownloadSize(size)`: clicks the size, such as "2K", in the Download menu. A size the image already has is not listed.

Not validated on the real screen: the selectors are by visible text, taken from the Help Center ("Create & edit images in Google Flow", Dec 2026), and no one has yet run the model menu, the editor or the Download menu with them. Run them once on a project page and fix the labels the screen shows before relying on them. "Extract" and "Remove background" run at once and cannot be batched with other edits; the editor batches up to 5 edits.

Flow blocks scripts loaded from outside the page (Trusted Types), so send the content of `google_flow.js` through the browser tool's JavaScript call, once per page. Do not get around the site's policy. The prompt is typed with the browser tool, because the prompt box ignores text set from a script.

Test: `node --test .agents/scripts/google-flow/google_flow.test.js`.
