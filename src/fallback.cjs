const path = require("node:path");
const pzpr = require(path.resolve(process.env.PUZZLEKIT_PZPRJS || "../pzprjs/dist/js/pzpr.js"));
require("node:readline").createInterface({ input: process.stdin }).on("line", line => {
  const puzzle = new pzpr.Puzzle();
  puzzle.open(JSON.parse(line));
  const { cols, rows } = puzzle.board;
  console.log(JSON.stringify([puzzle.pid, puzzle.getURL().split("?")[1], cols, rows]));
});
