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
    const k = +s[ptr++];
    if (k < (n >> 1) || k > n) {
      out.push('-1');
      continue;
    }
    let m = n - k;
    const a = new Array(n);
    const b = new Array(n);
    for (let i = 0; i < n; i++) {
      if ((i & 1) === 0) {
        a[i] = 'A';
        if (m > 0) {
          b[i] = 'C';
          m--;
        } else {
          b[i] = 'A';
        }
      } else {
        a[i] = 'B';
        b[i] = 'B';
      }
    }
    out.push(a.join('') + '\n' + b.join(''));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
