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
    const x = +s[ptr++];
    const y = +s[ptr++];
    const a = new Int32Array(n);
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const v = +s[ptr++];
      a[i] = v;
      if (v > mx) mx = v;
    }
    if (x <= y) {
      out.push(Math.floor((mx + y - 1) / y));
    } else {
      let cnt = 0;
      for (let i = n - 1; i >= 0; i--) {
        if (cnt * y >= a[i]) continue;
        const rem = a[i] - cnt * y;
        cnt += Math.floor((rem + x - 1) / x);
      }
      out.push(cnt);
    }
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
