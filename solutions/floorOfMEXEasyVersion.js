'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!tokens[0]) return;
  let ptr = 0;
  const t = Number(tokens[ptr++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(tokens[ptr++]);
    const diff = new Int32Array(n + 1);
    for (let k = 1; k <= n; k++) {
      const a = Number(tokens[ptr++]);
      const l = k * a;
      if (l < n) {
        const r = Math.min(n - 1, l + k - 1);
        diff[l]++;
        diff[r + 1]--;
      }
    }
    const b = [];
    let cur = 0;
    for (let y = 0; y < n; y++) {
      cur += diff[y];
      if (cur === 0) b.push(y);
    }
    out.push(String(b.length));
    out.push(b.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
