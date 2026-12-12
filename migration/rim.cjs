// ExCell coordinates are doubled. Top and left are at -1, with extra
// nonogram and magnet clues extending outwards to -3, -5, ...
const number = (v) => (v === '-' ? -1 : Number(v));
const letter = (v) => (v === '-' ? -1 : v.charCodeAt(0) - 96);
const params = (r) => r.problem.split('\n')[0].trim().split(/\s+/).slice(2);
const every = (list, test) => Array.prototype.every.call(list, test);

function check(b, partition = false) {
  return ({ board: other }) =>
    other.cols === b.cols &&
    other.rows === b.rows &&
    every(
      b.excell,
      (e, i) => e.qnum === other.excell[i].qnum && e.qnum2 === other.excell[i].qnum2,
    ) &&
    every(
      b.cell,
      (c, i) =>
        c.ques === other.cell[i].ques &&
        c.qnum === other.cell[i].qnum &&
        c.qnum2 === other.cell[i].qnum2,
    ) &&
    (!partition || every(b.border, (e, i) => e.ques === other.border[i].ques));
}

function topLeft(b, top, left, offset = -1, topKey = 'qnum') {
  top.forEach((v, i) => (b.getex(2 * i + 1, offset)[topKey] = number(v)));
  left.forEach((v, i) => (b.getex(offset, 2 * i + 1).qnum = number(v)));
}

function fourSides(b, [top, bottom, left, right, ...grid], decode) {
  top.forEach((v, i) => (b.getex(2 * i + 1, -1).qnum = decode(v)));
  bottom.forEach((v, i) => (b.getex(2 * i + 1, 2 * b.rows + 1).qnum = decode(v)));
  left.forEach((v, i) => (b.getex(-1, 2 * i + 1).qnum = decode(v)));
  right.forEach((v, i) => (b.getex(2 * b.cols + 1, 2 * i + 1).qnum = decode(v)));
  grid.flat().forEach((v, i) => (b.cell[i].qnum = decode(v)));
}

function regions(b, labels) {
  b.border.each((e) => (e.ques = +(labels[e.sidecell[0].id] !== labels[e.sidecell[1].id])));
}

function markers(values) {
  return ({ board: b }, [top, left, ...grid]) => {
    topLeft(b, top, left);
    grid.flat().forEach((v, i) => (b.cell[i].qnum = values[v]));
    return check(b);
  };
}

module.exports = {
  Nonogram({ board: b }, lines) {
    // Column runs precede row runs. An empty line is written as 0 in JSON.
    lines.forEach((line, i) => {
      if (line.length === 1 && line[0] === '0') return;
      line.forEach((v, j) => {
        const pos = 1 - 2 * (line.length - j);
        const e = i < b.cols ? b.getex(2 * i + 1, pos) : b.getex(pos, 2 * (i - b.cols) + 1);
        if (e.isnull) throw Error('too many runs');
        e.qnum = Number(v);
      });
    });
    return check(b);
  },

  Kakuro(p, lines) {
    // The source includes the top/left sum cells in its dimensions.
    p.open('kakuro/' + (lines[0].length - 1) + '/' + (lines.length - 1));
    const b = p.board;
    lines.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v === '0' || (!x && !y)) return;
        const c = b.getobj(2 * x - 1, 2 * y - 1);
        c.ques = 51;
        if (v !== '-') {
          const [down, right] = v.split(',');
          c.qnum2 = down ? Number(down) : -1;
          c.qnum = right ? Number(right) : -1;
        }
      }),
    );
    return check(b);
  },

  Tent: markers({ '-': -1, x: 1 }),
  Snake: markers({ '-': -1, x: 2 }),
  DoppelBlock: markers({}),

  ABCEndView({ board: b }, lines, r) {
    const count = letter(params(r)[0]);
    b.indicator.count = count;
    fourSides(b, lines, letter);
    const same = check(b);
    return (p) => p.board.indicator.count === count && same(p);
  },

  Skyscraper({ board: b }, lines, r) {
    const [max, variant] = params(r);
    if (+max !== b.cols || variant) throw Error('reduced heights or diagonal variant');
    fourSides(b, lines, number);
    return check(b);
  },

  TilePaint({ board: b }, [top, left, ...grid]) {
    topLeft(b, top, left, -1, 'qnum2');
    regions(b, grid.flat());
    return check(b, true);
  },

  Battleship({ board: b }, [top, left, ...grid], r) {
    topLeft(b, top, left);
    const shapes = { '-': -1, x: 0, n: b.UP, s: b.DN, w: b.LT, e: b.RT, m: b.CENTER, o: b.SINGLE };
    grid.flat().forEach((v, i) => (b.cell[i].qnum = shapes[v]));
    const fleet = params(r).flatMap((n, i) =>
      Array(+n).fill(
        i +
          1 +
          '1' +
          '1'
            .repeat(i + 1)
            .match(/.{1,5}/g)
            .map((s) => parseInt(s.padEnd(5, '0'), 2).toString(32))
            .join(''),
      ),
    );
    b.bank.initialize(fleet);
    const same = check(b);
    return (p) => same(p) && p.board.bank.pieces.map((x) => x.serialize()).join() === fleet.join();
  },

  Magnetic({ board: b }, [plusT, minusT, plusL, minusL, ...rest]) {
    topLeft(b, plusT, plusL, -3);
    topLeft(b, minusT, minusL);
    const tiles = rest.slice(b.rows).flat();
    regions(b, tiles);
    rest
      .slice(0, b.rows)
      .flat()
      .forEach((v, i) => {
        if (tiles[i] === '@') b.cell[i].ques = 7;
        else if (v === 'x') throw Error('given neutral magnet');
        else b.cell[i].qnum = { '.': -1, '+': 1, '-': 2 }[v];
      });
    return check(b, true);
  },

  Bosanowa({ board: b }, lines) {
    lines.flat().forEach((v, i) => {
      b.cell[i].ques = v === '.' ? 7 : 0;
      b.cell[i].qnum = v === '.' ? -1 : number(v);
    });
    return check(b);
  },
};
