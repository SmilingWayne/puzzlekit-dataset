# PuzzleKit Dataset

- Read [README.md](README.md) for commands, [docs/JSONL_SPEC.md](docs/JSONL_SPEC.md) for storage, and [docs/JSONL_PLAN.md](docs/JSONL_PLAN.md) for remaining migration work.
- JSONL is the source of truth. Both schemas share shards and IDs. See [migration](migration/README.md) to recover original records. Sample large files or stream them. Do not merge the harvest branch into the dataset branch.
- Use `pkdata import` or `pkdata dedupe NAME` without flags first. Review the report before `--write`. For staging set `PK_DATA` to a separate directory.
- Use pzprst and the JS fallback for native encoding. Maintain PID mappings in `src/pids.json`. Only enable symmetry for genres where it preserves the rules.
- Keep existing IDs and shard boundaries. Regenerate the README from manifests with `python3 analytics/res_generator.py` after data changes.
- For CLI changes run `cargo fmt --check` and `cargo test --release`. Commit only on request.
