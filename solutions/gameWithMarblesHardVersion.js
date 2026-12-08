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
    const b = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(toks[ptr++], 10);
    for (let i = 0; i < n; i++) b[i] = parseInt(toks[ptr++], 10);
    const ord = new Int32Array(n);
    for (let i = 0; i < n; i++) ord[i] = i;
    ord.sort((u, v) => (a[v] + b[v]) - (a[u] + b[u]));
    let ans = 0;
    for (let i = 0; i < n; i++) {
      const idx = ord[i];
      if ((i & 1) === 0) ans += a[idx] - 1;
      else ans -= b[idx] - 1;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
