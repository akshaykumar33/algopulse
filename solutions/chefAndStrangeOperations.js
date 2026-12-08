const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

function modPow(b, e, mod) {
  let res = 1n;
  b %= mod;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const inv = new BigInt64Array(100005);
  inv[1] = 1n;
  for (let i = 2; i < 100005; i++) {
    const ib = BigInt(i);
    inv[i] = (MOD - (MOD / ib) * inv[Number(MOD % ib)] % MOD) % MOD;
  }
  const T = parseInt(toks[ptr++], 10);
  const out = [];
  for (let t = 0; t < T; t++) {
    const n = parseInt(toks[ptr++], 10);
    const x = parseInt(toks[ptr++], 10);
    const m = BigInt(toks[ptr++]);
    const a = new BigInt64Array(n + 1);
    for (let i = 1; i <= n; i++) a[i] = BigInt(toks[ptr++]) % MOD;
    let coeff = 1n;
    let ans = 0n;
    for (let k = 0; k < x; k++) {
      ans = (ans + coeff * a[x - k]) % MOD;
      const num = (m + BigInt(k)) % MOD;
      coeff = (((coeff * num) % MOD) * inv[k + 1]) % MOD;
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
