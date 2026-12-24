'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const k = Number(data[idx++]);
    if (k > 35) {
      out.push('0');
      continue;
    }
    let ans = 0;
    for (let x = 0; x <= n; x++) {
      let a = n;
      let b = x;
      let ok = true;
      for (let i = 0; i < k - 2; i++) {
        const prev = a - b;
        if (prev < 0 || prev > b) {
          ok = false;
          break;
        }
        a = b;
        b = prev;
      }
      if (ok) ans++;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
