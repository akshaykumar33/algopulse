const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function solve() {
  if (!toks[0]) return;
  const k = [parseInt(toks[0], 10), parseInt(toks[1], 10), parseInt(toks[2], 10)].sort((a, b) => a - b);
  const ok =
    k[0] === 1 ||
    (k[0] === 2 && k[1] === 2) ||
    (k[0] === 2 && k[1] === 4 && k[2] === 4) ||
    (k[0] === 3 && k[1] === 3 && k[2] === 3);
  console.log(ok ? 'YES' : 'NO');
}

solve();
