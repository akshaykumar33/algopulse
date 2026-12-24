'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const m = Number(data[idx++]);
    const cols = new Array(m);
    for (let j = 0; j < m; j++) cols[j] = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        cols[j][i] = Number(data[idx++]);
      }
    }
    let ans = 0n;
    const nBig = BigInt(n);
    for (let j = 0; j < m; j++) {
      const c = cols[j];
      c.sort();
      let colSum = 0n;
      for (let i = 0; i < n; i++) {
        colSum += BigInt(c[i]) * (2n * BigInt(i) - nBig + 1n);
      }
      ans += colSum;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
