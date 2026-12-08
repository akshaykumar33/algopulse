const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const fact = new BigInt64Array(200005);
  fact[0] = 1n;
  for (let i = 1; i < 200005; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const a = new Int32Array(n);
    let g = -1;
    for (let i = 0; i < n; i++) {
      a[i] = parseInt(toks[ptr++], 10);
      g &= a[i];
    }
    let cnt = 0;
    for (let i = 0; i < n; i++) if (a[i] === g) cnt++;
    if (cnt < 2) {
      out.push('0');
    } else {
      const cb = BigInt(cnt);
      const ans = (((cb * (cb - 1n)) % MOD) * fact[n - 2]) % MOD;
      out.push(ans.toString());
    }
  }
  console.log(out.join('\n'));
}

solve();
