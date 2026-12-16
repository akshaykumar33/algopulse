'use strict';

const fs = require('fs');

function solve() {
  const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  let ptr = 0;
  if (ptr >= tokens.length || tokens[0] === '') return;
  const T = parseInt(tokens[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    const m = parseInt(tokens[ptr++], 10);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = parseInt(tokens[ptr++], 10);
    a.sort();
    let maxP = 0;
    let lo = 0, hi = 20000;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if ((mid * (mid - 1)) / 2 <= m) {
        maxP = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    let sum = 0, cnt = 0;
    for (let i = 0; i < n; i++) {
      if (sum + a[i] <= maxP) {
        sum += a[i];
        cnt++;
      } else break;
    }
    out.push(cnt);
  }
  console.log(out.join('\n'));
}

solve();
