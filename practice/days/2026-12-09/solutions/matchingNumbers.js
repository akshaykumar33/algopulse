const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const t = +data[ptr++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = +data[ptr++];
    if ((n & 1) === 0) {
      out.push('No');
      continue;
    }
    out.push('Yes');
    const k = (n - 1) >> 1;
    const m = n << 1;
    for (let i = 0; i <= k; i++) {
      out.push((1 + 2 * i) + ' ' + (m - i));
    }
    for (let i = 0; i < k; i++) {
      out.push((m - k - 1 - i) + ' ' + (2 + 2 * i));
    }
  }
  console.log(out.join('\n'));
}

solve();
