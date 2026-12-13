const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function tri(k) {
  const q = (k / 3) | 0;
  const r = k % 3;
  const a = q + (r > 0 ? 1 : 0);
  const b = q + (r > 1 ? 1 : 0);
  return 2 * (a * b + b * q + q * a);
}

function solve() {
  if (ptr >= tokens.length) return;
  const T = parseInt(tokens[ptr++], 10);
  const out = new Array(T);
  for (let tc = 0; tc < T; tc++) {
    const n = parseInt(tokens[ptr++], 10);
    let lo = 2;
    let hi = 40000;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tri(mid) >= n) hi = mid;
      else lo = mid + 1;
    }
    out[tc] = lo;
  }
  console.log(out.join('\n'));
}

solve();
