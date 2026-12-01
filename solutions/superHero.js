'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    let h = +s[ptr++];
    let k = BigInt(s[ptr++]);
    let ans = 0;
    for (let d = 2; d * d <= h; d++) {
      while (h % d === 0) {
        ans++;
        h /= d;
      }
    }
    if (h > 1) ans++;
    while (k >= 2n) {
      ans++;
      k >>= 1n;
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
