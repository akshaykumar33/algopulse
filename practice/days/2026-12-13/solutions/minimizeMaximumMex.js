const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    const seen = new Uint8Array(n + 1);
    const both = new Uint8Array(n + 1);
    for (let i = 0; i < n; i++) {
      const x = a[i];
      const y = parseInt(tokens[ptr++], 10);
      seen[x] = 1;
      seen[y] = 1;
      if (x === y) both[x] = 1;
    }
    let nonBoth = 0;
    let ans = n;
    for (let v = 0; v <= n; v++) {
      if (!seen[v]) {
        ans = v;
        break;
      }
      if (!both[v]) {
        nonBoth++;
        if (nonBoth === 2) {
          ans = v;
          break;
        }
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
