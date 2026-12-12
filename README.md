# PuzzleKit Dataset

Browse [one JSONL file](assets/data/Masyu/Masyu_dataset_000.jsonl) or its [manifest](assets/data/Masyu/manifest.json). Each line holds one puzzle. Open a problem by appending its body to `https://puzz.link/p?`. A non-null solution is a compressed pzpr-trace FileIO state.

[Record format](docs/JSONL_SPEC.md) · [Migration report](docs/JSONL_PLAN.md) · [Old IDs](docs/migration/ids.tsv)

## Find and import puzzles

Build the CLI from this directory with `cargo build --release`. It uses [pzprst](https://github.com/SmilingWayne/pzprst). For genres still handled by JavaScript, install Node.js 24+ and set `PUZZLEKIT_PZPRJS` to the built `pzpr.js` file (default `../pzprjs/dist/js/pzpr.js`).

```sh
target/release/pkdata lookup 'slither/4/1/g3b'
target/release/pkdata lookup 'https://puzz.link/p?masyu/6/6/00016f769000'
```

Lookup prints the genre and ID or `new`. Slitherlink and Masyu match rotations and reflections. Other genres use the full canonical URL body. Lookup covers JSONL records only.

Supply one JSON object per line. Only `problem` is required. The importer assigns IDs and reads dimensions from the board.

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

The table reads only manifests. Some directories also contain [legacy JSON](docs/SCHEMA.md) awaiting conversion. Those records can overlap the JSONL library and are excluded here.

<!-- INJECT STATS-->
**142,167 puzzles** across **261 genres**, including **10,721 with solutions**.

| Genre | Puzzles | With solutions | Size range (rows × columns) | Distinct sizes |
|---|---:|---:|---|---:|
| [ABCEndView](assets/data/ABCEndView/) | 100 | 0 | 3x3–20x20 | 10 |
| [AhoNiNarikire](assets/data/AhoNiNarikire/) | 25 | 0 | 4x4–13x13 | 9 |
| [Akari](assets/data/Akari/) | 5,218 | 0 | 1x1–112x137 | 342 |
| [Akichiwake](assets/data/Akichiwake/) | 142 | 0 | 5x5–30x29 | 28 |
| [AllOrNothing](assets/data/AllOrNothing/) | 86 | 0 | 3x5–20x20 | 27 |
| [Alternation](assets/data/Alternation/) | 16 | 0 | 4x4–10x10 | 7 |
| [Amibo](assets/data/Amibo/) | 79 | 0 | 2x3–20x36 | 18 |
| [AngleLoop](assets/data/AngleLoop/) | 82 | 0 | 1x1–15x15 | 19 |
| [Anglers](assets/data/Anglers/) | 32 | 0 | 4x4–10x10 | 11 |
| [AntMill](assets/data/AntMill/) | 33 | 0 | 5x5–12x22 | 14 |
| [Aqre](assets/data/Aqre/) | 717 | 0 | 1x9–33x23 | 77 |
| [Aquapelago](assets/data/Aquapelago/) | 251 | 0 | 5x5–21x21 | 35 |
| [Aquarium](assets/data/Aquarium/) | 92 | 0 | 4x5–22x30 | 17 |
| [Araf](assets/data/Araf/) | 59 | 0 | 2x6–12x12 | 16 |
| [ArmyAnts](assets/data/ArmyAnts/) | 57 | 0 | 5x5–19x17 | 13 |
| [ArrowFlow](assets/data/ArrowFlow/) | 2 | 0 | 7x7–8x8 | 2 |
| [Arukone](assets/data/Arukone/) | 5 | 0 | 6x6–9x14 | 4 |
| [Ayeheya](assets/data/Ayeheya/) | 1,358 | 0 | 3x3–31x45 | 107 |
| [BalanceLoop](assets/data/BalanceLoop/) | 167 | 0 | 5x5–25x30 | 20 |
| [BalloonBox](assets/data/BalloonBox/) | 2 | 0 | 10x10–14x14 | 2 |
| [Barns](assets/data/Barns/) | 309 | 0 | 5x5–25x25 | 37 |
| [Battleship](assets/data/Battleship/) | 40 | 0 | 5x5–15x15 | 13 |
| [Bonsan](assets/data/Bonsan/) | 45 | 0 | 2x3–15x15 | 13 |
| [BorderBlock](assets/data/BorderBlock/) | 283 | 0 | 5x5–30x30 | 13 |
| [Bosanowa](assets/data/Bosanowa/) | 21 | 0 | 3x5–9x11 | 14 |
| [Box](assets/data/Box/) | 75 | 0 | 3x3–10x10 | 12 |
| [Brownies](assets/data/Brownies/) | 8 | 0 | 6x6–10x10 | 7 |
| [BuildingWalk](assets/data/BuildingWalk/) | 22 | 0 | 5x5–10x10 | 8 |
| [Bunnyhop](assets/data/Bunnyhop/) | 2 | 0 | 8x8–12x12 | 2 |
| [CanalView](assets/data/CanalView/) | 75 | 0 | 3x3–9x34 | 15 |
| [CastleWall](assets/data/CastleWall/) | 728 | 0 | 2x2–27x27 | 68 |
| [Cave](assets/data/Cave/) | 638 | 0 | 3x5–18x18 | 24 |
| [ChainedBlock](assets/data/ChainedBlock/) | 327 | 0 | 5x5–17x17 | 27 |
| [ChocoBanana](assets/data/ChocoBanana/) | 1,278 | 0 | 2x3–62x31 | 98 |
| [Chocona](assets/data/Chocona/) | 338 | 0 | 5x5–25x25 | 21 |
| [CirclesAndSquares](assets/data/CirclesAndSquares/) | 97 | 0 | 5x6–20x20 | 24 |
| [CocktailLamp](assets/data/CocktailLamp/) | 93 | 0 | 5x5–17x35 | 19 |
| [CoffeeMilk](assets/data/CoffeeMilk/) | 38 | 0 | 5x5–13x13 | 13 |
| [Cojun](assets/data/Cojun/) | 29 | 0 | 5x5–12x21 | 7 |
| [CombiBlock](assets/data/CombiBlock/) | 156 | 0 | 6x6–12x21 | 13 |
| [Compass](assets/data/Compass/) | 150 | 0 | 3x4–11x11 | 15 |
| [Context](assets/data/Context/) | 81 | 0 | 2x5–16x16 | 14 |
| [Coral](assets/data/Coral/) | 31 | 0 | 5x5–11x11 | 6 |
| [CountryRoad](assets/data/CountryRoad/) | 663 | 0 | 4x4–17x21 | 43 |
| [Creek](assets/data/Creek/) | 607 | 0 | 3x2–100x100 | 34 |
| [CrossTheStreams](assets/data/CrossTheStreams/) | 19 | 0 | 5x5–11x21 | 9 |
| [CrossingIchimaga](assets/data/CrossingIchimaga/) | 3 | 0 | 8x8–10x10 | 3 |
| [Crossstitch](assets/data/Crossstitch/) | 35 | 0 | 4x4–11x11 | 9 |
| [CurveData](assets/data/CurveData/) | 434 | 0 | 4x4–15x30 | 92 |
| [Detour](assets/data/Detour/) | 135 | 0 | 4x4–13x18 | 22 |
| [DiamondChain](assets/data/DiamondChain/) | 4 | 0 | 6x6–10x10 | 3 |
| [DisorderlyLoop](assets/data/DisorderlyLoop/) | 20 | 0 | 5x5–26x26 | 10 |
| [Dominion](assets/data/Dominion/) | 90 | 0 | 5x5–16x17 | 26 |
| [DoppelBlock](assets/data/DoppelBlock/) | 143 | 0 | 2x2–11x11 | 9 |
| [DosunFuwari](assets/data/DosunFuwari/) | 135 | 0 | 4x4–18x18 | 23 |
| [DotchiLoop](assets/data/DotchiLoop/) | 45 | 0 | 6x6–17x17 | 11 |
| [DoubleBack](assets/data/DoubleBack/) | 71 | 0 | 4x4–23x16 | 16 |
| [DoubleChoco](assets/data/DoubleChoco/) | 2,933 | 0 | 2x2–50x50 | 134 |
| [Evolmino](assets/data/Evolmino/) | 414 | 0 | 2x3–43x47 | 50 |
| [Factors](assets/data/Factors/) | 191 | 0 | 3x3–15x15 | 9 |
| [FamilyPhoto](assets/data/FamilyPhoto/) | 20 | 0 | 6x6–20x20 | 6 |
| [Fillmat](assets/data/Fillmat/) | 34 | 0 | 3x3–12x21 | 14 |
| [Fillomino](assets/data/Fillomino/) | 1,799 | 0 | 1x1–45x31 | 70 |
| [FireWalk](assets/data/FireWalk/) | 3 | 0 | 8x8–11x11 | 3 |
| [FiveCells](assets/data/FiveCells/) | 538 | 0 | 3x5–30x45 | 36 |
| [ForestWalk](assets/data/ForestWalk/) | 4 | 0 | 5x5–10x10 | 4 |
| [FourCells](assets/data/FourCells/) | 37 | 0 | 3x4–16x16 | 12 |
| [FractionalDivision](assets/data/FractionalDivision/) | 8 | 0 | 4x3–8x8 | 5 |
| [Galaxies](assets/data/Galaxies/) | 1,014 | 0 | 2x2–58x78 | 145 |
| [Geradeweg](assets/data/Geradeweg/) | 171 | 0 | 5x5–15x15 | 16 |
| [GoatsAndWolves](assets/data/GoatsAndWolves/) | 335 | 0 | 5x5–15x15 | 11 |
| [Goishi](assets/data/Goishi/) | 28 | 0 | 4x3–14x13 | 19 |
| [GokigenNaname](assets/data/GokigenNaname/) | 548 | 0 | 1x1–25x40 | 30 |
| [GuideArrow](assets/data/GuideArrow/) | 542 | 0 | 3x5–100x100 | 74 |
| [Haisu](assets/data/Haisu/) | 128 | 0 | 5x5–18x18 | 20 |
| [Hakoiri](assets/data/Hakoiri/) | 53 | 0 | 3x3–9x19 | 10 |
| [Hanare](assets/data/Hanare/) | 24 | 0 | 6x6–13x13 | 6 |
| [Hashi](assets/data/Hashi/) | 3,630 | 909 | 1x3–40x60 | 86 |
| [HebiIchigo](assets/data/HebiIchigo/) | 638 | 0 | 4x3–19x69 | 54 |
| [Herugolf](assets/data/Herugolf/) | 592 | 0 | 3x3–144x136 | 90 |
| [Heteromino](assets/data/Heteromino/) | 194 | 0 | 4x4–25x25 | 53 |
| [HeyaBon](assets/data/HeyaBon/) | 18 | 0 | 5x5–45x31 | 9 |
| [Heyablock](assets/data/Heyablock/) | 39 | 0 | 5x5–10x15 | 11 |
| [Heyapin](assets/data/Heyapin/) | 6 | 0 | 3x3–10x10 | 5 |
| [Heyawake](assets/data/Heyawake/) | 12,457 | 0 | 1x1–100x100 | 341 |
| [Hinge](assets/data/Hinge/) | 40 | 0 | 5x5–12x14 | 10 |
| [Hitori](assets/data/Hitori/) | 680 | 0 | 1x1–65x65 | 22 |
| [HotaruBeam](assets/data/HotaruBeam/) | 1,385 | 0 | 2x4–38x76 | 46 |
| [IceWalk](assets/data/IceWalk/) | 144 | 0 | 4x4–16x16 | 27 |
| [Icebarn](assets/data/Icebarn/) | 837 | 0 | 1x1–40x40 | 68 |
| [Icelom](assets/data/Icelom/) | 139 | 0 | 3x3–14x14 | 30 |
| [Icelom2](assets/data/Icelom2/) | 11 | 0 | 4x4–13x13 | 8 |
| [Ichimaga](assets/data/Ichimaga/) | 31 | 0 | 1x2–13x13 | 10 |
| [InternationalBorders](assets/data/InternationalBorders/) | 59 | 0 | 5x5–18x18 | 11 |
| [InverseLITSO](assets/data/InverseLITSO/) | 196 | 0 | 4x4–21x21 | 37 |
| [Juosan](assets/data/Juosan/) | 87 | 0 | 5x5–12x21 | 10 |
| [Kaisu](assets/data/Kaisu/) | 36 | 0 | 5x5–15x15 | 13 |
| [KaitoRamma](assets/data/KaitoRamma/) | 21 | 0 | 6x6–64x9 | 7 |
| [Kakuro](assets/data/Kakuro/) | 536 | 0 | 1x1–31x41 | 38 |
| [Kakuru](assets/data/Kakuru/) | 18 | 0 | 3x3–9x9 | 7 |
| [KazunoriRoom](assets/data/KazunoriRoom/) | 39 | 0 | 4x4–15x18 | 7 |
| [KeyWest](assets/data/KeyWest/) | 2 | 0 | 6x6–7x7 | 2 |
| [KinKonKan](assets/data/KinKonKan/) | 326 | 0 | 1x1–9x21 | 16 |
| [KissingPolyominoes](assets/data/KissingPolyominoes/) | 87 | 0 | 7x4–22x18 | 30 |
| [Koburin](assets/data/Koburin/) | 218 | 0 | 5x5–16x25 | 26 |
| [Kouchoku](assets/data/Kouchoku/) | 63 | 0 | 4x4–24x24 | 23 |
| [Kropki](assets/data/Kropki/) | 161 | 0 | 1x4–29x29 | 16 |
| [Kurarin](assets/data/Kurarin/) | 2 | 0 | 8x8 | 1 |
| [Kuroclone](assets/data/Kuroclone/) | 106 | 0 | 5x5–15x15 | 11 |
| [Kuromasu](assets/data/Kuromasu/) | 723 | 0 | 2x3–17x17 | 32 |
| [Kuromenbun](assets/data/Kuromenbun/) | 3 | 0 | 7x7–9x9 | 3 |
| [Kuroshuto](assets/data/Kuroshuto/) | 39 | 0 | 4x4–13x13 | 12 |
| [Kurotto](assets/data/Kurotto/) | 586 | 0 | 3x4–12x21 | 29 |
| [Kusabi](assets/data/Kusabi/) | 28 | 0 | 5x5–11x19 | 7 |
| [LITS](assets/data/LITS/) | 6,534 | 401 | 1x4–100x100 | 231 |
| [LRoute](assets/data/LRoute/) | 19 | 0 | 3x4–16x16 | 7 |
| [LaPaz](assets/data/LaPaz/) | 89 | 0 | 4x4–16x16 | 14 |
| [Ladders](assets/data/Ladders/) | 13 | 0 | 6x6–12x12 | 6 |
| [LightAndShadow](assets/data/LightAndShadow/) | 130 | 0 | 4x4–15x15 | 22 |
| [LineOfSight](assets/data/LineOfSight/) | 7 | 0 | 5x5–10x10 | 4 |
| [Litherslink](assets/data/Litherslink/) | 76 | 0 | 2x3–9x19 | 19 |
| [Lohkous](assets/data/Lohkous/) | 109 | 0 | 4x4–21x21 | 21 |
| [Lollipops](assets/data/Lollipops/) | 30 | 0 | 6x6–10x13 | 7 |
| [LookAir](assets/data/LookAir/) | 189 | 0 | 2x8–200x10 | 32 |
| [LoopSpecial](assets/data/LoopSpecial/) | 52 | 0 | 5x5–12x15 | 12 |
| [MagneticIchimaga](assets/data/MagneticIchimaga/) | 17 | 0 | 5x5–14x14 | 7 |
| [Magnets](assets/data/Magnets/) | 7 | 0 | 4x5–8x8 | 5 |
| [Makaro](assets/data/Makaro/) | 40 | 0 | 3x3–12x21 | 9 |
| [MannequinGate](assets/data/MannequinGate/) | 41 | 0 | 5x5–12x12 | 17 |
| [Martini](assets/data/Martini/) | 27 | 0 | 6x6–13x16 | 8 |
| [Masyu](assets/data/Masyu/) | 9,826 | 3,169 | 2x2–100x100 | 229 |
| [MaxiLoop](assets/data/MaxiLoop/) | 108 | 0 | 2x2–16x24 | 20 |
| [MeanderingNumbers](assets/data/MeanderingNumbers/) | 27 | 0 | 4x4–15x15 | 8 |
| [Mejilink](assets/data/Mejilink/) | 49 | 0 | 4x4–29x21 | 18 |
| [MidLoop](assets/data/MidLoop/) | 626 | 0 | 3x3–23x30 | 37 |
| [Minarism](assets/data/Minarism/) | 64 | 0 | 3x3–12x12 | 7 |
| [Minesweeper](assets/data/Minesweeper/) | 414 | 0 | 2x3–15x15 | 21 |
| [Mintonette](assets/data/Mintonette/) | 2 | 0 | 8x8–12x12 | 2 |
| [MirrorBlock](assets/data/MirrorBlock/) | 17 | 0 | 4x6–12x12 | 7 |
| [MirroringTile](assets/data/MirroringTile/) | 38 | 0 | 5x5–7x16 | 11 |
| [Mochikoro](assets/data/Mochikoro/) | 403 | 0 | 3x3–25x25 | 30 |
| [Mochinyoro](assets/data/Mochinyoro/) | 38 | 0 | 4x4–17x17 | 14 |
| [MoonSun](assets/data/MoonSun/) | 486 | 0 | 5x5–30x45 | 24 |
| [MukkonnEnn](assets/data/MukkonnEnn/) | 34 | 0 | 4x6–12x12 | 12 |
| [Myopia](assets/data/Myopia/) | 35 | 0 | 3x3–12x12 | 13 |
| [NEWS](assets/data/NEWS/) | 9 | 0 | 4x4–10x10 | 6 |
| [NIKOJI](assets/data/NIKOJI/) | 63 | 0 | 3x3–40x16 | 29 |
| [NagareruLoop](assets/data/NagareruLoop/) | 251 | 0 | 6x6–31x45 | 36 |
| [Nagenawa](assets/data/Nagenawa/) | 75 | 0 | 4x4–15x15 | 13 |
| [Nanameguri](assets/data/Nanameguri/) | 127 | 0 | 4x5–21x35 | 29 |
| [Nanro](assets/data/Nanro/) | 141 | 0 | 4x4–16x16 | 12 |
| [Nawabari](assets/data/Nawabari/) | 19 | 0 | 6x5–10x10 | 8 |
| [NewKaitoRamma](assets/data/NewKaitoRamma/) | 7 | 0 | 6x6–10x10 | 2 |
| [NoThree](assets/data/NoThree/) | 1,029 | 0 | 2x6–45x30 | 71 |
| [Nondango](assets/data/Nondango/) | 38 | 0 | 5x5–15x24 | 6 |
| [Nonogram](assets/data/Nonogram/) | 177 | 0 | 3x3–40x55 | 55 |
| [Norinori](assets/data/Norinori/) | 1,467 | 0 | 2x1–100x100 | 72 |
| [Norinuri](assets/data/Norinuri/) | 74 | 0 | 5x5–16x16 | 21 |
| [NumberLink](assets/data/NumberLink/) | 1,788 | 0 | 2x2–40x50 | 76 |
| [NumberRope](assets/data/NumberRope/) | 31 | 0 | 4x4–9x14 | 9 |
| [NuriMaze](assets/data/NuriMaze/) | 1,152 | 0 | 1x1–100x100 | 78 |
| [NuriUzu](assets/data/NuriUzu/) | 31 | 0 | 5x6–15x15 | 12 |
| [Nuribou](assets/data/Nuribou/) | 238 | 0 | 5x5–15x20 | 18 |
| [Nurikabe](assets/data/Nurikabe/) | 3,567 | 0 | 1x1–45x70 | 150 |
| [Nurimisaki](assets/data/Nurimisaki/) | 1,979 | 0 | 1x3–44x44 | 81 |
| [OneRoomOneDoor](assets/data/OneRoomOneDoor/) | 45 | 0 | 3x4–23x29 | 17 |
| [OnsenMeguri](assets/data/OnsenMeguri/) | 115 | 0 | 4x4–28x28 | 27 |
| [Ovotovata](assets/data/Ovotovata/) | 19 | 0 | 5x5–27x16 | 9 |
| [Oyakodori](assets/data/Oyakodori/) | 89 | 0 | 5x5–17x17 | 15 |
| [PaintArea](assets/data/PaintArea/) | 268 | 0 | 4x4–10x18 | 12 |
| [Parquet](assets/data/Parquet/) | 22 | 0 | 6x6–16x16 | 9 |
| [Patchwork](assets/data/Patchwork/) | 20 | 0 | 5x5–10x10 | 7 |
| [Pencils](assets/data/Pencils/) | 386 | 0 | 3x3–24x24 | 38 |
| [PentaTouch](assets/data/PentaTouch/) | 35 | 0 | 6x6–13x20 | 18 |
| [Pentominous](assets/data/Pentominous/) | 231 | 0 | 4x5–25x25 | 29 |
| [Pentopia](assets/data/Pentopia/) | 49 | 0 | 4x4–35x35 | 18 |
| [Pipelink](assets/data/Pipelink/) | 438 | 0 | 2x2–40x40 | 31 |
| [PipelinkReturns](assets/data/PipelinkReturns/) | 13 | 0 | 5x5–10x15 | 7 |
| [Putteria](assets/data/Putteria/) | 128 | 0 | 4x4–20x15 | 14 |
| [Ququ](assets/data/Ququ/) | 53 | 0 | 2x2–6x11 | 8 |
| [RailPool](assets/data/RailPool/) | 88 | 0 | 4x4–200x5 | 23 |
| [RassiSilai](assets/data/RassiSilai/) | 88 | 0 | 4x5–15x13 | 16 |
| [RectangleSlider](assets/data/RectangleSlider/) | 106 | 0 | 5x5–20x36 | 23 |
| [ReflectLink](assets/data/ReflectLink/) | 524 | 0 | 5x5–20x20 | 23 |
| [RegionalYajilin](assets/data/RegionalYajilin/) | 517 | 0 | 7x2–20x20 | 49 |
| [RememberedLength](assets/data/RememberedLength/) | 26 | 0 | 6x6–10x10 | 7 |
| [Renban](assets/data/Renban/) | 30 | 0 | 3x3–15x13 | 9 |
| [ReturnHome](assets/data/ReturnHome/) | 139 | 0 | 3x1–19x19 | 50 |
| [RingRing](assets/data/RingRing/) | 412 | 0 | 3x4–22x22 | 83 |
| [RippleEffect](assets/data/RippleEffect/) | 501 | 0 | 1x9–33x33 | 41 |
| [Roma](assets/data/Roma/) | 42 | 0 | 4x4–10x10 | 11 |
| [RoundTrip](assets/data/RoundTrip/) | 25 | 0 | 5x5–12x12 | 10 |
| [SanAnko](assets/data/SanAnko/) | 3 | 0 | 6x6–11x11 | 2 |
| [Sashigane](assets/data/Sashigane/) | 1,182 | 0 | 3x2–45x31 | 71 |
| [Sashikazune](assets/data/Sashikazune/) | 8 | 0 | 6x6–10x10 | 5 |
| [Satogaeri](assets/data/Satogaeri/) | 78 | 0 | 5x5–17x25 | 16 |
| [Scrin](assets/data/Scrin/) | 108 | 0 | 4x4–18x18 | 22 |
| [Shakashaka](assets/data/Shakashaka/) | 6,200 | 367 | 2x2–128x128 | 268 |
| [SheepWolfSlitherlink](assets/data/SheepWolfSlitherlink/) | 3 | 0 | 6x6–10x10 | 3 |
| [Shikaku](assets/data/Shikaku/) | 1,644 | 0 | 1x1–114x133 | 101 |
| [Shimaguni](assets/data/Shimaguni/) | 751 | 0 | 3x5–22x22 | 48 |
| [Shirokuro](assets/data/Shirokuro/) | 49 | 0 | 3x3–17x16 | 15 |
| [Shugaku](assets/data/Shugaku/) | 844 | 0 | 1x1–45x31 | 66 |
| [SimpleGako](assets/data/SimpleGako/) | 33 | 0 | 2x4–6x9 | 8 |
| [SimpleLoop](assets/data/SimpleLoop/) | 1,214 | 0 | 3x3–75x75 | 120 |
| [Skyscraper](assets/data/Skyscraper/) | 274 | 0 | 3x3–25x25 | 11 |
| [Slalom](assets/data/Slalom/) | 1,178 | 0 | 3x3–97x141 | 91 |
| [SlashPack](assets/data/SlashPack/) | 30 | 0 | 5x5–10x10 | 7 |
| [Slitherlink](assets/data/Slitherlink/) | 8,614 | 5,875 | 1x1–100x100 | 242 |
| [Snake](assets/data/Snake/) | 153 | 0 | 5x5–15x15 | 17 |
| [SnakeEgg](assets/data/SnakeEgg/) | 1 | 0 | 6x6 | 1 |
| [SnakePit](assets/data/SnakePit/) | 33 | 0 | 3x3–15x15 | 13 |
| [SquareJam](assets/data/SquareJam/) | 209 | 0 | 4x4–1000x10 | 55 |
| [Stairwell](assets/data/Stairwell/) | 27 | 0 | 5x4–13x14 | 12 |
| [Starbattle](assets/data/Starbattle/) | 551 | 0 | 4x4–40x40 | 19 |
| [StatuePark](assets/data/StatuePark/) | 233 | 0 | 5x5–54x54 | 34 |
| [Stostone](assets/data/Stostone/) | 446 | 0 | 2x2–30x45 | 43 |
| [Sudoku](assets/data/Sudoku/) | 1,050 | 0 | 1x1–25x25 | 7 |
| [Sukoro](assets/data/Sukoro/) | 169 | 0 | 3x3–24x29 | 17 |
| [SukoroRoom](assets/data/SukoroRoom/) | 6 | 0 | 5x6–10x10 | 4 |
| [SymmetryArea](assets/data/SymmetryArea/) | 67 | 0 | 3x3–21x20 | 14 |
| [TachiawaseBlock](assets/data/TachiawaseBlock/) | 24 | 0 | 6x2–10x10 | 11 |
| [TajMahal](assets/data/TajMahal/) | 19 | 0 | 6x6–15x15 | 9 |
| [Takoyaki](assets/data/Takoyaki/) | 131 | 0 | 4x3–15x15 | 25 |
| [Tapa](assets/data/Tapa/) | 2,677 | 0 | 3x5–44x44 | 102 |
| [TapaLikeLoop](assets/data/TapaLikeLoop/) | 198 | 0 | 4x4–100x10 | 41 |
| [Tasquare](assets/data/Tasquare/) | 539 | 0 | 3x3–31x45 | 38 |
| [Tatamibari](assets/data/Tatamibari/) | 245 | 0 | 4x4–18x18 | 15 |
| [TateboYokobo](assets/data/TateboYokobo/) | 219 | 0 | 4x4–48x29 | 9 |
| [Tawamurenga](assets/data/Tawamurenga/) | 109 | 0 | 1x1–30x29 | 29 |
| [Tent](assets/data/Tent/) | 125 | 0 | 3x3–17x17 | 17 |
| [Territory](assets/data/Territory/) | 2 | 0 | 8x8–10x18 | 2 |
| [TetroChainY](assets/data/TetroChainY/) | 88 | 0 | 2x12–17x17 | 17 |
| [Tetrominous](assets/data/Tetrominous/) | 20 | 0 | 4x4–16x16 | 14 |
| [TileCity](assets/data/TileCity/) | 2 | 0 | 8x8–10x10 | 2 |
| [TilePaint](assets/data/TilePaint/) | 39 | 0 | 5x5–19x29 | 15 |
| [Toichika](assets/data/Toichika/) | 116 | 0 | 4x3–14x24 | 21 |
| [Toichika2](assets/data/Toichika2/) | 9 | 0 | 5x5–10x10 | 6 |
| [Tontonbeya](assets/data/Tontonbeya/) | 67 | 0 | 3x4–17x21 | 18 |
| [Tonttiraja](assets/data/Tonttiraja/) | 11 | 0 | 5x5–14x14 | 8 |
| [TouchSlitherlink](assets/data/TouchSlitherlink/) | 16 | 0 | 4x4–10x10 | 7 |
| [TrainStations](assets/data/TrainStations/) | 23 | 0 | 6x6–12x16 | 10 |
| [Tren](assets/data/Tren/) | 27 | 0 | 4x4–10x13 | 11 |
| [TriPlace](assets/data/TriPlace/) | 59 | 0 | 4x4–12x25 | 21 |
| [Turnaround](assets/data/Turnaround/) | 3 | 0 | 6x6–10x10 | 3 |
| [UsoTatami](assets/data/UsoTatami/) | 20 | 0 | 4x4–8x8 | 5 |
| [Usoone](assets/data/Usoone/) | 213 | 0 | 3x3–22x22 | 19 |
| [VertexSlitherlink](assets/data/VertexSlitherlink/) | 11 | 0 | 3x5–10x10 | 8 |
| [View](assets/data/View/) | 53 | 0 | 4x4–13x13 | 9 |
| [Voxas](assets/data/Voxas/) | 82 | 0 | 4x1–14x14 | 15 |
| [Wafusuma](assets/data/Wafusuma/) | 12 | 0 | 6x6–8x14 | 6 |
| [Wagiri](assets/data/Wagiri/) | 173 | 0 | 5x5–11x10 | 10 |
| [WallLogic](assets/data/WallLogic/) | 54 | 0 | 5x5–17x17 | 12 |
| [WaterWalk](assets/data/WaterWalk/) | 81 | 0 | 5x5–14x14 | 18 |
| [WittgensteinBriquet](assets/data/WittgensteinBriquet/) | 37 | 0 | 3x4–17x17 | 13 |
| [Yajilin](assets/data/Yajilin/) | 25,366 | 0 | 1x1–44x66 | 358 |
| [YajisanKazusan](assets/data/YajisanKazusan/) | 643 | 0 | 2x2–45x31 | 37 |
| [YajisanSokoban](assets/data/YajisanSokoban/) | 45 | 0 | 1x2–9x13 | 12 |
| [Yajitatami](assets/data/Yajitatami/) | 37 | 0 | 4x4–18x18 | 8 |
| [YinYang](assets/data/YinYang/) | 154 | 0 | 3x3–18x22 | 23 |
| [Yosenabe](assets/data/Yosenabe/) | 249 | 0 | 4x4–30x30 | 12 |
<!-- INJECT STATS-->
