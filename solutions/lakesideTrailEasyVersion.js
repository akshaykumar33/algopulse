'use strict';
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => Number(input[idx++]);
const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const kBig = BigInt(input[idx++]);
    const h = new Float64Array(n);
    let mn = Infinity;
    let mx = -Infinity;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      h[i] = v;
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    const req = new Float64Array(n);
    const check = (d) => {
      for (let i = 0; i < n; i++) req[i] = h[i];
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < n; i++) {
          const prev = i === 0 ? n - 1 : i - 1;
          const cand = req[prev] - d;
          if (cand > req[i]) req[i] = cand;
        }
      }
      for (let r = 0; r < 2; r++) {
        for (let i = n - 1; i >= 0; i--) {
          const next = i === n - 1 ? 0 : i + 1;
          const cand = req[next] - d;
          if (cand > req[i]) req[i] = cand;
        }
      }
      let need = 0;
      for (let i = 0; i < n; i++) need += req[i] - h[i];
      return BigInt(need) <= kBig;
    };
    let lo = 0;
    let hi = mx - mn;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (check(mid)) hi = mid;
      else lo = mid + 1;
    }
    output.push(lo);
  }
}
solve();
console.log(output.join('\n'));
