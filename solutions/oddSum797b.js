const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  let sum = 0;
  let minPosOdd = Infinity;
  let minNegOdd = Infinity;
  for (let i = 0; i < n; i++) {
    const v = parseInt(toks[ptr++], 10);
    if (v > 0) sum += v;
    if ((v & 1) !== 0) {
      if (v > 0 && v < minPosOdd) minPosOdd = v;
      if (v < 0 && -v < minNegOdd) minNegOdd = -v;
    }
  }
  if ((sum & 1) !== 0) console.log(sum);
  else console.log(sum - (minPosOdd < minNegOdd ? minPosOdd : minNegOdd));
}

solve();
