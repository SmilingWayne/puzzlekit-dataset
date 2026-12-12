# Numbered JSON to JSONL

The migration reads one shard at a time. Use the same built pzprjs file as the CLI. The example below reconstructs the source of the second batch without changing the working tree.

```sh
work=$(mktemp -d)
git archive bc8cbea -- ':(glob)assets/data/*/*_dataset_*.json' | tar xf - -C "$work"
LEGACY_DATA="$work/assets/data" node migration/convert.cjs > "$work/rows.jsonl"
target/release/pkdata import < "$work/rows.jsonl" > "$work/ids.tsv"
```

Append directory names after `convert.cjs` to select a subset. The conversion report on stderr gives the source directory, native count and text count. The importer previews changes by default. With `--write`, it appends to the library under `PK_DATA` or `assets/data`.

- [grid](grid.cjs), [regions](regions.cjs), [rim](rim.cjs) and [aliases](aliases.cjs) map clues onto native boards and compare the clues after reopening the URL.
- [text](text.cjs) selects incompatible variants, preserves their text answers and handles layout details. A failed native conversion stops at the source ID for inspection.
- [ID mapping](../docs/migration/ids.tsv) links the old shard and key to each destination. Native answers in this batch are deferred. To recover an old answer, read the corresponding shard at `bc8cbea` using the key in the first column. The six earlier genres use `77e1c60`, and entries prefixed with `daily/` use `15cb016` on the harvest branch.
