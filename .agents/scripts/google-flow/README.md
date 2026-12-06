# google-flow

Installs `gFlow` in a Google Flow project page, so a skill that generates images sends its references and downloads the result at full size without writing new code on each run, as ADR 0034 asks.

- `prepareUpload()`: a click on a file input no longer opens the native picker; the input gets the id `claude-file-input`, and the browser tool that uploads files gives it the references.
- `largestImage()`: the widest loaded image above the thumbnail size, the full result on the edit page.
- `waitForNewImage(previousSrc, {timeout, interval})`: waits for a new full image after a prompt.
- `download(name, receiver)`: reads the full image with the session and posts it to `receive-files`. `typeMatches` is false when the name does not match the real type, as a PNG named `.jpg`.

Flow blocks scripts loaded from outside the page (Trusted Types), so send the content of `google_flow.js` through the browser tool's JavaScript call, once per page. Do not get around the site's policy. The prompt is typed with the browser tool, because the prompt box ignores text set from a script.

Test: `node --test .agents/scripts/google-flow/google_flow.test.js`.
