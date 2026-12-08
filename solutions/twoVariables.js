const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function isqrt(n) {
  if (n < 2n) return n;
  let x = n;
  let y = (x + 1n) >> 1n;
  while (y < x) {
    x = y;
    y = (x + n / x) >> 1n;
  }
  return x;
}

function solve() {
  if (!toks[0]) return;
  const thresh = [];
  let y = 0n;
  while (true) {
    const p = isqrt(y) + 1n;
    if (p > 1000000005n) break;
    thresh.push(Number(p));
    y += p * p;
  }
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const xf = parseInt(toks[ptr++], 10);
    let lo = 0;
    let hi = thresh.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (thresh[mid] <= xf) lo = mid + 1;
      else hi = mid;
    }
    out.push(lo);
  }
  console.log(out.join('\n'));
}

solve();
