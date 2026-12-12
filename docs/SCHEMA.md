# PuzzleKit text layouts

See [JSONL_SPEC.md](JSONL_SPEC.md) for the record fields. The following layouts describe `pk-text` problems. A non-null solution uses the corresponding genre’s text conventions. Original tokens and region labels are significant.

The header starts with rows and columns. Keep any additional rule parameters. Read one whitespace-separated row per line. A dash usually marks an empty clue. The two most common layouts are a single grid and a clue grid followed by region labels.

| Genre or family | Layout details |
|---|---|
| Shingoki | Grid of `-`, black pearls `bN` and white pearls `wN`. The number is the length clue. |
| LITS, Starbattle, CountryRoad | Preserve cutouts (`@` or `#`) in the partition. Starbattle includes stars per unit in the header. CountryRoad starts with a clue grid. |
| Minesweeper | Header includes total mines. Preserve `#` holes. |
| JigsawSudoku, KillerSudoku, KenKen, PatchworkRegions, RenbanLatin | Clues followed by a region grid. Keep operation suffixes in KenKen. |
| Box, Gappy | Top and left clue lists. Missing Box sums remain `-`. |
| Magnets | Positive and negative column counts, then positive and negative row counts, then given cells and tile IDs. An `x` on a tile means a given neutral magnet. |
| Skyscraper | Maximum height and optional diagonal flag in header. Four margins and optional cell clues. |
| TennerGrid | Playable grid followed by column sums. The final row is excluded from the header height. |
| Mathrax | Grid followed by the interior intersections, one fewer row and column. |
| Thermometer | Two margins and a grid of thermometer IDs with position suffixes. |

The [layout registry](../migration/text.cjs) groups every migrated source by shape. [Genre mapping](migration/genres.tsv) gives destination directory names.

## Formats

### Margin Clues

For puzzles like ABCEndView, Gappy etc, we have margin clues.

They are represented following the order of **Top -> Bottom -> Left -> Right**.

Each margin reads from left to right (horizontal ones) or from top to bottom (vertical ones). Empty clues indicated by `-`.

| Puzzle                                                                                            | Repr                                                              |
| :------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------- |
| <img src="https://cdn.jsdelivr.net/gh/SmilingWayne/picsrepo/20260602170406202.png" width="250" /> | 6 6 d<br>- a c a c -<br>- d a c a -<br>- d c d c -<br>- a d c d - |

### Grid Clues

Indicating trivial clues on the grid. Empty clues indicated by `-`.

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

## Historical Masyu text format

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

## Historical Slitherlink text format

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
