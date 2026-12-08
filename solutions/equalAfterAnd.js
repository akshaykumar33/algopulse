const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    let g = -1;
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      g &= a[i];
    }
    let blocks = 0;
    let cur = -1;
    for (let i = 0; i < n; i++) {
      cur &= a[i];
      if (cur === g) {
        blocks++;
        cur = -1;
      }
    }
    out.push(n - blocks);
  }
  console.log(out.join('\n'));
}

solve();
