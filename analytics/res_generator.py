"""Refresh the README inventory from per-genre manifests."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MARK = "<!-- INJECT STATS-->"


def dimensions(size):
    return "x".join(map(str, size)) if size else "-"


def inventory():
    files = sorted((ROOT / "assets/data").glob("*/manifest.json"))
    problems = solutions = 0
    rows = []
    for path in files:
        m = json.loads(path.read_text(encoding="utf-8"))
        problems += m["count_pbl"]
        solutions += m["count_sol"]
        sizes = dimensions(m["size_min"])
        if m["size_max"] != m["size_min"]:
            sizes += "–" + dimensions(m["size_max"])
        rows.append(
            f"| [{m['name']}]({path.parent.relative_to(ROOT).as_posix()}/) "
            f"| {m['count_pbl']:,} | {m['count_sol']:,} | {sizes} | {m['count_spec']} |"
        )
    return "\n".join([
        f"**{problems:,} puzzles** across **{len(files)} genres**, including **{solutions:,} with solutions**.",
        "",
        "| Genre | Puzzles | With solutions | Size range (rows × columns) | Distinct sizes |",
        "|---|---:|---:|---|---:|",
        *rows,
    ])


if __name__ == "__main__":
    readme = ROOT / "README.md"
    before, _, after = readme.read_text(encoding="utf-8").split(MARK)
    readme.write_text(f"{before}{MARK}\n{inventory()}\n{MARK}{after}", encoding="utf-8")
