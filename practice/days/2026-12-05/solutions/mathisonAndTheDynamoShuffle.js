const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const Q = parseInt(toks[ptr++], 10);
  const out = [];
  for (let q = 0; q < Q; q++) {
    const n = parseInt(toks[ptr++], 10);
    let k = BigInt(toks[ptr++]);
    let res = 0n;
    for (let i = 0; i < n; i++) {
      res = (res << 1n) | (k & 1n);
      k >>= 1n;
    }
    out.push(res.toString());
  }
  console.log(out.join('\n'));
}

solve();
