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
    let l = 0;
    let r = n - 1;
    let mn = 1;
    let mx = n;
    let found = false;
    while (l <= r) {
      if (a[l] === mn) {
        l++;
        mn++;
      } else if (a[l] === mx) {
        l++;
        mx--;
      } else if (a[r] === mn) {
        r--;
        mn++;
      } else if (a[r] === mx) {
        r--;
        mx--;
      } else {
        out.push((l + 1) + ' ' + (r + 1));
        found = true;
        break;
      }
    }
    if (!found) out.push('-1');
  }
  console.log(out.join('\n'));
}

solve();
