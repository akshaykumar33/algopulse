'use strict';

const fs = require('fs');

const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = parseInt(data[ptr++], 10);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = parseInt(data[ptr++], 10);
    if (n === 1) {
      out.push('1\n1');
      continue;
    }
    if (n & 1) {
      out.push('-1');
      continue;
    }
    const b = new Int32Array(n + 1);
    let hi = n;
    while (hi > 0) {
      let p = 1;
      while ((p << 1) <= hi) p <<= 1;
      const limit = hi - p;
      for (let x = 0; x <= limit; x++) {
        const u = p + x;
        const v = p - 1 - x;
        b[u] = v;
        b[v] = u;
      }
      hi = (p << 1) - 2 - hi;
    }
    const a = new Array(n);
    const bs = new Array(n);
    for (let i = 1; i <= n; i++) {
      a[i - 1] = i;
      bs[i - 1] = b[i];
    }
    out.push(a.join(' ') + '\n' + bs.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
