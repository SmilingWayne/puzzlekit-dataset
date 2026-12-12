// Run from dataset root against the numbered JSON shards before migration.
const fs = require('node:fs');
const path = require('node:path');
const pzpr = require(path.resolve(process.env.PUZZLEKIT_PZPRJS || '../pzprjs/dist/js/pzpr.js'));
const pids = Object.fromEntries(
  Object.entries(require('../src/pids.json')).map(([pid, name]) => [name, pid]),
);
Object.assign(pids, {
  Foseruzu: 'fivecells',
  Kakurasu: 'box',
  Magnetic: 'magnets',
  Hakyuu: 'ripple',
});
const adapters = {
  ...require('./grid.cjs'),
  ...require('./regions.cjs'),
  ...require('./rim.cjs'),
  ...require('./aliases.cjs'),
};
const { custom, text } = require('./text.cjs');

function native(name, [h, w], lines, r) {
  const puzzle = new pzpr.Puzzle();
  puzzle.open(pids[name] + '/' + w + '/' + h);
  const verify = adapters[name](puzzle, lines, r);
  puzzle.board.rebuildInfo();
  const problem = puzzle.getURL().split('?')[1];
  const reopened = new pzpr.Puzzle();
  reopened.open(problem);
  if (!verify(reopened)) throw Error('clues changed');
  return { schema: 'pzpr-url', problem, solution: null };
}

const root = process.env.LEGACY_DATA || 'assets/data';
const only = process.argv.slice(2);
for (const name of only.length ? only : fs.readdirSync(root).sort()) {
  const dir = path.join(root, name);
  if (!fs.statSync(dir).isDirectory()) continue;
  const counts = { 'pzpr-url': 0, 'pk-text': 0 };
  for (const file of fs
    .readdirSync(dir)
    .filter((f) => /_dataset_\d+\.json$/.test(f))
    .sort()) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file))).data;
    for (const [id, r] of Object.entries(data)) {
      const legacy = [name, file, id].join('/');
      const [header, ...lines] = r.problem
        .trim()
        .split(/\r?\n/)
        .map((s) => s.trim().split(/\s+/));
      const encode = custom(name, header, lines) ? text : native;
      let row;
      try {
        row = encode(name, header, lines, r);
      } catch (e) {
        throw Error(legacy + ' ' + e.message, { cause: e });
      }
      const info = r.info ? { description: r.info } : {};
      if (r.fetched_at) info.fetched_at = r.fetched_at;
      console.log(JSON.stringify({ ...row, source: r.source || '', info, legacy }));
      counts[row.schema]++;
    }
  }
  if (counts['pzpr-url'] || counts['pk-text'])
    console.error([name, counts['pzpr-url'], counts['pk-text']].join('\t'));
}
