module.exports = {
  Foseruzu(puzzle, lines, record) {
    const size = Number(record.problem.split('\n')[0].trim().split(/\s+/)[2]);
    const pid = { 4: 'fourcells', 5: 'fivecells' }[size];
    if (!pid) throw Error('unsupported room size');
    puzzle.open(pid + '/' + puzzle.board.cols + '/' + puzzle.board.rows);
    const clues = lines.flat().map((x) => (x === '-' ? -1 : Number(x)));
    clues.forEach((v, i) => (puzzle.board.cell[i].qnum = v));
    return (p) =>
      p.pid === pid && clues.every((v, i) => p.board.cell[i].qnum === v && !p.board.cell[i].ques);
  },
  Kakurasu(puzzle, lines) {
    const clues = lines.flat();
    if (clues.includes('-')) throw Error('missing sum');
    clues.forEach((x, i) => (puzzle.board.excell[i].qnum = Number(x)));
    return (p) => clues.every((x, i) => p.board.excell[i].qnum === Number(x));
  },
};
