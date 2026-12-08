const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const b = new Int32Array(n + 1);
    let xr = 0;
    for (let i = 0; i <= n; i++) {
      b[i] = parseInt(toks[ptr++], 10);
      xr ^= b[i];
    }
    const target = (n & 1) === 1 ? xr : b[0];
    let skipped = false;
    const res = new Int32Array(n);
    let idx = 0;
    for (let i = 0; i <= n; i++) {
      if (!skipped && b[i] === target) {
        skipped = true;
        continue;
      }
      res[idx++] = b[i] ^ target;
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
