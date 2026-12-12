// Named layouts of the custom text corpus. Keep line boundaries, parameters,
// region IDs and symbols intact. Dimensions exclude exterior clues.
const layouts = {
  grid: 'Binairo Bricks Buraitoraito Burokku ButterflySudoku Clueless1Sudoku Clueless2Sudoku Dominos Doors EntryExit Eulero EvenOddSudoku Fobidoshi Gattai8Sudoku GrandTour Hidoku Kakkuru Linesweeper Mosaic Munraito NumberSnake Pfeilzahlen Rekuto SamuraiSudoku ShogunSudoku SoheiSudoku SquareO Str8t SumoSudoku Trinairo WindmillSudoku Yajikabe Yonmasu',
  parameterGrid: 'Fuzuli Minesweeper Nanbaboru',
  twoGrids:
    'ConsecutiveSudoku DiffNeighbors JigsawSudoku KenKen KillerSudoku Patchwork Renban TerraX Tripletts',
  twoSides: 'Gappy Kakurasu',
  fourSides: 'MarginSudoku',
  twoSidesGrid: 'DigitalBattleship NumberCross Pills Pipeline Sternenhimmel Stitches Thermometer',
  twoSidesGrids: 'OneToX',
  fourSidesGrid: 'SkyscraperSudoku',
  fourSidesGrids: 'Magnetic',
  variable: 'Shingoki LITS Mathrax Starbattle CountryRoad Foseruzu Skyscraper TennerGrid',
};
const names = Object.fromEntries(
  Object.entries(layouts).flatMap(([kind, list]) => list.split(' ').map((name) => [name, kind])),
);

// Only cases the corresponding native variety cannot express use text.
function custom(name, [h, w, ...params], rows) {
  switch (name) {
    case 'Kakurasu':
      return rows.flat().includes('-');
    case 'Foseruzu':
      return !['4', '5'].includes(params[0]);
    case 'Starbattle':
      return rows.flat().some((v) => v === '@' || v === '#');
    case 'CountryRoad':
      return rows.slice(+h).flat().includes('@');
    case 'Magnetic': {
      // An x on a hole is padding. On a tile it fixes a neutral magnet.
      const tiles = rows.slice(4 + Number(h)).flat();
      return rows.slice(4, 4 + Number(h)).flat().some((v, i) => v === 'x' && tiles[i] !== '@');
    }
    case 'Skyscraper':
      return params[0] !== w || params.length > 1;
    default:
      return name in names;
  }
}

function text(name, head, rows, r) {
  const [h, w] = head.map(Number);
  const grid = Array(h).fill(w),
    pair = [w, h],
    sides = [w, w, h, h];
  const shapes = {
    grid,
    parameterGrid: grid,
    twoGrids: grid.concat(grid),
    twoSides: pair,
    fourSides: sides,
    twoSidesGrid: pair.concat(grid),
    twoSidesGrids: pair.concat(grid, grid),
    fourSidesGrid: sides.concat(grid),
    fourSidesGrids: sides.concat(grid, grid),
    Mathrax: grid.concat(Array(h - 1).fill(w - 1)),
    Skyscraper: rows.length === 4 ? sides : sides.concat(grid),
    CountryRoad: grid.concat(grid),
  };
  const expected = shapes[names[name]] || shapes[name] || grid;
  if (rows.length !== expected.length || rows.some((row, i) => row.length !== expected[i]))
    throw Error('unexpected ' + name + ' layout');
  if (name === 'Shingoki' && rows.flat().some((v) => !/^(-|[bw]\d+)$/.test(v)))
    throw Error('unexpected pearl');
  if (name === 'LITS' && !rows.flat().includes('@')) throw Error('use native LITS for full grids');
  let solution = r.solution?.trim() || null;
  if (name === 'TennerGrid') {
    // The last source row is the column sums, outside the playable rectangle.
    head[0] = String(h - 1);
    if (solution) solution = solution.replace(/^\d+/, head[0]);
  }
  const genre =
    { Magnetic: 'Magnets', Kakurasu: 'Box', Patchwork: 'PatchworkRegions', Renban: 'RenbanLatin' }[
      name
    ] || name;
  return {
    genre,
    schema: 'pk-text',
    problem: [head, ...rows].map((a) => a.join(' ')).join('\n'),
    solution,
  };
}
module.exports = { custom, text };
