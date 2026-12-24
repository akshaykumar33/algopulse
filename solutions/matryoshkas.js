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
    a.sort();
    let ans = 0;
    let prevVal = -1;
    let prevCnt = 0;
    let i = 0;
    while (i < n) {
      let j = i;
      while (j < n && a[j] === a[i]) j++;
      const cnt = j - i;
      if (a[i] === prevVal + 1) {
        if (cnt > prevCnt) ans += cnt - prevCnt;
      } else {
        ans += cnt;
      }
      prevVal = a[i];
      prevCnt = cnt;
      i = j;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
