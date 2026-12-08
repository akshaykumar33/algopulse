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
    a.sort();
    if (a[0] === a[n - 1]) {
      out.push(Math.floor(n / 2));
      continue;
    }
    let ans = 0;
    for (let i = 0; i + 1 < n; i++) {
      if (a[i] !== a[i + 1]) {
        const edges = (i + 1) * (n - 1 - i);
        if (edges > ans) ans = edges;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
