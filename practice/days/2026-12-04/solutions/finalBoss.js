const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const h = BigInt(toks[ptr++]);
    const n = parseInt(toks[ptr++], 10);
    const a = new Array(n);
    const c = new Array(n);
    for (let i = 0; i < n; i++) a[i] = BigInt(toks[ptr++]);
    for (let i = 0; i < n; i++) c[i] = BigInt(toks[ptr++]);
    let lo = 1n;
    let hi = 50000000000n;
    let ans = hi;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1n;
      let dmg = 0n;
      const m1 = mid - 1n;
      for (let i = 0; i < n; i++) {
        dmg += a[i] * (1n + m1 / c[i]);
        if (dmg >= h) break;
      }
      if (dmg >= h) {
        ans = mid;
        hi = mid - 1n;
      } else {
        lo = mid + 1n;
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
