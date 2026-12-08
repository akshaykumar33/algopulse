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
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    const b = new Int32Array(n);
    for (let i = 1; i < n; i += 3) {
      b[i] = a[i];
      b[i - 1] = 2 * a[i];
      if (i + 1 < n) b[i + 1] = 2 * a[i];
    }
    if (n % 3 === 1) b[n - 1] = 2;
    out.push(b.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
