# receive-files

Receives the files a browser page sends and serves scripts for the page to load, on `127.0.0.1`. A page reads a file with the person's session, such as a full-size photo in Google Photos or a generated image in Google Flow, and posts the bytes here, so the session never leaves the browser.

```sh
python3 -I plugins/photos/scripts/receive-files/receive_files.py ~/Downloads/inbox --serve .agents/skills/<skill>/scripts
# http://127.0.0.1:8765
```

- In the page: `await fetch('http://127.0.0.1:8765/<name>', {method: 'POST', body: blob})` saves `<inbox>/<name>`. With `--serve`, `(0, eval)(await fetch('http://127.0.0.1:8765/<script>.js').then(r => r.text()))` loads a saved browser script without the agent sending its text.
- Only the file name of the path counts: folders and `..` are dropped.
- Every answer carries `Access-Control-Allow-Origin` and `Access-Control-Allow-Private-Network`, which Chrome asks before a public page reaches a local address.
- Run it in the background and stop it when the step ends. `--port` changes the port.
- Test: `python3 plugins/photos/scripts/receive-files/test_receive_files.py`. Standard library only.
