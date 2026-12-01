'use strict';
const fs = require('fs');

function solve() {
  const data = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
  let ptr = 0;
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    const k = parseInt(data[ptr++], 10);
    out.push(k % n === 0 ? '0' : '2');
    const g = Array.from({ length: n }, () => new Uint8Array(n));
    for (let idx = 0; idx < k; idx++) {
      const d = (idx / n) | 0;
      const r = idx % n;
      const c = (r + d) % n;
      g[r][c] = 1;
    }
    for (let r = 0; r < n; r++) {
      let s = '';
      for (let c = 0; c < n; c++) s += g[r][c];
      out.push(s);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
