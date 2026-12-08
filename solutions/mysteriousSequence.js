const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function popcount(x) {
  let c = 0;
  while (x > 0) {
    c += x & 1;
    x >>= 1;
  }
  return c;
}

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007;
  const pow2 = new Int32Array(32);
  pow2[0] = 1;
  for (let i = 1; i < 32; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    let prev = parseInt(toks[ptr++], 10);
    let ans = 1;
    for (let i = 1; i < n; i++) {
      const cur = parseInt(toks[ptr++], 10);
      if ((prev & cur) !== prev) ans = 0;
      if (ans !== 0) ans = Number((BigInt(ans) * BigInt(pow2[popcount(prev)])) % 1000000007n);
      prev = cur;
    }
    out.push(ans);
  }
  console.log(out.join('\n'));
}

solve();
