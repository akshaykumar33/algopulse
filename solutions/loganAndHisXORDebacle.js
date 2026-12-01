'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    const a = new Array(n);
    let xr = 0n;
    for (let i = 0; i < n; i++) {
      const v = BigInt(s[ptr++]);
      a[i] = v;
      xr ^= v;
    }
    let ans = null;
    for (let i = 0; i < n; i++) {
      const x = xr ^ a[i];
      const d = a[i] >= x ? a[i] - x : x - a[i];
      if (ans === null || d < ans) ans = d;
    }
    out.push(ans.toString());
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
