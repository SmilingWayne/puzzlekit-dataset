// The old format lists clues before room labels. Only the partition matters.
function number(cell, token) {
  cell.qnum = token === '-' ? -1 : Number(token);
}

function symbols(map) {
  return (cell, token) => {
    cell.qnum = token === '-' ? -1 : map[token];
  };
}

function makaro(cell, token) {
  const direction = 'xnswe'.indexOf(token);
  if (direction === -1) return number(cell, token);
  cell.ques = 1;
  cell.qdir = direction;
}

function readBack(board) {
  const cells = Array.from(board.cell, (c) => [c.qnum, c.ques, c.qdir]);
  const borders = Array.from(board.border, (e) => e.ques);
  const count = board.starCount?.count;
  return ({ board: other }) =>
    cells.every(([num, type, dir], i) => {
      const c = other.cell[i];
      return num === c.qnum && type === c.ques && dir === c.qdir;
    }) &&
    borders.every((v, i) => v === other.border[i].ques) &&
    count === other.starCount?.count;
}

function grid(set = number) {
  return ({ board }, lines) => {
    lines.flat().forEach((value, i) => set(board.cell[i], value));
    return readBack(board);
  };
}

function rooms(set = number) {
  return ({ board, pid }, lines, record) => {
    const labels = lines.slice(-board.rows).flat();
    if (labels.includes('@') || (pid === 'starbattle' && labels.includes('#'))) {
      throw Error('unsupported cutouts');
    }
    if (pid === 'starbattle') board.starCount.count = Number(record.problem.split(/\s+/)[2]);
    if (pid === 'doubleback') {
      labels.forEach((v, i) => {
        if (v === '#') board.cell[i].ques = 7;
      });
    }
    board.border.each((e) => {
      const [a, b] = e.sidecell;
      e.ques = Number(labels[a.id] !== labels[b.id]);
    });
    board.rebuildInfo();
    const clues = lines.slice(0, -board.rows).flat();
    clues.forEach((value, i) => {
      let cell = board.cell[i];
      if (board.roommgr.hastop) {
        if (value === '-') return;
        cell = cell.room.top;
        if (cell.qnum !== -1) throw Error('multiple room clues');
      }
      set(cell, value);
    });
    // The native encoder puts a wall on each side of arrow and black cells.
    if (pid === 'makaro')
      board.border.each((e) => {
        e.ques = Number(e.isBorder());
      });
    return readBack(board);
  };
}

function mejilink({ board }, lines) {
  // A set bit marks a tile edge. Native ques=1 joins the adjacent cells.
  lines.flat().forEach((value, i) => {
    const edges = board.cell[i].adjborder;
    for (const [bit, edge] of [
      [1, edges.right],
      [2, edges.bottom],
      [4, edges.left],
      [8, edges.top],
    ]) {
      edge.ques = Number(!(value & bit));
    }
  });
  return readBack(board);
}

module.exports = {
  Heyawake: rooms(),
  Starbattle: rooms(),
  Norinori: rooms(),
  CountryRoad: rooms(),
  Shimaguni: rooms(),
  Chocona: rooms(),
  PaintArea: rooms(),
  Kuroshuto: grid(),
  Suguru: rooms(),
  MoonSun: rooms(symbols({ o: 1, x: 2 })),
  Makaro: rooms(makaro),
  CurvingRoad: grid(symbols({ o: 1 })),
  Nawabari: grid(),
  Nanro: rooms(),
  Factors: rooms(),
  Hakoiri: rooms(symbols({ c: 1, t: 2, s: 3 })),
  Cojun: rooms(),
  Nondango: rooms((c, v) => {
    c.ques = v === 'x' ? 0 : 8;
  }),
  DoubleBack: rooms(),
  Hanare: rooms(),
  Aqre: rooms(),
  Juosan: rooms(),
  Detour: rooms(),
  RegionalYajilin: rooms(),
  Putteria: rooms((c, v) => {
    if (v === 'x') c.qnum = -2;
    else number(c, v);
  }),
  CocktailLamp: rooms(),
  Mejilink: mejilink,
  Hakyuu: rooms(),
};
