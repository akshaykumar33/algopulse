'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = BigInt(data[idx++]);
    let lo = 1n;
    let hi = 2000000000n;
    while (lo < hi) {
      const mid = (lo + hi + 1n) >> 1n;
      if ((mid * (mid - 1n)) >> 1n <= n) {
        lo = mid;
      } else {
        hi = mid - 1n;
      }
    }
    const ans = lo + (n - ((lo * (lo - 1n)) >> 1n));
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
