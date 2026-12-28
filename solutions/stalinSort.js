'use strict';
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => Number(input[idx++]);
const out = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    let ans = n;
    for (let i = 0; i < n; i++) {
      let del = i;
      const v = a[i];
      for (let j = i + 1; j < n; j++) {
        if (a[j] > v) del++;
      }
      if (del < ans) ans = del;
    }
    out.push(ans);
  }
}
solve();
console.log(out.join('\n'));
