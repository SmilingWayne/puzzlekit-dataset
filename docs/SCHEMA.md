# Legacy JSON shards

For new data see the [JSONL spec](JSONL_SPEC.md). This page describes remaining text records in `assets/data/{PuzzleName}/{PuzzleName}_dataset_YYY.json`. Counts here apply to one shard.

## File-level object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | yes | PascalCase puzzle name (`Masyu`, `Slitherlink`, …) |
| `count` | integer | yes | Number of cases in `data` |
| `count_sol` | integer | yes | Cases with non-empty `solution` |
| `data` | object | yes | Map of case id → case record |

After cleaning, ingest, or promote, `count` must equal `len(data)` and `count_sol` must match cases with solutions. Empty `solution` is allowed (pending a later solver); those cases count in `count` but not `count_sol`.

## Case record

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `problem` | string | yes | Multi-line dataset text (line 1: `rows cols`, then grid/clues) |
| `solution` | string | yes* | Same layout family as `problem`; may be empty only while pending solve |
| `source` | string | no | Original provenance URL (e.g. janko.at page). New puzz.link ingest may leave empty. |
| `info` | string | no | Reserved metadata (`""` or JSON string) |
| `fetched_at` | string | no | ISO-8601 timestamp on daily shards |
| `puzzlink_url` | string | no | Community puzz.link URL when known or derivable |

### Daily shard case ids

`{rows}x{cols}_{seq:04d}_{site_ref}`

- `{rows}x{cols}` comes from the `problem` header, not the site `?size=` catalog bucket
- `{seq}` counts up **per size** inside that puzzle's shards
- `{site_ref}` is the site Puzzle ID, or a daily-special date (`YYYY-MM-DD`), or `N` when there is no site identifier

Examples: `8x8_0001_5483926`, `30x30_0003_2026-08-12`, `5x6_1222_N`.

## Formats

### Margin Clues

For puzzles like ABCEndView, Gappy etc, we have margin clues.

They are represented following the order of **Top -> Bottom -> Left -> Right**.

Each margin reads from left to right (horizontal ones) or from top to bottom (vertical ones). Empty clues indicated by `-`.

| Puzzle                                                                                            | Repr                                                              |
| :------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602170406202.png" width="250" /> | 6 6 d<br>- a c a c -<br>- d a c a -<br>- d c d c -<br>- a d c d - |

### Grid Clues

Indicating trivial clues on the grid. Empty clues indicated by `-`. Few puzzles have special clues repr, shown in [Puzzles](#puzzles) section.

| Puzzle                                                                                            | Repr                                                                             |
| :------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602171850833.png" width="250" /> | 6 6<br>- - - - - 1<br>1 - - 1 - -<br>- - 3 - - 2<br>3 - - - - - -<br>3 - 3 - 0 0 |


### Regional Division

For puzzles with regions, i.e., Aqre, Heyawake, regions are indicated via numbers or characters, each representing one region.

| Puzzle                                                                                            | Repr                                                                                                                                                                                    |
| :------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602171320356.png" width="270" /> | 6 6<br>4 - - 1 - -<br>- - - - - -<br>- - - - - -<br>4 - - 4 - -<br>- - - - - -<br>- - - - - -<br>1 1 1 2 2 2<br>1 1 1 2 2 2<br>1 1 1 2 2 2<br>3 3 3 4 4 4<br>3 3 3 4 4 4<br>3 3 3 4 4 4 |

### Priority

🏅 Margin Clues > 🥈 Grid Clues > 🥉 Regional Division.


### Special Grid Clues

#### Black/White Circle

`w` (lower case) for **w**hite, `b` for **b**lack.

| Puzzle                                                                                            | Repr                                                                                          |
| :------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602172735565.png" width="270" /> | 6 6<br>- - - - - -<br>w b - - - -<br>- - - w b -<br>- w w - - -<br>- - - - w w<br>- - - - - - |

#### Direction

Mostly appear in solution representation. `nsew` method: `n`: **n**orth, `s`: **s**outh, `e`: **e**ast, `w`: **w**est. **No restrictions on the order**.

| Puzzle(solution)                                                                                            | Repr                                                                                          |
| :------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602173001535.png" width="270" /> | 6 6<br>es ew ew sw es sw<br>ns es ew nw ns ns<br>ns ns es ew nw ns<br>ns ns ns es sw ns<br>ns en nw ns ns ns<br>en ew ew nw en nw |

#### Walls

Often appear in both problem & solution representation.

Each cell is represented by a 4-bit binary number. **From right to left, the bits correspond to: left, down, right, top edges**.

A bit is set to 1 if the corresponding edge is connected, 0 otherwise.

Example:
- 13 (binary 1101): left, right, and top edges are connected.
- 6 (binary 0110): down and right edges are connected.

| Puzzle(solution)                                                                                            | Repr                                                                                          |
| :------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602173931538.png" width="300" /> | 5 5<br>11 10 8 12 13<br>9 14 1 0 6<br>5 9 6 1 12<br>1 2 8 0 6<br>7 11 2 2 14 |

## Masyu text format

**Problem** — `rows cols` header, then `rows` lines of space-separated tokens:

- `-` empty cell
- `w` white pearl, `b` black pearl

**Solution** — same header, loop directions per cell using `n` `s` `e` `w` combined in **n → s → e → w** order (e.g. south+east → `se`). Non-path cells are `-`.

Example:

```text
6 6
- - - - - -
- - - - - w
...
```

```text
6 6
se sw - - se sw
ns ns - - ns ns
...
```

## Slitherlink text format

**Problem** — `rows cols` header, then `rows` lines of space-separated tokens:

- `-` empty cell
- `0`–`3` clue (number of surrounding loop segments)

**Solution** — same header, then `rows` lines of inside/outside shading:

- `x` cell inside the loop
- `-` cell outside the loop

Example:

```text
10 10
- 1 1 - 1 - - - - 1
- 1 1 - - 1 1 1 1 -
...
```

```text
10 10
- - - - - - - x - -
x x x x x - - x x x
...
```
