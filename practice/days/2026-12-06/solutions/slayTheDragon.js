const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const n = parseInt(toks[ptr++], 10);
  const a = new Array(n);
  let sum = 0n;
  for (let i = 0; i < n; i++) {
    a[i] = BigInt(toks[ptr++]);
    sum += a[i];
  }
  a.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
  const m = parseInt(toks[ptr++], 10);
  const out = [];
  for (let q = 0; q < m; q++) {
    const x = BigInt(toks[ptr++]);
    const y = BigInt(toks[ptr++]);
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    let best = null;
    for (const idx of [lo - 1, lo]) {
      if (idx < 0 || idx >= n) continue;
      const c1 = x > a[idx] ? x - a[idx] : 0n;
      const def = sum - a[idx];
      const c2 = y > def ? y - def : 0n;
      const tot = c1 + c2;
      if (best === null || tot < best) best = tot;
    }
    out.push(best.toString());
  }
  console.log(out.join('\n'));
}

solve();
