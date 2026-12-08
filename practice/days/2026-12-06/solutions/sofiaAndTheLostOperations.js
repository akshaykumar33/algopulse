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
    const bSet = new Set();
    const need = new Map();
    for (let i = 0; i < n; i++) {
      b[i] = parseInt(toks[ptr++], 10);
      bSet.add(b[i]);
      if (a[i] !== b[i]) need.set(b[i], (need.get(b[i]) || 0) + 1);
    }
    const m = parseInt(toks[ptr++], 10);
    let lastD = 0;
    for (let i = 0; i < m; i++) {
      const d = parseInt(toks[ptr++], 10);
      lastD = d;
      const c = need.get(d);
      if (c !== undefined) {
        if (c === 1) need.delete(d);
        else need.set(d, c - 1);
      }
    }
    out.push(bSet.has(lastD) && need.size === 0 ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
