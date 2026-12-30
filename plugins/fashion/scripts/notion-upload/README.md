# notion-upload

Sends a file to Notion and creates a page through the `ntn` command line. `cadastrar-foto-de-moda` and `cadastrar-midia-bruta` use it. It knows no database and no property: the body of the page comes from the mapping of the project.

```sh
python3 -I plugins/fashion/scripts/notion-upload/notion_upload.py upload photo.jpg
python3 -I plugins/fashion/scripts/notion-upload/notion_upload.py create-page body.json
```

- Test: `python3 plugins/fashion/scripts/notion-upload/test_notion_upload.py`.
