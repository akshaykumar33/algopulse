'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const MAX = 1000000;
  const ok = new Uint8Array(MAX + 1);
  for (let k = 2; k <= 1000; k++) {
    let p = k * k;
    let sum = 1 + k + p;
    while (sum <= MAX) {
      ok[sum] = 1;
      p *= k;
      sum += p;
    }
  }
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    out.push(ok[n] ? 'YES' : 'NO');
  }
  console.log(out.join('\n'));
}

solve();
