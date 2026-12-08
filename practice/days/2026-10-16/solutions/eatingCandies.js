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
    const w = new Int32Array(n);
    for (let i = 0; i < n; i++) w[i] = Number(tokens[ptr++]);
    let l = 0;
    let r = n - 1;
    let sl = 0;
    let sr = 0;
    let ans = 0;
    while (l <= r) {
      if (sl <= sr) sl += w[l++];
      else sr += w[r--];
      if (sl === sr) {
        const tot = l + (n - 1 - r);
        if (tot > ans) ans = tot;
      }
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
