const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[0], 10);
  const pos = parseInt(toks[1], 10);
  const l = parseInt(toks[2], 10);
  const r = parseInt(toks[3], 10);
  if (l === 1 && r === n) console.log(0);
  else if (l === 1) console.log(Math.abs(pos - r) + 1);
  else if (r === n) console.log(Math.abs(pos - l) + 1);
  else console.log(Math.min(Math.abs(pos - l), Math.abs(pos - r)) + (r - l) + 2);
}

solve();
