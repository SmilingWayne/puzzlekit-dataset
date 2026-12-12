// Cell, vertex, region and dot clues in the old numbered JSON shards.
const number = (t) => (t === '?' ? -2 : Number(t));
const circle = (t) => ({ w: 1, b: 2 })[t];

function grid(assign, { cross = false, rooms = false } = {}) {
  return ({ board }, lines) => {
    const group = cross ? 'cross' : 'cell';
    const clues = lines.slice(0, board.rows + Number(cross)).flat();
    if (clues.length !== board[group].length) throw Error('grid dimensions');
    clues.forEach((t, i) => {
      if (t !== '-') assign(board[group][i], t);
    });
    if (rooms) {
      const labels = lines.slice(board.rows).flat();
      board.border.each((e) => {
        const [a, b] = e.sidecell;
        e.ques = Number(labels[a.id] !== labels[b.id]);
      });
    }
    return ({ board: out }) => {
      const same = (name, fields) =>
        board[name].length === out[name].length &&
        Array.from(board[name]).every((c, i) => fields.every((k) => c[k] === out[name][i][k]));
      return same(group, ['qnum', 'ques', 'qdir']) && (!rooms || same('border', ['ques']));
    };
  };
}

const numbers = (decode = number, opts) =>
  grid((c, t) => {
    c.qnum = decode(t);
  }, opts);
const digits = numbers();
const vertices = numbers(number, { cross: true });
const circles = numbers(circle);
const dir = { n: 1, s: 2, w: 3, e: 4 };
function arrow(c, t) {
  // A hole stops a sight line. The legacy @ cells all lie in corners,
  // where an unnumbered blocker has the same effect.
  if (
    t === '@' &&
    !([1, 2 * c.board.cols - 1].includes(c.bx) && [1, 2 * c.board.rows - 1].includes(c.by))
  ) {
    throw Error('interior hole blocks sight');
  }
  if (t === 'x' || t === '@' || !t) c.qnum = -2;
  else {
    c.qdir = dir[t.at(-1)];
    c.qnum = Number(t.slice(0, -1));
  }
}

function dots({ board }, lines) {
  const mid = board.puzzle.pid === 'midloop';
  lines.flat().forEach((t, i) => {
    if (t === '-') return;
    const c = board.cell[i];
    // Galaxies uses 0=center, 1=right, 2=below, 3=lower-right.
    // MidLoop uses 1=center, 2=below, 3=right, 5=right and below.
    const positions = mid ? { 1: [0], 2: [2], 3: [1], 5: [1, 2] }[t] : [Number(t)];
    for (const pos of positions) {
      board.getDot(c.bx + (pos & 1), c.by + (pos >> 1)).setDot(mid ? 2 : 1);
    }
  });
  return ({ board: out }) =>
    board.dots.length === out.dots.length &&
    board.dots.every((d, i) => d.getDot() === out.dots[i].getDot());
}

module.exports = {
  Nurikabe: digits,
  Akari: numbers((t) => (t === 'x' ? -2 : number(t))),
  Hitori: digits,
  Fillomino: numbers((t) => (t === '.' ? -2 : number(t))),
  GokigenNaname: vertices,
  Yajilin: grid(arrow),
  Galaxies: dots,
  NumberLink: digits,
  Kuromasu: digits,
  Shikaku: digits,
  Creek: vertices,
  Cave: digits,
  Kurotto: numbers((t) => (t === 'o' ? -2 : number(t))),
  Pipelink: grid((c, t) => {
    c.ques = { nswe: 11, nsew: 11, 15: 11, ns: 12, ew: 13, we: 13, ne: 14, nw: 15, sw: 16, se: 17 }[
      t
    ];
  }),
  YinYang: circles,
  Tatamibari: numbers((t) => ({ s: 1, h: 2, v: 3 })[t]),
  Koburin: digits,
  Sukoro: digits,
  Usoone: numbers(number, { rooms: true }),
  Shugaku: numbers((t) => (t === '5' ? -2 : number(t))),
  Sudoku: digits,
  Araf: digits,
  CastleWall: grid((c, t) => {
    const color = { o: 1, x: 2 }[t.at(-1)];
    c.ques = color || 0;
    arrow(c, color ? t.slice(0, -1) : t);
  }),
  Shirokuro: circles,
  CanalView: digits,
  Nurimisaki: digits,
  Geradeweg: numbers((t) => (t === '0' ? -2 : number(t))),
  BalanceLoop: grid((c, t) => {
    c.ques = Number(t.startsWith('b'));
    c.qnum = t.length === 1 ? -2 : Number(t.slice(1));
  }),
  SimpleLoop: grid((c, t) => {
    c.ques = { x: 7 }[t];
  }),
  DotchiLoop: numbers(circle, { rooms: true }),
  MidLoop: dots,
};
