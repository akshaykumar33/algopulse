const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const k = parseInt(toks[ptr++], 10);
    const b = [];
    for (let i = 0; i < n; i++) {
      const v = parseInt(toks[ptr++], 10);
      if (b.length === 0 || b[b.length - 1] !== v) b.push(v);
    }
    const m = b.length;
    if (m === 1) {
      out.push(new Array(k).fill(0).join(' '));
      continue;
    }
    const base = m - 1;
    const delta = new Int32Array(k + 1);
    for (let i = 0; i < m; i++) {
      const v = b[i];
      if (i === 0 || i === m - 1) {
        delta[v] -= 1;
      } else if (b[i - 1] === b[i + 1]) {
        delta[v] -= 2;
      } else {
        delta[v] -= 1;
      }
    }
    const res = new Int32Array(k);
    for (let v = 1; v <= k; v++) res[v - 1] = base + delta[v];
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
