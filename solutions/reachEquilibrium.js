const fs = require('fs');
const toks = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

function modPow(b, e, mod) {
  let r = 1n;
  b %= mod;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return r;
}

function solve() {
  if (!toks[0]) return;
  const MOD = 1000000007n;
  const n = BigInt(toks[0]);
  const den = modPow(2n, n - 1n, MOD);
  const p = (den - n % MOD + MOD) % MOD;
  const ans = (p * modPow(den, MOD - 2n, MOD)) % MOD;
  console.log(ans.toString());
}

solve();
