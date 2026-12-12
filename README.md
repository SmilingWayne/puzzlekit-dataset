# PuzzleKit Dataset

Each JSONL line contains one logic puzzle. Browse the [inventory](#jsonl-inventory) by genre or try a puzzle in your browser.

[Record format](docs/JSONL_SPEC.md) · [Migration report](docs/JSONL_PLAN.md) · [Old IDs](docs/migration/ids.tsv)

## Open a puzzle in your browser

Try [Masyu #0](assets/data/Masyu/Masyu_dataset_000.jsonl#L1), a 6×6 puzzle with `problem` set to `mashu/6/6/00016f769000`. No installation is needed.

| Try it | URL template for any `pzpr-url` record |
|---|---|
| [Solve on puzz.link](https://puzz.link/p?mashu/6/6/00016f769000) | `https://puzz.link/p?{problem}` |
| [Solve on pzpr-trace](https://pzpr-trace.net/p?mashu/6/6/00016f769000) | `https://pzpr-trace.net/p?{problem}` |
| [Reveal the solution on pzpr-trace](https://pzpr-trace.net/p?state=K6gqKCoz5spNLM4o5TLjMuPSU0BAJI4hiGMEZhhBZIwUDBUgQlyG2PWAZQzA0FCBy0ABBrlAfBBEZ8IVIGmDSEKUoXMMiFEGAA&mashu/6/6/00016f769000) | `https://pzpr-trace.net/p?state={solution}&{problem}` |

Replace each placeholder with the field value from the same row, without quotes or braces. If `solution` is `null`, use either puzzle link. Otherwise, paste the solution string as stored. It opens the completed board. A step-by-step replay requires a separate recording.

For `pk-text` records, see the [text layouts](docs/SCHEMA.md).

## Find and import puzzles

Build the CLI from this directory with `cargo build --release`. It uses [pzprst](https://github.com/SmilingWayne/pzprst). For genres still handled by JavaScript, install Node.js 24+ and set `PUZZLEKIT_PZPRJS` to the built `pzpr.js` file (default `../pzprjs/dist/js/pzpr.js`).

```sh
target/release/pkdata lookup 'slither/4/1/g3b'
target/release/pkdata lookup 'https://puzz.link/p?masyu/6/6/00016f769000'
target/release/pkdata lookup --text Shingoki < problem.txt
```

Lookup prints the genre and ID or `new`. Slitherlink and Masyu match rotations and reflections. Other native puzzles use the full canonical URL body. Text puzzles compare lines after normalizing whitespace. The two schemas have separate lookup keys and share one ID space per genre.

Supply one JSON object per line. For native puzzles only `problem` is required. For custom puzzles include `"schema":"pk-text"` and the target directory name in `genre`. This routing field is omitted from stored rows. Use native encoding whenever it preserves all clues and rules.

```json
{"problem":"slither/4/1/g1d","source":"example","info":{"author":"Alice"}}
```

```sh
target/release/pkdata import < incoming.jsonl
# Review the preview before writing.
target/release/pkdata import --write < incoming.jsonl
python3 analytics/res_generator.py
```

Use `PK_DATA` to select an alternative data directory. To merge duplicates already present in one genre, preview with `target/release/pkdata dedupe Masyu`, then repeat with `--write`. This preserves the lower ID and leaves other shards in place.

## JSONL inventory

The table reads each genre’s manifest and counts both schemas. Dimensions exclude exterior clues. [Migration by genre](docs/migration/genres.tsv)

<!-- INJECT STATS-->
**180,342 puzzles** across **322 genres**, including **24,543 with solutions**.

| Genre | Puzzles | With solutions | Size range (rows × columns) | Distinct sizes |
|---|---:|---:|---|---:|
| [ABCEndView](assets/data/ABCEndView/) | 706 | 0 | 3x3–20x20 | 10 |
| [AhoNiNarikire](assets/data/AhoNiNarikire/) | 25 | 0 | 4x4–13x13 | 9 |
| [Akari](assets/data/Akari/) | 5,950 | 0 | 1x1–112x137 | 369 |
| [Akichiwake](assets/data/Akichiwake/) | 142 | 0 | 5x5–30x29 | 28 |
| [AllOrNothing](assets/data/AllOrNothing/) | 86 | 0 | 3x5–20x20 | 27 |
| [Alternation](assets/data/Alternation/) | 16 | 0 | 4x4–10x10 | 7 |
| [Amibo](assets/data/Amibo/) | 79 | 0 | 2x3–20x36 | 18 |
| [AngleLoop](assets/data/AngleLoop/) | 82 | 0 | 1x1–15x15 | 19 |
| [Anglers](assets/data/Anglers/) | 32 | 0 | 4x4–10x10 | 11 |
| [AntMill](assets/data/AntMill/) | 33 | 0 | 5x5–12x22 | 14 |
| [Aqre](assets/data/Aqre/) | 751 | 0 | 1x9–33x23 | 78 |
| [Aquapelago](assets/data/Aquapelago/) | 251 | 0 | 5x5–21x21 | 35 |
| [Aquarium](assets/data/Aquarium/) | 92 | 0 | 4x5–22x30 | 17 |
| [Araf](assets/data/Araf/) | 179 | 0 | 2x6–10x18 | 17 |
| [ArmyAnts](assets/data/ArmyAnts/) | 57 | 0 | 5x5–19x17 | 13 |
| [ArrowFlow](assets/data/ArrowFlow/) | 2 | 0 | 7x7–8x8 | 2 |
| [Arukone](assets/data/Arukone/) | 5 | 0 | 6x6–9x14 | 4 |
| [Ayeheya](assets/data/Ayeheya/) | 1,358 | 0 | 3x3–31x45 | 107 |
| [BalanceLoop](assets/data/BalanceLoop/) | 217 | 0 | 5x5–25x30 | 21 |
| [BalloonBox](assets/data/BalloonBox/) | 2 | 0 | 10x10–14x14 | 2 |
| [Barns](assets/data/Barns/) | 309 | 0 | 5x5–25x25 | 37 |
| [Battleship](assets/data/Battleship/) | 899 | 0 | 5x5–30x30 | 15 |
| [Binairo](assets/data/Binairo/) | 380 | 379 | 8x8–20x20 | 5 |
| [Bonsan](assets/data/Bonsan/) | 45 | 0 | 2x3–15x15 | 13 |
| [BorderBlock](assets/data/BorderBlock/) | 283 | 0 | 5x5–30x30 | 13 |
| [Bosanowa](assets/data/Bosanowa/) | 52 | 0 | 3x5–11x16 | 29 |
| [Box](assets/data/Box/) | 355 | 60 | 3x3–11x11 | 13 |
| [Bricks](assets/data/Bricks/) | 210 | 210 | 6x6–8x8 | 2 |
| [Brownies](assets/data/Brownies/) | 8 | 0 | 6x6–10x10 | 7 |
| [BuildingWalk](assets/data/BuildingWalk/) | 22 | 0 | 5x5–10x10 | 8 |
| [Bunnyhop](assets/data/Bunnyhop/) | 2 | 0 | 8x8–12x12 | 2 |
| [Buraitoraito](assets/data/Buraitoraito/) | 101 | 100 | 6x6–15x15 | 7 |
| [Burokku](assets/data/Burokku/) | 250 | 250 | 4x4–10x10 | 7 |
| [ButterflySudoku](assets/data/ButterflySudoku/) | 75 | 75 | 12x12 | 1 |
| [CanalView](assets/data/CanalView/) | 185 | 0 | 3x3–9x34 | 17 |
| [CastleWall](assets/data/CastleWall/) | 838 | 0 | 2x2–50x50 | 72 |
| [Cave](assets/data/Cave/) | 926 | 0 | 3x5–25x25 | 28 |
| [ChainedBlock](assets/data/ChainedBlock/) | 327 | 0 | 5x5–17x17 | 27 |
| [ChocoBanana](assets/data/ChocoBanana/) | 1,278 | 0 | 2x3–62x31 | 98 |
| [Chocona](assets/data/Chocona/) | 423 | 0 | 5x5–25x25 | 24 |
| [CirclesAndSquares](assets/data/CirclesAndSquares/) | 97 | 0 | 5x6–20x20 | 24 |
| [Clueless1Sudoku](assets/data/Clueless1Sudoku/) | 29 | 29 | 27x27 | 1 |
| [Clueless2Sudoku](assets/data/Clueless2Sudoku/) | 40 | 40 | 27x27 | 1 |
| [CocktailLamp](assets/data/CocktailLamp/) | 134 | 0 | 5x5–17x35 | 23 |
| [CoffeeMilk](assets/data/CoffeeMilk/) | 38 | 0 | 5x5–13x13 | 13 |
| [Cojun](assets/data/Cojun/) | 149 | 0 | 5x5–17x17 | 10 |
| [CombiBlock](assets/data/CombiBlock/) | 156 | 0 | 6x6–12x21 | 13 |
| [Compass](assets/data/Compass/) | 150 | 0 | 3x4–11x11 | 15 |
| [ConsecutiveSudoku](assets/data/ConsecutiveSudoku/) | 211 | 211 | 5x5–9x9 | 5 |
| [Context](assets/data/Context/) | 81 | 0 | 2x5–16x16 | 14 |
| [Coral](assets/data/Coral/) | 31 | 0 | 5x5–11x11 | 6 |
| [CountryRoad](assets/data/CountryRoad/) | 766 | 4 | 4x4–17x21 | 43 |
| [Creek](assets/data/Creek/) | 846 | 0 | 3x2–100x100 | 57 |
| [CrossTheStreams](assets/data/CrossTheStreams/) | 19 | 0 | 5x5–11x21 | 9 |
| [CrossingIchimaga](assets/data/CrossingIchimaga/) | 3 | 0 | 8x8–10x10 | 3 |
| [Crossstitch](assets/data/Crossstitch/) | 35 | 0 | 4x4–11x11 | 9 |
| [CurveData](assets/data/CurveData/) | 434 | 0 | 4x4–15x30 | 92 |
| [CurvingRoad](assets/data/CurvingRoad/) | 190 | 0 | 8x8–14x14 | 4 |
| [Detour](assets/data/Detour/) | 165 | 0 | 4x4–13x18 | 22 |
| [DiamondChain](assets/data/DiamondChain/) | 4 | 0 | 6x6–10x10 | 3 |
| [DiffNeighbors](assets/data/DiffNeighbors/) | 140 | 140 | 8x8–15x15 | 4 |
| [DigitalBattleship](assets/data/DigitalBattleship/) | 80 | 80 | 6x6–12x12 | 4 |
| [DisorderlyLoop](assets/data/DisorderlyLoop/) | 20 | 0 | 5x5–26x26 | 10 |
| [Dominion](assets/data/Dominion/) | 90 | 0 | 5x5–16x17 | 26 |
| [Dominos](assets/data/Dominos/) | 581 | 580 | 4x5–31x32 | 8 |
| [Doors](assets/data/Doors/) | 270 | 270 | 5x5–12x12 | 7 |
| [DoppelBlock](assets/data/DoppelBlock/) | 383 | 0 | 2x2–11x11 | 9 |
| [DosunFuwari](assets/data/DosunFuwari/) | 135 | 0 | 4x4–18x18 | 23 |
| [DotchiLoop](assets/data/DotchiLoop/) | 105 | 0 | 6x6–17x17 | 13 |
| [DoubleBack](assets/data/DoubleBack/) | 166 | 0 | 4x4–26x26 | 22 |
| [DoubleChoco](assets/data/DoubleChoco/) | 2,933 | 0 | 2x2–50x50 | 134 |
| [EntryExit](assets/data/EntryExit/) | 170 | 170 | 8x8–16x16 | 5 |
| [Eulero](assets/data/Eulero/) | 290 | 290 | 4x4–5x5 | 2 |
| [EvenOddSudoku](assets/data/EvenOddSudoku/) | 129 | 129 | 9x9 | 1 |
| [Evolmino](assets/data/Evolmino/) | 414 | 0 | 2x3–43x47 | 50 |
| [Factors](assets/data/Factors/) | 231 | 0 | 3x3–15x15 | 10 |
| [FamilyPhoto](assets/data/FamilyPhoto/) | 20 | 0 | 6x6–20x20 | 6 |
| [Fillmat](assets/data/Fillmat/) | 34 | 0 | 3x3–12x21 | 14 |
| [Fillomino](assets/data/Fillomino/) | 2,614 | 0 | 1x1–50x64 | 105 |
| [FireWalk](assets/data/FireWalk/) | 3 | 0 | 8x8–11x11 | 3 |
| [FiveCells](assets/data/FiveCells/) | 654 | 0 | 3x5–30x45 | 52 |
| [Fobidoshi](assets/data/Fobidoshi/) | 220 | 220 | 4x4–12x12 | 8 |
| [ForestWalk](assets/data/ForestWalk/) | 4 | 0 | 5x5–10x10 | 4 |
| [Foseruzu](assets/data/Foseruzu/) | 1 | 1 | 10x10 | 1 |
| [FourCells](assets/data/FourCells/) | 55 | 0 | 3x4–16x16 | 12 |
| [FractionalDivision](assets/data/FractionalDivision/) | 8 | 0 | 4x3–8x8 | 5 |
| [Fuzuli](assets/data/Fuzuli/) | 160 | 160 | 5x5–8x8 | 3 |
| [Galaxies](assets/data/Galaxies/) | 1,591 | 0 | 2x2–58x78 | 147 |
| [Gappy](assets/data/Gappy/) | 405 | 403 | 10x10–18x18 | 8 |
| [Gattai8Sudoku](assets/data/Gattai8Sudoku/) | 120 | 120 | 21x33 | 1 |
| [Geradeweg](assets/data/Geradeweg/) | 209 | 0 | 5x5–15x15 | 17 |
| [GoatsAndWolves](assets/data/GoatsAndWolves/) | 335 | 0 | 5x5–15x15 | 11 |
| [Goishi](assets/data/Goishi/) | 28 | 0 | 4x3–14x13 | 19 |
| [GokigenNaname](assets/data/GokigenNaname/) | 1,328 | 0 | 1x1–25x40 | 37 |
| [GrandTour](assets/data/GrandTour/) | 350 | 350 | 5x5–15x15 | 6 |
| [GuideArrow](assets/data/GuideArrow/) | 542 | 0 | 3x5–100x100 | 74 |
| [Haisu](assets/data/Haisu/) | 128 | 0 | 5x5–18x18 | 20 |
| [Hakoiri](assets/data/Hakoiri/) | 193 | 0 | 3x3–9x19 | 10 |
| [Hanare](assets/data/Hanare/) | 121 | 0 | 6x6–16x16 | 9 |
| [Hashi](assets/data/Hashi/) | 3,630 | 909 | 1x3–40x60 | 86 |
| [HebiIchigo](assets/data/HebiIchigo/) | 638 | 0 | 4x3–19x69 | 54 |
| [Herugolf](assets/data/Herugolf/) | 592 | 0 | 3x3–144x136 | 90 |
| [Heteromino](assets/data/Heteromino/) | 194 | 0 | 4x4–25x25 | 53 |
| [HeyaBon](assets/data/HeyaBon/) | 18 | 0 | 5x5–45x31 | 9 |
| [Heyablock](assets/data/Heyablock/) | 39 | 0 | 5x5–10x15 | 11 |
| [Heyapin](assets/data/Heyapin/) | 6 | 0 | 3x3–10x10 | 5 |
| [Heyawake](assets/data/Heyawake/) | 12,972 | 0 | 1x1–100x100 | 349 |
| [Hidoku](assets/data/Hidoku/) | 510 | 510 | 6x6–10x10 | 5 |
| [Hinge](assets/data/Hinge/) | 40 | 0 | 5x5–12x14 | 10 |
| [Hitori](assets/data/Hitori/) | 1,621 | 0 | 1x1–65x65 | 24 |
| [HotaruBeam](assets/data/HotaruBeam/) | 1,385 | 0 | 2x4–38x76 | 46 |
| [IceWalk](assets/data/IceWalk/) | 144 | 0 | 4x4–16x16 | 27 |
| [Icebarn](assets/data/Icebarn/) | 837 | 0 | 1x1–40x40 | 68 |
| [Icelom](assets/data/Icelom/) | 139 | 0 | 3x3–14x14 | 30 |
| [Icelom2](assets/data/Icelom2/) | 11 | 0 | 4x4–13x13 | 8 |
| [Ichimaga](assets/data/Ichimaga/) | 31 | 0 | 1x2–13x13 | 10 |
| [InternationalBorders](assets/data/InternationalBorders/) | 59 | 0 | 5x5–18x18 | 11 |
| [InverseLITSO](assets/data/InverseLITSO/) | 196 | 0 | 4x4–21x21 | 37 |
| [JigsawSudoku](assets/data/JigsawSudoku/) | 677 | 677 | 4x4–9x9 | 6 |
| [Juosan](assets/data/Juosan/) | 119 | 0 | 5x5–30x45 | 24 |
| [Kaisu](assets/data/Kaisu/) | 36 | 0 | 5x5–15x15 | 13 |
| [KaitoRamma](assets/data/KaitoRamma/) | 21 | 0 | 6x6–64x9 | 7 |
| [Kakkuru](assets/data/Kakkuru/) | 356 | 356 | 4x4–9x9 | 6 |
| [Kakuro](assets/data/Kakuro/) | 1,531 | 0 | 1x1–30x45 | 60 |
| [Kakuru](assets/data/Kakuru/) | 18 | 0 | 3x3–9x9 | 7 |
| [KazunoriRoom](assets/data/KazunoriRoom/) | 39 | 0 | 4x4–15x18 | 7 |
| [KenKen](assets/data/KenKen/) | 430 | 430 | 4x4–9x9 | 6 |
| [KeyWest](assets/data/KeyWest/) | 2 | 0 | 6x6–7x7 | 2 |
| [KillerSudoku](assets/data/KillerSudoku/) | 809 | 809 | 4x4–9x9 | 3 |
| [KinKonKan](assets/data/KinKonKan/) | 326 | 0 | 1x1–9x21 | 16 |
| [KissingPolyominoes](assets/data/KissingPolyominoes/) | 87 | 0 | 7x4–22x18 | 30 |
| [Koburin](assets/data/Koburin/) | 368 | 0 | 5x5–16x25 | 26 |
| [Kouchoku](assets/data/Kouchoku/) | 63 | 0 | 4x4–24x24 | 23 |
| [Kropki](assets/data/Kropki/) | 161 | 0 | 1x4–29x29 | 16 |
| [Kurarin](assets/data/Kurarin/) | 2 | 0 | 8x8 | 1 |
| [Kuroclone](assets/data/Kuroclone/) | 106 | 0 | 5x5–15x15 | 11 |
| [Kuromasu](assets/data/Kuromasu/) | 1,260 | 0 | 2x3–31x45 | 36 |
| [Kuromenbun](assets/data/Kuromenbun/) | 3 | 0 | 7x7–9x9 | 3 |
| [Kuroshuto](assets/data/Kuroshuto/) | 249 | 0 | 4x4–14x14 | 14 |
| [Kurotto](assets/data/Kurotto/) | 676 | 0 | 3x4–19x27 | 37 |
| [Kusabi](assets/data/Kusabi/) | 28 | 0 | 5x5–11x19 | 7 |
| [LITS](assets/data/LITS/) | 6,543 | 410 | 1x4–100x100 | 232 |
| [LRoute](assets/data/LRoute/) | 19 | 0 | 3x4–16x16 | 7 |
| [LaPaz](assets/data/LaPaz/) | 89 | 0 | 4x4–16x16 | 14 |
| [Ladders](assets/data/Ladders/) | 13 | 0 | 6x6–12x12 | 6 |
| [LightAndShadow](assets/data/LightAndShadow/) | 130 | 0 | 4x4–15x15 | 22 |
| [LineOfSight](assets/data/LineOfSight/) | 7 | 0 | 5x5–10x10 | 4 |
| [Linesweeper](assets/data/Linesweeper/) | 310 | 310 | 4x4–16x16 | 16 |
| [Litherslink](assets/data/Litherslink/) | 76 | 0 | 2x3–9x19 | 19 |
| [Lohkous](assets/data/Lohkous/) | 109 | 0 | 4x4–21x21 | 21 |
| [Lollipops](assets/data/Lollipops/) | 30 | 0 | 6x6–10x13 | 7 |
| [LookAir](assets/data/LookAir/) | 189 | 0 | 2x8–200x10 | 32 |
| [LoopSpecial](assets/data/LoopSpecial/) | 52 | 0 | 5x5–12x15 | 12 |
| [MagneticIchimaga](assets/data/MagneticIchimaga/) | 17 | 0 | 5x5–14x14 | 7 |
| [Magnets](assets/data/Magnets/) | 446 | 2 | 4x5–12x12 | 7 |
| [Makaro](assets/data/Makaro/) | 230 | 0 | 3x3–12x21 | 11 |
| [MannequinGate](assets/data/MannequinGate/) | 41 | 0 | 5x5–12x12 | 17 |
| [MarginSudoku](assets/data/MarginSudoku/) | 149 | 149 | 9x9 | 1 |
| [Martini](assets/data/Martini/) | 27 | 0 | 6x6–13x16 | 8 |
| [Masyu](assets/data/Masyu/) | 9,826 | 3,169 | 2x2–100x100 | 229 |
| [Mathrax](assets/data/Mathrax/) | 175 | 175 | 5x5–9x9 | 5 |
| [MaxiLoop](assets/data/MaxiLoop/) | 108 | 0 | 2x2–16x24 | 20 |
| [MeanderingNumbers](assets/data/MeanderingNumbers/) | 27 | 0 | 4x4–15x15 | 8 |
| [Mejilink](assets/data/Mejilink/) | 50 | 0 | 4x4–29x21 | 18 |
| [MidLoop](assets/data/MidLoop/) | 627 | 0 | 3x3–23x30 | 37 |
| [Minarism](assets/data/Minarism/) | 64 | 0 | 3x3–12x12 | 7 |
| [Minesweeper](assets/data/Minesweeper/) | 774 | 360 | 2x3–14x24 | 28 |
| [Mintonette](assets/data/Mintonette/) | 2 | 0 | 8x8–12x12 | 2 |
| [MirrorBlock](assets/data/MirrorBlock/) | 17 | 0 | 4x6–12x12 | 7 |
| [MirroringTile](assets/data/MirroringTile/) | 38 | 0 | 5x5–7x16 | 11 |
| [Mochikoro](assets/data/Mochikoro/) | 403 | 0 | 3x3–25x25 | 30 |
| [Mochinyoro](assets/data/Mochinyoro/) | 38 | 0 | 4x4–17x17 | 14 |
| [MoonSun](assets/data/MoonSun/) | 672 | 0 | 5x5–30x45 | 43 |
| [Mosaic](assets/data/Mosaic/) | 165 | 104 | 15x15–118x100 | 21 |
| [MukkonnEnn](assets/data/MukkonnEnn/) | 34 | 0 | 4x6–12x12 | 12 |
| [Munraito](assets/data/Munraito/) | 359 | 359 | 4x4–12x12 | 8 |
| [Myopia](assets/data/Myopia/) | 35 | 0 | 3x3–12x12 | 13 |
| [NEWS](assets/data/NEWS/) | 9 | 0 | 4x4–10x10 | 6 |
| [NIKOJI](assets/data/NIKOJI/) | 63 | 0 | 3x3–40x16 | 29 |
| [NagareruLoop](assets/data/NagareruLoop/) | 251 | 0 | 6x6–31x45 | 36 |
| [Nagenawa](assets/data/Nagenawa/) | 75 | 0 | 4x4–15x15 | 13 |
| [Nanameguri](assets/data/Nanameguri/) | 127 | 0 | 4x5–21x35 | 29 |
| [Nanbaboru](assets/data/Nanbaboru/) | 270 | 270 | 5x5–9x9 | 5 |
| [Nanro](assets/data/Nanro/) | 300 | 0 | 4x4–16x16 | 14 |
| [Nawabari](assets/data/Nawabari/) | 179 | 0 | 6x5–14x14 | 10 |
| [NewKaitoRamma](assets/data/NewKaitoRamma/) | 7 | 0 | 6x6–10x10 | 2 |
| [NoThree](assets/data/NoThree/) | 1,029 | 0 | 2x6–45x30 | 71 |
| [Nondango](assets/data/Nondango/) | 139 | 0 | 4x4–15x24 | 10 |
| [Nonogram](assets/data/Nonogram/) | 2,484 | 0 | 3x3–40x55 | 69 |
| [Norinori](assets/data/Norinori/) | 1,665 | 0 | 2x1–100x100 | 108 |
| [Norinuri](assets/data/Norinuri/) | 74 | 0 | 5x5–16x16 | 21 |
| [NumberCross](assets/data/NumberCross/) | 170 | 170 | 4x4–8x8 | 5 |
| [NumberLink](assets/data/NumberLink/) | 2,190 | 0 | 2x2–40x50 | 83 |
| [NumberRope](assets/data/NumberRope/) | 31 | 0 | 4x4–9x14 | 9 |
| [NumberSnake](assets/data/NumberSnake/) | 70 | 70 | 6x6–10x10 | 5 |
| [NuriMaze](assets/data/NuriMaze/) | 1,152 | 0 | 1x1–100x100 | 78 |
| [NuriUzu](assets/data/NuriUzu/) | 31 | 0 | 5x6–15x15 | 12 |
| [Nuribou](assets/data/Nuribou/) | 238 | 0 | 5x5–15x20 | 18 |
| [Nurikabe](assets/data/Nurikabe/) | 4,570 | 0 | 1x1–45x70 | 173 |
| [Nurimisaki](assets/data/Nurimisaki/) | 2,079 | 0 | 1x3–44x44 | 81 |
| [OneRoomOneDoor](assets/data/OneRoomOneDoor/) | 45 | 0 | 3x4–23x29 | 17 |
| [OneToX](assets/data/OneToX/) | 58 | 58 | 6x6–10x10 | 3 |
| [OnsenMeguri](assets/data/OnsenMeguri/) | 115 | 0 | 4x4–28x28 | 27 |
| [Ovotovata](assets/data/Ovotovata/) | 19 | 0 | 5x5–27x16 | 9 |
| [Oyakodori](assets/data/Oyakodori/) | 89 | 0 | 5x5–17x17 | 15 |
| [PaintArea](assets/data/PaintArea/) | 424 | 0 | 4x4–10x18 | 12 |
| [Parquet](assets/data/Parquet/) | 22 | 0 | 6x6–16x16 | 9 |
| [Patchwork](assets/data/Patchwork/) | 20 | 0 | 5x5–10x10 | 7 |
| [PatchworkRegions](assets/data/PatchworkRegions/) | 209 | 209 | 10x10–12x12 | 2 |
| [Pencils](assets/data/Pencils/) | 386 | 0 | 3x3–24x24 | 38 |
| [PentaTouch](assets/data/PentaTouch/) | 35 | 0 | 6x6–13x20 | 18 |
| [Pentominous](assets/data/Pentominous/) | 231 | 0 | 4x5–25x25 | 29 |
| [Pentopia](assets/data/Pentopia/) | 49 | 0 | 4x4–35x35 | 18 |
| [Pfeilzahlen](assets/data/Pfeilzahlen/) | 358 | 357 | 5x5–10x10 | 6 |
| [Pills](assets/data/Pills/) | 164 | 163 | 8x8–10x10 | 2 |
| [Pipeline](assets/data/Pipeline/) | 349 | 349 | 5x5–20x20 | 8 |
| [Pipelink](assets/data/Pipelink/) | 464 | 0 | 2x2–40x40 | 39 |
| [PipelinkReturns](assets/data/PipelinkReturns/) | 13 | 0 | 5x5–10x15 | 7 |
| [Putteria](assets/data/Putteria/) | 134 | 0 | 4x4–20x15 | 14 |
| [Ququ](assets/data/Ququ/) | 53 | 0 | 2x2–6x11 | 8 |
| [RailPool](assets/data/RailPool/) | 88 | 0 | 4x4–200x5 | 23 |
| [RassiSilai](assets/data/RassiSilai/) | 88 | 0 | 4x5–15x13 | 16 |
| [RectangleSlider](assets/data/RectangleSlider/) | 106 | 0 | 5x5–20x36 | 23 |
| [ReflectLink](assets/data/ReflectLink/) | 524 | 0 | 5x5–20x20 | 23 |
| [RegionalYajilin](assets/data/RegionalYajilin/) | 568 | 0 | 7x2–20x20 | 49 |
| [Rekuto](assets/data/Rekuto/) | 220 | 220 | 8x8–14x14 | 6 |
| [RememberedLength](assets/data/RememberedLength/) | 26 | 0 | 6x6–10x10 | 7 |
| [Renban](assets/data/Renban/) | 30 | 0 | 3x3–15x13 | 9 |
| [RenbanLatin](assets/data/RenbanLatin/) | 150 | 150 | 6x6–9x9 | 4 |
| [ReturnHome](assets/data/ReturnHome/) | 139 | 0 | 3x1–19x19 | 50 |
| [RingRing](assets/data/RingRing/) | 412 | 0 | 3x4–22x22 | 83 |
| [RippleEffect](assets/data/RippleEffect/) | 979 | 0 | 1x9–30x45 | 45 |
| [Roma](assets/data/Roma/) | 42 | 0 | 4x4–10x10 | 11 |
| [RoundTrip](assets/data/RoundTrip/) | 25 | 0 | 5x5–12x12 | 10 |
| [SamuraiSudoku](assets/data/SamuraiSudoku/) | 270 | 270 | 21x21 | 1 |
| [SanAnko](assets/data/SanAnko/) | 3 | 0 | 6x6–11x11 | 2 |
| [Sashigane](assets/data/Sashigane/) | 1,182 | 0 | 3x2–45x31 | 71 |
| [Sashikazune](assets/data/Sashikazune/) | 8 | 0 | 6x6–10x10 | 5 |
| [Satogaeri](assets/data/Satogaeri/) | 78 | 0 | 5x5–17x25 | 16 |
| [Scrin](assets/data/Scrin/) | 108 | 0 | 4x4–18x18 | 22 |
| [Shakashaka](assets/data/Shakashaka/) | 6,200 | 367 | 2x2–128x128 | 268 |
| [SheepWolfSlitherlink](assets/data/SheepWolfSlitherlink/) | 3 | 0 | 6x6–10x10 | 3 |
| [Shikaku](assets/data/Shikaku/) | 1,974 | 0 | 1x1–114x133 | 109 |
| [Shimaguni](assets/data/Shimaguni/) | 827 | 0 | 3x5–30x45 | 53 |
| [Shingoki](assets/data/Shingoki/) | 4,293 | 103 | 6x6–41x41 | 9 |
| [Shirokuro](assets/data/Shirokuro/) | 159 | 0 | 3x3–17x17 | 17 |
| [ShogunSudoku](assets/data/ShogunSudoku/) | 90 | 90 | 21x45 | 1 |
| [Shugaku](assets/data/Shugaku/) | 932 | 0 | 1x1–45x31 | 76 |
| [SimpleGako](assets/data/SimpleGako/) | 33 | 0 | 2x4–6x9 | 8 |
| [SimpleLoop](assets/data/SimpleLoop/) | 1,237 | 0 | 3x3–75x75 | 121 |
| [Skyscraper](assets/data/Skyscraper/) | 744 | 292 | 3x3–25x25 | 11 |
| [SkyscraperSudoku](assets/data/SkyscraperSudoku/) | 50 | 50 | 9x9 | 1 |
| [Slalom](assets/data/Slalom/) | 1,178 | 0 | 3x3–97x141 | 91 |
| [SlashPack](assets/data/SlashPack/) | 30 | 0 | 5x5–10x10 | 7 |
| [Slitherlink](assets/data/Slitherlink/) | 8,614 | 5,875 | 1x1–100x100 | 242 |
| [Snake](assets/data/Snake/) | 383 | 0 | 5x5–15x15 | 17 |
| [SnakeEgg](assets/data/SnakeEgg/) | 1 | 0 | 6x6 | 1 |
| [SnakePit](assets/data/SnakePit/) | 33 | 0 | 3x3–15x15 | 13 |
| [SoheiSudoku](assets/data/SoheiSudoku/) | 120 | 120 | 21x21 | 1 |
| [SquareJam](assets/data/SquareJam/) | 209 | 0 | 4x4–1000x10 | 55 |
| [SquareO](assets/data/SquareO/) | 120 | 80 | 3x3–15x15 | 4 |
| [Stairwell](assets/data/Stairwell/) | 27 | 0 | 5x4–13x14 | 12 |
| [Starbattle](assets/data/Starbattle/) | 859 | 15 | 4x4–40x40 | 21 |
| [StatuePark](assets/data/StatuePark/) | 233 | 0 | 5x5–54x54 | 34 |
| [Sternenhimmel](assets/data/Sternenhimmel/) | 187 | 187 | 7x7–17x17 | 8 |
| [Stitches](assets/data/Stitches/) | 110 | 110 | 5x5–15x15 | 6 |
| [Stostone](assets/data/Stostone/) | 446 | 0 | 2x2–30x45 | 43 |
| [Str8t](assets/data/Str8t/) | 547 | 547 | 6x6–9x9 | 2 |
| [Sudoku](assets/data/Sudoku/) | 1,175 | 0 | 1x1–25x25 | 7 |
| [Suguru](assets/data/Suguru/) | 200 | 0 | 6x6–10x10 | 5 |
| [Sukoro](assets/data/Sukoro/) | 309 | 0 | 3x3–24x29 | 18 |
| [SukoroRoom](assets/data/SukoroRoom/) | 6 | 0 | 5x6–10x10 | 4 |
| [SumoSudoku](assets/data/SumoSudoku/) | 110 | 110 | 33x33 | 1 |
| [SymmetryArea](assets/data/SymmetryArea/) | 67 | 0 | 3x3–21x20 | 14 |
| [TachiawaseBlock](assets/data/TachiawaseBlock/) | 24 | 0 | 6x2–10x10 | 11 |
| [TajMahal](assets/data/TajMahal/) | 19 | 0 | 6x6–15x15 | 9 |
| [Takoyaki](assets/data/Takoyaki/) | 131 | 0 | 4x3–15x15 | 25 |
| [Tapa](assets/data/Tapa/) | 2,677 | 0 | 3x5–44x44 | 102 |
| [TapaLikeLoop](assets/data/TapaLikeLoop/) | 198 | 0 | 4x4–100x10 | 41 |
| [Tasquare](assets/data/Tasquare/) | 539 | 0 | 3x3–31x45 | 38 |
| [Tatamibari](assets/data/Tatamibari/) | 395 | 0 | 4x4–18x18 | 17 |
| [TateboYokobo](assets/data/TateboYokobo/) | 219 | 0 | 4x4–48x29 | 9 |
| [Tawamurenga](assets/data/Tawamurenga/) | 109 | 0 | 1x1–30x29 | 29 |
| [TennerGrid](assets/data/TennerGrid/) | 362 | 361 | 5x10 | 1 |
| [Tent](assets/data/Tent/) | 824 | 0 | 3x3–30x30 | 26 |
| [TerraX](assets/data/TerraX/) | 80 | 80 | 6x6–17x17 | 6 |
| [Territory](assets/data/Territory/) | 2 | 0 | 8x8–10x18 | 2 |
| [TetroChainY](assets/data/TetroChainY/) | 88 | 0 | 2x12–17x17 | 17 |
| [Tetrominous](assets/data/Tetrominous/) | 20 | 0 | 4x4–16x16 | 14 |
| [Thermometer](assets/data/Thermometer/) | 250 | 250 | 6x6–10x10 | 3 |
| [TileCity](assets/data/TileCity/) | 2 | 0 | 8x8–10x10 | 2 |
| [TilePaint](assets/data/TilePaint/) | 416 | 0 | 5x5–19x29 | 16 |
| [Toichika](assets/data/Toichika/) | 116 | 0 | 4x3–14x24 | 21 |
| [Toichika2](assets/data/Toichika2/) | 9 | 0 | 5x5–10x10 | 6 |
| [Tontonbeya](assets/data/Tontonbeya/) | 67 | 0 | 3x4–17x21 | 18 |
| [Tonttiraja](assets/data/Tonttiraja/) | 11 | 0 | 5x5–14x14 | 8 |
| [TouchSlitherlink](assets/data/TouchSlitherlink/) | 16 | 0 | 4x4–10x10 | 7 |
| [TrainStations](assets/data/TrainStations/) | 23 | 0 | 6x6–12x16 | 10 |
| [Tren](assets/data/Tren/) | 27 | 0 | 4x4–10x13 | 11 |
| [TriPlace](assets/data/TriPlace/) | 59 | 0 | 4x4–12x25 | 21 |
| [Trinairo](assets/data/Trinairo/) | 60 | 60 | 6x6–12x12 | 3 |
| [Tripletts](assets/data/Tripletts/) | 190 | 190 | 3x4–10x12 | 6 |
| [Turnaround](assets/data/Turnaround/) | 3 | 0 | 6x6–10x10 | 3 |
| [UsoTatami](assets/data/UsoTatami/) | 20 | 0 | 4x4–8x8 | 5 |
| [Usoone](assets/data/Usoone/) | 342 | 0 | 3x3–30x45 | 25 |
| [VertexSlitherlink](assets/data/VertexSlitherlink/) | 11 | 0 | 3x5–10x10 | 8 |
| [View](assets/data/View/) | 53 | 0 | 4x4–13x13 | 9 |
| [Voxas](assets/data/Voxas/) | 82 | 0 | 4x1–14x14 | 15 |
| [Wafusuma](assets/data/Wafusuma/) | 12 | 0 | 6x6–8x14 | 6 |
| [Wagiri](assets/data/Wagiri/) | 173 | 0 | 5x5–11x10 | 10 |
| [WallLogic](assets/data/WallLogic/) | 54 | 0 | 5x5–17x17 | 12 |
| [WaterWalk](assets/data/WaterWalk/) | 81 | 0 | 5x5–14x14 | 18 |
| [WindmillSudoku](assets/data/WindmillSudoku/) | 150 | 150 | 21x21 | 1 |
| [WittgensteinBriquet](assets/data/WittgensteinBriquet/) | 37 | 0 | 3x4–17x17 | 13 |
| [Yajikabe](assets/data/Yajikabe/) | 100 | 100 | 6x6–17x17 | 6 |
| [Yajilin](assets/data/Yajilin/) | 25,690 | 0 | 1x1–44x66 | 373 |
| [YajisanKazusan](assets/data/YajisanKazusan/) | 643 | 0 | 2x2–45x31 | 37 |
| [YajisanSokoban](assets/data/YajisanSokoban/) | 45 | 0 | 1x2–9x13 | 12 |
| [Yajitatami](assets/data/Yajitatami/) | 37 | 0 | 4x4–18x18 | 8 |
| [YinYang](assets/data/YinYang/) | 324 | 0 | 3x3–18x22 | 24 |
| [Yonmasu](assets/data/Yonmasu/) | 120 | 120 | 6x6–10x10 | 5 |
| [Yosenabe](assets/data/Yosenabe/) | 249 | 0 | 4x4–30x30 | 12 |
<!-- INJECT STATS-->
