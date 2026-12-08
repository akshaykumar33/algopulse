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
    const k = Number(tokens[ptr++]);
    const a = new Float64Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(tokens[ptr++]);
    const hp = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      const x = Math.abs(Number(tokens[ptr++]));
      hp[x] += a[i];
    }
    let need = 0;
    let ok = true;
    for (let d = 1; d <= n; d++) {
      need += hp[d];
      if (need > d * k) {
        ok = false;
        break;
      }
    }
    out.push(ok ? 'YES' : 'NO');
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
