'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  const FULL = (1 << 30) - 1;
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    const x = +s[ptr++];
    let orAll = 0;
    let andAll = FULL;
    for (let i = 0; i < n; i++) {
      const v = +s[ptr++];
      orAll |= v;
      andAll &= v;
    }
    const mixed = orAll ^ andAll;
    if ((x & mixed) !== mixed) {
      out.push(x);
      continue;
    }
    let ans = 0;
    for (let b = 0; b < 30; b++) {
      if ((mixed >> b) & 1) {
        const cand = (x ^ (1 << b)) | ((1 << b) - 1);
        if (cand > ans) ans = cand;
      }
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
