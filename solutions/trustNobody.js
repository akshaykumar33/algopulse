'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = Number(data[idx++]);
    let ans = -1;
    for (let k = 0; k <= n; k++) {
      let liars = 0;
      for (let i = 0; i < n; i++) {
        if (a[i] > k) liars++;
      }
      if (liars === k) {
        ans = k;
        break;
      }
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
