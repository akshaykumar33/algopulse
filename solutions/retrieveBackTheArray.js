const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (data.length === 0 || data[0] === '') return;
  const T = parseInt(data[ptr++], 10);
  const out = [];
  const BIT = 1 << 18;
  const MAXV = 500000;
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(data[ptr++], 10);
    const x = parseInt(data[ptr++], 10);
    if (n === 1) {
      out.push(String(x));
      continue;
    }
    const res = new Int32Array(n);
    let cur = 0;
    for (let i = 0; i < n - 1; i++) {
      res[i] = i;
      cur ^= i;
    }
    let last = x ^ cur;
    if (last > MAXV) {
      last ^= BIT;
      res[0] ^= BIT;
    } else if (last <= n - 2) {
      const idx = last === 0 ? 1 : 0;
      last ^= BIT;
      res[idx] ^= BIT;
    }
    res[n - 1] = last;
    out.push(res.join(' '));
  }
  console.log(out.join('\n'));
}

solve();
