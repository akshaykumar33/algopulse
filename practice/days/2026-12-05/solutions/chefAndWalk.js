const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = BigInt(toks[ptr++]);
    const k = BigInt(toks[ptr++]);
    let ans;
    if (n === 0n) {
      ans = ((k - 1n) * k) % MOD;
    } else if (k === 1n) {
      ans = (n * n) % MOD;
    } else {
      const r = n + (k >> 1n);
      if ((k & 1n) === 0n) ans = (r * (r - 1n) + n) % MOD;
      else ans = (r * (r + 1n) - n) % MOD;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
