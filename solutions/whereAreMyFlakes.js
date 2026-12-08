const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const m = parseInt(toks[ptr++], 10);
  let lo = 1;
  let hi = n;
  for (let i = 0; i < m; i++) {
    ptr++;
    ptr++;
    const dir = toks[ptr++];
    ptr++;
    const x = parseInt(toks[ptr++], 10);
    if (dir === 'left') hi = Math.min(hi, x - 1);
    else lo = Math.max(lo, x + 1);
  }
  console.log(lo > hi ? -1 : hi - lo + 1);
}

solve();
