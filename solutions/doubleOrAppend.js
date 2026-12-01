'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const m = +s[ptr++];
    let len = 1n;
    let inv = 0n;
    let sumSq = 1n;
    const res = new Array(m);
    for (let i = 0; i < m; i++) {
      const op = +s[ptr++];
      if (op === 1) {
        inv += len;
        len += 1n;
        sumSq += 1n;
      } else {
        inv = (inv << 1n) + ((len * len - sumSq) >> 1n);
        len <<= 1n;
        sumSq <<= 2n;
      }
      res[i] = inv.toString();
    }
    out.push(res.join(' '));
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
