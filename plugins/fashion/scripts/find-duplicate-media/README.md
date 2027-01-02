# find-duplicate-media

Finds, on this computer, the photos that a list of records already holds, so that no image is registered twice and no image is sent to a model to be compared. `cadastrar-midia-bruta` uses it.

Each image becomes a fingerprint of 256 bits. A local cache keeps the fingerprint of each record with the time it was last edited, so the next run downloads only what changed. The script knows no data source and no property: the listing comes from the mapping of the project.

```sh
python3 -I plugins/fashion/scripts/find-duplicate-media/find_duplicate_media.py stale cache.json listing.json
python3 -I plugins/fashion/scripts/find-duplicate-media/find_duplicate_media.py add cache.json <id> <edited> <name> photo.jpg
python3 -I plugins/fashion/scripts/find-duplicate-media/find_duplicate_media.py put cache.json <id> <edited> <name> <fingerprint>
python3 -I plugins/fashion/scripts/find-duplicate-media/find_duplicate_media.py fingerprint photo.jpg
python3 -I plugins/fashion/scripts/find-duplicate-media/find_duplicate_media.py match cache.json new-1.heic new-2.jpg
```

- `stale` reads a listing `[{"id", "edited"}]` and prints the ids to download again and the ids that are gone.
- `fingerprint` prints the fingerprint of each file, to save in the record. A record that keeps it enters the cache by `put`, with no download.
- `match` prints, for each file, its fingerprint and the records and the other files of the batch within 12 bits, nearest first, in any of the four quarter turns. Frames of one burst also come back: the capture time tells them apart.
- It runs on macOS, which has `sips`.
- Test: `python3 plugins/fashion/scripts/find-duplicate-media/test_find_duplicate_media.py`.
