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
    const res = new Array(n);
    let left = 0;
    for (let k = 0; k < n; k++) {
      while (left < k && a[left] < k - left + 1) left++;
      res[k] = k - left + 1;
    }
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
