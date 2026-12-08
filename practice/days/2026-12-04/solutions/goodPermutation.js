const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    if (n === 1 || n === 3) {
      out.push('-1');
      continue;
    }
    const p = new Int32Array(n);
    let idx = 0;
    if ((n & 1) === 1) {
      p[0] = 3;
      p[1] = 5;
      p[2] = 1;
      p[3] = 2;
      p[4] = 4;
      idx = 5;
    }
    for (let i = idx; i < n; i += 2) {
      p[i] = i + 2;
      p[i + 1] = i + 1;
    }
    out.push(p.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
