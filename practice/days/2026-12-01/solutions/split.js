'use strict';
const fs = require('fs');

function solve() {
  const s = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
  if (!s[0]) return;
  let ptr = 0;
  const t = +s[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +s[ptr++];
    const k = +s[ptr++];
    const str = s[ptr++];
    let lo = 1;
    let hi = Math.floor(n / k);
    let ans = 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      let parts = 0;
      let z = 0;
      let b = 0;
      for (let i = 0; i < n; i++) {
        if (str.charCodeAt(i) === 48) {
          z++;
          if (z > b) b = z;
        } else {
          b++;
        }
        if (b >= mid) {
          parts++;
          z = 0;
          b = 0;
          if (parts === k) break;
        }
      }
      if (parts >= k) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
